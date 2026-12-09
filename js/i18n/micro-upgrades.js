/* Micro's three buyables share the implied prefix "Micro" in their English names. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        '...waves': '微波',
        '...soft': '微软',
        '...phone': '麦克风',
        'Micrometer': '微米',
        'Microfilament': '微丝',
        'Microorganism': '微生物',
        'Micromanagement': '微观管理',
        'Microcomputer': '微型计算机',
        'Microfiber': '微纤维',
        'Micronutrient': '微量营养素',
        'Each of the first 900 achievements reduces ...waves cost double exponent by .001':
            '前 900 项成就每项使微波花费公式 2^(x^e) 中的 e 减少 0.001。',
        'Each Nucleus past 25 adds .01 to ...waves base':
            '细胞核超过 25 个后，每多一个，微波效果的底数增加 0.01。',
        // The actual cost functions for buyables 12 and 13 remove their initial multipliers here.
        'Remove ...soft and ...waves base costs': '移除微软与麦克风的基础花费。',
        'Autobuy ...waves and per upgrade ...waves levels multiply Micro gain':
            '自动购买微波。每项微观升级都使微观产量乘以微波等级。',
        'Autobuy ...phone and its cost base is 99':
            '自动购买麦克风，其花费底数变为 99。',
        'Autobuy ...soft and waves levels are brought up to multiples of 10':
            '自动购买微软，微波等级向上取整至 10 的倍数。',
        'Bulk ...waves and ...phone': '微波和麦克风可一次买到上限。',
        'log10(Tokens)^x': 'log10(累计代币数)^x',
        'log10(log10(Cells))^x': 'log10(log10(细胞数))^x',
    });
    zh.rules.unshift(
        [/^: \*(.+) to Micro gain$/, '：微观产量 ×$1'],
        [/^: (.+) Micro$/, '：$1 微观'],
    );
})(typeof window === 'undefined' ? globalThis : window);
