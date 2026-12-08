/* Intestine tab and its nine Energy buyables. Independent translation, somnis7. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    Object.assign(dictionary.terms, {
        'Nucleuses': '细胞核', 'Animals': '动物', 'Chromosomes': '染色体', 'Species': '物种',
    });
    Object.assign(dictionary.exact, {
        'You can begin Energy production at 1e2300 Air': '累计获得 1e2300 空气后开始产生能量',
        'Base gain amount is [buyables]/10': '基础产量为 [购买项等级]/10',
        'Base gain amount is [buyables]': '基础产量为 [购买项等级]',
        'Buyable amounts (plus 1) multiply energy gain and the production': '每格的数量加 1，作为乘数提高能量产量，',
        'of buyable amounts directly above and to the left.': '并提高同列上方、同行左侧各格的产量。名称中的下划线标行，大写字母标列（依次为 IN、TES、TINE）。',
        'Amount': '数量',
        '(Charm Quark effect + 1)^x': '(粲夸克 Charm Quark 效果 + 1)^x',
        '(Up Quark effect + 1)^x': '(上夸克 Up Quark 效果 + 1)^x',
        'amount gain': '的产量',
        'amount and Organ gain': '的产量和器官产量',
        'tine amount gain': 'tine 的产量',
        'TINE amount gain': 'TINE 的产量',
        'testine amount gain': 'testine 的产量',
        'TEStine amount gain': 'TEStine 的产量',
        'tesTINE amount gain': 'tesTINE 的产量',
    });
    dictionary.rules.unshift(
        [/^You are gaining (.+) Energy\/s$/, '每秒获得 $1 能量'],
        [/^Amount gain\/s: (.+)$/, '每秒产量：$1'],
        // The remainder of the name is in a separate, underlined text node.
        // Capitalization and underline position identify a specific grid cell.
        [/^: \*([^ ]+) to(?: (IN|in|INtes|inTES|intes))?$/, '：×$1，作用于$2']
    );
})(typeof window === 'undefined' ? globalThis : window);
