/* Researcher resets and factory production, including the continuation's revised milestones. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    // The component appends the milestone number after the superscript factory tier.
    for (const [levels, tier, milestone] of [[19, 1, 17], [22, 1, 17], [2, 6, 18]]) {
        const source = 'Requires: ' + levels + ' Factory<sup>' + tier + '</sup> levels (' + milestone + ')';
        zh.exactHTML[source] = '需要：工厂<sup>' + tier + '</sup>达到 ' + levels + ' 级（' + milestone + '）';
    }
    Object.assign(zh.terms, {
        Researcher: '研究员', Researchers: '研究员', Research: '研究', Widget: '零件', Widgets: '零件',
        widgets: '零件', Factory: '工厂', Factories: '工厂', Chemistry: '化学',
    });
    // Unlock hints strip the superscript markup, turning e.g. Factory<sup>2</sup> into Factory2.
    ['I', 'II', 'III', 'IV', 'V', 'VI'].forEach((tier, index) => {
        zh.terms['Factory' + (index + 1)] = '工厂 ' + tier;
    });
    Object.assign(zh.exact, {
        Researcher: '研究员', Researchers: '研究员', Factory: '工厂', Factories: '工厂',
        Widgets: '零件', widgets: '零件', Unlock: '解锁', Chemistry: '化学',
        'and per upgrade add .015 to the Researcher gain exponent': '，每项研究升级使研究员产量指数增加 0.015。',
        'Disable most effects on Biomass gain and the Stem cost exponent is 1.4': '停用大部分生物量产量加成，茎的费用指数变为 1.4。',
        "Token II buyables' cost exponent is 1.02 and gain 10x Researchers passively": '代币 II 购买项的费用指数变为 1.02，研究员的被动产量 ×10。',
        'Each upgrade doubles Widget and building progress gain': '每项研究升级使零件产量和建造速度翻倍。',
        'Subtract .01 from the Nucleus cost exponent': '细胞核的费用指数降低 0.01。',

        'Researchers reset all prior layers.': '研究员重置会重置此前的所有层。',
        'For unlocking researchers, always keep Species milestones, upgrades, challenges, and resets. Triple time since last buyable gain.': '解锁研究员后，永久保留物种里程碑、升级、挑战和重置次数。距上次购买的计时以三倍速度累积。',
        'In addition, always autobuy max all token and Plant content. Keep Mastery Token upgrades.': '自动将代币和植物层的购买项买到上限，并保留精通代币升级。',
        'Effect formula: (1 + Total researchers)^2': '效果公式：(1 + 累计研究员数)^2',
        'Initial Researcher gain: (log10(Humans/1e105,651))': '初始研究员收益：(log10(人类/1e105,651))',
        'Current Researcher gain: (log10(Humans/1e105,651))': '当前研究员收益：(log10(人类/1e105,651))',
        'Factories product amounts of previous factories. By default, each purchase of a factory': '高阶工厂生产低一阶的工厂。默认情况下，每购买一级工厂，',
        'Have levels in 18 different elements': '使 18 种不同元素都至少达到过 1 级',
        'Unlock Factories.': '解锁工厂。',
        '15 Be levels': '铍（Be）达到 15 级',

        'Keep a Human reset and milestone per reset, keep all prior autobuyers, buy each Human buyable once per second, triple Human reset gain, and per milestone add 1 to the': '每次研究员重置可多保留 1 次人类重置和 1 项人类里程碑。保留此前全部自动购买器，每秒自动购买一次各项人类购买项，人类重置收益 ×3。每项研究员里程碑还会给',
        'effect (inside of log2).': '效果公式的 log₂ 真数加 1。',
        'Multiply the Human buyable autobuyer speed by [resets], each of the first 50 resets subtracts .0002 from the Nucleus cost exponent, and': '人类购买项的自动购买速度乘以研究员重置次数。前 50 次重置每次使细胞核费用指数降低 0.0002。挑战',
        "'s halvings to": ' 对',
        'base happen instantly.': '底数的减半效果立即生效。',
        'Token II via Token and Mastery I cost formula is x^2,': '通过代币获取代币 II 和精通 I 的费用公式均变为 x²。挑战',
        "'s boost to Animal gain Nucleus exponent happens instantly.": '对动物产量公式中细胞核指数的加成立即生效。',
        'Subtract .001 from the Mastery VII base upon Humans XLI for milestones 4 through 8,': '获得人类 XLI 后，第 4 至 8 项研究员里程碑各使精通 VII 的底数降低 0.001。挑战',
        "'s effects happen instantly, divide Bulk cooldown by log10(10+resets) per sqrt(milestones).": '的效果立即生效。批量购买冷却时间除以 log10(10+研究员重置次数)^√研究员里程碑数。',
        'Both completions of': '挑战',
        "'s effects happen instantly and": '的两次完成奖励均立即生效。挑战',
        "'s": '的', 'effect is .35% per.': '效果变为每次挑战保留 0.35% 的距上次购买时间。',
        'Humans IX, X, XVII, and XXI to XXXV\'s effects happen instantly (shift to see old effect).': '人类 IX、X、XVII 和 XXI 至 XXXV 的效果立即生效。按住 Shift 可查看原效果。',
        'Unlock Bulk II, autocomplete Human challenges, and Humans XLIV and LXIV effects happen instantly (shift to see old effect).': '解锁批量购买 II，自动完成人类挑战。人类 XLIV 和 LXIV 的效果立即生效，按住 Shift 可查看原效果。',
        'Remove Humans effect, both': '移除人类层效果。挑战',
        'effects apply instantly, and Animals gain multipliers are 1.': '的两项效果立即生效，动物产量的各项倍率变为 1。',
        'There is a milestones/1000 chance to bulk buy Human buyables (when autobuying only) and keep an upgrade per reset.': '自动购买人类购买项时，有（研究员里程碑数/1000）的概率批量购买。每次研究员重置可多保留一项人类升级。',
        "Keep Human challenges, Researcher effect exponent is milestones, and Token II via Animals' exponent is 1.2 .": '保留人类挑战进度。研究员效果的指数变为研究员里程碑数，通过动物获取代币 II 的费用指数变为 1.2。',
        'Milestone 9 chance is tripled and resets 21 through 30 subtract .001 from the Mastery VI base (exponent must be x': '里程碑 9 的批量购买概率 ×3。第 21 至 30 次研究员重置每次使精通 VI 的底数降低 0.001（要求指数为 x',
        'Milestone 9 chance is tripled, Mastery III base is 1.32, and keep 90% of Human buyable levels (floored).': '里程碑 9 的批量购买概率 ×3，精通 III 的底数变为 1.32。重置时保留 90% 的人类购买项等级，向下取整。',
        'Gain 10% of Researchers on reset per second and per milestone or upgrade - 13 log2(log10(Researchers)) multiplies scientist speed.': '每秒获得研究员重置收益的 10%。研究员里程碑数与升级数之和超过 13 后，每多一项，科学家速度就乘以 log₂(log10(研究员数))。',
        'Mastery VI base is 1.015 and every N level gives a Chemist.': '精通 VI 的底数变为 1.015，氮（N）每级提供 1 名化学家。',
        'Per milestone add .01 to the multiplier per factory and Factory': '每项研究员里程碑使每级工厂的产量倍率增加 0.01。工厂',
        'levels multiplies Chemistry amounts gain.': '的等级乘入化学元素产量。',
        'levels multiplies Chemistry amounts gain. Factory I levels 19–21 each multiply Widget gain by 1.5 (max x3.375).': '的等级乘入化学元素产量。工厂 I 的第 19 至 21 级每级使零件产量 ×1.5，最高 ×3.375。',
        'levels past 14,000 multiply Widget gain by 1.001, counting at most 750 Hiawd levels per purchased Factory': '超过 14,000 级后，每多一级使零件产量 ×1.001。可计入的等级上限由工厂',
        'level past 21. Mastery VI double exponent is .1, and at 24 / 27 / 30 / 33 / 36 / 39 Factory': '的已购等级决定：超过 21 级后，每级可计入 750 级 Hiawd。精通 VI 的二重指数变为 0.1。达到 24／27／30／33／36／39 级工厂',
        'levels, add .07 to the multiplier per factory (max +.42).': '时，每次使每级工厂的产量倍率增加 0.07，最多增加 0.42。',
        'levels past 14,000 multiply Widget gain by 1.001, Mastery VI double exponent is .1, and at 20 / 22 / 24 / 26 / 28 / 30 Factory': '超过 14,000 级后，每多一级使零件产量 ×1.001。精通 VI 的二重指数变为 0.1。达到 20／22／24／26／28／30 级工厂',
        'levels, add .1 to the multiplier per factory.': '时，每次使每级工厂的产量倍率增加 0.1。',
        'Subtract .05 from the Mastery III base and the first 10 Factory': '精通 III 的底数降低 0.05。工厂',
        'increase the multiplier per factory by .04 .': '的前 10 级每级使每级工厂的产量倍率增加 0.04。',
    });
    zh.rules.unshift(
        [/^Research ([IVX]+)$/, '研究 $1'],
        [/^multiplying Human, Thoughts, Biomass, Ecosystems, Species by (.+)\.$/, '人类、想法、生物量、生态系统和物种的产量 ×$1。'],
        [/^You have done (.+) Researcher resets$/, '已进行 $1 次研究员重置'],
        [/^(\S+) Researcher resets?$/, '$1 次研究员重置'],
        [/^(\S+) Researchers on reset$/, '一次重置获得 $1 名研究员'],
        [/^(\S+) Researchers?$/, '$1 名研究员'],
        [/^Currently ([\d,]+)$/, '当前：$1'],
        [/^(\d+) Factory$/, '$1 ≤ 工厂'],
        [/^Widget gain: \+(.+) Widgets\/sec$/, '零件产量：每秒 +$1'],
        [/^: \*(.+) to Widget gain$/, '：零件产量 ×$1'],
        [/^: \*(.+) to Factory$/, '：×$1，作用于工厂'],
        [/^doubles its amount production\. Your upgrades currently make it multiply by (\S+)$/, '该工厂的产量就翻倍。计入升级后，每购买一级的产量倍率为 $1。'],
        [/^44 Factory I levels(?: and (\S+) best Researchers)?$/, (_, best) => '工厂 I 达到 44 级' + (best ? '，研究员历史最高数达到 ' + best : '')],
        [/^Researchers milestone (\d+) \((.+)\)$/, (_, id, condition) => '达成研究员里程碑 ' + id + '（' + root.LifeI18n.translate(condition) + '）'],
        [/^purchase Research ([IVX]+)$/, '购买研究 $1'],
        [/^at least (\S+) levels of (Factory[1-6])$/, (_, amount, factory) => zh.terms[factory] + ' 至少达到 ' + amount + ' 级'],
        [/^Next (upgrade|buyable)( in another section)?: (Research [IVX]+|Factory[1-6]) — unlocks after (.+)\.$/,
            (_, kind, other, title, condition) => '下一项' + (kind === 'upgrade' ? '升级' : '购买项') + (other ? '（其他分区）' : '') + '：' + root.LifeI18n.translate(title) + '。解锁条件：' + root.LifeI18n.translate(condition)],
    );
})(typeof window === 'undefined' ? globalThis : window);
