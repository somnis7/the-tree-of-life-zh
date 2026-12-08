/* Normal-mode Kidney tab. Keep the nine English buyable names recognizable in formulas. */
(function (root) {
    'use strict';
    Object.assign(root.LIFE_ZH.terms, {
        'Kidney upgrades': '肾脏升级数', 'Organ upgrades': '器官升级数',
        "I'm levels": "I'm 等级", 'gonna levels': 'gonna 等级', 'make levels': 'make 等级',
        'him levels': 'him 等级', 'an levels': 'an 等级', 'offer levels': 'offer 等级',
        'he levels': 'he 等级', "can't levels": "can't 等级",
    });
    Object.assign(root.LIFE_ZH.exact, {
        'Filtering': '正在过滤', 'Not filtering': '未过滤',
        'Costs 5% of your': '消耗量：5% × 当前',

        // The nine buttons spell a sentence from left to right. Only exact titles are bilingual.
        "I'm": "我 I'm", 'gonna': '要 gonna', 'make': '给 make',
        'him': '他 him', 'an': '一个 an', 'offer': '提议 offer',
        'he': '他 he', "can't": "无法 can't", 'refuse': '拒绝 refuse',

        'Per Kidney upgrade double Contaminant gain and unlock a buyable (up to 9)': '每项肾脏升级使污染物产量翻倍，并解锁一个购买项（最多解锁 9 个）',
        'multiplies': '作为倍率作用于', 'gain and': '产量，同时', 'gain': '产量',
        "Per Kidney upgrade I'm levels multiply": "每项肾脏升级都以 I'm 等级为倍率，提高",
        "Autobuy I'm and Token II buyables' cost exponent is .85": "自动购买 I'm；代币 II 购买项的花费指数变为 .85",
        'Autobuy gonna and if you are filtering from your left kidney then gain ^1.001 Stem Cells': '自动购买 gonna；使用左肾过滤时，干细胞产量取 1.001 次方',
        'Autobuy make and if you are filtering from your right kidney then raise base Cell gain ^(99/98)': '自动购买 make；使用右肾过滤时，细胞基础产量取 (99/98) 次方',
        'Heart III counts every Token II and bulk up to 10 Kidney buyables': '心脏 III 计入全部代币 II；每项肾脏购买项每次最多可买 10 级',
        'Double DNA gain exponent, bulk 5x Kidney buyables, and autobuy an': 'DNA 产量指数翻倍；肾脏购买项的批量购买上限变为原来的 5 倍；自动购买 an',
        'Autobuy offer and if you are filtering from your right kidney then gain ^1.001 Stem Cells': '自动购买 offer；使用右肾过滤时，干细胞产量取 1.001 次方',
        'Autobuy he, bulk 4x Kidney buyables, and unlock Lungs': '自动购买 he；肾脏购买项的批量购买上限变为原来的 4 倍；解锁肺',
        "Token II buyables' costs are rounded instead of ceiled and log10(Tissues) multiplies Air gain": '代币 II 购买项的花费从向上取整改为四舍五入；空气产量乘以 log10(组织)',
        'Base DNA gain is 2^[Token II] and you always bank air to Tertiary Bronchi': 'DNA 基础产量变为 2^[代币 II]；持续为三级支气管储存空气',
        'Token II buyable costs are floored instead of rounded and unlock 3 new layers but remove Amino Acid': '代币 II 购买项的花费从四舍五入改为向下取整；解锁 3 个新层级，同时移除氨基酸层',
        'Per Organ upgrade - 50 log10(Token II) multiplies Air gain and bulk 5x Kidney buyables': '器官升级超过 50 项后，每多一项就使空气产量乘以 log10(代币 II)；肾脏购买项的批量购买上限变为原来的 5 倍',

        // These descriptions follow underlined pieces of the individual Intestine buyable names.
        'tine effect multiplies Air gain and per Organ upgrade Energy/1e200 multiplies Contaminant gain': 'tine 的效果作为空气产量的倍率；每项器官升级使污染物产量乘以 (能量/1e200)',
        "TEStine's log10 becomes log9 and Token tetrational cost base is 8.5": 'TEStine 的对数底数从 10 变为 9；代币花费的四阶运算底数变为 8.5',
        "TEStine's log9 becomes log8 and Token tetrational cost base is 8": 'TEStine 的对数底数从 9 变为 8；代币花费的四阶运算底数变为 8',
        "'s log10 becomes log9 and Lung XIII affects Air gain": '的对数底数从 10 变为 9；肺 XIII 的效果也作用于空气产量',
        "'s log9 becomes log8 and Oligopotent base is 3^[Tertiary completions]": '的对数底数从 9 变为 8；寡能 Oligopotent 的底数变为 3^[三级挑战完成次数]',
        "tine's log9 becomes log8 and Organ base gain double exponent is .25": 'tine 的对数底数从 9 变为 8；器官基础产量公式中 log10(组织) 的指数变为 .25',
    });
    root.LIFE_ZH.rules.unshift(
        [/^You are gaining (.+) Contaminants\/s$/, '每秒获得 $1 污染物'],
        [/^: \*([^ ]+) to Contaminant gain$/, '：污染物产量 ×$1'],
        [/^(\d[\d,]*) Kidney upgrades$/, '$1 项肾脏升级']
    );
})(typeof window === 'undefined' ? globalThis : window);
