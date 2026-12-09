/* The periodic table, staffing controls and Chemistry Continued unlocks. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    const elements = {
        Hydrogen: '氢', Helium: '氦', Lithium: '锂', Beryllium: '铍', Boron: '硼',
        Carbon: '碳', Nitrogen: '氮', Oxygen: '氧', Flourine: '氟', Fluorine: '氟',
        Neon: '氖', Sodium: '钠', Magnesium: '镁', Aluminium: '铝', Silicon: '硅',
        Phosphorus: '磷', Sulfur: '硫', Chlorine: '氯', Argon: '氩', Potassium: '钾', Calcium: '钙',
    };
    Object.assign(zh.terms, elements, { Chemists: '化学家', Chemist: '化学家' });
    Object.assign(zh.exact, elements, {
        'Chemistry 1': '化学 1', 'Periodic table': '元素周期表', 'Chemists': '化学家', 'Chemist': '化学家',
        'Increase worker': '增加工人', 'Decrease worker': '减少工人',
        'Increase scientist': '增加科学家', 'Decrease scientist': '减少科学家',
        'Building Progress': '建造进度', 'Workers': '工人', 'Scientists': '科学家',
        'Workers:': '工人：', 'Scientists:': '科学家：', 'Progress:': '进度：', 'Amount:': '数量：', 'Levels:': '等级：',
        'Automatic full staffing': '自动满员', 'Auto H–Ne': '氢至氖自动满员', 'Unlock more at 10 Hydrogen levels': '氢达到 10 级后解锁更多元素',
        'Unlock more at 20 Chemists': '拥有 20 名化学家后解锁更多元素',
        'Unlock Potassium and Calcium in Chemistry and double worker speed.': '解锁钾和钙，工人建造速度翻倍。',
        'Double scientist speed.': '科学家生产速度翻倍。', 'Double worker speed.': '工人建造速度翻倍。',
        'Double scientist speed again.': '科学家生产速度再次翻倍。', 'Double worker and scientist speed.': '工人建造速度和科学家生产速度均翻倍。',
        "Halve element decay after Sulfur's effect.": '先结算硫的效果，再将元素衰减率减半。',
        '50 best Potassium levels': '钾历史最高达到 50 级',
        '52 best Calcium and 51 best Potassium levels': '钙历史最高达到 52 级，钾达到过 51 级',
        '55 best Potassium and Calcium levels and Chemistry V': '钾和钙均达到过 55 级，并购买化学 V',
        '20 total Chemists (QoL)': '累计招募 20 名化学家', '40 total Chemists (QoL)': '累计招募 40 名化学家',
        'Unlock worker and scientist assignment sliders. The existing +1/-1 controls remain available.': '解锁工人和科学家分配滑块，也可继续用 +1／−1 按钮微调。',
        'Auto H–Ne — optional full staffing for the first 10 elements (H–Ne). Each uses all Chemists as effective workers and scientists without consuming the manual staff pool.': '解锁氢至氖的自动满员。开启后，前十种元素各自的工人和科学家人数都按化学家总数计算，可手动分配的人数不变。',
        'QoL: assignment sliders unlock at 20 total Chemists.': '累计招募 20 名化学家可解锁人员分配滑块。',
        'Next QoL: full staffing for H–Ne at 40 total Chemists.': '累计招募 40 名化学家可解锁氢至氖的自动满员。',
        'Next elements: Potassium and Calcium — unlock with Chemistry I at 1e25 Researchers, after Researcher milestone 18 and 3 Factory VI levels.': '接下来是钾和钙。达成研究员里程碑 18，工厂 VI 达到 3 级，并有 1e25 研究员购买化学 I，即可解锁。',
    });
    const roles = { workers: '工人', scientists: '科学家', Workers: '工人', Scientists: '科学家' };
    const unlockHint = /^Next upgrade: (Chemistry [IVX]+) — unlocks after (Researcher milestone 18, 3 Factory VI levels, and \S+ best Researchers|Chemistry [IVX]+, \S+ best Researchers, and \d+ best (?:Potassium levels|Calcium levels|levels in both Potassium and Calcium))\.$/;
    zh.rules.unshift(
        [unlockHint, (_, title, condition) => '下一项升级：' + root.LifeI18n.translate(title) + '。解锁条件：' + root.LifeI18n.translate(condition)],
        [/^(Increase|Decrease) the (workers|scientists) in ([A-Z][a-z]?) by 1$/, (_, action, role, symbol) =>
            symbol + '：' + (action === 'Increase' ? '增派' : '撤回') + ' 1 名' + roles[role]],
        [/^(Workers|Scientists) in ([A-Z][a-z]?)(?:: (.+))?$/, (_, role, symbol, count) =>
            symbol + ' 的' + roles[role] + (count === undefined ? '' : '：' + count)],
        [/^(\S+) effective (workers|scientists)$/, (_, amount, role) => '折合 ' + amount + ' 名' + roles[role]],
        [/^Automatic: (\S+) effective workers and (\S+) effective scientists in ([A-Z][a-z]?)\. No manual allocation is needed\.$/, '自动满员：$3 折合 $1 名工人、$2 名科学家。'],
        [/^Available Chemists: (\S+)\. Drag to assign staff to the selected element; other assignments stay unchanged\.$/, '可用化学家：$1。拖动滑块即可调整当前元素的人数。'],
        [/^You have (\S+) ([A-Z][a-z]?) buildings$/, '$2 的建筑数：$1'],
        [/^You have (\S+) (H|He|Li|Be|B|C|N|O|F|Ne|Na|Mg|Al|Si|P|S|Cl|Ar|K|Ca)$/, '$2 的数量：$1'],
        [/^Speed: (\S+) \/ Worker \/ second$/, '每名工人每秒建造进度：$1'],
        [/^([\d.eE,+^−-]+) \(Auto\)$/, '$1（自动）'],
        [/^Researcher milestone 18, 3 Factory VI levels, and (\S+) best Researchers$/, '达成研究员里程碑 18，工厂 VI 达到 3 级，研究员数量曾达到 $1'],
        [/^Chemistry ([IVX]+), (\S+) best Researchers, and (\d+) best (Potassium|Calcium) levels$/, (_, upgrade, amount, level, element) =>
            '购买化学 ' + upgrade + '，研究员数量曾达到 ' + amount + '，' + elements[element] + '达到过 ' + level + ' 级'],
        [/^Chemistry ([IVX]+), (\S+) best Researchers, and (\d+) best levels in both Potassium and Calcium$/, '购买化学 $1，研究员数量曾达到 $2，钾和钙均达到过 $3 级'],
    );
})(typeof window === 'undefined' ? globalThis : window);
