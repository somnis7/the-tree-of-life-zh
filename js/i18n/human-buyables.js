/* The nine quotes double as buyable names. Their initials appear in formulas and on Shift. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    const quotes = {
        'I think therefore I am': '我思故我在 IttIa',
        'The greatest wealth is to live content with little': '知足是最大的财富 Tgwitlcwl',
        'Hope is a waking dream': '希望是清醒时的梦 Hiawd',
        'The unexamined life is not worth living': '未经省察的人生不值得过 Tulinwl',
        'Give me a place to stand and I will move the earth': '给我一个支点，我就能撬动地球 GmaptsaIwmte',
        'Better a diamond with a flaw than a pebble without': '有瑕之玉胜过无瑕之石 Badwaftapw',
        'There is no harm in repeating a good thing': '好事何妨再做一次 Tinhiragt',
        'Science is organized knowledge': '科学是有系统的知识 Siok',
        'Hurry up and live': '抓紧时间生活 Hual',
    };
    const achievementNames = Object.assign({}, quotes, {
        'The unexamined life in not worh living': quotes['The unexamined life is not worth living'],
        'There is no harm with repeating a good thing': quotes['There is no harm in repeating a good thing'],
    });
    // The achievement tooltips include two misspellings which the shop titles do not use.
    const achievement = new RegExp('^Get (a|[\\d,]+) (' + Object.keys(achievementNames).join('|') + ') levels?$');
    zh.rules.unshift([achievement, (_, count, title) =>
        '将「' + achievementNames[title] + '」升至 ' + (count === 'a' ? '1' : count) + ' 级']);
    Object.assign(zh.exact, quotes, {
        'log10(Thoughts)^x': 'log10(想法)^x',
        'effect base': '的效果底数',
        'cost base (softcap at 10': '的花费底数 (软上限为 10',
        'Bulk': '批量购买',
        'Bulk II': '批量购买 II',
        'Bulk all buyables and get fifty seconds of thought production': '批量购买全部项目，并获得 50 秒的想法产量。',
        'Bulk all buyables, get fifty seconds of thought production, and add 50s to time since last buyable': '批量购买全部项目，获得 50 秒的想法产量，并使距上次购买的时间增加 50 秒。',
        'Bulk all buyables, set time since last buyable to 0s and divide Humans by 1000': '批量购买全部项目，将距上次购买的时间归零，人类数量除以 1000。',
    });
    const timeUnits = { 'µs': '微秒', ms: '毫秒', s: '秒', m: '分' };
    zh.rules.unshift(
        [/^: (.+) Thoughts$/, '：$1 想法'],
        [/^: \*(.+) to Thought gain$/, '：想法产量 ×$1'],
        [/^: \*(.+) to Human gain per left\/middle column buyable$/, '：左列和中列每升一级，人类收益 ×$1'],
        [/^: Divide all buyables costs by (.+) \(min 1\)$/, '：所有人类购买项花费 ÷$1，最低为 1'],
        [/^: \+(.+) to Strange Quark coefficient and Pluripotent's base$/, '：奇夸克系数和多潜能购买项底数各 +$1'],
        [/^: \+(.+) to Strange Quark coefficient$/, '：奇夸克系数 +$1'],
        [/^: -(.+) from Mastery III and$/, '：以下三项各减 $1：精通 III 的指数底数、'],
        [/^base and Chromosome exponent \(max (\.[\d]+\/2\.6\/\.[\d]+)\)$/, '的花费底数、染色体花费指数（最多各减 $1）'],
        [/^: \+(.+) to Human gain exponent$/, '：人类收益指数 +$1'],
        [/^: -([^ ]+) from$/, '：减去 $1，作用于'],
        [/^: \+(.+) to Token II via Animal divider$/, '：通过动物获取代币 II 的除数 +$1'],
        [/^(CD|Cooldown): (.+)$/, (_, label, time) => (label === 'CD' ? '冷却时间：' : '冷却剩余：') +
            time.replace(/(\d)(µs|ms|[sm])(?=\s|$)/g, (match, digit, unit) => digit + ' ' + timeUnits[unit])],
    );
})(typeof window === 'undefined' ? globalThis : window);
