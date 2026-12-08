/* Normal-mode Organ milestones 16–25 and upgrades IX–XX. */
(function (root) {
    'use strict';
    Object.assign(root.LIFE_ZH.exact, {
        'multiplies Contaminant gain.': '作为污染物产量的倍率。',
        'The number of milestones mulitiplies Air gain.': '空气产量乘以器官里程碑数量。',
        'Add a log10(x) term to Larynx effect.': '喉的效果公式新增一项 log10(x)。',
        'If you are filtering from your left Kidney then raise Cell gain ^(99/98) and Token II via Cell cost formula is 10^10^(5+x/40).': '使用左肾过滤时，细胞产量取 99/98 次方。通过细胞获取代币 II 的购买项达到 40 级后，花费变为 10^10^(5+x/40)。',
        'The number of milestones multiplies Energy gain and log10(Energy) multiplies Organ and Air gain.': '能量产量乘以器官里程碑数量。器官和空气产量均乘以 log10(能量)。',
        "Raise energy gain ^1.01 per sixth row Heart upgrade and Token II buyables' cost exponent is .6 but zero energy buyable extra amounts and you lose 5% of your extra amounts per second.": '心脏第六行每有一项升级，能量产量就取一次 1.01 次方。代币 II 购买项的花费指数变为 .6。能量购买项的额外数量清零，此后每秒损失额外数量的 5%。',

        // The game distinguishes nine intestine buyables by capitalization and underlining.
        // Each key below begins after the underlined part of the original buyable name.
        "TEStine's log8 becomes log7 and autobuy Up Quark.": 'TEStine 的对数底数从 8 降至 7，并自动购买上夸克 Up Quark。',
        "tine's log10 becomes log9, per milestone Energy": 'tine 的对数底数从 10 降至 9。每项器官里程碑都使生命点产量的膨胀指数乘以能量',
        "dilates Life Point gain and unlock a toggle for hiding the Organs subtab [doesn't affect gameplay].": '。解锁隐藏器官子页面的开关，仅影响显示。',
        "tine's log10 becomes log9, unlock a toggle for hiding the filter clickables [doesn't affect gameplay], and Token II via Cell double exponent is 7+x/150, but zero energy buyable extra amounts and you lose another 5% of your extra amounts per second.": 'tine 的对数底数从 10 降至 9。解锁隐藏过滤按钮的开关，仅影响显示。通过细胞获取代币 II 的购买项达到 110 级后，花费变为 10^10^(7+x/150)。能量购买项的额外数量清零，每秒损失率再增加 5 个百分点。',
        "tine's log8 becomes log7, unlock a toggle for hiding the air challenges [doesn't affect gameplay], and Token II buyables' cost exponent is .54.": 'tine 的对数底数从 8 降至 7。解锁隐藏空气挑战的开关，仅影响显示。代币 II 购买项的花费指数变为 .54。',

        "TEStine's log7 becomes log6 and Token II buyables' cost exponent is .58": 'TEStine 的对数底数从 7 降至 6。代币 II 购买项的花费指数变为 .58',
        "tine's log8 becomes log7 and Token II buyables' cost exponent is .56": 'tine 的对数底数从 8 降至 7。代币 II 购买项的花费指数变为 .56',
        "tine's log7 becomes log6 and per Token II gain 1.03x Organs": 'tine 的对数底数从 7 降至 6。每累计获得一枚代币 II，器官产量就乘以 1.03',
        'Unlock Animals': '解锁动物',
        'Remove the -99 in the Animal gain formula but Animal effect is based on best': '移除动物产量公式中的 −99，动物效果改用历史最高数量计算',
        "'s log4 becomes log3 and Token tetrational cost base is 7.5": ' 的对数底数从 4 降至 3。代币花费的四阶运算底数变为 7.5',
        "'s log3 becomes ln and Token tetrational cost base is 7": ' 的对数从以 3 为底改为自然对数 ln。代币花费的四阶运算底数变为 7',
        'Organ base gain double exponent is .3 and Organ gain exponent affects base Organ gain but disable Heart XXI': '器官基础产量公式中，log10(组织) 的指数变为 .3。器官产量指数也作用于基础产量，同时禁用心脏 XXI',
        "'s log5 becomes log4 and Token II buyables' cost exponent is .49 but Bottom Quark base is (1+C/1000)": ' 的对数底数从 5 降至 4。代币 II 购买项的花费指数变为 .49，但底夸克 Bottom Quark 的底数变为 (1+C/1000)',
        "tine's log5 becomes log4, Token II buyables' cost exponent is .48, and Bottom Quark only affects Energy and Air gain": 'tine 的对数底数从 5 降至 4。代币 II 购买项的花费指数变为 .48。底夸克 Bottom Quark 仅影响能量和空气产量',
        "tine's log4 becomes log3 and Token II via Cell double exponent is 9+x/500": 'tine 的对数底数从 4 降至 3。通过细胞获取代币 II 的购买项达到 365 级后，花费变为 10^10^(9+x/500)',
        "tine's log3 becomes log2, Charm Quark coefficient is .1, and add .91 from Tissue effect exponent": 'tine 的对数底数从 3 降至 2。粲夸克 Charm Quark 的系数变为 .1，组织效果指数增加 .91',
    });
})(typeof window === 'undefined' ? globalThis : window);
