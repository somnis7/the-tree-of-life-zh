/* Lung challenges and normal-mode upgrades. Independent translation, somnis7. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    Object.assign(dictionary.terms, {
        'Trachea': '气管',
        'Primary Bronchi': '一级支气管',
        'Secondary Bronchi': '二级支气管',
        'Tertiary Bronchi': '三级支气管',
    });

    Object.assign(dictionary.exact, {
        'Jump to Organs': '前往器官页',
        'While in a challenge you do not gain Contaminants,': '挑战期间停止获得污染物、',
        ', or': '或',
        'Air gained in this challenge boosts Air and Contaminant gain': '本挑战储存的空气越多，空气和污染物的产量越高',
        'Air gained in this challenge boosts Air and Stem Cell gain': '本挑战储存的空气越多，空气和干细胞的产量越高',
        'Air gained in this challenge boosts Air and Cell gain': '本挑战储存的空气越多，空气和细胞的产量越高',
        'Air gained in this challenge boosts Air and Tissue gain': '本挑战储存的空气越多，空气和组织的产量越高',
        'Air gained in this challenge boosts Air and': '本挑战储存的空气越多，越能提高空气和',
        'Effect formula:': '效果公式：',
        'Effect formula: (1+x)': '效果公式：(1+x)',
        'log2(Lung upgrades)': 'log2(肺升级数)',
        'Lung upgrades': '肺升级数',
        'Note: You bank Air gained in this challenge only when completing it': '点击「完成」时，本次挑战获得的空气才会存入该挑战。',

        // A line break, colored resource, or superscript can split one description into several text nodes.
        'Per lung upgrade log10(': '每项肺升级使空气产量乘以 log10(',
        "log10(Contaiminants)) multiplies Air gain and autobuy can't": "log10(污染物))，并解锁自动购买 can't",
        'You always bank air to Larynx and autobuy refuse': '产生的空气始终计入喉挑战的储量；自动购买 refuse',
        "You always bank air to Trachea and Larynx's log10 is raised to log2(Lung upgrades)": '产生的空气始终计入气管挑战的储量；喉挑战效果公式中的 log10(x) 取 log2(肺升级数) 次方',
        "You always bank air to Primary Bronchi and Token II buyables' cost exponent is .7": '产生的空气始终计入一级支气管挑战的储量；代币 II 购买项的花费指数变为 .7',
        'You always bank air to Secondary Bronchi and per Lung upgrade log10(Air) multiplies': '产生的空气始终计入二级支气管挑战的储量；每项肺升级以 log10(空气) 为倍率提高',
        'If you have 20 seconds or less of Air production, gain 10x more Air': '空气存量低于平时 20 秒的产量时，获得 10 倍空气产量加成',
        'Per best Up Quark - 30 (min 0) triple Air gain and Tertiary Bronchi effect affects': '上夸克历史最高等级超过 30 后，每多一级，空气产量变为 3 倍；三级支气管挑战的效果也提高',
        'Token II via Stem Cell cost double exponent is (50+x/5)': '通过干细胞获取代币 II 的购买项达到 57 级后，后续花费公式 10^(10^y) 中的 y 变为 (50+x/5)',
        'and log10(Air) multiplies Organ gain': '；器官产量乘以 log10(空气)',
        'Secondary Bronchi multiplies': '二级支气管挑战的效果也提高',
        "gain and Token II buyables' cost exponent is .66": '产量；代币 II 购买项的花费指数变为 .66',
        "Unlock intestine, unlock a new layer, and Token II buyables' cost exponent is .63": '解锁肠道和一个新层级；代币 II 购买项的花费指数变为 .63',

        // Preserve the capitalization and underlining that distinguish the nine INtestine buyables.
        'Autobuy': '自动购买',
        'testine and Kidney I permanently becomes quadruple per upgrade': 'testine；肾脏 I 永久改为每项肾脏升级使污染物产量乘以 4',
        "testine's log10 becomes log9 and Intestine buyables no longer cost anything": 'testine 的 log10 改为 log9；肠道购买项不再消耗资源',
        'Each Token II past 500 doubles Energy gain and': '代币 II 总数超过 500 后，每多一个，能量产量翻倍；',
        "testine's log9 becomes log8": 'testine 的 log9 改为 log8',
        "Per upgrade (up to 100) subtract 2 from Tissue gain root but disable Tissues LI's effect on Tissue gain root": '每项器官升级使组织产量公式的根指数减 2，最多计入 100 项；组织 LI 对该根指数的效果失效',
        "testine's log8 becomes log7 and bulk 5x Kidney buyables": 'testine 的 log8 改为 log7；肾脏购买项的批量购买数变为 5 倍',
        "testine's log7 becomes log6 and Larynx's log10 exponent is Lung upgrades": 'testine 的 log7 改为 log6；喉挑战效果中 log10(x) 的指数改为肺升级数',
        "'s log8 becomes log7 and per Organ upgrade Contaminants": ' 的 log8 改为 log7；每项器官升级的加成按下式计算：污染物',
        "'s log7 becomes log6 and square he base but I'm base is Organ upgrades/4": " 的 log7 改为 log6；he 的底数取平方，I'm 的底数改为器官升级数/4",
        "tine's log9 becomes log8 and Token II buyables' cost exponent is .57": 'tine 的 log9 改为 log8；代币 II 购买项的花费指数变为 .57',
        "tine's log7 becomes log6 and Token II buyables' cost exponent is .55": 'tine 的 log7 改为 log6；代币 II 购买项的花费指数变为 .55',
        'Raise base Cell gain ^(49/48)': '细胞基础产量取 (49/48) 次方',
        "'s log9 becomes log8 but disable DNA effect": ' 的 log9 改为 log8；DNA 效果失效',
        "'s log8 becomes log7 and Token II via Stem Cell double exponent is (75+x/10)": ' 的 log8 改为 log7；通过干细胞获取代币 II 的购买项达到 250 级后，后续花费公式 10^(10^y) 中的 y 变为 (75+x/10)',
        "'s log7 becomes log6 and gain 100% of your Animals on reset per second": ' 的 log7 改为 log6；每秒获得动物重置收益的 100%',
        "'s log5 becomes log4 and square offer base": ' 的 log5 改为 log4；offer 的底数取平方',
        "'s ln becomes log2 and per this row upgrade double Animal gain": ' 的 ln 改为 log2；本行每项升级使动物产量翻倍',
        "TINE's inner log6 becomes log5, raise all Energy amount gain ^1.02, and unlock Taxonomy": 'TINE 的内层 log6 改为 log5，解锁分类学。原说明还列出肠道购买项产量取 1.02 次方；2.068 普通模式中这项加成未生效。',
        "TINE's inner log5 becomes log4 and Token II buyables' cost exponent is .51": 'TINE 的内层 log5 改为 log4；代币 II 购买项的花费指数变为 .51',
        "TINE's inner log4 becomes log3 and unlock a new row of Taxonomy": 'TINE 的内层 log4 改为 log3；解锁分类学的新一行',
        "TINE's inner log3 becomes ln and Token II buyables' cost exponent is .5": 'TINE 的内层 log3 改为 ln；代币 II 购买项的花费指数变为 .5',
    });
    dictionary.rules.unshift(
        [/^You are gaining (.+) Air\/s$/, '每秒产生 $1 空气'],
        [/^Get (.+) Air to unlock the next challenge$/, '达到 $1 空气后解锁下一项挑战'],
        [/^Total Air in this challenge: (.+)$/, '本挑战已储存的空气：$1'],
        [/^Effect: (.+)$/, '效果：$1'],
        [/^([\d,]+) Lung upgrades$/, '$1 项肺升级']
    );
})(typeof window === 'undefined' ? globalThis : window);
