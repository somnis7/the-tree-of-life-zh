// ==UserScript==
// @name         生命树续篇 · 简体中文
// @namespace    https://github.com/somnis7/the-tree-of-life-zh
// @version      2026.12.22.1
// @description  The Tree of Life — Chemistry Continued 普通模式简体中文
// @match        https://tzh391.github.io/The-Modding-Tree/next/*
// @run-at       document-end
// @grant        none
// @noframes
// @license      MIT
// ==/UserScript==
(function () {
    'use strict';
    if (window.LifeI18n) return;
/* Independent Simplified Chinese translation by somnis7. MIT licensed. */
(function (root) {
    'use strict';
    root.LIFE_ZH = {
        exactHTML: Object.create(null),
        exact: {
            'The Tree of Life': '生命树 · The Tree of Life',
            'Save': '保存', 'Import': '导入', 'Export': '导出',
            'Export to clipboard': '导出到剪贴板', 'HARD RESET': '清空进度',
            'Show your saves': '管理存档', 'Save Exported!': '存档已复制！',
            'Settings': '设置', 'Options': '设置', 'Achievements': '成就',
            'Statistics': '统计', 'Changelog': '更新日志', 'Hotkeys': '快捷键',
            'Info': '说明', 'Upgrades': '升级', 'Buyables': '购买项',
            'Milestones': '里程碑', 'Challenges': '挑战', 'All': '全部',
            'Selection': '选择', 'Start': '起始', 'Middle': '中期', 'End': '后期',
            'Stem': '干细胞', 'Effects': '效果', 'Formulas': '公式',
            'Formula': '公式', 'Cost': '花费', 'Requires': '需要',
            'Levels': '等级', 'Level': '等级', 'Effect': '效果',
            'Effect formula': '效果公式', 'Cost formula': '花费公式',
            'Life': '生命', 'Hydrogen': '氢', 'Carbon': '碳', 'Oxygen': '氧',
            'Primary': '初级挑战 Primary', 'Secondary': '次级挑战 Secondary',
            'Tertiary': '三级挑战 Tertiary',
            'Omnipotent': '万能 Omnipotent', 'Totipotent': '全能 Totipotent',
            'Pluripotent': '多潜能 Pluripotent', 'Multipotent': '多能 Multipotent',
            'Oligopotent': '寡能 Oligopotent',
            'Sinusoidal (Mu)': '正弦波 Sinusoidal（Mu）',
            'Squeeze (Mu)': '挤压 Squeeze（Mu）',
            'Squeeze': '挤压 Squeeze', 'Sinusoidal': '正弦波 Sinusoidal',
            'Prime': '质数 Prime', 'Even': '偶数 Even', 'Odd': '奇数 Odd',
            'Mu': 'Mu（μ）', 'Lambda': 'Lambda（λ）',
            'Kappa': 'Kappa（κ）', 'Iota': 'Iota（ι）',
            'UP QUARK': '上夸克 Up Quark', 'DOWN QUARK': '下夸克 Down Quark',
            'CHARM QUARK': '粲夸克 Charm Quark', 'STRANGE QUARK': '奇夸克 Strange Quark',
            'TOP QUARK': '顶夸克 Top Quark', 'BOTTOM QUARK': '底夸克 Bottom Quark',
            'Token II via Token': '通过代币获取代币 II',
            'Token II via Stem Cell': '通过干细胞获取代币 II',
            'Token II via Cell': '通过细胞获取代币 II',
            'Sell Token II buyables': '退还代币 II 购买项',
            'Sacrifice': '献祭', 'Nullify': '结束小游戏',
            'Shift to see details': '按住 Shift 查看详情',
            'Shift to see details!': '按住 Shift 查看详情！',
            'You are not in a minigame right now': '当前没有进入小游戏',
            'Play Again': '重新开始', 'Keep Going': '继续游玩',
            'ON': '开启', 'OFF': '关闭', 'On': '开启', 'Off': '关闭',
            'Yes': '是', 'No': '否', 'Down': '按下', 'Up': '松开',
            'Paused': '已暂停', 'Running': '运行中',
            'HIDDEN': '隐藏', 'SHOWN': '显示', 'ALWAYS': '始终', 'AUTO': '自动',
            'default': '默认', 'Default': '默认',
            'ALL (recommended)': '全部（推荐）',
            'LAST, AUTO, INCOMPLETE': '最新、自动化和未完成',
            'AUTOMATION, INCOMPLETE': '自动化和未完成',
            'INCOMPLETE': '未完成', 'NONE': '不显示',
            'Enter hard mode': '进入困难模式', 'In hard mode': '已处于困难模式',
            'Enter extreme mode': '进入极限模式', 'In extreme mode': '已处于极限模式',
            'Enter easy mode': '进入简单模式', 'In easy mode': '已处于简单模式',
            'Hard mode': '困难模式', 'Easy mode': '简单模式', 'Extreme mode': '极限模式',
            'You are in extreme mode': '当前为极限模式',
            'THE GAME IS PAUSED': '游戏已暂停',
            'Force toggle shift': '切换 Shift 按下状态',
            'Force toggle control': '切换 Ctrl 按下状态',
            'Toggle Undulating Colors': '切换动态色彩',
            'Toggle Arrow Hotkeys': '切换方向键快捷键',
            'Toggle space bar pausing': '切换空格键暂停功能',
            'Toggle pause': '暂停／继续', 'Show built in saves': '显示内置存档',
            'Make your settings the same as the dev': '使用开发者的设置',
            'Re-show endgame screen': '再次显示通关画面',
            'Acknowledgements': '致谢', 'Built-in saves': '内置存档',
            'Warning: Scrolling past here may contain spoilers.': '注意：以下内容可能包含剧透。',
            'All bulk buying is done by default': '默认启用所有批量购买',
            'Most passive gains are 4x less and various other smaller nerfs': '大部分被动产量降为四分之一，并有其他小幅削弱',
            'Gain 2x of all prestige currencies, and 4x of all passive gain currencies': '所有重置资源获取量翻倍，所有被动获取资源的产量变为四倍',
            'Gain 2x resets at once and pre-Phosphorus resource gain ^1.001': '每次获得双倍重置次数，磷之前的资源产量取 1.001 次方',
            'Gain of all currencies is raised ^.75 (after everything except dilation).': '所有资源的产量取 0.75 次方（在除膨胀外的所有运算之后结算）。',
            'In exchange, unlock a new layer, Science!': '作为补偿，解锁新的层级：科学！',
            'For protein, boosts from things other than mRNA and tRNA are ^.75': '对蛋白质而言，除 mRNA 和 tRNA 外的加成均取 0.75 次方',
            'Please check the Discord to see if there are new content updates!': '可前往 Discord 查看是否有新的内容更新。',
            'The Modding Tree Discord': 'The Modding Tree Discord 社区',
            'Main Prestige Tree server': 'Prestige Tree 主社区',
            'Loading... (If this takes too long it means there was a serious error!)←': '正在加载……（若长时间停留在此，可能发生了错误。）←',
            'Are you sure you want to do this? You will lose all your progress!': '确定清空所有游戏进度吗？此操作无法撤销！',
            'Paste your save here': '请粘贴存档：', 'Enter save name: ': '请输入存档名称：',
            'This save appears to be for a different mod! Are you sure you want to import?': '这份存档似乎来自其他游戏，确定要导入吗？',
            'That name is taken already, sorry!': '这个存档名称已被使用。',
            'This name is too long!': '存档名称过长。',
            "Sorry, that name is used in the game's data, so you can't use it personally or it will cause terrible glitches!": '该名称被游戏内部数据占用，请换一个名称。',
        },
        // Longest terms are matched first. Boundaries prevent changing formula identifiers.
        terms: {
            'Lives': '生命', 'Life': '生命',
            'Stem Cells': '干细胞', 'Stem Cell': '干细胞',
            'Life Points': '生命点', 'Life Point': '生命点',
            'Tokens II': '代币 II', 'Token II': '代币 II',
            'Tokens': '代币', 'Token': '代币',
            'Cells': '细胞', 'Cell': '细胞', 'Tissues': '组织', 'Tissue': '组织',
            'Organs': '器官', 'Organ': '器官',
            'Amino Acids': '氨基酸', 'Amino Acid': '氨基酸',
            'Proteins': '蛋白质', 'Protein': '蛋白质',
            'Hydrogen': '氢', 'Carbon': '碳', 'Oxygen': '氧', 'Nitrogen': '氮',
            'Phosphorus': '磷', 'Deuterium': '氘',
            'Omnipotent': '万能 Omnipotent', 'Totipotent': '全能 Totipotent',
            'Pluripotent': '多潜能 Pluripotent', 'Multipotent': '多能 Multipotent',
            'Oligopotent': '寡能 Oligopotent',
            'Up Quark': '上夸克 Up Quark', 'Down Quark': '下夸克 Down Quark',
            'Charm Quark': '粲夸克 Charm Quark', 'Strange Quark': '奇夸克 Strange Quark',
            'Top Quark': '顶夸克 Top Quark', 'Bottom Quark': '底夸克 Bottom Quark',
        },
        // Rules must match a whole text node. Captured values stay unchanged.
        rules: [
            [/^You have\s*$/, '你拥有 '],
            [/^Autosave:\s*(.*)$/, '自动保存：$1'],
            [/^Offline Prod:\s*(.*)$/, '离线生产：$1'],
            [/^Theme:\s*(.*)$/, '主题：$1'],
            [/^Show Milestones:\s*(.*)$/, '里程碑显示：$1'],
            [/^High-Quality Tree:\s*(.*)$/, '高质量树形绘制：$1'],
            [/^Completed Challenges:\s*(.*)$/, '已完成的挑战：$1'],
            [/^Single-Tab Mode:\s*(.*)$/, '单页模式：$1'],
            [/^Shift-Click to Toggle Tooltips:\s*(.*)$/, 'Shift＋单击切换提示：$1'],
            [/^Popups are:\s*(.*)$/, '弹出提示：$1'],
            [/^Time Played:\s*(.*)$/, '游玩时间：$1'],
            [/^Last save was:\s*(.*?) ago\.(.*)$/, '距上次保存：$1。$2'],
            [/^Currently you are gaining\s*(.*)$/, '当前产量：$1'],
            [/^: \*([^ ]+) to (Stem Cell|Cell|Tissue|Mu|Lambda|Kappa|Iota|DNA|Protein) gain$/, '：×$1（$2产量）'],
            [/^(\d[\d,]*) Achievements$/, '$1 项成就'],
            [/^Currently:\s*(.*)$/, '当前：$1'],
            [/^Reward:\s*(.*)$/, '奖励：$1'],
            [/^Requires:\s*(.*)$/, '需要：$1'],
            [/^Cost:\s*(.*)$/, '花费：$1'],
            [/^Goal:\s*(.*)$/, '目标：$1'],
            [/^Next:\s*(.*)$/, '下一项：$1'],
            [/^Total points:\s*(.*)$/, '累计点数：$1'],
            [/^Time left:\s*(.*)$/, '剩余时间：$1'],
            [/^Completion count:\s*(.*)$/, '完成次数：$1'],
            [/^Shift to see details\s*$/, '按住 Shift 查看详情'],
            [/^Reset for\s*$/, '重置获得 '],
            [/^You can reset for\s+(.*)$/, '重置可获得 $1'],
            [/^You have done\s*$/, '已完成 '],
            [/^You have done\s+(.*)$/, '已完成 $1'],
            [/^You have sacrificed\s+(.*)$/, '累计献祭：$1'],
            [/^Sacrifice 10% of your cells$/, '献祭当前细胞的 10%'],
            [/^Currently you have sacrificed\s+(.*)$/, '累计已献祭 $1'],
            [/^You have a total of\s+(.*) Token II's$/, '你总共拥有 $1 代币 II'],
            [/^Are you sure you wish to delete your save named (.*)\?$/, '确定删除名为 $1 的存档吗？'],
            [/^Are you sure you want to import the '(.*)' save\?$/, '确定导入“$1”存档吗？'],
        ],
    };
})(typeof window === 'undefined' ? globalThis : window);

/* Cells, stem cells, tissues, and Token II. Independent translation, somnis7. */
(function (root) {
    'use strict';
    Object.assign(root.LIFE_ZH.exact, {
        'Start': '开始', 'Finish': '完成', 'Exit Early': '提前退出',
        'Start challenge': '开始挑战', 'Exit challenge': '退出挑战',
        'Finish challenge': '完成挑战', 'Completed': '已完成',
        'Start Challenge': '开始挑战', 'Exit Challenge': '退出挑战',
        'Finish Challenge': '完成挑战', 'Challenge Completed': '挑战已完成',
        'Achievement Gotten!': '获得成就！', 'Milestone Gotten!': '达成里程碑！',
        'Currently based on:': '当前计算依据：',
        'You have': '你拥有', 'You have a total of': '累计拥有',
        'Toggles:': '开关：', 'Others:': '其他：', 'Time Played:': '游玩时间：',
        'Reward:': '奖励：', 'Currently:': '当前：', 'Next:': '下一项：',
        'Cost:': '花费：', 'Requires:': '需要：', 'Goal:': '目标：',
        'Made by': '原作者：', 'Keep Going': '继续游玩',
        'Gain 3x DNA resets, bulk 50x Life buyables, keep all prior autobuyer content, and per Cell reset (max 10) dilate Life Point gain ^1.02': 'DNA 重置次数变为 3 倍，生命购买项的批量变为 50 倍，保留此前所有自动购买内容；每次细胞重置对生命点产量施加 ^1.02 膨胀，最多计算 10 次',
        'Add .3 to all Iota bases, add .1 to Kappa bar exponent, and per second 1% of your cells are sacrificed without cost': '所有 Iota 底数增加 .3，Kappa 进度条指数增加 .1；每秒免费计入当前细胞数量 1% 的献祭量',
        'Unlock stem cells and add .1 to Kappa bar exponent': '解锁干细胞，Kappa 进度条指数增加 .1',
        "Each totipotent adds 1 to DNA effect exponent and N → ΔP's base cost is e1,000,000,000": '每级全能 Totipotent 使 DNA 效果指数增加 1；N → ΔP 的初始花费变为 e1,000,000,000',
        'but remove N → ΔN': '，但移除 N → ΔN',
        'Per upgrade multiply Stem Cell and Cell gain by log8(Secondary completions)': '每项升级都使干细胞和细胞产量乘以 log8(Secondary 完成次数)',
        'Omnipotent cost base is 9.8 and upgrades squared multiply Stem Cell gain': '万能 Omnipotent 的花费底数变为 9.8；干细胞产量乘以升级数量的平方',
        'Omnipotent cost base is 9.7 but nullify Quadratic': '万能 Omnipotent 的花费底数变为 9.7，但二次函数失效',
        'Omnipotent cost base is 9.6 and upgrades multiply Stem Cell gain': '万能 Omnipotent 的花费底数变为 9.6；干细胞产量乘以升级数量',
        'Omnipotent cost base is 9.5, upgrades multiply Stem Cell gain, and Cells resets nothing but nullify Linear': '万能 Omnipotent 的花费底数变为 9.5；干细胞产量乘以升级数量；细胞重置不再清除任何内容，但线性函数失效',
        "Omnipotent cost base is 9.42 and crRNA's base is sqrt(Cells) but nullify Logarithmic": '万能 Omnipotent 的花费底数变为 9.42，crRNA 底数变为 sqrt(细胞)，但对数函数失效',
        "Omnipotent cost base is 9.34 and β → ∂β's base is Kappa but nullify Constant": '万能 Omnipotent 的花费底数变为 9.34，β → ∂β 底数变为 Kappa，但常数失效',
        'Omnipotent cost base is 9 and unlock Tokens II but remove most token content': '万能 Omnipotent 的花费底数变为 9；解锁代币 II，但移除大部分普通代币内容',
        'Per Token II dilate Life Point gain ^13': '每点代币 II 对生命点产量施加 ^13 膨胀',
        'Tissues effect base is Tissues but Token II multiplies Tissue gain': '组织效果的底数变为组织数量；组织产量乘以代币 II 数量',
        'Unlock two new Token II buyables and per upgrade you have one less token for prestige purposes': '解锁两项代币 II 购买项；计算代币重置需求时，每项升级使有效代币数量减少 1',
        'Per upgrade per Tissue upgrade Primary is 1.91x easier and Secondary is 100x easier': '每项细胞升级与每项组织升级的组合，使 Primary 目标除以 1.91、Secondary 目标除以 100',
        "Token II via Cell's divider is doubled and per Token II log10(Cells) multiply Stem Cell gain": '通过细胞获取代币 II 的除数翻倍；每点代币 II 使干细胞产量乘以 log10(细胞)',
        'Per upgrade add .008 to Tissue effect exponent': '每项升级使组织效果指数增加 .008',
        'log10(Lives)* log10(Amino Acid) multiplies Stem Cell and Cell gain': '干细胞和细胞产量乘以 log10(生命) × log10(氨基酸)',
        "Remove Cell milestone 53's -44 and unlock End": '移除细胞里程碑 53 公式中的 −44，并解锁组织的后期页面',
        "Raise the coefficient in Down Quark's base to Token II - 20 and per upgrade dilate Life Point gain ^1.1": '下夸克 Down Quark 底数中的系数取“代币 II − 20”次方；每项升级对生命点产量施加 ^1.1 膨胀',
        'Unlock Tertiary': '解锁三级挑战 Tertiary',
        'rRNA base is Tokens': 'rRNA 底数变为代币',
        'and snRNA base is log10(log10(Points))': '，snRNA 底数变为 log10(log10(生命点))',
        'C74 Gems effect is 1.04 and per upgrade add .022 to Omnipotent base, but remove Life buyables': 'C74 宝石效果变为 1.04；每项升级使万能 Omnipotent 底数增加 .022，但移除生命购买项',
        'Bottom Quark is based on best': '底夸克 Bottom Quark 的效果改用历史最高值',
        'log10(10+total Mu) multiplies Mu and Cell gain': 'Mu 和细胞产量乘以 log10(10＋累计 Mu)',
        'Total resource ^.1 multiplies the resource to the left maxed at 1e50': '左侧资源的产量乘以累计本资源的 .1 次方，倍率上限为 1e50',
        'Unlock squeeze which is kept on reset, and per upgrade total Mu multiplies DNA gain': '解锁重置后保留的挤压 Squeeze；每项升级使 DNA 产量乘以累计 Mu',
        'Double the linear component of Sinusoidal and Squeeze levels multiply Stem Cell gain': '正弦波 Sinusoidal 的线性部分翻倍；干细胞产量乘以挤压 Squeeze 等级',
        'Sinusoidal exponent is not square rooted and shRNA base is Mu': '正弦波 Sinusoidal 指数不再开平方；shRNA 底数变为 Mu',
        'log10(10+total Lambda) multiplies Lambda and Cell gain': 'Lambda 和细胞产量乘以 log10(10＋累计 Lambda)',
        'log100(total Lambda) multiplies Mu, Iota, and Kappa gain': 'Mu、Iota 和 Kappa 产量乘以 log100(累计 Lambda)',
        'Multiply Lambda I and Lambda II effect by the number of upgrades and you bulk buy Iota buyables': 'Lambda I 和 Lambda II 效果乘以升级数量；启用 Iota 购买项的批量购买',
        'Unlock another Stem Cell buyable, and per upgrade multiply Stem Cell gain by 1+upgrades/100': '解锁另一项干细胞购买项；每项升级使干细胞产量乘以“1＋升级数量/100”',
        "log10(Lambda) multiplies Near-ultraviolet base, and Life buyables exponents are 2 but α → ∂𝛾, β → ∂𝛾 and 𝛾 → ∂𝛾's bases are 1": '近紫外线底数乘以 log10(Lambda)，生命购买项的指数变为 2，但 α → ∂𝛾、β → ∂𝛾 和 𝛾 → ∂𝛾 的底数变为 1',
        'log10(10+total Kappa) multiplies Kappa and Cell gain': 'Kappa 和细胞产量乘以 log10(10＋累计 Kappa)',
        '1+Kappa': '1＋Kappa',
        'multiplies Kappa gain and the bar changes twice as fast': '乘以 Kappa 产量；进度条变化速度翻倍',
        'Cells multiply Kappa gain and the bar changes twice as fast': 'Kappa 产量乘以细胞数量；进度条变化速度翻倍',
        'log10(log10(Protein)) multiplies Stem Cell gain and Kappa gain per upgrade': '每项升级使干细胞和 Kappa 产量乘以 log10(log10(蛋白质))',
        'Tokens exponentiates Infrared base and dilate Life Point gain': '红外线底数取代币数量次方，并以代币数量对生命点产量施加膨胀',
        'log10(10+total Iota) multiplies Iota and Cell gain': 'Iota 和细胞产量乘以 log10(10＋累计 Iota)',
        'log10(log10(total Iota)) multiplies Kappa, Mu, and Lambda gain per upgrade': '每项升级使 Kappa、Mu 和 Lambda 产量乘以 log10(log10(累计 Iota))',
        'Once per tick autobuy all three buyables and Life buyables are free': '每个游戏刻自动购买一次全部三项购买项；生命购买项不再消耗资源',
        'Prime is always activated, Prime levels are no longer reset, and log10(Prime levels) multiply Stem Cell gain': '质数 Prime 始终生效且等级不再重置；干细胞产量乘以 log10(Prime 等级)',
        'Unlock Tissues and Odd is always activated': '解锁组织；奇数 Odd 始终生效',
        'Per reset keep a DNA milestone, always start with 500 of each Life buyable, and permanently get DNA milestone 15.': '每次重置多保留一个 DNA 里程碑；各生命购买项的初始等级始终为 500，并永久获得 DNA 里程碑 15。',
        'Per reset permanently keep another gem and keep Life reset times.': '每次重置永久多保留一颗宝石，并保留生命重置次数。',
        "Per reset keep a DNA reset and Anti-Upsilon's log10 becomes log7.": '每次重置多保留一次 DNA 重置次数；反 Upsilon 的 log10 改为 log7。',
        "You can bulk 10x more N → Δµ and Anti-Upsilon's log7 becomes log5.": 'N → Δµ 的购买批量变为 10 倍；反 Upsilon 的 log7 改为 log5。',
        "Per reset keep a DNA upgrade and Anti-Upsilon's log5 becomes ln.": '每次重置多保留一项 DNA 升级；反 Upsilon 的 log5 改为 ln。',
        "Per milestone (up to 10) add .0001 to tRNA's base.": '每个里程碑使 tRNA 底数增加 .0001，最多计算 10 个。',
        "Anti-Upsilon's ln becomes log2 and Anti-Minigame's log10 becomes log2.": '反 Upsilon 的 ln 改为 log2；反小游戏的 log10 改为 log2。',
        'Unlock another Anti- challenge.': '解锁新的反挑战。',
        'Gain 10% of your Cells on reset per second.': '每秒获得当前细胞重置收益的 10%。',
        'Total kappa multiplies Amino Acid gain.': '氨基酸产量乘以累计 Kappa。',
        'Each upgrade adds 1 to Cell effect exponent.': '每项升级使细胞效果指数增加 1。',
        'Automatically bulk buy Sinusoidal, Sinusoidal is free, and the number of milestones multiplies Stem Cell gain.': '自动批量购买正弦波 Sinusoidal，且不再消耗资源；干细胞产量乘以里程碑数量。',
        'Sinusoidal effect is x^sqrt(milestones) but remove the first two rows of µ buyables.': '正弦波 Sinusoidal 效果变为 x^sqrt(里程碑数量)，但移除前两行 µ 购买项。',
        'Unlock Stem Cell challenges, gain a free Cell reset per second, and square base Cell gain but you can only have 100% of your cells upon reset and you can no longer Cell reset.': '解锁干细胞挑战；每秒免费增加一次细胞重置次数，基础细胞产量取平方；当前细胞上限为重置收益的 100%，且不能再手动进行细胞重置。',
        'If you are not in a Cell challenge after 1 second you gain .01% of your best Stem Cells.': '不在细胞挑战中且经过 1 秒后，干细胞可恢复至历史最高数量的 .01%。',
        'Per milestone multiply Stem Cell and Cell gain by 1 + milestones/100.': '每个里程碑使干细胞和细胞产量乘以“1＋里程碑数量/100”。',
        'The square root of the number of upgrades multiplies Stem Cell gain.': '干细胞产量乘以升级数量的平方根。',
        'The square root of the number of Omnipotent levels adds to rRNA base and DNA gain exponent.': 'rRNA 底数和 DNA 产量指数增加万能 Omnipotent 等级的平方根。',
        "siRNA's base is Stem Cells and ncRNA's base is Cells.": 'siRNA 底数变为干细胞数量，ncRNA 底数变为细胞数量。',
        "Remove Omnipotent's base cost and Cells gain exponent is 1/500.": '移除万能 Omnipotent 的初始花费；细胞产量指数变为 1/500。',
        'Reward: Unlock M': '奖励：解锁 M',
        ', Mu is always active, and permanently keep µ and Phosphorus content.': '；Mu 始终生效，并永久保留 µ 和磷的内容。',
        'Omnipotent levels + 1 multiply Mu and Stem Cell gain.': 'Mu 和干细胞产量乘以“万能 Omnipotent 等级＋1”。',
        'log10(Best Mu) multiplies Stem Cell gain.': '干细胞产量乘以 log10(Mu 历史最高值)。',
        'Visible affects Stem Cell gain but its base is 1.11.': '可见光影响干细胞产量，但底数变为 1.11。',
        "Infrared affects shRNA's base and per milestone you have one less token for prestige purposes.": '红外线影响 shRNA 底数；计算代币重置需求时，每个里程碑使有效代币数量减少 1。',
        'Tokens multiply Stem Cell gain and per milestone add .002 to Visible base.': '干细胞产量乘以代币数量；每个里程碑使可见光底数增加 .002。',
        "Remove Totipotent's base cost and bulk buy 20x Life buyables.": '移除全能 Totipotent 的初始花费；生命购买项的购买批量变为 20 倍。',
        'Totipotent cost base is 1e9 and bulk buy 20x Life buyables.': '全能 Totipotent 的花费底数变为 1e9；生命购买项的购买批量变为 20 倍。',
        "miRNA base is µ, Omnipotent doesn't cost anything, and once per tick buy Omnipotent.": 'miRNA 底数变为 µ；万能 Omnipotent 不再消耗资源，并在每个游戏刻自动购买一次。',
        'Life buyable exponents are 2.3 and bulk buy 1000x but Constant base is 2 and nullify prior boosts to it.': '生命购买项的指数变为 2.3，购买批量变为 1000 倍；但常数底数变为 2，且此前对它的加成失效。',
        'Logarithmic affects crRNA and DNA gain base is log10(Amino Acid).': '对数函数影响 crRNA；DNA 产量底数变为 log10(氨基酸)。',
        'log10(Lambda) multiplies Stem Cell gain and Lambda is always active.': '干细胞产量乘以 log10(Lambda)；Lambda 始终生效。',
        'log10(log10(β → ∂𝛾)-7) adds to Omnipotent base.': '万能 Omnipotent 底数增加 log10(log10(β → ∂𝛾)−7)。',
        '𝛾 → ∂α, 𝛾 → ∂β, and 𝛾 → ∂𝛾 cost bases are 2.': '𝛾 → ∂α、𝛾 → ∂β 和 𝛾 → ∂𝛾 的花费底数变为 2。',
        'Omnipotent multiplies rRNA base instead of adding its square root and α → ∂β base is best Lambda.': '万能 Omnipotent 改为乘以 rRNA 底数，取代原先增加等级平方根的效果；α → ∂β 底数变为 Lambda 历史最高值。',
        'β → ∂α base is 2^tokens and tetrational token costs scale 20x slower.': 'β → ∂α 底数变为 2^代币数量；代币花费的四阶运算增长速度降为 1/20。',
        "Kappa is always active, tokens multiply 𝛾 → ∂𝛾's exponential divider, and you can bulk buy Omnipotent.": 'Kappa 始终生效；𝛾 → ∂𝛾 的指数除数乘以代币数量；启用万能 Omnipotent 的批量购买。',
        'Iota is always active and instead based on total time played and log10(DNA) multiplies Stem Cell gain.': 'Iota 始终生效，改用累计游玩时间计算；干细胞产量乘以 log10(DNA)。',
        "𝛾 → ∂β's base is Near-ultraviolet and log10(µ) multiplies Stem Cell gain.": '𝛾 → ∂β 底数变为近紫外线；干细胞产量乘以 log10(µ)。',
        'Best Cells^.02 multiplies Stem Cell gain and best Stem Cells^.01 multiplies Cell gain.': '干细胞产量乘以历史最高细胞数量的 .02 次方；细胞产量乘以历史最高干细胞数量的 .01 次方。',
        "Totipotent's log10 becomes log6 and Radio Wave levels multiply Stem Cell gain.": '全能 Totipotent 的 log10 改为 log6；干细胞产量乘以无线电波等级。',
        "Totipotent's log6 becomes log4.": '全能 Totipotent 的 log6 改为 log4。',
        "Totipotent's log4 becomes ln.": '全能 Totipotent 的 log4 改为 ln。',
        "Totipotent's ln becomes log2.": '全能 Totipotent 的 ln 改为 log2。',
        "Totipotent's cost base is 5e8.": '全能 Totipotent 的花费底数变为 5e8。',
        "Totipotent's cost base is 3e8.": '全能 Totipotent 的花费底数变为 3e8。',
        "Totipotent's cost base is 1e8.": '全能 Totipotent 的花费底数变为 1e8。',
        'Autobuy Squeeze, you can buy max Totipotent, Protein and Iota buyables are free, and constant base is doubled per milestone.': '自动购买挤压 Squeeze；全能 Totipotent 可购买至上限；蛋白质和 Iota 购买项不再消耗资源；每个里程碑使常数底数翻倍。',
        'Reward: Secondary base is (1+x)': '奖励：Secondary 奖励底数变为 (1+x)',
        'as opposed to 1+x': '，取代原先的 1+x',
        'but nullify µ III.': '，但 µ III 失效。',
        'Reward: Double-exponential affects Omnipotent base and token cost formula is': '奖励：双指数函数影响万能 Omnipotent 底数；代币花费公式变为',
        'Double-exponential formula is x/500 and token tetrational scaling is 3x slower.': '双指数函数公式变为 x/500；代币的四阶运算增长速度降为 1/3。',
        'Add .0001 to tRNA base and per Cell challenge completion add .015 to Visible base.': 'tRNA 底数增加 .0001；每次细胞挑战完成使可见光底数增加 .015。',
        'Reward: Add .0001 to tRNA base and per milestones - 44': '奖励：tRNA 底数增加 .0001；每有“里程碑数量 − 44”中的一项，',
        'log10(log10(Protein)) multiplies Stem Cell gain.': '干细胞产量乘以 log10(log10(蛋白质))。',
        "Add .0001 to tRNA base, token exponent is .39, per Secondary completion it's goal is 1000x less, rRNA base is log10(Lives) and 𝛾 → ∂α's base is Lambda.": 'tRNA 底数增加 .0001，代币花费指数变为 .39；每次 Secondary 完成使其目标除以 1000；rRNA 底数变为 log10(生命)，𝛾 → ∂α 底数变为 Lambda。',
        "Add .0001 to tRNA base, token exponent is .38, Life buyable exponents are 2.2, and per challenge completion Secondary's goal is 10x less.": 'tRNA 底数增加 .0001，代币花费指数变为 .38，生命购买项的指数变为 2.2；每次挑战完成使 Secondary 目标除以 10。',
        'Add .0001 to tRNA base, token exponent is .37, and per challenge per milestone dilate Life Point gain ^1.001.': 'tRNA 底数增加 .0001，代币花费指数变为 .37；每次挑战完成与每个里程碑的组合，对生命点产量施加 ^1.001 膨胀。',
        'Add .0001 to tRNA base, token exponent is .36, and bulk unlimited µ buyables.': 'tRNA 底数增加 .0001，代币花费指数变为 .36；µ 购买项可批量购买至上限。',
        'Add .0001 to tRNA base, token exponent is .35, and unlock an Anti- challenge.': 'tRNA 底数增加 .0001，代币花费指数变为 .35，并解锁新的反挑战。',
        'Buy max Life buyables, token exponent is .34, and the number of challenge completions squared multiplies Stem Cell gain.': '生命购买项可购买至上限，代币花费指数变为 .34；干细胞产量乘以挑战完成次数的平方。',
        'Double Primary base.': 'Primary 奖励底数翻倍。',
        'Token exponent is .33 and primary base is 45.': '代币花费指数变为 .33；Primary 奖励底数变为 45。',
        'Token exponent is .32 and primary base is 63.': '代币花费指数变为 .32；Primary 奖励底数变为 63。',
        'Multiply Stem Cell gain per Cell challenge completion': '每次细胞挑战完成，都会给干细胞产量提供一份乘数加成',
        'Multiply Cell gain per Cell challenge completion': '每次细胞挑战完成，都会给细胞产量提供一份乘数加成',
        'To see all rewards go to the info tab': '全部奖励请查看“说明”页面',
        'Disable the first Stem Cell buyable': '禁用第一项干细胞购买项',
        'Per Cell upgrade log10(log10(Points)) multiplies DNA gain': '每项细胞升级使 DNA 产量乘以 log10(log10(生命点))',
        'Per completion log10(9+log10(10+Best Tissues)) multiplies Tissue gain': '每次完成使组织产量乘以 log10(9＋log10(10＋历史最高组织))',
        'Unlock Heart and another Cell buyable': '解锁心脏和另一项细胞购买项',
        "Tokens II buyables' cost is ceil(x": '代币 II 购买项的花费变为 ceil(x',
        'All minigame gain ^1.01': '所有小游戏产量取 1.01 次方',
        'Gain 100x Mu and bulk Squeeze': 'Mu 产量变为 100 倍，并启用挤压 Squeeze 的批量购买',
        'Gain 100x Lambda': 'Lambda 产量变为 100 倍',
        'Gain 100x Kappa': 'Kappa 产量变为 100 倍',
        'Gain 100x Iota and Even is always active': 'Iota 产量变为 100 倍；偶数 Even 始终生效',
        'Add 2 to base Tissue effect': '组织效果的底数增加 2',
        'Double Tissues in base Tissue effect': '组织效果底数中的组织数量翻倍',
        'Add .5 to Tissue effect exponent': '组织效果指数增加 .5',
        'Add .06 to Tissue effect exponent per upgrade': '每项升级使组织效果指数增加 .06',
        'Per upgrade Tissues effect exponentiates Phosphorus gain': '每项升级使磷产量以组织效果为指数取幂',
        'Gain 3x Stem Cells': '干细胞产量变为 3 倍',
        'Gain 10x Stem Cells in challenges': '挑战中的干细胞产量变为 10 倍',
        'cbrt(log10(10+Cells)) multiplies Stem Cell gain': '干细胞产量乘以 cbrt(log10(10＋细胞))',
        'Stem Cell gain ^1.001': '干细胞产量取 1.001 次方',
        'Keep a Cell milestone per Tissue reset': '每次组织重置多保留一个细胞里程碑',
        'Keep a Cell upgrade per Tissue upgrade': '每项组织升级多保留一项细胞升级',
        'Keep three Cell milestones per Tissue upgrade in this column': '本列每项组织升级多保留三个细胞里程碑',
        'Keep a Cell reset per Tissue reset': '每次组织重置多保留一次细胞重置次数',
        'Keep a Cell challenge per Tissue reset (primary first)': '每次组织重置多保留一次细胞挑战完成次数，优先保留 Primary',
        'Unlock an Anti-challenge with a free goal': '解锁一个可免费完成的反挑战',
        'Multiply Cell gain exponent by 100/99': '细胞产量指数乘以 100/99',
        'Subtract .01 from µ gain exponent': 'µ 产量指数减少 .01',
        'Subtract .1 from Life buyables cost exponent': '生命购买项的花费指数减少 .1',
        'Stem Cell challenges are 1,000,000x easier': '干细胞挑战的目标除以 1,000,000',
        'Cells multiply Lambda and Kappa gain and add .011 to Logarithmic base but disable and remove all coin upgrades': 'Lambda 和 Kappa 产量乘以细胞数量，对数函数底数增加 .011；但禁用并移除所有硬币升级',
        'Visible affects Cells and Primary base is 105': '可见光影响细胞产量；Primary 奖励底数变为 105',
        'Tissue effect additionally affects Stem cell after Secondary nerf': '组织效果额外影响经过 Secondary 削弱后的干细胞产量',
        'Tissue effect is based on 100*max(best ever on reset, current on reset)': '组织效果改用“100 × max(历史最高重置收益，当前重置收益)”计算',
        'Token cost exponent is .3 and Primary base is 140': '代币花费指数变为 .3；Primary 奖励底数变为 140',
        'Tissue initial gain formula is (Cells)^(gain exponent) and Tissues IX becomes .1 per': '组织初始产量公式变为“细胞^产量指数”；组织升级 IX 的每项加成变为 .1',
        'Per upgrade (up to 50) subtract 20 from the gain exponent divider and unlock Pluripotent': '每项升级使产量指数的分母减少 20，最多计算 50 项；解锁多潜能 Pluripotent',
        'Buy max Pluripotent and Primary base is 200': '多潜能 Pluripotent 可购买至上限；Primary 奖励底数变为 200',
        'The number of upgrades multiplies DNA gain exponent and add .101 to Visible base': 'DNA 产量指数乘以升级数量；可见光底数增加 .101',
        'Primary can now be completed 25 times, but its goal gets progressively harder': 'Primary 最多可完成 25 次，但目标会逐渐提高',
        "Add .5 to Tissue effect exponent and Pluripotent's log10 becomes log4": '组织效果指数增加 .5；多潜能 Pluripotent 的 log10 改为 log4',
        "Pluripotent's log4 becomes log2 and Tissues IX becomes .11 per": '多潜能 Pluripotent 的 log4 改为 log2；组织升级 IX 的每项加成变为 .11',
        'Per primary completion past 10 log10(Secondary completions) multiplies Tissue gain and Primary nerf is reduced x -> 10log10(x)': 'Primary 超过 10 次后，每次完成使组织产量乘以 log10(Secondary 完成次数)；Primary 的削弱参数由 x 改为 10log10(x)',
        'Tissues IX becomes .13 per and Tissue milestone 4 is based on milestones squared': '组织升级 IX 的每项加成变为 .13；组织里程碑 4 改用里程碑数量的平方计算',
        'Tissues IX becomes .14 per and Pluripotent cost base is 1e28': '组织升级 IX 的每项加成变为 .14；多潜能 Pluripotent 的花费底数变为 1e28',
        'Pluripotent cost base is 1e27 but nullify Microwaves': '多潜能 Pluripotent 的花费底数变为 1e27，但微波失效',
        'Tokens': '代币',
        'multiply DNA effect exponent': '乘以 DNA 效果指数',
        'and Stem Cell gain and DNA primary effect affects Amino Acid gain but nullify Infrared': '和干细胞产量；DNA 的主效果影响氨基酸产量，但红外线失效',
        'Primary base is 1e4, Secondary base is (x+5)': 'Primary 奖励底数变为 1e4，Secondary 奖励底数变为 (x+5)',
        'and Tissues IX is .16 per but nullify Visible': '；组织升级 IX 的每项加成变为 .16，但可见光失效',
        '𝛾 → ∂β base is Stem Cells and add .02 to Tissue exponent per milestone but nullify Near-ultraviolet': '𝛾 → ∂β 底数变为干细胞数量；每个里程碑使组织效果指数增加 .02，但近紫外线失效',
        'Per upgrade per milestone add .05 to Cell effect formula exponent but nullify Ultraviolet': '每项升级与每个里程碑的组合使细胞效果指数增加 .05，但紫外线失效',
        'Per primary completion Secondary is 10x easier, and everything that reduces Secondary goal also reduces Primary goal but nullify X-rays': '每次 Primary 完成使 Secondary 目标除以 10；所有降低 Secondary 目标的效果也会降低 Primary 目标，但 X 射线失效',
        'Pluripotent cost base is 1e25 but nullify Gamma Rays': '多潜能 Pluripotent 的花费底数变为 1e25，但伽马射线失效',
        'Pluripotent cost base is 2e21 but nullify Semi-exponential': '多潜能 Pluripotent 的花费底数变为 2e21，但半指数函数失效',
        'Pluripotent cost base is 2e20 but nullify Polynomial': '多潜能 Pluripotent 的花费底数变为 2e20，但多项式函数失效',
        'Pluripotent cost base is 1e20 and gain 1% of Tissues on reset per second but nullify Cubic': '多潜能 Pluripotent 的花费底数变为 1e20；每秒获得组织重置收益的 1%，但三次函数失效',
        'Tissue gain root is 3*sqrt(Token II) less (up to 500), gain 5x Stem Cells, and Token II via Stem Cell scales at half the speed': '组织产量的开方次数减少 3×sqrt(代币 II)，最多减少 500；干细胞产量变为 5 倍；通过干细胞获取代币 II 的增长速度减半',
        'Per upgrade Tissue effect affects DNA gain': '每项升级使组织效果额外影响 DNA 产量',
        'Per token multiply Stem Cell gain by 1 + Token II / 69': '每枚代币使干细胞产量乘以“1＋代币 II/69”',
        'Tissues IX becomes .165 and the number of upgrades dilates Life Point gain': '组织升级 IX 的每项加成变为 .165；以升级数量对生命点产量施加膨胀',
        'Tissues IX becomes .17': '组织升级 IX 的每项加成变为 .17',
        'Secondary is 10x easier and per upgrade in this row Secondary is 1e6 easier': 'Secondary 目标除以 10；本行每项升级再使其目标除以 1e6',
        'Primary is 1e150 easier': 'Primary 目标除以 1e150',
        'Autobuy Pluripotent': '自动购买多潜能 Pluripotent',
        'Primary completions': 'Primary 完成次数',
        'dilate Life Point gain and multiply Stem Cell gain after Secondary nerf': '对生命点产量施加膨胀，并乘以经过 Secondary 削弱后的干细胞产量',
        'Primary is 1e951 times easier': 'Primary 目标除以 1e951',
        'Per upgrade in this tab double Tissue gain but Tissues XXIX is based on best/current Tissues on reset': '本页面每项升级使组织产量翻倍；但组织升级 XXIX 改用历史最高／当前组织重置收益计算',
        'Gain 99% of Tissue gained on reset per second and 1e10x Stem Cells but you can no longer reset for Tissues': '每秒额外获得组织重置收益的 99%，干细胞产量变为 1e10 倍，但不再允许手动组织重置',
        'Tissues IX is .18 per, Primary goal is at most 1e8500, and per Token II add .002 to Omnipotent base': '组织升级 IX 的每项加成变为 .18；Primary 目标不超过 1e8500；每点代币 II 使万能 Omnipotent 底数增加 .002',
        'Tissues IX is .19 per, Strange Quark effect coefficient is .7 more, Down Quark effect is based on best and triple its base': '组织升级 IX 的每项加成变为 .19；奇夸克 Strange Quark 的效果系数增加 .7；下夸克 Down Quark 改用历史最高效果，且底数变为 3 倍',
        'multiplies Cell and Stem Cell gain': '乘以细胞和干细胞产量',
        'Per upgrade you have one less token for prestige purposes': '计算代币重置需求时，每项升级使有效代币数量减少 1',
        'Unlock a Cell buyable': '解锁一项细胞购买项',
        'Strange Quark effect is its best ever': '奇夸克 Strange Quark 的效果改用历史最高值',
        "Unlock two Token buyables, add 1.5 to Down and Strange Quark's coefficient, and per upgrade double Stem Cell gain": '解锁两项代币购买项；下夸克 Down Quark 和奇夸克 Strange Quark 的系数增加 1.5；每项升级使干细胞产量翻倍',
        'Top Quark effect is its best ever and autobuy Multipotent': '顶夸克 Top Quark 的效果改用历史最高值；自动购买多能 Multipotent',
        'miRNA base is e1e13 but deactivate and nullify Phosphorus and µ': 'miRNA 底数变为 e1e13，但停用磷和 µ，并使其效果失效',
        "Remove Multipotent's base cost but its cost base is 1e60": '移除多能 Multipotent 的初始花费，但花费底数变为 1e60',
        'Multipotent cost base is 1e50': '多能 Multipotent 的花费底数变为 1e50',
        'Multipotent cost base is 1e40': '多能 Multipotent 的花费底数变为 1e40',
        'Unlock Organs, Charm is based on best, and per Token II gain 1.11x Tissues': '解锁器官；粲夸克 Charm Quark 改用历史最高效果；每点代币 II 使组织产量乘以 1.11',
        'Keep all prior autobuyer content, Iota buyables bases are at least 1, Sinusiodal is free, and gain 3x Cell resets.': '保留此前所有自动购买内容；Iota 购买项的底数至少为 1；正弦波 Sinusoidal 不再消耗资源；细胞重置次数变为 3 倍。',
        'Autobuy Totipotent and per milestone you have one less effective token for prestige purposes.': '自动购买全能 Totipotent；计算代币重置需求时，每个里程碑使有效代币数量减少 1。',
        'Bulk Totipotent and Omnipotent and per milestone you have one less effective token for prestige purposes.': '启用全能 Totipotent 和万能 Omnipotent 的批量购买；计算代币重置需求时，每个里程碑使有效代币数量减少 1。',
        'Gain a Tissue reset per second and per upgrade dilate Life Point gain ^ 1 + milestones/100.': '每秒增加一次组织重置次数；每项升级对生命点产量施加 ^(1＋里程碑数量/100) 膨胀。',
        'Uncap Mu II, Mu affects Iota via Mu II, Even affects Lambda, and the token cost exponent is .31.': '移除 Mu II 的上限，Mu 通过 Mu II 影响 Iota；偶数 Even 影响 Lambda；代币花费指数变为 .31。',
        "Reward: Unlock another free Anti- challenge, Secondary's reward base is (5+x)": '奖励：解锁另一个可免费完成的反挑战；Secondary 奖励底数变为 (5+x)',
        'and unlock Middle.': '，并解锁组织的中期页面。',
        ', and unlock Middle.': '，并解锁组织的中期页面。',
        "Add cbrt(Pluripotent)/20 to Omnipotent's base.": '万能 Omnipotent 底数增加 cbrt(多潜能 Pluripotent 等级)/20。',
        "Remove Pluripotent's base cost, each Primary completion after 10 adds .1 to Visible base, and token cost exponent is .29.": '移除多潜能 Pluripotent 的初始花费；Primary 超过 10 次后的每次完成，使可见光底数增加 .1；代币花费指数变为 .29。',
        'Token cost exponent is .28.': '代币花费指数变为 .28。',
        'Reward: Token cost exponent is .27 and Pluripotent levels': '奖励：代币花费指数变为 .27；多潜能 Pluripotent 等级的',
        'multiply Stem Cell gain.': '次方乘以干细胞产量。',
        'Per milestone Pluripotent levels multiply Stem Cell gain.': '每个里程碑使干细胞产量乘以多潜能 Pluripotent 等级。',
        "Per milestone add .03 to Omnipotent's base.": '每个里程碑使万能 Omnipotent 底数增加 .03。',
        'Token cost exponent is .26 and each milestone adds .03 to Tissue effect exponent but nullify Radio Waves.': '代币花费指数变为 .26；每个里程碑使组织效果指数增加 .03，但无线电波失效。',
        'Per milestone Primary is 6e9x easier but nullify UHF Gamma Rays.': '每个里程碑使 Primary 目标除以 6e9，但超高频伽马射线失效。',
        "Per upgrade add .013 to Omnipotent's base but nullify Double exponential.": '每项升级使万能 Omnipotent 底数增加 .013，但双指数函数失效。',
        "Pluripotent's cost base is 5e22 but nullify Exponential.": '多潜能 Pluripotent 的花费底数变为 5e22，但指数函数失效。',
        'Per milestone multiply Cell and Stem Cell gain by total Token II and unlock a new way to gain Token II.': '每个里程碑使细胞和干细胞产量乘以累计代币 II 数量，并解锁一种新的代币 II 获取方式。',
        'Token costs scale 1 + milestones / 50 times slower and per token gain 1.05x Stem Cells.': '代币花费增长速度降为原来的 1/(1＋里程碑数量/50)；每枚代币使干细胞产量乘以 1.05。',
        'Reduce Primary goal scaling.': '减缓 Primary 目标的增长。',
        'Per Token II multiply Stem Cell gain by 1.5, not effected by Secondary.': '每点代币 II 使干细胞产量乘以 1.5，此项加成不受 Secondary 削弱。',
        'Milestones dilate Life Point gain.': '以里程碑数量对生命点产量施加膨胀。',
        'The final Secondary challenge is 1e15x easier.': '最后一次 Secondary 挑战的目标除以 1e15。',
        'You can buy max Multipotent and Stem Cell buyables no longer cost anything.': '多能 Multipotent 可购买至上限；干细胞购买项不再消耗资源。',
        'Tissue resets all prior content that is not permanently kept.': '组织重置会清除此前所有未被永久保留的内容。',
        'Note that Anti- challenges and gems are never reset anymore.': '反挑战和宝石从此不再被重置。',
        'Tissue effect affects Phosphorus, Life, Amino Acid, Protein,': '组织效果影响磷、生命、氨基酸、蛋白质、',
        'DNA, Cell, Stem Cell, Mu, Lambda, Kappa, and Iota gain.': 'DNA、细胞、干细胞，以及 Mu、Lambda、Kappa、Iota 的产量。',
        'To Token tetrational divider': '代币的四阶运算除数',
        'Need Respec': '需要退还购买项并重新分配',
        'Starting a challenge resets all Stem Cell content': '进入挑战会重置全部干细胞内容',
        "If Omnipotent's base is less than 0, you automatically leave the challenge": '若万能 Omnipotent 的底数小于 0，会自动退出挑战',
        'Slow down the game by 100x for five (real-time) seconds': '将游戏速度降为 1/100，持续 5 秒现实时间',
        '(shift-click to clear)': '（Shift＋单击清除）',
    });
    root.LIFE_ZH.rules.unshift(
        [/^,?\s*multiplying DNA, Life, and Protein gain and exponentiating Phosphorus gain by (.+)\.$/, '：DNA、生命和蛋白质产量乘以 $1；磷产量取 $1 次方。'],
        [/^,?\s*multiplying all prior currency gain by (.+)\.$/, '：此前所有资源的产量乘以 $1。'],
        [/^You are getting (.+) (Mu|Lambda|Kappa|Iota) per second$/, '每秒获得 $1 $2'],
        [/^Real time left: (.+)$/, '剩余现实时间：$1'],
        [/^(.+) Secondary challenge completions$/, 'Secondary 完成 $1 次'],
        [/^(.+) Primary Completions$/, 'Primary 完成 $1 次'],
        [/^: \+(.+) to Omnipotent base$/, '：＋$1（万能 Omnipotent 底数）'],
        [/^: \+(.+) to Tissue effect exponent$/, '：＋$1（组织效果指数）'],
        [/^: -(.+) to effective Tokens$/, '：−$1（有效代币数量）'],
        [/^: \+(.+) to Token tetrational divider$/, '：＋$1（代币的四阶运算除数）'],
        [/^Subtract (.+) from Omnipotent base$/, '万能 Omnipotent 底数减少 $1'],
        [/^Raise Stem Cell gain \^(.+)$/, '干细胞产量取 $1 次方'],
        [/^Disable the first (\d+) Stem Cell buyables$/, '禁用前 $1 项干细胞购买项'],
        [/^netting a \*(.+) multiplier$/, '总倍率为 ×$1'],
        [/^\*(.+) per challenge$/, '每次挑战提供 ×$1'],
        [/^(Cells|Tissues) ([IVXLCDM]+)$/, '$1 $2'],
        [/^Omnipotent cost base is ([\d.e]+)$/, '万能 Omnipotent 的花费底数变为 $1'],
        [/^Requires: (.+) Cells on reset$/, '需要：细胞重置收益达到 $1'],
        [/^Requires: (.+) Tissue upgrades$/, '需要：$1 项组织升级'],
        [/^Requires: (.+) Secondary completions$/, '需要：Secondary 完成 $1 次'],
        [/^Requires: Best Tissues at least (.+)$/, '需要：历史最高组织至少为 $1'],
        [/^Requires: Tissue effect is at least (.+)$/, '需要：组织效果至少为 $1'],
        [/^(.+) Cell resets$/, '$1 次细胞重置'],
        [/^(.+) Tissue resets$/, '$1 次组织重置'],
        [/^(.+) Cell reset$/, '$1 次细胞重置'],
        [/^(.+) Tissue reset$/, '$1 次组织重置'],
        [/^(.+) of any minigame amount$/, '任意小游戏资源达到 $1'],
        [/^(.+) of every minigame amount$/, '所有小游戏资源均达到 $1'],
        [/^You have sacrificed (.+)$/, '累计献祭：$1'],
        [/^Initial Tissue gain: (.+)$/, '初始组织产量：$1'],
        [/^Current Tissue gain: (.+)$/, '当前组织产量：$1'],
        [/^Initial Tissue effect: (.+)$/, '初始组织效果：$1'],
        [/^Current Tissue effect: (.+)$/, '当前组织效果：$1'],
        [/^to (.+) gain$/, '对$1产量'],
        [/^to (.+) base$/, '对$1底数'],
        [/^to Tissue effect exponent$/, '对组织效果指数'],
        [/^to Omnipotent base$/, '对万能 Omnipotent 底数'],
        [/^to effective Tokens$/, '对有效代币数量'],
        [/^to Token tetrational divider$/, '对代币的四阶运算除数'],
        [/^\((.+)\/sec\)$/, '($1/秒)'],
        [/^(.+)\/sec$/, '$1/秒'],
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Life, protein, DNA and Anti- challenges. Independent translation, somnis7. */
(function (root) {
    'use strict';
    Object.assign(root.LIFE_ZH.exact, {
        'Dilation': '膨胀 Dilation', 'Customizable': '自定义挑战 Customizable',
        'Anti': '反挑战', 'Protein': '蛋白质',
        'Boost life gain': '提高生命产量', 'Boost point gain': '提高生命点产量',
        'Divide N → ΔP initial cost': '降低 N → ΔP 初始花费',
        'Boost point gain per non-0 gem count': '按非零宝石种类数提高生命点产量',
        'Less tokens for prestige': '减少计算重置需求时的有效代币数量',
        'Add to Amino effect exponent': '增加氨基酸效果指数',
        'Life gain per non-0 gem': '每种非零宝石对生命产量的加成',
        'Passive Amino Acid gain': '被动获得氨基酸',
        'Add to base of base life gain': '增加基础生命产量公式中的底数',
        'Phosphorus gain': '磷产量', 'Protein gain': '蛋白质产量',
        'Unlock Amino upgrades': '解锁氨基酸升级',
        'Passive gem gain when completeable': '达到挑战完成条件时，被动获得宝石',
        'Amino Acid gain': '氨基酸产量', 'tRNA is cheaper': '降低 tRNA 花费',
        'mRNA is cheaper': '降低 mRNA 花费', 'Amino gain exp': '氨基酸产量指数',
        'Protein per Amino Acid upgrade': '每项氨基酸升级对蛋白质产量的加成',
        'Multiply DNA gain': '乘以 DNA 产量', 'Passive DNA gain': '被动获得 DNA',
        'Protein gain per DNA milestone': '每个 DNA 里程碑对蛋白质产量的加成',
        'Add to base DNA gain': '增加基础 DNA 产量', 'Gem gain': '宝石获取量',
        'Autobuy shRNA': '自动购买 shRNA', 'DNA resets per second': '每秒获得的 DNA 重置次数',
        'Remove a log2 from α → ∂α': '移除 α → ∂α 中的一个 log2',
        '"Universe" is universal': '“宇宙 Universe”变得通用',
        'Bulk 50x Life buyables': '生命购买项的购买批量变为 50 倍',
        'DNA gain per non-0 gem': '每种非零宝石对 DNA 产量的加成',
        'Remove the /2 in the DNA gain formula': '移除 DNA 产量公式中的 /2',
        'Bulk more N → Δµ': '增加 N → Δµ 的购买批量',
        'Subtract from Challenge 7 effect': '降低挑战 7 的效果',
        'Add .004 to Dilation effect': '膨胀效果增加 .004',
        'mRNA base per non-zero gem-49 (maxed at 8)': '按“非零宝石种类数 − 49”计算 mRNA 底数加成，最多计算 8 种',
        'Remove the /4.4e144 in DNA gain formula': '移除 DNA 产量公式中的 /4.4e144',
        'Customizable effect per non-0 gem-53': '按“非零宝石种类数 − 53”计算自定义挑战效果',
        'All µ cost reductions always work': '所有降低 µ 花费的效果始终生效',
        'Reduce µ cost exponent': '降低 µ 花费指数',
        'Add to shRNA base per shRNA': '每级 shRNA 额外增加 shRNA 底数',
        'Autobuy tokens': '自动获得代币', 'Autobuy Radio Waves': '自动购买无线电波',
        'X-Rays effects Amino Acid': 'X 射线影响氨基酸产量',
        'Phosphorus gain per non-zero gem': '每种非零宝石对磷产量的加成',
        "Remove snRNA's ln": '移除 snRNA 的 ln',
        'Anti-Hydrogen': '反氢', 'Anti-Minigame': '反小游戏', 'Anti-Carbon': '反碳',
        'Anti-Oxygen': '反氧', 'Anti-Nitrogen': '反氮', 'Anti-Inflammatory': '抗炎',
        'Anti-Omega': '反 Omega', 'Anti-Psi': '反 Psi', 'Anti-Chi': '反 Chi',
        'Anti-Phi': '反 Phi', 'Anti-Upsilon': '反 Upsilon', 'Anti-Tau': '反 Tau',
        'Anti-Sigma': '反 Sigma', 'Anti-Rho': '反 Rho', 'Anti-Pi': '反 Pi',
        'Anti-Omicron': '反 Omicron', 'Anti-Xi': '反 Xi', 'Anti-Nu': '反 Nu',
        'Anti-Theta': '反 Theta', 'Anti-Eta': '反 Eta',
        'Anti-Hard': '反困难', 'Anti-Difficult': '反艰难',
        'Free!': '免费完成！', 'Satisfaction!': '心满意足！', 'Bliss.': '幸福。',
        'Ineffective': '已失效', 'Rewards: See the Selection tab': '奖励：请查看“选择”页面',
        'Gets harder based on which challenge is selected from the Selection tab': '难度取决于“选择”页面中选中的挑战',
        'All prior currencies are dilated': '此前所有资源均受到膨胀削弱',
        'Affects all currencies in the info tab except coins. Go into info tab to see what Dilation does.': '影响“说明”页面列出的所有资源，硬币除外。膨胀的具体作用请查看“说明”页面。',
        'Each tenth challenge unlocks a buyable (first two in µ) and boost life gain': '每完成 10 次挑战解锁一项购买项（前两项位于 µ），并提高生命产量',
        'Each tenth challenge unlocks a buyable and boost life gain': '每完成 10 次挑战解锁一项购买项，并提高生命产量',
        'You have completed this challenge': '本挑战已完成',
        'Life Milestone 1 affects Nitrogen Science gain': '生命里程碑 1 影响氮科学产量',
        'Per upgrade you have one less token for prestige purposes and keep Nitrogen upgrades upon Life reset': '计算代币重置需求时，每项升级使有效代币数量减少 1；生命重置保留氮升级',
        'Remove .92 µ effect softcap and E buyables no longer cost anything': '移除 µ 效果在 .92 处的软上限；E 购买项不再消耗资源',
        'Every second Dilation completion makes Reuse base exponentiate Life Point gain': '每完成两次膨胀挑战，就以复用 Reuse 底数为指数，对生命点产量取幂一次',
        'Life IV becomes every Dilation completion': '生命升级 IV 改为每次膨胀挑战完成均生效',
        "Remove N → ΔN's base cost": '移除 N → ΔN 的初始花费',
        'µ cost base is 2 and each upgrade multiplies Life gain by Milestones/12': 'µ 的花费底数变为 2；每项升级使生命产量乘以“里程碑数量/12”',
        'Life Milestone 21 is ee41 and square base life gain': '生命里程碑 21 的奖励变为 ee41；基础生命产量取平方',
        'Life reset keeps content prior to tokens and you start with 200 tokens': '生命重置保留代币之前的内容，且初始拥有 200 枚代币',
        "Remove α → ∂α's base cost": '移除 α → ∂α 的初始花费',
        "Remove α → ∂β's base cost": '移除 α → ∂β 的初始花费',
        'Per Dilation completion after 50 add .04 to its reward exponent': '膨胀挑战超过 50 次后，每次完成使奖励指数增加 .04',
        'Dilation completions after 60 scale 25% slower': '膨胀挑战超过 60 次后的难度增长速度减慢 25%',
        "Per upgrade add 2 to Life Milestone 1's cap": '每项升级使生命里程碑 1 的上限增加 2',
        'Dilation completions scale 2% slower': '膨胀挑战的难度增长速度减慢 2%',
        "Remove α → ∂𝛾's base cost and add 10 to its exponential divider": '移除 α → ∂𝛾 的初始花费，指数除数增加 10',
        "Remove β → ∂α's base cost and add .011 to Constant's base": '移除 β → ∂α 的初始花费；常数底数增加 .011',
        "Add 1 to base Life gain, remove β → ∂β's base cost, and Life IV counts non-0 gems": '基础生命产量增加 1；移除 β → ∂β 的初始花费；生命升级 IV 额外计算数量非零的宝石种类',
        'Per upgrade add .001 to Constant base': '每项升级使常数底数增加 .001',
        'β → ∂β levels exponentiate Life Point gain': '生命点产量以 β → ∂β 等级为指数取幂',
        'Per reset (up to 260) exponentiate prior currencies ^1.01 (same as Life effect), gain 10x D and E Points, and gain 3x Phosphorus and Nitrogen resets.': '每次重置使此前资源产量取 1.01 次方，最多计算 260 次（与生命效果相同）；D 点数和 E 点数产量变为 10 倍；磷和氮重置次数变为 3 倍。',
        'Autobuy Hydrogen, Carbon, and Oxygen upgrades, µ resets nothing, and you can autobuy the first level of associativity of multiplication.': '自动购买氢、碳、氧升级；µ 重置不再清除内容；可自动购买乘法结合律的第一级。',
        'Keep µ XV, Nitrogen resets nothing, and coin content is kept upon Life reset.': '保留 µ XV；氮重置不再清除内容；生命重置保留硬币内容。',
        'Keep Nitrogen challenges upon Phosphorus and Life resets, and autobuy Nitrogen and Phosphorus upgrades.': '磷和生命重置保留氮挑战；自动购买氮和磷升级。',
        'Start with 1 fuel, keep Corn and Nitrogen milestones, and keep a Phosphorus milestone per reset.': '初始拥有 1 单位燃料；保留玉米和氮里程碑；每次重置多保留一个磷里程碑。',
        'Autobuy µ upgrades, autobuy µ buyables, and keep Phosphorus III.': '自动购买 µ 升级和购买项，并保留磷升级 III。',
        'Keep C and D point upgrades.': '保留 C 点数和 D 点数升级。',
        'Keep token and µ milestones and unlock a challenge.': '保留代币和 µ 里程碑，并解锁一个挑战。',
        'Every other Dilation completion makes you have one less effective token for prestige purposes.': '计算代币重置需求时，每完成两次膨胀挑战，使有效代币数量减少 1。',
        'Token costs are floored instead of rounded and cube the Oxygen-Carbon symmetry cap per Dilation completion.': '代币花费改为向下取整；每次膨胀挑战完成，使氧碳对称性上限取立方。',
        '1 Life milestone cap is increased by 5 per milestone, generate a Life reset every second, and gain 100% of Life gain upon reset per second.': '每个里程碑使“1 次生命重置”里程碑的上限增加 5；每秒增加一次生命重置次数，并获得当前生命重置收益的 100%。',
        'Add .1 to the N → ΔN base per milestone.': '每个里程碑使 N → ΔN 底数增加 .1。',
        'If you have less than 10,000 seconds worth of Life production then gain 1,000x.': '若当前生命数量低于 10,000 秒产量，则生命产量变为 1,000 倍。',
        'You can buy N → ΔP outside of Dilation and each level multiplies Life gain by 1.25.': '膨胀挑战外也可购买 N → ΔP；每级使生命产量乘以 1.25。',
        'N → Δµ levels multiply Life gain.': '生命产量乘以 N → Δµ 等级。',
        'Each milestone adds .0001 to N → ΔP base.': '每个里程碑使 N → ΔP 底数增加 .0001。',
        'Autobuy N → ΔP.': '自动购买 N → ΔP。',
        'Reduce token cost exponent to .49, square Life Point gain, and raise Life point gain ^1.5 if you are at exactly 33 completions.': '代币花费指数降为 .49；生命点产量取平方；若膨胀挑战恰好完成 33 次，生命点产量再取 1.5 次方。',
        'N → ΔP cost base is 8.': 'N → ΔP 的花费底数变为 8。',
        'N → ΔP cost base is 7.': 'N → ΔP 的花费底数变为 7。',
        'If not in a challenge, you get ee40 Phosphorus after one second.': '不在挑战中且经过 1 秒后，可获得 ee40 磷。',
        'Each N → ΔP after 40 multiplies life gain by 1.5 and Life Milestone 21 becomes ee43.': 'N → ΔP 超过 40 级后的每级使生命产量乘以 1.5；生命里程碑 21 的奖励变为 ee43。',
        'Reward: N → ΔN in Dilation is softcapped instead of hardcapped x → (log10(x)-2)': '奖励：膨胀挑战中的 N → ΔN 改用软上限，取代硬上限，变换为 x → (log10(x)−2)',
        "Token cost exponent is .46 and 𝛾 → ∂α's log10 becomes ln.": '代币花费指数变为 .46；𝛾 → ∂α 的 log10 改为 ln。',
        "Token cost exponent is .45 and 𝛾 → ∂α's ln becomes log2.": '代币花费指数变为 .45；𝛾 → ∂α 的 ln 改为 log2。',
        'α → ∂β log10 becomes log7 and you bulk 5x N → ΔP.': 'α → ∂β 的 log10 改为 log7；N → ΔP 的购买批量变为 5 倍。',
        'α → ∂β log7 becomes log5.': 'α → ∂β 的 log7 改为 log5。',
        'Add .2 to the base of base Life gain per β → ∂𝛾 and token cost exponent is .43.': '每级 β → ∂𝛾 使基础生命产量公式中的底数增加 .2；代币花费指数变为 .43。',
        'α → ∂β log5 becomes log4, token cost exponent is .41 and you bulk 5x N → ΔP.': 'α → ∂β 的 log5 改为 log4，代币花费指数变为 .41；N → ΔP 的购买批量变为 5 倍。',
        'α → ∂β log4 becomes ln and token cost exponent is .4 and Life Point gain is raised ^100 per Dilation completion over 100.': 'α → ∂β 的 log4 改为 ln，代币花费指数变为 .4；膨胀挑战超过 100 次后的每次完成，使生命点产量取 100 次方。',
        'Life Point gain is raised ^10 per Dilation completion over 100 and per milestone double life gain.': '膨胀挑战超过 100 次后的每次完成，使生命点产量取 10 次方；每个里程碑使生命产量翻倍。',
        'Life Point gain is raised Dilation completions/100 per N → ΔN level and per milestone double life gain.': '每级 N → ΔN 使生命点产量取“膨胀挑战完成次数/100”次方；每个里程碑使生命产量翻倍。',
        'Per milestone multiple life gain by 1.12 and Life Milestone 21 is ee50.': '每个里程碑使生命产量乘以 1.12；生命里程碑 21 的奖励变为 ee50。',
        'α → ∂β ln becomes log2, Life Milestone 21 is ee51, and raise Life Point gain ^1.1.': 'α → ∂β 的 ln 改为 log2，生命里程碑 21 的奖励变为 ee51；生命点产量取 1.1 次方。',
        'Each N → ΔP level after 300 doubles Life gain.': 'N → ΔP 超过 300 级后的每级使生命产量翻倍。',
        "β → ∂α's log5 becomes log4 and you have one less token for prestige purposes.": 'β → ∂α 的 log5 改为 log4；计算代币重置需求时，有效代币数量减少 1。',
        "β → ∂α's log4 becomes log3 and Life Milestone 21 becomes best Phosphorus over Amino reset.": 'β → ∂α 的 log4 改为 log3；生命里程碑 21 的奖励变为本轮氨基酸重置期间的磷最高值。',
        'Note: Amino is unlocked by getting a C33 gem.': '说明：获得 C33 宝石可解锁氨基酸。',
        'Per Anti- challenge per non-zero gem log10(Amino Acid) multiplies Amino Acid gain and add 1.9 to base Life Point gain but disable hydrogen content': '每个反挑战与每种数量非零宝石的组合，使氨基酸产量乘以 log10(氨基酸)；基础生命点产量增加 1.9，但禁用氢内容',
        'Per Anti- challenge log2(DNA) multiplies DNA gain but disable minigame content': '每个反挑战使 DNA 产量乘以 log2(DNA)，但禁用小游戏内容',
        'Reward: Per Anti- challenge': '奖励：每个反挑战',
        "add 117 to 𝛾 → ∂𝛾's exponential divider but disable carbon content": '使 𝛾 → ∂𝛾 的指数除数增加 117，但禁用碳内容',
        'add .5 to DNA gain exponent but disable oxygen content': '使 DNA 产量指数增加 .5，但禁用氧内容',
        "add .2 to 𝛾 → ∂𝛾's base but disable nitrogen content": '使 𝛾 → ∂𝛾 底数增加 .2，但禁用氮内容',
        "add .01 to constant's base": '使常数底数增加 .01',
        "Remove a log2 from the Life gain formula and add .005 to C43's base but nullify Life effect": '移除生命产量公式中的一个 log2，C43 底数增加 .005，但生命效果失效',
        'Uncap C43 effect, and per Anti- challenge you have one less token for prestige purposes, but nullify Phosphorus effect': '移除 C43 效果上限；计算代币重置需求时，每个反挑战使有效代币数量减少 1；但磷效果失效',
        'N → Δµ base is 1 + Anti- completions/10, but hardcap N → Δµ effect at ee20, and N → Δµ affects Protein gain up to ee20': 'N → Δµ 底数变为“1＋反挑战完成次数/10”，但效果硬上限为 ee20；N → Δµ 也影响蛋白质产量，倍率上限为 ee20',
        'Unlock the next set of challenges': '解锁下一组挑战',
        'Per Anti- challenge exponentiate Phosphorus gain ^ log2(miRNA) but nullify µ effect': '每个反挑战使磷产量取 log2(miRNA) 次方，但 µ 效果失效',
        "β → ∂α's log2 is removed and Anti-Nitrogen affects β → ∂𝛾": '移除 β → ∂α 的 log2；反氮影响 β → ∂𝛾',
        'All Life buyables exponent bases are 500': '所有生命购买项的指数底数变为 500',
        'Add .0001 to tRNA base': 'tRNA 底数增加 .0001',
        "Requires being in C88. Customizable and nullify µ III's effect": '需要选择 C88；进入自定义挑战，并使 µ III 效果失效',
        "Requires being in C88. Customizable and nullify Phosphorus IV's effect": '需要选择 C88；进入自定义挑战，并使磷升级 IV 效果失效',
        "Per Anti- challenge subtract .01 to µ cost exponent but µ III's µ becomes µ^.95": '每个反挑战使 µ 花费指数减少 .01，但 µ III 中的 µ 改为 µ^.95',
        'Raise Constant base to Anti- challenge completions': '常数底数取反挑战完成次数的',
        "but nullify Phosphorus IV's effect": '次方，但磷升级 IV 效果失效',
        'Reward: Change Life buyables exponent from 500': '奖励：生命购买项的指数由 500',
        'to x': '改为 x',
        "/DIV, 𝛾 → ∂𝛾's primary base is 2468, and bulk 50x N → Δµ": '/DIV；𝛾 → ∂𝛾 的主底数变为 2468；N → Δµ 的购买批量变为 50 倍',
        'Unlock a new feature in Cells! Bulk 50x N → Δµ': '解锁细胞中的新功能；N → Δµ 的购买批量变为 50 倍',
        'Anti-Hydrogen affects DNA and Anti-Minigame affects Cells each at most ^1.5, and Anti-Carbon effect multiplies Stem Cell gain if you have over 15 Secondary completions': '反氢影响 DNA，反小游戏影响细胞，作用指数各不超过 1.5；若 Secondary 完成超过 15 次，干细胞产量乘以反碳效果',
        "Anti-Inflammatory affects Visible, add .0003 to tRNA's base, and Secondary is 1e4x easier but α → ∂𝛾 doesn't effect prior exponent dividers": '抗炎影响可见光，tRNA 底数增加 .0003，Secondary 目标除以 1e4；但 α → ∂𝛾 不再影响此前的指数除数',
        'Unlock Protein and each upgrade cubes Life Point gain': '解锁蛋白质；每项升级使生命点产量取立方',
        'Each tRNA adds .001 to mRNA base until 3.2': '每级 tRNA 使 mRNA 底数增加 .001，最高为 3.2',
        "The number of tRNA's multiplies Protein gain and exponentiates Life Point gain": '蛋白质产量乘以 tRNA 等级；生命点产量以 tRNA 等级为指数取幂',
        'Each mRNA adds .001 to tRNA base until 2.2 and each upgrade doubles Protein gain': '每级 mRNA 使 tRNA 底数增加 .001，最高为 2.2；每项升级使蛋白质产量翻倍',
        "The number of mRNA's multiplies Protein gain and exponentiates Life Point gain": '蛋白质产量乘以 mRNA 等级；生命点产量以 mRNA 等级为指数取幂',
        'Autobuy tRNA': '自动购买 tRNA',
        'Autobuy mRNA and the autobuyer triggers twice as often': '自动购买 mRNA，自动购买器的触发频率翻倍',
        'The autobuyer triggers 2.5x as often and gain a C41 gem per second': '自动购买器的触发频率变为 2.5 倍；每秒获得一颗 C41 宝石',
        'Unlock miRNA, gain a C42 gem per second, and the autobuyer triggers twice as often': '解锁 miRNA，每秒获得一颗 C42 宝石；自动购买器的触发频率翻倍',
        'miRNA levels multiply Amino Acid gain, gain a C43 gem per second, and the autobuyer triggers twice as often': '氨基酸产量乘以 miRNA 等级，每秒获得一颗 C43 宝石；自动购买器的触发频率翻倍',
        'Amino resets keep gem content, gain a C34 gem per second, and miRNA levels cubed multiply Protein gain': '氨基酸重置保留宝石内容，每秒获得一颗 C34 宝石；蛋白质产量乘以 miRNA 等级的立方',
        'Each upgrade doubles Protein gain, gain a C24 gem per second, and tRNA and mRNA cost nothing': '每项升级使蛋白质产量翻倍，每秒获得一颗 C24 宝石；tRNA 和 mRNA 不再消耗资源',
        'Unlock the next set of challenges, gain a C14 gem per second, and each miRNA raises Life Point gain ^100': '解锁下一组挑战，每秒获得一颗 C14 宝石；每级 miRNA 使生命点产量取 100 次方',
        'Add .001 to tRNA and mRNA bases and log10(Protein) exponentiates Life Point gain': 'tRNA 和 mRNA 底数增加 .001；生命点产量以 log10(蛋白质) 为指数取幂',
        'Triple gem gain': '宝石获取量变为 3 倍',
        'siRNA levels multiply protein gain': '蛋白质产量乘以 siRNA 等级',
        'Each siRNA multiplies Amino Acid gain by 1.02': '每级 siRNA 使氨基酸产量乘以 1.02',
        'Unlock crRNA and add .001 to mRNA base': '解锁 crRNA，mRNA 底数增加 .001',
        'crRNA levels squared multiply protein gain': '蛋白质产量乘以 crRNA 等级的平方',
        'Each milestone doubles Amino Acid gain': '每个里程碑使氨基酸产量翻倍',
        'Autobuy crRNA and you can buy max all Protein buyables': '自动购买 crRNA；所有蛋白质购买项均可购买至上限',
        "siRNA's log10 becomes log2": 'siRNA 的 log10 改为 log2',
        'log10(Protein) multiplies Amino Acid gain, but you can only get up to 100x what you can reset for worth of Amino Acid production': '氨基酸产量乘以 log10(蛋白质)，但当前氨基酸数量上限为重置收益的 100 倍',
        'Unlock shRNA': '解锁 shRNA', 'Unlock DNA': '解锁 DNA',
        'Square base Phosphorus gain, keep the first six Phosphorus milestones, triple Life reset gain, and per Amino Acid reset keep four life milestones and a gem from every challenge.': '基础磷产量取平方，保留前六个磷里程碑，生命重置收益变为 3 倍；每次氨基酸重置多保留四个生命里程碑，以及各挑战的一颗宝石。',
        'Keep Phosphorus milestones upon Life reset and a µ milestone upon Life reset per Amino Acid reset.': '生命重置保留磷里程碑；每次氨基酸重置，使生命重置多保留一个 µ 里程碑。',
        'Reward: Permanently keep Hydrogen, Carbon, Oxygen, and minigame content upon Life reset, gain 2021x Lives but nullify boosted Life gain (Life Milestone 13), and you gain two dilation completions at once': '奖励：生命重置永久保留氢、碳、氧和小游戏内容；生命产量变为 2021 倍，但生命里程碑 13 的爆发产量失效；每次获得两次膨胀挑战完成次数',
        "Reward: Autobuy the last two rows of µ and Phosphorus upgrades, gain a C11 gem per second": '奖励：自动购买 µ 和磷的最后两行升级；每秒获得一颗 C11 宝石',
        "and each milestone adds .005 to the 𝛾 → ∂𝛾 base.": '；每个里程碑使 𝛾 → ∂𝛾 底数增加 .005。',
        ", and each milestone adds .005 to the 𝛾 → ∂𝛾 base.": '；每个里程碑使 𝛾 → ∂𝛾 底数增加 .005。',
        'Gain a C12 gem per second, subtract .01 from the µ cost exponent, autobuy Life buyables, and keep the N → ΔN autobuyer.': '每秒获得一颗 C12 宝石；µ 花费指数减少 .01；自动购买生命购买项，并保留 N → ΔN 自动购买器。',
        'Gain a C21 gem per second, and keep Nitrogen upgrades upon Life reset.': '每秒获得一颗 C21 宝石；生命重置保留氮升级。',
        'Reward: Gain a C22 gem per second, subtract .01 from µ cost exponent, and you gain five dilation completions at once': '奖励：每秒获得一颗 C22 宝石；µ 花费指数减少 .01；每次获得五次膨胀挑战完成次数',
        'Gain a C13 gem per second and you autobuy Life buyables twice as fast.': '每秒获得一颗 C13 宝石；生命购买项的自动购买速度翻倍。',
        'Gain a C23 gem per second and keep Dilation completions and Life resets.': '每秒获得一颗 C23 宝石；保留膨胀挑战完成次数和生命重置次数。',
        'Gain a C31 gem per second and you buy Life buyables 2.5x as fast.': '每秒获得一颗 C31 宝石；生命购买项的自动购买速度变为 2.5 倍。',
        'Gain a C32 gem per second and you buy Life buyables twice as fast.': '每秒获得一颗 C32 宝石；生命购买项的自动购买速度翻倍。',
        'Gain a C33 gem per second and keep up to 1,000 of each of the first 9 gems upon Amino Acid reset.': '每秒获得一颗 C33 宝石；氨基酸重置时，前九种宝石每种最多保留 1,000 颗。',
        "Unlock another set of Life challenges and β → ∂α's log3 becomes ln.": '解锁另一组生命挑战；β → ∂α 的 log3 改为 ln。',
        "β → ∂α's ln becomes log2 and add .05 to α → ∂𝛾's base.": 'β → ∂α 的 ln 改为 log2；α → ∂𝛾 底数增加 .05。',
        "α → ∂α's log3s becomes lns and add .25 to β → ∂𝛾's base.": 'α → ∂α 的各个 log3 改为 ln；β → ∂𝛾 底数增加 .25。',
        "α → ∂α's lns becomes log2s and you buy Lives buyables twice as fast.": 'α → ∂α 的各个 ln 改为 log2；生命购买项的自动购买速度翻倍。',
        "You can buy all Lives buyables at once and each milestone adds 1 to 𝛾 → ∂𝛾's exponent divider.": '可同时购买全部生命购买项；每个里程碑使 𝛾 → ∂𝛾 的指数除数增加 1。',
        'Each β → ∂𝛾 cubes Life Point gain and gain an Amino Acid reset per second.': '每级 β → ∂𝛾 使生命点产量取立方；每秒增加一次氨基酸重置次数。',
        'Reward: Per N → Δµ': '奖励：N → Δµ 等级的',
        'exponentiate Life Point gain ^1.05.': '次方中，每一份都使生命点产量取 1.05 次方。',
        "𝛾 → ∂𝛾 affects N → Δµ and add .002 to Constant's base per milestone.": '𝛾 → ∂𝛾 影响 N → Δµ；每个里程碑使常数底数增加 .002。',
        'Gain a C44 gem per second and Protein (up to 1e2000) multiplies Life gain.': '每秒获得一颗 C44 宝石；生命产量乘以蛋白质数量，倍率上限为 1e2000。',
        'Unlock rRNA and each milestones multiples Protein gain by 1+milestones/100.': '解锁 rRNA；每个里程碑使蛋白质产量乘以“1＋里程碑数量/100”。',
        'You can bulk all tRNA and mRNA.': 'tRNA 和 mRNA 可批量购买至上限。',
        'Each rRNA raises Life Point gain ^1+rRNA/50.': '每级 rRNA 使生命点产量取“1＋rRNA 等级/50”次方。',
        'Add .001 to mRNA base and unlock siRNA.': 'mRNA 底数增加 .001，并解锁 siRNA。',
        'Add .001 to mRNA base and you can bulk 5x N → ΔP.': 'mRNA 底数增加 .001；N → ΔP 的购买批量变为 5 倍。',
        'rRNA levels multiply protein and Amino Acid gain.': '蛋白质和氨基酸产量乘以 rRNA 等级。',
        'Add .001 to tRNA base and each siRNA multiplies Protein gain by 1+miRNA/100.': 'tRNA 底数增加 .001；每级 siRNA 使蛋白质产量乘以“1＋miRNA 等级/100”。',
        'Add .001 to tRNA base and autobuy rRNA.': 'tRNA 底数增加 .001，并自动购买 rRNA。',
        "Amino Acid up to e25 multiplies Protein gain but mRNA and tRNA's base costs are set to 1.": '蛋白质产量乘以氨基酸数量，倍率上限为 e25；但 mRNA 和 tRNA 的初始花费设为 1。',
        'Reward: mRNA and tRNA production boost is additionally treated as if you can buy them in 1ms': '奖励：mRNA 和 tRNA 的产量加成额外按可在 1ms 内购买的等级计算',
        'Each milestone doubles protein gain.': '每个里程碑使蛋白质产量翻倍。',
        'Each milestone doubles Protein gain.': '每个里程碑使蛋白质产量翻倍。',
        'Autobuy siRNA and each milestone doubles protein gain.': '自动购买 siRNA；每个里程碑使蛋白质产量翻倍。',
        '1ms becomes 50ms for production boosts.': '产量加成的计算时间由 1ms 改为 50ms。',
        'Unlock ncRNA and double protein gain per milestone.': '解锁 ncRNA；每个里程碑使蛋白质产量翻倍。',
        'Unlock snRNA.': '解锁 snRNA。',
        'Each miRNA multiplies Amino Acid gain by 1.1 .': '每级 miRNA 使氨基酸产量乘以 1.1。',
        'When in the chronicle of wasted time': '当我翻阅逝去岁月的史册，',
        'I see descriptions of the fairest wights,': '见其中记载着绝代佳人的风姿，',
        'And beauty making beautiful old rhyme': '美让古老的诗行也焕发光彩，',
        'In praise of ladies dead, and lovely knights,': '歌颂逝去的淑女与俊美骑士，',
        'Then, in the blazon of sweet beauty’s best,': '在那些描绘至美的华章之中，',
        'The 1 Life reset milestone is always maxed, subtract .05 from µ cost exponent while not in Customizable, and add 100% to C25 effect': '“1 次生命重置”里程碑始终达到上限；不在自定义挑战中时，µ 花费指数减少 .05；C25 效果增加 100%',
        "Per upgrade per ncRNA exponentiate Life Point gain to the number of ncRNA's and per upgrade double DNA gain": '每项升级与每级 ncRNA 的组合，使生命点产量以 ncRNA 等级为指数取幂；每项升级使 DNA 产量翻倍',
        'Per upgrade per miRNA exponentiate Life Point gain to the number of miRNAs and per upgrade double DNA gain': '每项升级与每级 miRNA 的组合，使生命点产量以 miRNA 等级为指数取幂；每项升级使 DNA 产量翻倍',
        "Per upgrade double DNA gain and ncRNA's outer log10 becomes ln": '每项升级使 DNA 产量翻倍；ncRNA 外层的 log10 改为 ln',
        "Per upgrade double DNA gain and ncRNA's inner log10 becomes ln": '每项升级使 DNA 产量翻倍；ncRNA 内层的 log10 改为 ln',
        "ncRNA's outer ln becomes log2 and unlock Anti-omega but Phosphorus I no longer produces Nitrogen": 'ncRNA 外层的 ln 改为 log2，解锁反 Omega，但磷升级 I 不再生产氮',
        "ncRNA's inner ln becomes log2 and when not in a life challenge after one second regain your best N → Δµ amount": 'ncRNA 内层的 ln 改为 log2；不在生命挑战中且经过 1 秒后，恢复历史最高 N → Δµ 等级',
        'log10(Lives) multiplies DNA gain but you can only have 10x of your DNA gained on reset': 'DNA 产量乘以 log10(生命)，但当前 DNA 数量上限为重置收益的 10 倍',
        "Add .1375 to α → ∂𝛾's base, per milestone double DNA gain, and siRNA is no longer hardcapped": 'α → ∂𝛾 底数增加 .1375；每个里程碑使 DNA 产量翻倍；移除 siRNA 硬上限',
        'Remove the 65+ and 2+ in the N → Δµ formula and per milestone double DNA gain': '移除 N → Δµ 公式中的“65＋”和“2＋”；每个里程碑使 DNA 产量翻倍',
        'Make N → Δµ base 100,000 and per milestone double DNA gain': 'N → Δµ 底数变为 100,000；每个里程碑使 DNA 产量翻倍',
        'Per upgrade you have one less token for prestige purposes and add 1 to DNA gain exponent': '每项升级使 DNA 产量指数增加 1；计算代币重置需求时，每项升级使有效代币数量减少 1',
        "Per upgrade per α → ∂α exponentiate Life Point gain to the number of α → ∂α's": '每项升级与每级 α → ∂α 的组合，使生命点产量以 α → ∂α 等级为指数取幂',
        "Add .001 to tRNA's base and each 𝛾 → ∂𝛾 multiplies DNA gain by 1.01 (up to e2e5), and unlock Cells": 'tRNA 底数增加 .001；每级 𝛾 → ∂𝛾 使 DNA 产量乘以 1.01，倍率上限为 e2e5；解锁细胞',
        'mRNA and tRNA production boost is additionally treated as if you can buy them in 1µs, you gain 10 dilation completions at once, keep all prior automation, and gain 3x Amino Acid resets.': 'mRNA 和 tRNA 的产量加成额外按可在 1µs 内购买的等级计算；每次获得 10 次膨胀挑战完成次数，保留此前全部自动化；氨基酸重置次数变为 3 倍。',
        'Per reset keep three Amino Acid milestones, keep Phosphorus upgrades, and mRNA and tRNA production boost is additionally treated as if you can buy them in 100µs.': '每次重置多保留三个氨基酸里程碑，并保留磷升级；mRNA 和 tRNA 的产量加成额外按可在 100µs 内购买的等级计算。',
        "miRNA's log10 becomes log9, you gain 10 passive gems at once, and you infinitely bulk N → ΔP and N → ΔN.": 'miRNA 的 log10 改为 log9；每次被动获得 10 颗宝石；N → ΔP 和 N → ΔN 可批量购买至上限。',
        'miRNA affects Life gain, gain C45 gems passively, and autobuy ncRNA.': 'miRNA 影响生命产量；被动获得 C45 宝石，并自动购买 ncRNA。',
        'Keep Amino Acid resets, gain C35 gems passively, and gain an Amino Acid reset per second.': '保留氨基酸重置次数；被动获得 C35 宝石；每秒增加一次氨基酸重置次数。',
        "Autobuy snRNA, miRNA's log9 becomes log8, and gain C25 gems passively.": '自动购买 snRNA；miRNA 的 log9 改为 log8；被动获得 C25 宝石。',
        "Keep two Amino Acid upgrades per reset, miRNA's log8 becomes log7, and gain C15 gems passively.": '每次重置多保留两项氨基酸升级；miRNA 的 log8 改为 log7；被动获得 C15 宝石。',
        "You passively gain 100 gems instead of 10, passive gem gain is capped at 10,000, miRNA's log7 becomes log6, and gain C51 gems passively.": '每次被动获得的宝石从 10 颗增加至 100 颗，被动宝石上限为 10,000；miRNA 的 log7 改为 log6；被动获得 C51 宝石。',
        "miRNA's log6 becomes log5, and gain C52 gems passively.": 'miRNA 的 log6 改为 log5；被动获得 C52 宝石。',
        "miRNA's log5 becomes log4, gain C53 gems passively, and unlock a new set of challenges.": 'miRNA 的 log5 改为 log4；被动获得 C53 宝石，并解锁一组新挑战。',
        "miRNA's log4 becomes log3, gain C54 gems passively, and gain 10x gems.": 'miRNA 的 log4 改为 log3；被动获得 C54 宝石；宝石获取量变为 10 倍。',
        "miRNA's log3 becomes ln, gain C55 gems passively, keep gems, and autobuy miRNA.": 'miRNA 的 log3 改为 ln；被动获得 C55 宝石；保留宝石，并自动购买 miRNA。',
        "miRNA's ln becomes log2 and unlock new Life Challenges whose completions never get removed.": 'miRNA 的 ln 改为 log2；解锁新的生命挑战，其完成纪录永久保留。',
        'DNA multiplies protein gain, unlock Anti-Nitrogen, and per upgrade double DNA gain.': '蛋白质产量乘以 DNA 数量；解锁反氮；每项升级使 DNA 产量翻倍。',
        'Subtract .01 from the µ cost exponent and N → Δµ levels are rounded up to a multiple of 20 when bought but disable DNA VII for N → Δµ.': 'µ 花费指数减少 .01；购买 N → Δµ 后，等级向上取整为 20 的倍数；但 DNA 升级 VII 对 N → Δµ 的作用失效。',
        'Subtract .05 from the µ cost exponent while in Customizable and N → Δµ levels are rounded up to a multiple of 100 when bought.': '在自定义挑战中，µ 花费指数减少 .05；购买 N → Δµ 后，等级向上取整为 100 的倍数。',
        'N → ΔN effect is no longer softcapped in dilation.': '膨胀挑战中的 N → ΔN 效果不再受软上限限制。',
        'Per milestone double DNA gain, per non-zero gem multiply Protein gain by DNA, and unlock a challenge.': '每个里程碑使 DNA 产量翻倍；每种数量非零的宝石使蛋白质产量乘以 DNA 数量；解锁一个挑战。',
        'You can bulk up to 20 Life buyables.': '生命购买项的购买批量上限变为 20。',
        'Per milestone + 1 square Phosphorus gain.': '以“里程碑数量＋1”为次数，反复将磷产量取平方。',
        "Add .0001 to tRNA base and remove α → ∂β's log2.": 'tRNA 底数增加 .0001；移除 α → ∂β 的 log2。',
        'Unlock the next set of challenges.': '解锁下一组挑战。',
        'Dilation effect from Customizable is raised ^.94.': '自定义挑战的膨胀效果取 .94 次方。',
        'square Life Point gain.': '次方中，每一份都使生命点产量取平方。',
        'N → Δµ rounding is 20x more.': 'N → Δµ 的等级取整步长变为 20 倍。',
    });
    // Keep the original Greek letters, function names, and numerical arguments.
    root.LIFE_ZH.rules.unshift(
        [/^Gems: (.+)$/, '宝石：$1'],
        [/^Point gain per (.+)$/, '每级 $1 对生命点产量的加成'],
        [/^Life gain per (.+)$/, '每级 $1 对生命产量的加成'],
        [/^DNA gain per (.+)$/, '每级 $1 对 DNA 产量的加成'],
        [/^Protein gain per (.+)$/, '每级 $1 对蛋白质产量的加成'],
        [/^Phosphorus gain per (.+)$/, '每级 $1 对磷产量的加成'],
        [/^Add to (.+) base$/, '增加 $1 底数'],
        [/^: \*([^ ]+) to (Life|Life Point|Amino Acid) gain$/, '：×$1（$2产量）'],
        [/^: \^(.+) to Life Point gain$/, '：生命点产量取 $1 次方'],
        [/^: \+(.+) to Life gain exp$/, '：生命产量指数＋$1'],
        [/^: \+(.+) to prior exp dividers$/, '：此前指数除数＋$1'],
        [/^,?\s*multiply Life gain by (.+)\.$/, '：生命产量乘以 $1。'],
        [/^,?\s*multiplying Life, Protein, and Amino Acid gain by (.+)\.$/, '：生命、蛋白质和氨基酸产量乘以 $1。'],
        [/^(Life|Amino Acid|DNA) ([IVXLCDM]+)$/, '$1 $2'],
        [/^Token cost exponent is (.+)\.$/, '代币花费指数变为 $1。'],
        [/^([αβ𝛾γ] → ∂[αβ𝛾γ])'s (log\d+|ln) becomes (log\d+|ln)\.$/u, '$1 的 $2 改为 $3。'],
        [/^(\w+RNA)'s (log\d+|ln) becomes (log\d+|ln)\.?$/, '$1 的 $2 改为 $3。'],
        [/^Add ([\d.]+) to (\w+RNA)'s? base\.?$/, '$2 底数增加 $1。'],
        [/^Add ([\d.]+) to (\w+RNA) base\.?$/, '$2 底数增加 $1。'],
        [/^Dilation at 110 completions,? (?:and )?subtract (.+) from the Dilation exponent$/, '以完成 110 次的膨胀挑战为基础，膨胀指数再减少 $1'],
        [/^Dilation at 110 completions and all hydrogen content is disabled$/, '以完成 110 次的膨胀挑战为基础，并禁用全部氢内容'],
        [/^Dilation at 110 completions, all (carbon|oxygen|minigame) content is disabled, and subtract (.+) from the Dilation exponent$/, (_, resource, exponent) => '以完成 110 次的膨胀挑战为基础，禁用全部' + ({ carbon: '碳', oxygen: '氧', minigame: '小游戏' })[resource] + '内容，膨胀指数再减少 ' + exponent],
        [/^Dilation at 110 completions, all nitrogen content is disabled$/, '以完成 110 次的膨胀挑战为基础，禁用全部氮内容'],
        [/^, and subtract (.+) from the Dilation exponent$/, '，膨胀指数再减少 $1'],
        [/^Dilation at 110 completions, nullify (Life|Phosphorus) effect, and subtract (.+) from the Dilation exponent$/, '以完成 110 次的膨胀挑战为基础，使 $1 效果失效，膨胀指数再减少 $2'],
        [/^Dilation at 110 completions, subtract (.+) from the Dilation exponent, and nullify µ effect$/, '以完成 110 次的膨胀挑战为基础，膨胀指数再减少 $1，并使 µ 效果失效'],
        [/^Dilation at 110 completions$/, '以完成 110 次的膨胀挑战为基础'],
        [/^Requires being in C88\. Customizable and raise dilation effect \^(.+)$/, '需要选择 C88；进入自定义挑战，并将膨胀效果取 $1 次方'],
        [/^Requires being in C88 and Customizable and raise dilation effect \^(.+)$/, '需要选择 C88；进入自定义挑战，并将膨胀效果取 $1 次方'],
        [/^Requires being in C88 and Customizable, α → ∂𝛾 doesn't effect prior exponent dividers and raise dilation effect \^(.+)$/, '需要选择 C88；进入自定义挑战，α → ∂𝛾 不影响此前的指数除数，并将膨胀效果取 $1 次方'],
        [/^(?:Note: )?Requires having (.+) Points in Dilation with (\d+) completions\.$/, '需要：膨胀挑战完成 $2 次，并在挑战中达到 $1 生命点。'],
        [/^Note: Requires having (.+) being in Dilation with (\d+) completions\.$/, '需要：膨胀挑战完成 $2 次，并在挑战中达到 $1 生命点。'],
        [/^Note: Requires being in Dilation with (\d+) completions\.$/, '需要：完成 $1 次膨胀挑战，并处于该挑战中。'],
        [/^Note: Requires (.+) Lives\.$/, '需要：$1 生命。'],
        [/^([\d.e,]+) Points?$/, '$1 生命点'],
        [/^(.+) Life resets?$/, '$1 次生命重置'],
        [/^(.+) Amino Acid resets?$/, '$1 次氨基酸重置'],
        [/^(.+) DNA resets?$/, '$1 次 DNA 重置'],
        [/^(\d+) Dilation completions$/, '膨胀挑战完成 $1 次'],
    );
    Object.assign(root.LIFE_ZH.terms, {
        'Constant': '常数', 'Linear': '线性函数', 'Quadratic': '二次函数',
        'Logarithmic': '对数函数', 'Radio Waves': '无线电波', 'Radio Wave': '无线电波',
        'Microwaves': '微波', 'Infrared': '红外线', 'Visible': '可见光',
        'Near-ultraviolet': '近紫外线', 'Ultraviolet': '紫外线',
        'X-Rays': 'X 射线', 'X-rays': 'X 射线', 'Gamma Rays': '伽马射线',
        'Dilation': '膨胀 Dilation', 'Customizable': '自定义挑战 Customizable',
        'Anti-Hydrogen': '反氢', 'Anti-Minigame': '反小游戏', 'Anti-Carbon': '反碳',
        'Anti-Oxygen': '反氧', 'Anti-Nitrogen': '反氮', 'Anti-Inflammatory': '抗炎',
        'Life': '生命',
    });
})(typeof window === 'undefined' ? globalThis : window);

/* Organ progression. Independent translation, somnis7. */
(function (root) {
    'use strict';
    Object.assign(root.LIFE_ZH.terms, {
        'Oxygenated Blood': '含氧血液', 'Deoxygenated Blood': '缺氧血液',
        'Heart': '心脏', 'Kidneys': '肾脏', 'Kidney': '肾脏',
        'Lung': '肺', 'Intestine': '肠道', 'Contaminants': '污染物',
        'Contaminant': '污染物', 'Air': '空气', 'Energy': '能量',
        'Bronchioles': '细支气管', 'Larynx': '喉',
    });
    Object.assign(root.LIFE_ZH.exact, {
        'Heart beating in': '心脏搏动：内向阶段（产生 OB）',
        'Heart beating out': '心脏搏动：外向阶段（产生 DB）',
        'When your heart is beating in you gain': '心脏向内搏动时获得',
        ') and while your heart is beating out you gain': ')，向外搏动时获得',
        'per second': '每秒',
        'Per Organ upgrade multiply': '每项器官升级使',
        'and': '和',
        'gain by log10(log10(Tissues))': '产量乘以 log10(log10(组织))',
        'Per Organ upgrade': '每项器官升级使',
        'multiplies Cell gain and': '乘以细胞产量，',
        'multiplies Stem Cell gain': '乘以干细胞产量',
        'Per Token II after 73 double': '代币 II 超过 73 后，每多一点就使',
        'Per Token II after 75 double': '代币 II 超过 75 后，每多一点就使',
        'gain and Token II amounts (the x in the formula) are based on best': '产量翻倍；代币 II 购买项等级（公式中的 x）改用历史最高值',
        'Autobuy Oligopotent and Organ upgrades count towards Tissues IX': '自动购买寡能 Oligopotent；器官升级数量也计入组织 IX',
        'Note: This should not take more than a minute': '提示：这一步应该不需要超过一分钟',
        'Organs multiply': '器官数量乘以',
        'gain and gain 10% of your Organs on reset per second': '产量；每秒获得器官重置收益的 10%',
        "Right Column Token II buyable's total column amount is based on best but Strange Quark coefficient is 10": '右列代币 II 购买项的整列等级总和改用历史最高值，但奇夸克 Strange Quark 的系数变为 10',
        'Per Organ upgrade add .01 to Organ gain exponent and best Token II amounts are synchronized': '每项器官升级使器官产量指数增加 .01；同步各项代币 II 购买项的历史最高等级',
        "Left Column Token II buyable's total column amount is based on best": '左列代币 II 购买项的整列等级总和改用历史最高值',
        "Remove Oligopotent's base cost and remove the -9 from the Organ base gain formula": '移除寡能 Oligopotent 的初始花费；移除器官基础产量公式中的 −9',
        'log10(Tissues) multiplies': 'log10(组织) 乘以',
        'gain and per Organ upgrade you gain 1% of your': '产量；每项器官升级使你在向外搏动时额外获得正常每秒',
        '/s while beating out and 1% of your': '产量的 1%，在向内搏动时额外获得正常每秒',
        '/s while beating in': '产量的 1%',
        "Per Organ upgrade add 1 to Cell effect exponent but disable Anti-Hydrogen's positive effects": '每项器官升级使细胞效果指数增加 1，但禁用反氢 Anti-Hydrogen 的正面效果',
        "Tissues IX becomes .2 per but disable Anti-Minigame's positive effects": '组织 IX 的每项加成变为 .2，但禁用反小游戏 Anti-Minigame 的正面效果',
        "Gain an DNA and Organ reset per second but disable Anti-Carbon's positive effects": '每秒增加一次 DNA 和器官重置次数，但禁用反碳 Anti-Carbon 的正面效果',
        "Double Organ gain per this row upgrade but max passive gain at 10x of Organs on reset, effect is based on best, and disable Anti-Oxygen's positive effects": '本行每项升级使器官产量翻倍，但被动获取的器官总量上限为器官重置收益的 10 倍；效果改用历史最高值，并禁用反氧 Anti-Oxygen 的正面效果',
        "Gain 90% of your Organs on reset per second but remove the ability to DNA or Organ reset and disable Anti-Nitrogen's positive effects": '每秒获得器官重置收益的 90%，但无法再手动进行 DNA 或器官重置，并禁用反氮 Anti-Nitrogen 的正面效果',
        "The number of milestones multiplies Organ gain but remove Anti-Pi's positive effects": '器官产量乘以里程碑数量，但移除反 Pi Anti-Pi 的正面效果',
        'Per Organ upgrade you have three less tokens for prestige purposes but disable C33, C54, C64, C17, C73, and C18 gems': '计算代币重置需求时，每项器官升级使有效代币数量减少 3，但禁用 C33、C54、C64、C17、C73 和 C18 宝石',
        'Down Quark base becomes Tokens': '下夸克 Down Quark 的底数变为 代币数量',
        'but disable C61 Gems': '，但禁用 C61 宝石',
        "Add .0002 to tRNA's base but remove Gems, Customizable, and Selection": 'tRNA 底数增加 .0002，但移除宝石、自定义和选择挑战',
        'Base Amino Acid gain is 1': '氨基酸基础产量变为 1',
        'The number of Organ upgrades multiplies Organ gain but remove Lives': '器官产量乘以器官升级数量，但移除生命',
        "Requires 2495 I'm levels": '需要 2495 级 I’m',
        'Press shift for effect': '按住 Shift 查看效果',
        "Per Organ upgrade - 30 multiply Organ gain by log10(10 + I'm levels)": '器官产量乘以 log10(10＋I’m 等级)^(器官升级数量−30)',
        'Organs multiply Contaminant gain and autobuy him': '污染物产量乘以器官数量；自动购买 him',
        'Per Organ upgrade gonna levels multiply Contaminant and Tissue gain': '每项器官升级使污染物和组织产量乘以 gonna 等级',
        "Add .03 * Organ upgrades to I'm's base but remove the +1 from I'm base": 'I’m 底数增加 .03 × 器官升级数量，但移除其底数中的 ＋1',
        'Double DNA gain exponent and DNA base gain is log10(Amino Acid)': 'DNA 产量指数翻倍；DNA 基础产量变为 log10(氨基酸)',
        "Token II buyables' cost exponent is .75": '代币 II 购买项的花费指数变为 .75',
        "Square can't base and filtering no longer costs": '「无法」的底数取平方，过滤不再消耗',
        'or': '或',
        'Organs and Tissues reset nothing and Token II via Token cost formula is x': '器官和组织重置不再清除任何内容；通过代币获取代币 II 的花费公式变为 x',
        'Base Organ gain is 10^(log10(Tissues)': '器官基础产量变为 10^(log10(组织)',
        ') and you always bank air to Bronchioles': ')；始终向细支气管储存空气',
        'Energy multiplies Tissue gain and Contaminant buyables no longer cost anything': '组织产量乘以能量；污染物购买项不再消耗资源',
        'You bulk 5x Secondary completions and gain 1e10x of each minigame amount but disable coins': 'Secondary 完成次数的批量变为 5 倍；各小游戏资源产量乘以 1e10，但禁用硬币',
        "Add .0053 to tRNA's base and gain 100% of DNA and Amino Acid per second but disable C28 and C88": 'tRNA 底数增加 .0053；每秒获得 DNA 和氨基酸重置收益的 100%，但禁用 C28 和 C88',
        'Oligopotent cost base is 1e90 and you can complete Tertiary 4 times': '寡能 Oligopotent 的花费底数变为 1e90；Tertiary 完成次数上限变为 4',
        'Tokens II multiplies Organ gain and unlock Kidneys': '器官产量乘以代币 II 数量；解锁肾脏',
        "Token II buyables' cost exponent is .8": '代币 II 购买项的花费指数变为 .8',
        'DNA base gain is 4^[Token II] and log10(DNA) multiplies Energy gain': 'DNA 基础产量变为 4^[代币 II]；能量产量乘以 log10(DNA)',
        'Subtract 1 from Token II buyable costs (minimum 0)': '代币 II 购买项的花费减少 1（最低为 0）',
        'Per upgrade - 62 upgrades multiply Air and Energy gain': '空气和能量产量乘以 器官升级数量^(器官升级数量−62)',
        'Keep all prior automation, gain 3x Tissue and Cell resets, and autobuy Amino Acid upgrades.': '保留此前全部自动化；组织和细胞重置次数变为 3 倍；自动购买氨基酸升级。',
        'Bulk buy tokens, token tetrational base is 9.5, permanently bulk Omnipotent, and autobuy DNA upgrades.': '批量获取代币；代币的四阶运算底数变为 9.5；永久启用万能 Omnipotent 的批量购买；自动购买 DNA 升级。',
        'Autobuy Cell upgrades, per reset keep a Cell upgrade, and permanently bulk Totipotent.': '自动购买细胞升级；每次器官重置多保留一项细胞升级；永久启用全能 Totipotent 的批量购买。',
        'Autobuy Tissue upgrades, per reset keep 2 Tissue upgrades, and all four minigames constantly run.': '自动购买组织升级；每次器官重置多保留 2 项组织升级；四个小游戏持续运行。',
        'Bulk 5x Primary, keep best Down Quark amount, and token tetrational base is 9.': 'Primary 的批量变为 5 倍；保留下夸克 Down Quark 的历史最高效果；代币的四阶运算底数变为 9。',
        'Autobuy Token II via Token and keep a Tissue reset per Organ reset': '自动通过代币获取代币 II；保留的组织重置次数上限为 器官重置次数',
        'Autobuy Token II via Stem Cell and Top Quark effect becomes 4C': '自动通过干细胞获取代币 II；顶夸克 Top Quark 效果变为 4C',
        'Autobuy Token II via Cell and Bottom Quark base becomes 6+C.': '自动通过细胞获取代币 II；底夸克 Bottom Quark 的底数变为 6+C。',
        'Keep a Tissue milestone per reset and Down Quark initial base becomes tokens': '每次器官重置多保留一项组织里程碑；下夸克 Down Quark 的初始底数变为 代币数量',
        'Strange Quark initial base is C': '奇夸克 Strange Quark 的初始底数变为 C',
        'and per milestone double Tissue gain.': '；每项器官里程碑使组织产量翻倍。',
        'Charm Quark base is .1(C': '粲夸克 Charm Quark 的底数变为 .1(C',
        ") and Token II buyables' cost formula is x.": ')；代币 II 购买项的花费公式变为 x。',
        'Up Quark base is (1+C)': '上夸克 Up Quark 的底数变为 (1+C)',
        '/40 and keep Token II content.': '/40；保留代币 II 的内容。',
        'Organ milestones*.75 count towards Tissues IX.': '器官里程碑数量 × .75 也计入组织 IX。',
        'Milestone 13 becomes Organ milestones and per milestone you have three less tokens for prestige purposes but disable the positive effects of Anti-Inflammatory, Anti-Omega, Anti-Psi, Anti-Chi, Anti-Upsilon, Anti-Tau, and Anti-Sigma.': '里程碑 13 的计数改为完整的器官里程碑数量；计算代币重置需求时，每项器官里程碑使有效代币数量减少 3，但禁用 Anti-Inflammatory、Anti-Omega、Anti-Psi、Anti-Chi、Anti-Upsilon、Anti-Tau 和 Anti-Sigma 的正面效果。',
        "Add .0005 to tRNA's base but disable the positive effects of Anti-Rho, Anti-Omicron, Anti-Xi, Anti-Theta, Anti-Eta, Anti-Hard, and Anti-Difficult.": 'tRNA 底数增加 .0005，但禁用 Anti-Rho、Anti-Omicron、Anti-Xi、Anti-Theta、Anti-Eta、Anti-Hard 和 Anti-Difficult 的正面效果。',
        'Filter from your LEFT Kidney': '使用左肾过滤', 'Filter from your RIGHT Kidney': '使用右肾过滤',
        'Choose to filter': '选择过滤', 'via your left Kidney, or filter': '（使用左肾），或过滤',
        'by your right Kidney.': '（使用右肾）。',
        'The first four Organ milestones are always kept.': '前四项器官里程碑始终保留。',
        'Organ resets all prior content that is not permanently kept, including Token content.': '器官重置会清除此前所有未永久保留的内容，包括代币系统的进度。',
        'Note that Anti- challenges, Anti- gems, and Tertiary completions are never reset.': '反挑战、反挑战宝石和三级挑战 Tertiary 的完成次数始终保留。',
        'Organ effect affects Phosphorus, Life, Amino Acid, Protein,': '器官效果加成以下资源的产量：磷、生命、氨基酸、蛋白质、',
        'DNA, Cell, Stem Cell, Tissue, Mu, Lambda, Kappa, and Iota gain.': 'DNA、细胞、干细胞、组织、Mu、Lambda、Kappa 和 Iota。',
        'For unlocking Organs, µ permanently resets nothing and automatically prestiges and Stem Cell buyables are free.': '解锁器官后，µ 自动重置，并永久保留重置前的内容；购买干细胞购买项不再消耗资源。',
    });
    root.LIFE_ZH.rules.unshift(
        [/^Initial Organ gain: (.+)$/, '初始器官收益：$1'],
        [/^Current Organ gain: (.+)$/, '当前器官收益：$1'],
        [/^Initial Organ effect: (.+)$/, '初始器官效果：$1'],
        [/^You have done (\S+) Organ resets$/, '已完成 $1 次器官重置'],
        [/^You can reset for (\S+) Organs\. Next at: (\S+) Tissues$/, '本次重置可获得 $1 器官，达到 $2 组织后可获得更多'],
        [/^You can reset for (\S+) Organs\.$/, '本次重置可获得 $1 器官'],
        [/^multiplying all prior currency gain by (\S+)\.$/, '使此前所有资源的产量乘以 $1。'],
        [/^You have (\S+) Organ upgrades(?: and|,|\.)$/, '已获得 $1 项器官升级'],
        [/^(\S+) Kidney upgrades(?: and|\.)$/, '其中有 $1 项肾脏升级'],
        [/^(\S+) Lung upgrades\.$/, '另有 $1 项肺升级'],
        [/^(\d[\d,]*) Organ resets?$/, '$1 次器官重置'],
        [/^You can potentially gain (.+)$/, '对应搏动阶段的产量：$1'],
        [/^and (\d[\d.,e+\-]*)$/, '和 $1'],
        [/^\*([^ ]+) per upgrade$/, '每项升级 ×$1'],
        [/^Pro-(Hydrogen|Minigame|Carbon|Oxygen|Nitrogen|Pi)$/, '正向 $1']
    );
})(typeof window === 'undefined' ? globalThis : window);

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
        "log10(Contaiminants)) multiplies Air gain and autobuy can't": 'log10(污染物))，并解锁自动购买「无法」',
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

/* Normal-mode Animals and Taxonomy. Keep capitalization and underlined intestine IDs in split text nodes. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    // Cells also has a "Nullify" button, where it ends a minigame.
    dictionary.clickableTitles = { an: { 101: '归零' } };
    Object.assign(dictionary.terms, {
        "Animals": "动物",
        "Animal": "动物",
        "Genes": "基因",
        "Gene": "基因",
        "Taxonomy": "分类学",
        "Chromosome": "染色体",
        "Nucleus": "细胞核",
        "Mastery Token": "精通代币",
        "Mastery Tokens": "精通代币",
        "Eukaryote": "真核生物",
        "Animalia": "动物界",
        "Chordata": "脊索动物门",
        "Mammalia": "哺乳纲",
        "Primates": "灵长目",
        "Hominidae": "人科",
        "Homo": "人属",
        "Sapien": "智人",
        "Carnivora": "食肉目",
        "Canidae": "犬科",
        "Canis": "犬属",
        "Felidae": "猫科",
        "Aves": "鸟纲",
        "Psittaciformes": "鹦形目",
        "Bacteria": "细菌",
        "Eubacteria": "真细菌界",
        "Proteobacteria": "变形菌门",
        "Gammaproteobacteria": "γ-变形菌纲",
        "Prokaryota": "原核生物",
        "Archaebacteria": "古细菌界"
    });
    Object.assign(dictionary.exact, {
        "Subtract 100 from the Tissue gain exponent and add 5 to Tissue effect exponent": "组织产量指数减少 100，组织效果指数增加 5",
        "Per Token II add 1 to the Organ effect exponent and the Animal gain formula's cbrt becomes sqrt": "每枚代币 II 使器官效果指数增加 1。动物收益公式中的立方根改为平方根",
        "Energy buyable extra amounts are set to their production in one second and in": "肠道购买项的额外数量直接等于各自一秒的产量。in",
        "TINE's inner ln becomes log2": "TINE 的内层自然对数 ln 改为 log2",
        "Hominidae amount multiplies Tissue gain per milestone": "组织产量乘以人科数量，倍率的指数为动物里程碑数",
        "and INtes": "。INtes",
        "'s log6 becomes log5": "的 log6 改为 log5",
        "Canidae amount multiplies Energy gain and base DNA gain becomes [Animal upgrades]^[Token II]": "能量产量乘以犬科数量，DNA 基础产量变为 [动物升级数]^[代币 II 数量]",
        "Felidae amount multiplies Contaminant gain per Taxonomy level and INtes": "每有一级分类学购买项，污染物产量就乘以猫科数量。INtes",
        "'s log4 becomes log3": "的 log4 改为 log3",
        "Primates amount multiplies Air gain per Psittaciformes level and INtes": "鹦形目每升一级，空气产量就乘以灵长目数量。INtes",
        "'s log3 becomes ln": "的 log3 改为自然对数 ln",
        "Carnivora I amount multiplies Organ gain, square an base, and IN": "器官产量乘以食肉目 I 的数量，肾脏购买项 an 的底数取平方。IN",
        "tine's log6 becomes log5": "tine 的 log6 改为 log5",
        "tine's log6 becomes log5, unlock a new layer, and Oligopotent's base is log10(Contaminants)": "tine 的 log6 改为 log5，解锁一个新层级，寡能 Oligopotent 的底数改为 log10(污染物)",
        "testine's log6 becomes log5 and per upgrade Air": "testine 的 log6 改为 log5。每项动物升级都使空气",
        "dilates Life Point gain": "作为生命点产量的膨胀倍率",
        "TEStine's log5 becomes log4, disable Chromosome Milestone 5's nerfs, and Carnivora II amount multiplies": "TEStine 的 log5 改为 log4，取消染色体里程碑 5 的削弱效果。食肉目 II 的数量加成",
        "TEStine amount gain": "TEStine 的产量",
        "TEStine's log3 becomes log2 and bulk 5x Kidney buyables": "TEStine 的 log3 改为 log2，肾脏购买项的批量购买数变为 5 倍",
        "DNA base gain is Chromosomes": "DNA 基础产量变为染色体数量",
        "[Token II]": "[代币 II 数量]",
        "and per this row upgrade double Kidney bulk buy amount": "。本行每项升级使肾脏购买项的批量购买数翻倍",
        "Down Quark now only affects Tissue gain, Chromosome V becomes 4% per, and Oligopotent base is 1e75": "下夸克的效果仅作用于组织产量。染色体 V 的每项加成改为 4%，寡能 Oligopotent 的底数改为 1e75",
        "Per Chromosome gain 1.01x Animals and autobuy Chromosomes": "每条染色体使动物产量乘以 1.01，并自动购买染色体",
        "Mammalia III amount": "哺乳纲 III 数量",
        "multiplies Cell gain and Animal Milestone 27 affects DNA": "加成细胞产量，动物里程碑 27 的效果也作用于 DNA",
        "Token II via Stem Cell double exponent is (480+x/10)": "通过干细胞获取代币 II 的双重指数变为 (480+x/10)",
        "Chromosomes V counts every Token II and add 1 to the Tissue effect exponent but divide Gene gain by 1e42": "染色体 V 计入每枚代币 II，组织效果指数增加 1，基因产量除以 1e42",
        "Unlock Animal achievements, a new layer, and a clickable": "解锁动物成就、一个新层级和一个新按钮",
        "Disable Mu IV, Lambda IV, Kappa IV, and Iota IV effects on Stem Cells": "Mu IV、Lambda IV、Kappa IV 和 Iota IV 对干细胞的加成失效",
        "Token II buyables' cost exponent is .45 and double Gene gain but disable Primary and Secondary reward": "代币 II 购买项的花费指数改为 .45，基因产量翻倍，初级和次级挑战的奖励失效",
        "log74(max(74, Chromosomes)) multiplies Token tetrational divider": "代币四阶运算公式中的除数乘以 log74(max(74, 染色体数量))",
        "Per Token II - 7200 gain 1.01x more Animals and 1.05x Genes": "代币 II 超过 7200 枚后，每多一枚，动物产量乘以 1.01，基因产量乘以 1.05",
        "Per upgrade 1+[Nucleuses]/4 multiplies Gene gain": "每项动物升级使基因产量乘以 (1+[细胞核数量]/4)",
        "Per Chromosome - 291 increase the Taxonomy buyable cap by 1 up to 1510": "染色体超过 291 条后，每多一条，分类学购买项等级上限增加 1，最高 1510 级",
        "Keep most prior automation, bulk 19x Secondary, and gain 3x Organ resets.": "保留此前大多数自动化功能，次级挑战每次可批量完成的次数变为 19 倍，器官重置次数变为 3 倍。",
        "Per reset keep 3 Tissue upgrades, 1 Organ upgrade, and 1 Organ reset and autobuy": "每次动物重置多保留 3 项组织升级、1 项器官升级和 1 次器官重置。自动购买",
        "TEStine.": "TEStine。",
        "Autobuy": "自动购买",
        "tesTINE and energy buyables extra base gain is [amount] but you decay 10x more extra amounts.": "tesTINE。肠道购买项额外数量的基础产量改为 [购买等级]，额外数量的衰减速率变为 10 倍。",
        "Autobuy IN": "自动购买 IN",
        "tine, unlock a Lung upgrade, and autobuy Organ upgrades (only ones unlocked before Animals).": "tine，解锁一项肺升级，并自动购买动物阶段之前可解锁的器官升级。",
        "Autobuy in": "自动购买 in",
        "tine, 10": "tine。10",
        "multiplies Contaminant gain, and per reset keep a Organ milestone.": "加成污染物产量。每次动物重置多保留一项器官里程碑。",
        "TINE and in": "TINE，并将 in",
        "TINE's inner log10 becomes log9.": "TINE 的内层 log10 改为 log9。",
        "Autobuy INtes": "自动购买 INtes",
        ", per Animal reset keep an Organ upgrade, and in": "，每次动物重置多保留一项器官升级，并将 in",
        "TINE's inner log9 becomes log8.": "TINE 的内层 log9 改为 log8。",
        "Autobuy inTES": "自动购买 inTES",
        "TINE's inner log8 becomes log7.": "TINE 的内层 log8 改为 log7。",
        "Autobuy intes": "自动购买 intes",
        ", bulk 4x Kidney buyables, and in": "，肾脏购买项的批量购买数变为 4 倍，并将 in",
        "TINE's inner log7 becomes log6.": "TINE 的内层 log7 改为 log6。",
        "Per reset keep an Organ upgrade, bulk 5x Intestine buyables, and keep Contaminant buyables.": "每次动物重置多保留一项器官升级。肠道购买项的批量购买数变为 5 倍，重置时保留污染物购买项。",
        "Keep Intestine buyables and Token II buyables' cost exponent is .53.": "保留肠道购买项，代币 II 购买项的花费指数改为 .53。",
        "Keep Banked Air amounts and intes": "保留各肺挑战已储存的空气，并将 intes",
        "'s log10 becomes log9.": "的 log10 改为 log9。",
        "Lung XXIV and ???": "肺 XXIV 和 ???",
        "The number of milestones multiplies Animal gain and intes": "动物产量乘以动物里程碑数，并将 intes",
        "'s log6 becomes log5 but max passive Animal gain at 10x what you can reset for.": "的 log6 改为 log5。通过被动生产累积的动物数量上限为当前动物重置收益的 10 倍。",
        "Charm Quark effect becomes .07(C*x)": "粲夸克的效果改为 .07(C*x)",
        ", bulk 5x Kidney buyables, and gain an Animal reset per second.": "，肾脏购买项的批量购买数变为 5 倍，每秒增加 1 次动物重置次数。",
        "Oligopotent's base is log10(Air) and Token II buyables' cost exponent is .52 but Totipotent's base log2 becomes log10 and Pluripotent's base becomes log10(Tissues).": "寡能 Oligopotent 的底数变为 log10(空气)，代币 II 购买项的花费指数变为 .52。全能 Totipotent 底数中的 log2 改为 log10，多潜能 Pluripotent 的底数改为 log10(组织)。",
        "Sapien amount multiplies Air gain and each Token II past 1000 (multiplicatively) increases Gene gain by 1%.": "空气产量乘以智人数量。代币 II 超过 1000 枚后，每多一枚，基因产量乘以 1.01。",
        "Homo amount multiplies": "人属的数量加成",
        "gain and per upgrade log10(log10(": "产量。每项动物升级均使 log10(log10(",
        ")) multiplies Gene gain.": ")) 加成基因产量。",
        "Canis amount multiplies": "犬属的数量加成",
        "gain, log10(Animals) multiplies Gene gain, and log10(Genes) multiplies Animal gain but disable Lung XXVI's affect on Animal gain and remove the ability to Animal reset": "产量。基因产量乘以 log10(动物)，动物产量乘以 log10(基因)。肺 XXVI 对动物产量的加成失效，且无法再手动进行动物重置。",
        "log10(Contaminants) multiplies Gene gain and unlock a new row of Taxonomy but increase cross contamination to 5% and the first three rows extra amounts to 0.": "基因产量乘以 log10(污染物)，解锁一行分类学。交叉污染率升至 5%，前三行的额外数量清零。",
        "log10(Cells) multiplies Gene gain, bulk 5x Kidney buyables, and INtes": "基因产量乘以 log10(细胞)，肾脏购买项的批量购买数变为 5 倍，并将 INtes",
        "'s ln becomes log2 but increase cross contamination to 25% and the first four rows extra amounts to 0.": "的 ln 改为 log2。交叉污染率升至 25%，前四行的额外数量清零。",
        "Per milestone-19, milestones multiply Gene gain.": "动物里程碑超过 19 项后，每多一项，基因产量就乘以动物里程碑数。",
        "testine's log4 becomes log3, Animal milestone 16 counts every token, and Psittaciformes amount": "testine 的 log4 改为 log3，动物里程碑 16 计入所有代币 II。鹦形目数量",
        "multiplies Animal gain, but the cross contamination rate is now 100% and the first four rows extra amounts to 0.": "加成动物产量。交叉污染率升至 100%，前四行的额外数量清零。",
        "TEStine's log4 becomes log3, Mammalia I amount multiplies Energy gain per Chromosome, and (Energy / 1e14000 + 1)": "TEStine 的 log4 改为 log3。每条染色体使能量产量乘以哺乳纲 I 的数量，(能量 / 1e14000 + 1)",
        "multiplies Gene gain.": "加成基因产量。",
        "'s base becomes sqrt(in": "的底数变为 sqrt(in",
        "tine) and remove Chromosome milestone 6 nerfs.": "tine)，取消染色体里程碑 6 的削弱效果。",
        "Oligopotent base is 1e80 and Token II buyables' cost exponent is .47.": "寡能 Oligopotent 的底数变为 1e80，代币 II 购买项的花费指数改为 .47。",
        "Autobuy every Taxonomy level that has ever been maxed at no cost and Chromosome cost exponent is 1.33 but disable Animal Milestone 21.": "凡是曾达到等级上限的分类学购买项，均可免费自动购买。染色体的花费指数改为 1.33，动物里程碑 21 失效。",
        "log6(Chromosomes) multiplies Organ effect exponent.": "器官效果指数乘以 log6(染色体数量)。",
        "Chordata IV amount multiplies Gene gain and Genes multiply Life Point gain but repeal and remove DNA upgrades.": "基因产量乘以脊索动物门 IV 的数量，生命点产量乘以基因数量。撤销并移除 DNA 升级。",
        "Top Quark coefficient is .011 but disable Mu I, Lambda I, Kappa I, and Iota I.": "顶夸克的系数改为 .011，Mu I、Lambda I、Kappa I 和 Iota I 失效。",
        "Reinstate Animal Milestone 21 at a third the rate but disable DNA Milestone 18 and Tissue Milestones 4, 10, 11, 17, 18, 20, and 21.": "动物里程碑 21 以三分之一强度恢复生效。DNA 里程碑 18 和组织里程碑 4、10、11、17、18、20、21 失效。",
        "Fully reinstate Animal Milestone 21 but Prime I when toggled off becomes 2x per.": "动物里程碑 21 完全恢复。质数 I 关闭时，每条符合条件的染色体带来的基因倍率改为 2。",
        "Remove the Chromosome effect exponent softcap and its effect formula is 1.002": "移除染色体效果指数的软上限，效果公式改为 1.002",
        "The first 101 Token II buyables are free and selling Token II buyables starts them all at 100.": "各代币 II 购买项的前 101 级免费，退还购买项后，所有购买项的起始等级均为 100。",
        "Token II buyables' cost exponent is 1.35, gain 10x Genes, and in": "代币 II 购买项的花费指数改为 1.35，基因产量乘以 10，并将 in",
        "TINE's base is Nucleuses.": "TINE 的底数改为细胞核数量。",
        "Token II buyables' cost exponent is 1.34 and Chromosome cost base is 9.2e9 but Omnipotent base is Up Quark effect.": "代币 II 购买项的花费指数改为 1.34，染色体的花费底数改为 9.2e9，万能 Omnipotent 的底数改为上夸克效果。",
        "Token Tetrational base is 6 and square PRO I effect but disable Animal Milestone 34's boost to Genes.": "代币的四阶运算底数改为 6，进展 I（PRO I）的效果取平方，动物里程碑 34 对基因产量的加成失效。",
        "TEStine base is log10(Animals).": "TEStine 的底数改为 log10(动物)。",
        "Up Quark divider is 12.": "上夸克的除数改为 12。",
        "tine cost is 1.5": "tine 的花费改为 1.5",
        ", gain 1000x Genes, and Proteobacteria amount": "，基因产量乘以 1000，变形菌门 I 的数量",
        "multiplies Tissue gain.": "加成组织产量。",
        "Token II via Stem Cell double exponent is (9640+x/2)": "通过干细胞获取代币 II 的双重指数改为 (9640+x/2)",
        "Token II via Cell double exponent is 15+x/4300.": "通过细胞获取代币 II 的双重指数改为 15+x/4300。",
        "tine cost base is 1.25, each of the 70 Nucleuses after the first 50 decrease its cost exponent by .0001, and sqrt(max(Chromosomes, 1465)/1465) exponentiates Energy gain (capped at 1.1).": "tine 的花费底数改为 1.25。从第 51 个细胞核开始，每多一个，其花费指数降低 .0001，最多计入 70 个。能量产量取 sqrt(max(染色体数量, 1465)/1465) 次方，指数最高 1.1。",
        "TINE cost is 1.75": "TINE 的花费改为 1.75",
        "tesTINE cost base is 4, and Nucleus Milestone 2 becomes 70x per.": "tesTINE 的花费底数变为 4，细胞核里程碑 2 的每项倍率变为 70。",
        "Unlock Species challenges and Token II buyables' cost exponent is 1.25.": "解锁物种挑战，代币 II 购买项的花费指数改为 1.25。",
        "Disables gene buyable autobuyers": "关闭分类学购买项的自动购买",
        ": disable gene buyable autobuyers": "：关闭分类学购买项的自动购买",
        ": bulk buy Gene buyables and gain 25x Genes": "：批量购买分类学购买项，基因产量乘以 25",
        "log2(levels+2) multiplies amount gain but you gain 4e49x less Genes": "分类学数量的产量乘以 log2(等级+2)，但基因产量除以 4e49",
        ": log2(levels+2) multiplies amount gain but you gain 4e49x less Genes": "：分类学数量的产量乘以 log2(等级+2)，但基因产量除以 4e49",
        ": gain 4x Genes per Chromosome past 200": "：染色体超过 200 条后，每多一条，基因产量乘以 4",
        "Proteobacteria II amount": "变形菌门 II 的数量",
        "multiplies Organ gain": "加成器官产量",
        ": Proteobacteria II amount": "：变形菌门 II 的数量",
        ": base Organ gain double exponent is .31": "：器官基础产量的双重指数改为 .31",
        ": Multipotent cost base is 1e39": "：多能 Multipotent 的花费底数改为 1e39",
        ": Oligopotent cost base is 1e69": "：寡能 Oligopotent 的花费底数改为 1e69",
        "Gain 3.3x Genes per Chromosome - 235 per row one OFF achievement": "染色体超过 235 条后，每多一条，第一行每项已关闭的成就使基因产量乘以 3.3",
        ": gain 3.3x Genes per Chromosome - 235 per row one OFF achievement": "：染色体超过 235 条后，每多一条，第一行每项已关闭的成就使基因产量乘以 3.3",
        ": gain 100x Genes per Chromosome - 235": "：染色体超过 235 条后，每多一条，基因产量乘以 100",
        "PRI I's ON formula becomes log2(levels": "PRI I 开启时的公式改为 log2(等级",
        ": PRI I's ON formula becomes log2(levels": "：PRI I 开启时的公式改为 log2(等级",
        ": PRO I's OFF boost to Genes becomes 5x per achievement + 4": "：PRO I 关闭时，基因产量乘以 5^(成就数+4)",
        "Gain 10x Animals": "动物产量乘以 10",
        ": gain 10x Animals": "：动物产量乘以 10",
        ": triple Chromosomes IX": "：染色体 IX 的效果变为 3 倍",
        "testine base is cbrt(Tokens II)": "testine 的底数改为 cbrt(代币 II)",
        ": unlock and you can prestige for Nucleuses": "：解锁细胞核，可通过重置获得细胞核",
        "Per this row OFF (and unlocked) achievement you have one more Chromosome for effect purposes": "本行每项已解锁且已关闭的成就，在计算效果时额外计入 1 条染色体",
        ": per this row OFF (and unlocked) achievement you have one more Chromosome for effect purposes": "：本行每项已解锁且已关闭的成就，在计算效果时额外计入 1 条染色体",
        "Per this row OFF (and unlocked) achievement decrease Token II buyables' cost exponent by .01": "本行每项已解锁且已关闭的成就，使代币 II 购买项的花费指数降低 .01",
        ": per this row OFF (and unlocked) achievement decrease Token II buyables' cost exponent by .01": "：本行每项已解锁且已关闭的成就，使代币 II 购买项的花费指数降低 .01",
        "Per this row OFF (and unlocked) achievement per Nucleus quintuple Animal gain": "本行每项已解锁且已关闭的成就，都使每个细胞核提供 5 倍动物产量",
        ": per this row OFF (and unlocked) achievement per Nucleus quintuple Animal gain": "：本行每项已解锁且已关闭的成就，都使每个细胞核提供 5 倍动物产量",
        "Raise Bottom Quark base to this row OFF (and unlocked) achievements (min 1)": "底夸克的底数取本行已解锁且已关闭成就数次方（指数至少为 1）",
        ": raise Bottom Quark base to this row OFF (and unlocked) achievements (min 1)": "：底夸克的底数取本行已解锁且已关闭成就数次方（指数至少为 1）",
        "Zeros Genes and Taxonomy buyables amounts and levels": "将基因、各分类学购买项的数量和等级全部清零",
        "Progression": "进展",
        "Composite": "合数",
        "The taxonomy autobuyer can buy from every buyable": "分类学自动购买器可购买全部分类项",
        "One": "一",
        "Have 13 Taxonomy buyables on 1 level and the rest on zero": "使 13 个分类学购买项恰好为 1 级，其余均为 0 级",
        "Autobuy Taxonomy buyables which have 100 or more levels": "自动购买所有达到 100 级的分类学购买项",
        "PRI I's OFF effect is always active": "PRI I 的关闭效果始终生效",
        "COM I's ON effect is always active": "COM I 的开启效果始终生效",
        "Six": "六",
        "Have 14 Taxonomy buyables on 6 levels and 1 on 4 levels and every buyables is less than 7": "使 14 个分类学购买项达到 6 级、1 个达到 4 级，所有购买项均低于 7 级",
        "Per Nucleus milestone Nucleus primary effect is 1% stronger (linear) and gain 15x Genes": "每项细胞核里程碑使细胞核的主要效果额外增强 1%（线性叠加），基因产量乘以 15",
        "Have 21 Taxonomy buyables on prime levels between 6 and 60 [shift for valid values]": "使 21 个分类学购买项的等级为 6 至 60 之间的质数（按住 Shift 查看可选等级）",
        "Unlock a new row of Taxonomy": "解锁一行分类学",
        "Have 21 Taxonomy buyables on composite levels above 7. All Taxonomy buyables have to be less than 25": "使 21 个分类学购买项的等级为大于 7 的合数，所有购买项均低于 25 级",
        "Taxonomy amounts are set to their gain limit immediately": "各分类项的数量立即达到当前产量对应的上限",
        "Eight": "八",
        "Have 21 Taxonomy buyables on 8 levels": "使 21 个分类学购买项恰好为 8 级",
        "Maxed levels!": "等级已满！",
        "Amount multiplies nothing (currently)": "该分类项的数量目前不提供加成",
        "Amount adds nothing (currently)": "该分类项的数量目前不提供加成",
        "Gene gain is": "基因基础产量为",
        "amount plus 1,": "数量加 1；",
        "and amount gain is (Chromosome effect)": "各分类项的数量产量为 (染色体效果)",
        "levels": "等级",
        "-1, multiplied by above": "−1，再乘以上方相邻分类项",
        "amounts plus 1.": "各自的（数量+1）。",
        "Press shift to bulk buy 5x. The buyable in light blue is the cheapest.": "按住 Shift 可批量购买 5 倍。浅蓝色标出当前花费最低的分类项。",
        "Animals resets all prior content that is not permanently kept, including Token content.": "动物重置会清除此前所有未永久保留的内容，包括代币系统的进度。",
        "Note that Tertiary completions are never reset.": "三级挑战 Tertiary 的完成次数永久保留。",
        "Animal effect affects Organs, DNA, Cell, Stem Cell, Tissue,": "动物效果加成的资源包括器官、DNA、细胞、干细胞、组织、",
        "Mu, Lambda, Kappa, Iota, Energy, Air,": "Mu、Lambda、Kappa、Iota、能量、空气、",
        "TEStine amount,": "TEStine 数量、",
        "tine amount, Contaminants,": "tine 数量、污染物、",
        "and,": "以及",
        "gain.": "的产量。",
        "Bulk buy Gene buyables and gain 100x Genes": "批量购买分类学购买项，普通模式的基因产量乘以 25（原按钮标为 100 倍）",
        "Gain 4x Genes per Chromosome past 200": "染色体超过 200 条后，每多一条，基因产量乘以 4",
        "Base Organ gain double exponent is .31": "器官基础产量的双重指数改为 .31",
        "Gain 100x Genes per Chromosome - 235": "染色体超过 235 条后，每多一条，基因产量乘以 100",
        "PRO I's OFF boost to Genes becomes 5x per achievement + 4": "PRO I 关闭时，基因产量乘以 5^(成就数+4)",
        "Triple Chromosomes IX": "染色体 IX 的效果变为 3 倍",
        "Unlock and you can prestige for Nucleuses": "解锁细胞核，可通过重置获得细胞核",
        "Requires 2600 Token II to be effective": "累计获得 2600 枚代币 II 后生效",
        "Cost formula:": "花费公式：",
        "(Press B to buy)": "（按 B 购买）",
        "A composite number is a number bigger than 3 that is NOT prime": "合数是大于 1 且不是质数的正整数",
        "Sapien amount multiplies Air gain": "空气产量乘以智人数量",
        ", each of the first 22 Species resets multiplies gene gain by 10,": "。前 22 次物种重置每次使基因产量乘以 10",
        "and each Token II past 1000 (multiplicatively) increases Gene gain by 1%.": "。代币 II 超过 1000 枚后，每多一枚，基因产量乘以 1.01。",
        "gain and per upgrade": "产量。每项动物升级",
        "or Nucleus": "或每个细胞核均使",
        "Activate milestone 26's autobuyer.": "启用里程碑 26 的自动购买。",
        "Activate One reward.": "启用成就「一」的奖励。",
        "Amount multiplies Air gain": "数量加成空气产量",
        "log2(levels": "log2(等级",
        "+2) multiplies amount gain": "+2) 加成分类项数量的产量",
        ": log2(levels": "：log2(等级",
        ": gain": "：获得",
        "x Genes per Chromosome": "倍基因产量（每条染色体）",
        "Effect overwritten by Six reward": "此效果已由成就「六」的奖励取代",
        "Effect overwritten by Nucleus Milestone 12": "此效果已由细胞核里程碑 12 取代",
        "multiplies IN": "用作以下购买项产量的倍率：IN",
        "tine gain": "tine 的产量",
        "Amount multiplies all Energy buyable amount gain": "数量加成所有肠道购买项的产量",
        "multiplies gene gain": "加成基因产量",
        "Amount multiplies Animal gain": "数量加成动物产量",
        "multiplies species gain": "加成物种产量",
        "multiplies Energy gain": "加成能量产量",
        "multiplies Animal gain": "加成动物产量",
        "multiplies to Bottom Quark base": "作用于底夸克底数（倍率）",
        "multiplies in": "用作以下购买项产量的倍率：in",
        "TINE gain": "TINE 的产量",
        "multiplies inTES": "用作以下购买项产量的倍率：inTES",
        "tesTINE gain": "tesTINE 的产量",
        "multiplies Contaminant gain": "加成污染物产量",
        "multiplies DNA gain": "加成 DNA 产量",
        "Amount multiplies intes": "数量用作以下购买项产量的倍率：intes",
        "Amount multiplies Gene gain": "数量加成基因产量",
        "multiplies Tissue gain": "加成组织产量",
        "Chromosome upgrades": "染色体升级数",
        "multiplies Cell gain": "加成细胞产量",
        "testine gain": "testine 的产量",
        "Amount multiplies INtes": "数量用作以下购买项产量的倍率：INtes",
        "multiplies Air gain": "加成空气产量",
        "Amount multiplies Organ gain": "数量加成器官产量",
        "Amount multiplies": "数量用作以下资源产量的倍率：",
        "TEStine gain": "TEStine 的产量",
        "milestones": "里程碑数",
        "Amount multiplies Energy gain": "数量加成能量产量",
        "Taxonomy levels": "分类学总等级",
        "Clickables with": "按钮带",
        "red": "红色",
        "borders reset Taxonomy amounts and Genes on toggle": "边框时，切换会清空各分类项数量和基因；",
        "while those with": "带",
        "sky-blue": "天蓝色",
        "backgrounds' effects are always active.": "背景的按钮，其效果始终生效。",
        "The number of Chromosomes in amount effects is maxed at 5000.": "各分类项的数量效果中，染色体数量最多计入 5000 条。",
        "Bulk buy Gene buyables and gain": "批量购买分类学购买项，基因产量乘以",
        "Achievements + 4": "成就数 + 4",
        "x Genes": "倍",
        ": bulk buy Gene buyables and gain": "：批量购买分类学购买项，基因产量乘以",
        "Gain": "获得",
        "Effect overwritten by Chromosome Milestone 33": "此效果已由染色体里程碑 33 取代",
        "Effect overwritten by Nucleus Milestone 11": "此效果已由细胞核里程碑 11 取代",
        "Effect overwritten by Chromosomes XVIII": "此效果已由染色体 XVIII 取代",
        "(Press G/H to load/save levels but": "（按 G 载入等级配置，按 H 保存等级配置。",
        "reset amounts and Genes)": "载入会重置各分类项数量和基因。）",
        "and amount gain is 2": "各分类项的数量产量为 2",
        "Jump to Animals": "前往动物页",
        "Levels:": "等级：",
        "Amount:": "数量：",
        "+2) multiplies amount gain but you gain 4e49x less Genes": "+2) 加成分类项的数量产量，但基因产量除以 4e49",
        "Amount adds to Bottom Quark base": "数量加到底夸克底数上",
        "adds to Bottom Quark base": "加到底夸克底数上",
        "and per upgrade 1+[Nucleuses]/4 multiplies Gene gain": "；每项动物升级使基因产量乘以 (1+[细胞核数量]/4)",
        "Per upgrade 1+[Nucleuses]/4 multiplies Gene gain and Chromosomes after 271 add .9 to Conditioning base": "每项动物升级使基因产量乘以 (1+[细胞核数量]/4)。染色体超过 271 条后，调节（Conditioning）的底数增加 .9",
        "Boost to Conditioning becomes .83 upon 284 Chromosomes": "达到 284 条染色体时，对调节（Conditioning）底数的加成改为 .83",
        "and IN": "以及 IN",
        "and in": "以及 in",
        ": gain 4x Genes per Chromosome": "：每条染色体使基因产量乘以 4",
        "Gain 4x Genes per Chromosome": "每条染色体使基因产量乘以 4",
        "x Genes per Chromosome past 200": "倍基因产量（按超过 200 条的染色体数逐条叠乘）",
        "B: Buy Taxonomy level": "B：购买选中的分类项等级",
        "Shift+B: Buy Taxonomy buyable x5": "Shift+B：批量购买分类项，购买数变为 5 倍",
        "G: Load Taxonomy State": "G：载入分类学等级配置并清空数量与基因",
        "H: Save Taxonomy state": "H：保存分类学等级配置",
        "Multipotent cost base is 1e39": "多能 Multipotent 的花费底数改为 1e39",
        "Multipotent cost base is 1e38": "多能 Multipotent 的花费底数改为 1e38",
        "Oligopotent cost base is 1e69": "寡能 Oligopotent 的花费底数改为 1e69",
        "log2(levels+2) multiplies amount gain": "分类项的数量产量乘以 log2(等级+2)",
        ": log2(levels+2) multiplies amount gain": "：分类项的数量产量乘以 log2(等级+2)",
        ": bulk buy Gene buyables and gain 100x Genes": "：批量购买分类学购买项，基因产量乘以 100",
        "adds to Bottom Quark base": "加到底夸克的底数上"
    });
    dictionary.rules.unshift(
        [/^(\d+) Animal resets?$/, '$1 次动物重置'],
        [/^You have done (.+) Animals resets$/, '已完成 $1 次动物重置'],
        [/^You can reset for (.+) Animals\. Next at: (.+) Organs$/, '重置可获得 $1 个动物，下一档需要 $2 器官'],
        [/^You can reset for (.+) Animals\.$/, '重置可获得 $1 个动物'],
        [/^multiplying most prior currency gain by (.+)\.$/, '使此前大部分资源的产量乘以 $1。'],
        [/^You are gaining (.+) Genes\/s before cross contamination\.$/, '计入交叉污染前，基因产量为每秒 $1。'],
        [/^Amounts and gene amount decays by ([\d.]+%) per second due to genetic cross contamination\.$/, '受遗传交叉污染影响，各分类项的数量和基因每秒衰减 $1。'],
        [/^Have (\d+) Taxonomy buyables on prime levels\. All Taxonomy buyables have to (?:be|have) less than (\d+) \[shift for primes\]$/, '使 $1 个分类学购买项的等级为质数，所有购买项均低于 $2 级（按住 Shift 查看可选等级）'],
        [/^Have (\d+) Taxonomy buyables on composite levels\. All Taxonomy buyables have to be less than (\d+)$/, '使 $1 个分类学购买项的等级为合数，所有购买项均低于 $2 级'],
        [/^Get (\S+) (Genes|Token II)\.?$/, '获得 $1 $2'],
        [/^Levels: (.+)$/, '等级：$1'],
        [/^Amount: (.+)$/, '数量：$1'],
        [/^Initial Animal gain: (.+)$/, '初始动物收益：$1'],
        [/^Current Animal gain: (.+)$/, '当前动物收益：$1'],
        [/^Initial Animal effect: (.+)$/, '初始动物效果：$1'],
        [/^Primes: ([\d, ]+)$/, '游戏可选的质数等级：$1'],
        [/^((?:PRO|PRI|COM|ONE) [IVX]+) \(ON\)$/, '$1（开启）'],
        [/^((?:PRO|PRI|COM|ONE) [IVX]+) \(OFF\)$/, '$1（关闭）']
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Normal-mode Chromosomes and Nucleuses. Text fragments follow the original HTML boundaries. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    Object.assign(dictionary.terms, {
        'Chromosome': '染色体', 'Chromosomes': '染色体', 'Nucleus': '细胞核', 'Nucleuses': '细胞核',
        'Gene': '基因', 'Genes': '基因',
    });
    Object.assign(dictionary.exact, {
        // Chromosome upgrades
        "Per Chromosome up to 200 subtract 1 from Tissue gain exponent divider and Gammaproteobacteria amount multiplies INtes": "每条染色体使组织产量指数的除数减少 1，最多计入 200 条。（γ-变形菌纲数量 + 1）乘入 INtes",
        "Chromosome gain exponent is 1.34 and per upgrade add 1 to Tissue effect exponent": "染色体花费公式中 x 的指数变为 1.34；每项染色体升级使组织效果指数增加 1",
        "Per Chromosome - 37 increase the Taxonomy buyables max by 4, up to a max of 850 and Aves amount": "超过 37 条染色体后，每多一条就使分类学购买项等级上限提高 4，最多提高到 850。下述加成在实际计算中作用于左上格 INtestine；原卡片标作：（鸟纲数量 + 1）",
        "multiplies in": "乘入 in",
        "tine gain": "tine 的产量",
        "Square base Animal gain and (1+Organs/1e900)": "动物基础产量取平方；(1+器官/1e900)",
        "multiplies Gene gain": "作为基因产量的倍率",
        "Add 13.75 to the Cell effect exponent and per Token II past 2600 gain 1% more Genes": "细胞效果指数增加 13.75；超过 2600 枚代币 II 后，每多一枚，基因产量乘以 1.01",
        "Token II via Stem Cell double exponent becomes (x/5+330)": "通过干细胞获取代币 II 的花费公式中，双重指数变为 (x/5+330)",
        "and Mammalia II amount": "。（哺乳纲 II 数量 + 1）",
        "Chromosome upgrades": "染色体升级数",
        "I'm base becomes 25 + Chromosomes/100 and bulk unlimited Contaminant buyables": "I'm 的底数变为 25 + 染色体数量/100；污染物购买项的单次批量购买数量不再受限",
        "Token II buyables' cost exponent is .46, gain 20x Genes, and per Chromosome increase the Taxonomy buyable max by 3 up to 1100, but disable Chromosomes III": "代币 II 购买项的花费指数变为 .46，基因产量乘以 20。每条染色体使分类学购买项等级上限提高 3，最高为 1100；染色体 III 失效",
        "Oligopotent cost base is 1e70 and per upgrade add .01 to the Animal gain exponent": "寡能 Oligopotent 的花费底数变为 1e70；每项染色体升级使动物产量指数增加 .01",
        "Chromosomes keeps Genes and Chromosomes cost base is 9.8e9 but disable Kappa V and Mu III": "染色体重置时保留基因，染色体花费底数变为 9.8e9；Kappa V 和 Mu III 失效",
        "Token II via Cell double exponent is 12+x/2000": "通过细胞获取代币 II 的花费公式中，双重指数变为 12+x/2000",
        "You can buy max Chromosomes, Chromosomes permanently reset nothing, and gain 20x genes": "染色体可一次购买至上限；染色体重置永久保留此前的进度，基因产量乘以 20",
        "Top Quark coefficient is .012 and Token II buyables permanently cost nothing and their cost formula is x": "顶夸克 Top Quark 的系数变为 .012；代币 II 购买项永久免除实际消耗，花费公式变为 x",
        "PRI I's ON effect's negative effect is nullified": "移除 PRI I 开启时的负面效果",
        "Chordata II amount multiplies intes": "（脊索动物门 II 数量 + 1）乘入 intes",
        "Chordata I amount multiplies Organ gain per Nucleus and PRI II's ON effect is always active": "每有一个细胞核，器官产量就乘以（脊索动物门 I 数量 + 1）；PRI II 开启时的效果始终生效",
        "Bottom Quark base is C and Top Quark coefficient is Nucleuses/1000 (capped at .14)": "底夸克 Bottom Quark 的底数变为 C；顶夸克 Top Quark 的系数变为细胞核数量/1000，上限为 .14",
        "You can always reset for Nucleuses and unlock a new row of Animal Achievements": "可随时进行细胞核重置，并解锁新一行动物成就",
        "Per Nucleus increase the Taxonomy limit by .5 but disable Animal Milestones 17 through 20's effects on Gene gain": "每个细胞核使分类学上限提高 .5，但动物里程碑 17 至 20 对基因产量的加成失效",
        "Token II via Stem Cell double exponent is (x/20+800)": "通过干细胞获取代币 II 的花费公式中，双重指数变为 (x/20+800)",
        // Chromosome milestones
        "The cross contamination rate is now 33% and in": "交叉污染率变为 33%；in",
        "tine's log5 becomes log4.": "tine 的 log5 改为 log4。",
        "The cross contamination rate is now 39%, in": "交叉污染率变为 39%；in",
        "tine's log4 becomes log3, and unlock a new row of Taxonomy.": "tine 的 log4 改为 log3，并解锁新一行分类学购买项。",
        "tine's log3 becomes log2 and Token II via Stem Cell's double exponent is (103+x/20)": "tine 的 log3 改为 log2；通过干细胞获取代币 II 的花费公式中，双重指数变为 (103+x/20)",
        "testine's log5 becomes log4 but the cross contamination rate is now 75%.": "testine 的 log5 改为 log4，但交叉污染率变为 75%。",
        "testine's log3 becomes log2 but per Chromosome - 8 halve Gene gain.": "testine 的 log3 改为 log2；超过 8 条染色体后，每多一条，基因产量减半。",
        "TEStine's log6 becomes log5 and gain 20x Genes if you have exactly 14 but per Chromosome halve Gene gain.": "TEStine 的 log6 改为 log5。每条染色体都使基因产量减半，但恰有 14 条时，基因产量额外乘以 20。",
        "Per Chromosome Chromosomes multiply Organ gain and 1+Chromosomes/67 multiplies Gene gain.": "每条染色体都使器官产量乘以染色体数量，并使基因产量乘以 (1+染色体数量/67)。",
        "Per milestone cbrt(Chromosomes) multiplies Gene gain and unlock Chromosome upgrades and a new Taxonomy row.": "每项染色体里程碑使基因产量乘以染色体数量的立方根；解锁染色体升级和新一行分类学购买项。",
        "Each Chromosome adds .01 to the Organ gain exponent.": "每条染色体使器官产量指数增加 .01。",
        "Chromosome effect becomes 1.004": "染色体效果变为 1.004",
        "*2 and Chromosome cost exponent is 1.32.": "×2，染色体花费指数变为 1.32。",
        "Air Challenges no longer boost Air gain, but raise Air gain ^60.": "肺部空气挑战不再提高空气产量；空气产量改为取 60 次方。",
        "Top Quark multiplies instead of adds to the tetrational divider but its coefficient is .007.": "顶夸克 Top Quark 对四阶运算除数的加法加成改为乘法，系数变为 .007。",
        "Chromosome cost base is 9.9e9 but disable Cell Milestones 12, 16, 17, 22, 23, 24, 26, 32, 38, 39, 40, 41, 49, 53, 56, and 59 (Lambda and Iota stay active, milestone 40 still affects Cells).": "染色体花费底数变为 9.9e9。细胞里程碑 12、16、17、22、23、24、26、32、38、39、40、41、49、53、56、59 失效（Lambda 和 Iota 仍生效，里程碑 40 仍影响细胞）。",
        "Totipotent cost formula is 1e9^(x": "全能 Totipotent 的花费公式变为 1e9^(x",
        ") and per Chromosome - 234 increase the Taxonomy buyable cap by 2 up to 1210 but disable Tissues XI, XIV, XXVIII, XXXVIII, XLII, LI, LIII, LIV, LIX, LXI, LXV, LXIX, and LXXV (Tissues XLII still multiplies DNA gain exponent and Tissues LXXV still makes Charm based on best).": ")。超过 234 条染色体后，每多一条就使分类学购买项等级上限提高 2，最高为 1210。组织 XI、XIV、XXVIII、XXXVIII、XLII、LI、LIII、LIV、LIX、LXI、LXV、LXIX、LXXV 失效，但 XLII 仍为 DNA 产量指数提供乘数，LXXV 仍使粲夸克使用历史最高值。",
        "tine's base is Chromosomes but disable Cells I, V, VI, VIII, IX, XVIII, XIX, XXII, and XXVI.": "tine 的底数变为染色体数量；细胞 I、V、VI、VIII、IX、XVIII、XIX、XXII 和 XXVI 失效。",
        "PRI I's ON effect is always active and Chromosomes + 1 multiplies Gene gain.": "PRI I 开启时的效果始终生效；基因产量乘以（染色体数量 + 1）。",
        "Raise him base ^ 1.6 and per Nucleus double gene gain.": "him 的底数取 1.6 次方；每个细胞核使基因产量翻倍。",
        "Pluripotent cost exponent is 1.09 and remove the +1 from Nucleuses' cost formula but remove the +log10(log10(Cells)) from Omnipotent's base.": "多潜能 Pluripotent 的花费指数变为 1.09。细胞核花费公式去掉 +1；万能 Omnipotent 的底数去掉 +log10(log10(细胞))。",
        "Each of the first 200 Nucleuses past 7 reduces Chromosome cost exponent by .0001.": "超过 7 个细胞核后，每多一个就使染色体花费指数降低 .0001，最多计入额外的 200 个细胞核。",
        "Reset Taxonomy levels and extras and Genes, remove Chromosome base cost, and Chromosome effect formula is 1.002": "重置分类学购买项的等级、额外数量和基因；移除染色体的初始花费，染色体效果公式变为 1.002",
        "Chordata III amount": "（脊索动物门 III 数量 + 1）",
        "multiplies Contaminant gain and Chromosomes cost base is 9.6e9.": "作为污染物产量的倍率（此处最多计入 5000 条染色体）；染色体花费底数变为 9.6e9。",
        "ONE III's ON effect is always active and Token II buyables' cost exponent is 1.29.": "ONE III 开启时的效果始终生效；代币 II 购买项的花费指数变为 1.29。",
        "log2(Nucleuses) multiplies DNA gain exponent.": "DNA 产量指数乘以 log2(细胞核数量)。",
        "tine base is sqrt(log10(Organs)).": "tine 的底数变为 sqrt(log10(器官))。",
        "sqrt(Nucleuses) multiplies DNA gain exponent (at least 1x).": "DNA 产量指数乘以细胞核数量的平方根，此倍率至少为 1。",
        "Multiply DNA gain exponent by 1.31, Token II buyables' cost exponent is 1.28 and": "DNA 产量指数乘以 1.31，代币 II 购买项的花费指数变为 1.28；",
        "tesTINE cost formula is 5": "tesTINE 的花费公式变为 5",
        "cost formula is 8": "的花费公式变为 8",
        "but Chromosomes cost base is 1e10.": "，但染色体花费底数变为 1e10。",
        "Token II buyables' cost exponent is 1.274 and you can bulk 5x Token IIs.": "代币 II 购买项的花费指数变为 1.274；代币 II 的单次批量获取数变为 5 倍。",
        "Reset Genes, Animals, and Taxonomy amounts, disable Animals XVIII's nerfs, square": "重置基因、动物及分类学购买项的数量；移除动物 XVIII 的负面效果。将",
        "testine base, and INtes": "testine 的底数取平方，INtes",
        "cost formula is 2": "的花费公式变为 2",
        "but the Taxonomy limit is 1500+Nucleuses.": "，但分类学上限变为 1500+细胞核数量。",
        "cost formula is 5.6": "的花费公式变为 5.6",
        "but disable Chromosomes IV.": "，但染色体 IV 失效。",
        "cost formula is 3.5": "的花费公式变为 3.5",
        "and Token II buyables' cost exponent is 1.27.": "，代币 II 购买项的花费指数变为 1.27。",
        "Chromosomes effect is x*.03+7.78 and Token II via Stem Cell's adder is 9635 but the Taxonomy limit is 1200+Nucleuses (max 7600) and reset Taxonomy buyables and Animals.": "染色体效果变为 x×.03+7.78，通过干细胞获取代币 II 的公式中加数变为 9635。分类学上限变为 1200+细胞核数量（最高 7600），并重置分类学购买项和动物。",
        "Organ base gain double exponent is .35 and in": "器官基础产量公式的双重指数变为 .35；in",
        "tine cost fomula is 1.71": "tine 的花费公式变为 1.71",
        "but disable Chromosome milestone 9.": "，但染色体里程碑 9 失效。",
        "Strange Quark formula is 4(C": "奇夸克 Strange Quark 的公式变为 4(C",
        ")*x and Token II via Cell double exponent is 17+x/9999.": ")×x；通过细胞获取代币 II 的花费公式中，双重指数变为 17+x/9999。",
        "make base is raised to 52/51.": "make 的底数取 52/51 次方。",
        "Mammalia I's exponent is sqrt(5,000 * Chromosomes) (at most Chromosomes).": "哺乳纲 I 的指数变为 sqrt(5,000 × 染色体数量)，上限为染色体数量。",
        // Nucleus upgrades
        "Per upgrade you have one more effective Chromosomes for effect purposes and Charm Quark coefficient is 1": "每项细胞核升级使计算染色体效果时的有效染色体数增加 1；粲夸克 Charm Quark 的系数变为 1",
        "PRI I's OFF effect counts every Chromosome and Up Quark divider is 14": "PRI I 关闭时的效果计入每条染色体；上夸克 Up Quark 的除数变为 14",
        "Square intes": "将 intes",
        "base and bulk 4x intestine buyables": "的底数取平方；肠道购买项的单次批量购买数变为 4 倍",
        "Chromosomes VIII and XII no longer multiply gene gain": "染色体 VIII 和 XII 不再为基因产量提供倍率",
        "Totipotent cost base is 1e21 and Nucleuses reset nothing": "全能 Totipotent 的花费底数变为 1e21；细胞核重置保留此前所有进度",
        "Raise energy gain to cbrt(max(Chromosomes, 1234)/1234) up to 1.01": "能量产量取 cbrt(max(染色体数量, 1234)/1234) 次方，指数上限为 1.01",
        "Charm Quark exponent is .7 and Token II buyables' exponent is 1.272": "粲夸克 Charm Quark 的指数变为 .7；代币 II 购买项的花费指数变为 1.272",
        "tine base is squared but disable Chromosome Milestones 8, 16, and 17 and Animal Milestone 21's boost to Genes": "tine 的底数取平方，但染色体里程碑 8、16、17 和动物里程碑 21 对基因产量的加成失效",
        "Per Chromosome Animalia II multiplies Organ gain and intes": "每有一条染色体，器官产量就乘以（动物界 II 数量 + 1），最多计入 5000 条；intes",
        "cost base is 2.5": "的花费底数变为 2.5",
        "Animal effect no longer affects": "动物效果不再影响",
        "TEStine or IN": "TEStine 或 IN",
        "tine amount but its effect exponent limit is 1000 and intes": "tine 的数量，但动物效果指数上限提高到 1000；intes",
        "base is log2022(Energy)": "的底数变为 log2022(能量)",
        "Species gain exponent is [upgrades] and gain 100% of Species on reset per second": "物种产量指数变为细胞核升级数；每秒获得物种重置收益的 100%",
        "Per Chromosome Organs dilate Life Point gain and unlock 25 more Species upgrades": "每条染色体都使器官对生命点产量施加一次膨胀效果；解锁另外 25 项物种升级",
        "Per sqrt(upgrade) Chromosomeless' reward affects Animal gain": "无染色体挑战的奖励也作用于动物产量，作用次数为细胞核升级数的平方根",
        "Each Row 1 Taxonomy buyable increases Species gain by 1%": "分类学第一行购买项每购买一级，物种产量就提高 1%",
        "Disable Organ Milestones 10, 17, and 20's positive boosts to resources": "禁用器官里程碑 10、17 和 20 对资源的正面加成",
        "Each Nucleus past 150 adds 1 to the Species gain exponent": "超过 150 个细胞核后，每多一个，物种产量指数增加 1",
        "Species Milestone 22 becomes every (10 - this row upgrades)": "物种里程碑 22 的计数间隔变为（10 − 本行已购买的升级数）",
        "Double Nucleuses I and Up Quark divider is 8": "细胞核 I 的效果翻倍；上夸克 Up Quark 的除数变为 8",
        "Token II buyables' cost exponent is 1.22": "代币 II 购买项的花费指数变为 1.22",
        "Species Milestone 10 counts every Token II and unlock two more Species challenges": "物种里程碑 10 计入每枚代币 II，并解锁另外两项物种挑战",
        // Nucleus milestones
        "Per Nucleus keep an Animal upgrade and an Animal reset, square energy buyables effect in their amount gain formula, and gain 2x Animal resets, Genes, and Animals.": "每个细胞核可保留一项动物升级和一次动物重置。计算各个肠道购买项的数量产量时，将已购买等级取平方；动物重置次数、基因和动物产量均翻倍。",
        "Per Nucleus log10(Stem Cells) multiplies Tissue gain, per Nucleus you gain 10x genes, and keep Taxonomy and Chromosome autobuyer content.": "每个细胞核都使组织产量乘以 log10(干细胞)，并使基因产量乘以 10。保留分类学和染色体的自动购买功能。",
        "Per Nucleus keep an Animal milestone and Animal milestone 4 buys every Organ upgrade.": "每个细胞核可保留一项动物里程碑；动物里程碑 4 会购买全部器官升级。",
        "Per Nucleus keep a Organ milestone and Organ upgrade and Pluripotent cost base is 1e19.": "每个细胞核可保留一项器官里程碑和一项器官升级；多潜能 Pluripotent 的花费底数变为 1e19。",
        "Keep Animal Achievements and keep an Animal reset per Nucleus.": "保留动物成就；每个细胞核可保留一次动物重置。",
        "Him base is (make levels)": "him 的底数变为 (make 等级)",
        ", autobuy currently unlocked Animal and Chromosome upgrades, and autobuy Taxonomy buyables that were ever above 400 levels.": "。自动购买当前已解锁的动物和染色体升级，并自动购买历史等级曾超过 400 的分类学购买项。",
        "Up Quark divider is 25 and him base is (make levels) but disable Tissue Milestone 7.": "上夸克 Up Quark 的除数变为 25；him 的底数变为 make 等级，但组织里程碑 7 失效。",
        "Nucleuses + 1 multiplies Organ effect exponent and INtes": "器官效果指数乘以（细胞核数量 + 1）；INtes",
        "base becomes Tokens.": "的底数变为代币数量。",
        "Animals XXIII counts every Token II and Animal effect exponent is hardcapped at 300.": "动物 XXIII 计入每枚代币 II，动物效果指数的硬上限为 300。",
        "Per Nucleus keep a Chromosome upgrade and milestone and Totipotent cost formula is 1e23^(x": "每个细胞核可保留一项染色体升级和一项染色体里程碑；全能 Totipotent 的花费公式变为 1e23^(x",
        "Per Nucleus increase the Taxonomy limit by .5 and Oligopotent cost base is 1e55.": "每个细胞核使分类学上限提高 .5；寡能 Oligopotent 的花费底数变为 1e55。",
        "PRI III's ON effect is always active and": "PRI III 开启时的效果始终生效；",
        "testine base is sqrt(Token II).": "testine 的底数变为 sqrt(代币 II)。",
        "Chromosome Milestone 19 counts every Nucleus.": "染色体里程碑 19 计入每个细胞核。",
        "COM III's ON effect is always active.": "COM III 开启时的效果始终生效。",
        "PRO III's ON effect is always active and Token II buyables' cost exponent is 1.286.": "PRO III 开启时的效果始终生效；代币 II 购买项的花费指数变为 1.286。",
        "Nucleus primary effect affects Taxonomy limit instead of Animals but disable Nucleus Milestone 11 and Chromosomes XIX's effects on Taxonomy limit.": "细胞核第一效果对动物的加成转为提升分类学上限，但细胞核里程碑 11 和染色体 XIX 对该上限的效果失效。",
        "Token buyables' cost exponent is 1.26 and per Nucleus multiply DNA and Air gain exponents by 1.01 (square root softcap at 3333 for DNA).": "代币购买项的花费指数变为 1.26；每个细胞核使 DNA 和空气的产量指数乘以 1.01（计算 DNA 加成时，计入的细胞核数超过 3333 后受平方根软上限影响）。",
        "Nucleuses' second effect is five times stronger but fourth root the initial Organ gain and remove the + 25 from I'm's base.": "细胞核第二效果变为原来的 5 倍，但器官的初始产量取四次方根，且去掉 I'm 底数中的 +25。",
        "Unlock Species and Token II via Cell's divider is 4444.4.": "解锁物种；通过细胞获取代币 II 的花费公式中，除数变为 4444.4。",
        "log10(Tokens + 10) multiplies Species gain.": "物种产量乘以 log10(代币数量 + 10)。",
        "Gain a Species reset per second and Effect II and Effect X's caps are 222.": "每秒增加一次物种重置次数；效果 II 和效果 X 的上限均变为 222。",
        // Alternative displays when holding Shift, revisiting an upgrade or unlocking Species.
        "Chromosomes nerfs to Organ Science gain is from now on assumes you have exactly 33 Chromosomes": "从现在起，计算染色体对器官科学产量的削弱时，按恰好 33 条染色体计算。",
        "Effect is softcaped at 1e10,": "效果在 1e10 处达到软上限，此后按下式换算：",
        "x->log10(x)": "x → log10(x)",
        "Gain 20x Genes, and per Chromosome increase the Taxonomy buyable max by 3 up to 1100, but disable Chromosomes III": "基因产量乘以 20；每条染色体使分类学购买项等级上限提高 3，最高为 1100；染色体 III 失效",
        "Shift for effect": "按住 Shift 查看效果",
        "Nucleuses reset nothing.": "细胞核重置保留此前所有进度。",

        // Info tabs and reset buttons.
        "Formula:": "公式：",
        "Chromosomes only resets Gene amounts.": "染色体重置仅清除基因数量。",
        "Nucleuses resets all prior content not permanently kept.": "细胞核重置会清除此前未永久保留的进度。",
        "For unlocking Nucleuses you permanently keep DNA, Cell, and Tissue content.": "解锁细胞核后，DNA、细胞和组织的进度永久保留。",
        "Buying any upgrade forces a Nucleus reset.": "购买本层的任意升级都会立即触发一次细胞核重置。",
        "Each Nucleus beyond 150 adds .001 to the Nucleus cost exponent": "超过 150 个细胞核后，每多一个，细胞核花费指数增加 .001。",
    });

    // Keep formatted quantities intact. Each combination is emitted by the Nucleus main display.
    const primaryTargets = {
        '': '有效染色体数',
        ' and Animals for their effects': '计算效果时的有效染色体数和有效动物数',
        ' and the Taxonomy limit': '有效染色体数和分类学上限',
    };
    const secondaryTargets = {
        "Organ and Animal gain exponents and I'm base": "器官和动物的产量指数以及 I'm 的底数",
        "Animal gain exponent and I'm base": "动物产量指数以及 I'm 的底数",
        'Animal gain exponent': '动物产量指数',
    };
    dictionary.rules.unshift(
        [/^Req: (.+)$/, '需要：$1'],
        [/^making the Gene amount gain per level base (.+)\.$/, '使基因每级产量的底数变为 $1。'],
        [/^Chromosome effect is (.+)$/, '染色体效果为 $1'],
        [/^Effect after (\d+) is softcapped, x [→⭢?] (.+)$/, '超过 $1 后，x 经软上限换算为 $2'],
        [/^When you have over 910 effective Chromosomes, the effect is (.+)$/, '有效染色体数达到 910 后，效果为 $1'],
        [/^adding (\S+) to effective Chromosomes( and Animals for their effects| and the Taxonomy limit|) and (\S+) to (Organ and Animal gain exponents and I'm base|Animal gain exponent and I'm base|Animal gain exponent)\.$/,
            (_, first, primary, second, secondary) => `${primaryTargets[primary]}增加 ${first}，${secondaryTargets[secondary]}增加 ${second}。`],
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Species upgrades, milestones, challenges and information. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    Object.assign(dictionary.terms, {
        'Species': '物种', 'Ecosystems': '生态系统', 'Genes': '基因',
        'Mastery Tokens': '精通代币', 'Nucleuses': '细胞核', 'Chromosomes': '染色体',
    });
    Object.assign(dictionary.exact, {
        'Upgraded Effects': '强化效果', 'Boosted Effects': '增幅效果',
        'Press shift to see in': '按住 Shift 可用', 'orange': '橙色',
        'the changes from the next page of upgrades': '查看下一页升级带来的变化',
        'Chromosomeless': '无染色体 Chromosomeless', 'Nucleusless': '无细胞核 Nucleusless', 'Energyless': '无能量 Energyless',
        'Animaless': '无动物 Animaless', 'Truly Chromosomeless': '真正无染色体 Truly Chromosomeless', 'Truly Energyless': '真正无能量 Truly Energyless',
        "You can't get Chromosomes.": '无法获得染色体。',
        "You can't get Nucleuses and set them to 0.": '进入挑战时细胞核归零，挑战期间无法获得细胞核。',
        "You can't get Energy and set it to 0.": '进入挑战时能量归零，挑战期间无法获得能量。',
        "You can't get Animals.": '无法获得动物。',
        'Chromosomeless and Nucleusless.': '同时施加无染色体和无细胞核的限制。',
        'Energyless and Animaless.': '同时施加无能量和无动物的限制。',
        'Per Species challenge completion gain 50*completions more Species': '物种挑战每累计完成一次，物种产量就乘以本挑战的奖励底数。初始底数为 50 × 无染色体的完成次数。',
        'Add to Tissue effect exponent': '提高组织效果的指数',
        'Divide Multipotent cost base': '多能 Multipotent 的花费底数除以奖励倍率',
        "Subtract from Nucleus' cost exponent": '降低细胞核花费的指数',
        'Increase the Taxonomy limit': '提高分类学的等级上限',
        'Multiply the DNA gain exponent': 'DNA 产量的指数乘以奖励倍率',

        'The Species effect multiplies Animal gain': '动物产量乘以物种效果',
        'The Species effect multiplies Organ gain per resets': '器官产量乘以物种效果的相应次幂，指数为物种重置次数',
        '(max 64 resets)': '（初始最多计入 64 次重置）',
        'The Species effect multiplies': '物种效果加成', 'gain per Token II': '产量，倍率为物种效果的相应次幂，指数为代币 II',
        'The Species effect multiplies Air gain per Token': '空气产量乘以物种效果的相应次幂，指数为累计代币数',
        "The Species effect multiplies Contaminant gain per (I'm levels)": "污染物产量乘以物种效果的相应次幂，指数为（I'm 等级）",
        'The Species effect multiplies each Energy buyable amount gain per sqrt(its levels)': '每格肠道购买项的产量乘以 物种效果^√该格等级',
        'The Species effect multiplies each Energy buyable amount gain per (its levels)': '每格肠道购买项的产量乘以物种效果的相应次幂，指数为（该格等级）',
        'The Species effect multiplies row 8 Taxonomy amounts per Sapien level/15': '分类学第 8 行的产量乘以 物种效果^(智人等级/15)',
        'The Species effect multiplies row 8 Taxonomy amounts per Sapien level/': '分类学第 8 行的产量乘以物种效果的相应次幂，指数为智人等级/',
        'The Species effect multiplies row 7 Taxonomy amounts gain per sqrt(10 + Chromosomes)': '分类学第 7 行的产量乘以 物种效果^√(10＋染色体数)',
        'The Species effect multiplies row 7 Taxonomy amounts gain per (10 + Chromosomes)': '分类学第 7 行的产量乘以物种效果的相应次幂，指数为 (10＋染色体数)',
        'The Species effect multiplies row 6 Taxonomy amounts per cbrt(8 + Nucleuses)': '分类学第 6 行的产量乘以 物种效果^∛(8＋细胞核数)',
        'The Species effect multiplies row 6 Taxonomy amounts gain per (8 + Nucleuses)': '分类学第 6 行的产量乘以物种效果的相应次幂，指数为 (8＋细胞核数)',
        'The Species effect multiplies row 5 Taxonomy amounts per sqrt(3 + resets) (max 22 resets)': '分类学第 5 行的产量乘以 物种效果^√(3＋物种重置次数)，最多计入 22 次重置',
        'The Species effect multiplies row 5 Taxonomy amounts per': '分类学第 5 行的产量乘以物种效果的相应次幂，指数为',
        'upgrade': '升级数',
        'The Species effect multiplies base DNA gain per sqrt(Token) (capped at 200,000)': 'DNA 基础产量乘以 物种效果^min(√累计代币数, 200,000)',
        'Animalia I amount': '动物界 I 数量', 'Animalia III amount': '动物界 III 数量',
        'Animalia IV amount': '动物界 IV 数量', 'Eubacteria I amount': '真细菌界 I 数量',
        'Eubacteria II amount': '真细菌界 II 数量', 'Archaebacteria amount': '古细菌界数量',
        "adds to Bottom Quarks' base": '加到底夸克的底数上', "Bottom Quarks' base": '底夸克的底数',
        'multiplies in': '乘入 in', 'multiplies inTES': '乘入 inTES', 'TINE gain': 'TINE 的产量', 'tesTINE gain': 'tesTINE 的产量',
        'multiplies Contaminant gain': '乘入污染物产量', 'multiplies DNA gain': '乘入 DNA 产量',
        'Add 1 to the Tissue effect exponent': '组织效果指数增加 1', 'Add 1 to the Cell effect exponent': '细胞效果指数增加 1',
        'Gain ^1.001 Energy': '能量产量取 1.001 次方', 'Gain ^1.001 Stem Cells': '干细胞产量取 1.001 次方',
        'Gain ^': '产量指数：', 'make base is (gonna levels)': 'make 的底数变为（gonna 等级）',
        'The Species effect multiplies base Animal gain': '动物的基础产量乘以物种效果',
        'The Species effect multiplies Organ gain per Nucleuses cubed': '器官产量乘以 物种效果^(细胞核数³)',
        'Per this tab upgrade add 1 to the Species gain exponent': '本页每项已购升级使物种产量指数增加 1',
        'Raise Air gain ^1.01 per upgrade': '每项已购物种升级使空气产量取一次 1.01 次方',
        "Effect V is now per (I'm levels)": "效果 V 的倍率指数改为（I'm 等级）",
        'Effect VI is now per (its levels)': '效果 VI 的倍率指数改为（各肠道购买项的等级）',
        "Effect VIII's sqrt is ^.6": '效果 VIII 中的平方根改为取 .6 次方',
        "Effect IX's cbrt is ^.7": '效果 IX 中的立方根改为取 .7 次方',
        'Effect X becomes per upgrade': '效果 X 改用已购物种升级数作为倍率指数',
        'Each upgrade multiplies the DNA gain exponent by 1.01': '每项已购物种升级使 DNA 产量指数乘以 1.01',
        'Effect XV multiplies instead of adding': '效果 XV 改为乘到底夸克的底数上',
        'Energy base amount gain is [buyables]': '各肠道购买项的基础产量变为 [该格等级]',
        'Charm Quark effect is now C*x': '粲夸克效果改为 C*x',
        "I'm base's divider is 99": "I'm 的底数公式中，除数改为 99",
        "Token II via Cell's double exponent is 20 + x/30,000": '通过细胞获取代币 II 的花费公式中，双重指数改为 20 + x/30,000',
        'Double Nucleusless reward and it affects the Animal gain exponent': '无细胞核的奖励翻倍，并对动物产量指数生效',
        'Nucleusless reward affects Cell effect exponent': '无细胞核的奖励也加到细胞效果指数上',
        'Gain ^1.003 Energy and Species': '能量和物种产量均取 1.003 次方',
        'Effect I becomes per Nucleus and unlock M 82': '每有一个细胞核便应用一次效果 I，解锁精通升级 M82',
        'Effect II becomes per Chromosome': '效果 II 的倍率指数改为染色体数',
        'but intes': '，但 intes', 'no longer multiplies Organ gain': '不再加成器官产量',
        'Upgraded Effect III counts this tab at twice the rate': '本页每项已购升级按两项计入强化效果 III',
        'Eukaryote I amount multiplies IN': '每累计获得一个细胞核，就将（真核生物 I 数量＋1）再乘入 IN',
        'tine gain per Nucleus': 'tine 的产量',
        "Effect V's exponent is .91 and unlock a new way to get Mastery Tokens": '效果 V 的指数改为 .91，并解锁新的精通代币获取方式',
        "Effect VI's exponent is .85, increase the Taxonomy cap by 30, but disable Chromosome Milestone 7": '效果 VI 的指数改为 .85，分类学等级上限提高 30，但染色体里程碑 7 失效',
        // The English card says 4. updateTaxonomyAmounts() uses a divisor of 2.
        "Effect VII's divider is 4 and Token": '效果 VII 的除数改为 2（英文说明写作 4），代币',
        'XII counts this tab upgrades': ' XII 也计入本页已购升级',
        "Effect VIII's exponent is .65 and unlock Ecosystems": '效果 VIII 的指数改为 .65，并解锁生态系统',
        "Effect IX's exponent is .96": '效果 IX 的指数改为 .96',
        'Upgraded Effect X counts Token upgrades': '强化效果 X 也计入代币升级',
        "Effect XI's divider is 7 and add 1 to the Cell Effect exponent": '效果 XI 的除数改为 7，细胞效果指数增加 1',
        "Effect XII's divider is 1 and Mastery I's multiplier is 1400": '效果 XII 的除数改为 1，精通 I 的倍率改为 1400',
        'Upgraded Effect XIV becomes per upgrade': '强化效果 XIV 的有效升级数改为升级数',
        "Bottom Quark's C exponent is sqrt(upgrades) and Mastery I coefficient is 1095": '底夸克公式中 C 的指数改为 √升级数，精通 I 的系数改为 1095',
        "Eukaryote II amount multiplies Organ gain per Token II and Species Milestone 13's sqrt is removed": '每枚代币 II 都使器官产量乘以真核生物 II 的数量，并移除物种里程碑 13 中的平方根',
        'Eukaryote III amount multiplies all Energy buyable amount gains': '各肠道购买项的产量乘以真核生物 III 的数量',
        'Eukaryote IV amount': '真核生物 IV 数量', 'multiplies Gene gain': '乘入基因产量',
        'Bacteria I amount multiplies Animal gain and increase the Taxonomy limit by 20': '动物产量乘以细菌 I 的数量，分类学等级上限提高 20',
        'Bacteria II amount': '细菌 II 数量',
        'multiplies Species gain and Nucleus cost formula is x': '乘入物种产量，细胞核花费公式改为 x',
        'Prokaryota I amount multiplies Energy gain per Nucleus*2': '能量产量乘以 (原核生物 I 数量＋1)^(细胞核数 × 2)',
        'Prokaryota II amount': '原核生物 II 数量', 'multiplies Animal gain': '乘入动物产量',

        // Milestone rewards. A name split by <u> identifies one of nine intestinal grid cells.
        'Per reset keep an Animal, Chromosome, and Nucleus milestone, the Contamination rate is 1% until you have 11 Chromosomes, and add floor(cbrt(resets)) effective Nucleuses, max 3.': '每次物种重置分别多保留一项动物、染色体和细胞核里程碑。拥有 11 条染色体前，污染率为 1%。额外计入 ⌊∛物种重置次数⌋ 个有效细胞核，最多 3 个。',
        'Keep Organ upgrades, keep Animal Achievements upon Nucleus reset, and autobuy Taxonomy buyables that were ever above 400 levels.': '保留器官升级；细胞核重置时保留动物成就。自动购买曾达到 400 级的分类学购买项。',
        'Keep one Nucleus per reset, autobuy Nucleuses, and you can buy 5x Up Quarks.': '每次物种重置多保留一个细胞核，解锁自动购买细胞核，上夸克的批量购买数变为 5 倍。',
        'Keep Nucleus upgrades on Species reset and Pluripotent double exponent is 1.08.': '物种重置时保留细胞核升级，多潜能 Pluripotent 花费的双重指数改为 1.08。',
        '120 Species resets and total Species combined': '物种重置次数与累计获得的物种数量之和达到 120',
        'Species Milestone 1 no longer gives effective Nucleuses but the Nucleus cost adder is 30.': '物种里程碑 1 停止提供额外有效细胞核；细胞核花费公式中的加数改为 30。',
        'base is log10(Energy) and keep Organ milestones on Species reset.': '的底数改为 log10(能量)，物种重置时保留器官里程碑。',
        'Each milestone adds 1 to the Species gain exponent and reapplies Effect I.': '每项物种里程碑使物种产量指数增加 1，并额外应用一次效果 I。',
        'Per Nucleus gain (.87 + milestones/50)x more Species.': '每个细胞核使物种产量乘以 (.87＋物种里程碑数/50)。',
        'Organ base gain is 10': '器官基础产量改为 10',
        "and add 1 to Cell effect exponent but Nucleus doesn't affect Organ gain exponent.": '，细胞效果指数增加 1，但细胞核不再影响器官产量指数。',
        'Per Token II past 85,800 gain (1 + milestones/500)x Animals, Token II via Stem Cell double exponent is (13000 + x/3)': '代币 II 超过 85,800 后，每多一枚，动物产量就乘以 (1＋物种里程碑数/500)。通过干细胞获取代币 II 的花费公式中，双重指数改为 (13000＋x/3)',
        'TEStine cost is 1.04': 'TEStine 的花费改为 1.04',
        ', and': '，且',
        'Unlock another challenge and raise make base ^(53/52).': '解锁新的物种挑战，make 的底数取 (53/52) 次方。',
        "Token II buyables' cost exponent is 1.24 and per Nucleus past 80 multiply Species gain by milestones/10.": '代币 II 购买项的花费指数改为 1.24。细胞核超过 80 个后，每多一个，物种产量就乘以 物种里程碑数/10。',
        "sqrt(milestones) multiplies Organ's effect exponent but disable Tertiary's first two completions' rewards.": '器官效果指数乘以 √物种里程碑数，但三级挑战 Tertiary 前两次完成的奖励失效。',
        "Token II via Stem Cell's double exponent is (13,000 + x/4)": '通过干细胞获取代币 II 的花费公式中，双重指数改为 (13,000＋x/4)',
        'but zero Tokens, Tokens tetrational base is 10, and reduce Token II via Token levels to 50,000.': '，同时清空代币，将代币花费的四阶运算底数改为 10，并把「通过代币获取代币 II」的等级降至 50,000。',
        'Per Species challenge completion add 1 to the Animal and Species gain exponents and unlock another challenge.': '物种挑战每累计完成一次，动物和物种产量指数各增加 1。解锁新的物种挑战。',
        'Keep Chromosome upgrades on reset and Up Quark divider is 11.': '物种重置时保留染色体升级，上夸克的除数改为 11。',
        'Chromosomeless base reward is 50*completions': '无染色体挑战的奖励底数改为 50 × 该挑战完成次数',
        'but Stem Cells no longer boost Cell gain.': '，但干细胞不再加成细胞产量。',
        'Unlock a new row of Taxonomy and Pluripotent double exponent is 1.07 but disable the multipliers from Heart II, XIV, XVI, XX, XXIII, and XXX.': '解锁分类学的新一行，多潜能 Pluripotent 花费的双重指数改为 1.07。心脏 II、XIV、XVI、XX、XXIII 和 XXX 的乘数失效。',
        "Unlock a new Species challenge and Up Quark's divider is 10 but disable Kidney XI, XIV, XV, and XVIII's effects on Air gain.": '解锁新的物种挑战，上夸克的除数改为 10。肾脏 XI、XIV、XV 和 XVIII 对空气产量的加成失效。',
        "Token II via Cell's double exponent is 18 + x/15,000.": '通过细胞获取代币 II 的花费公式中，双重指数改为 18＋x/15,000。',
        "Remove the /17 from COM I's ON effect's reward.": 'COM I 开启时的奖励公式移除 /17。',
        'Each 9th Nucleus after 150 subtracts 1 from its cost adder (max 30).': '细胞核超过 150 个后，每增加 9 个，细胞核花费公式中的加数就减少 1，最多减少 30。',
        'base is 2.25.': '的底数改为 2.25。',
        'Your best Cells and Stem Cells across Species resets is given upon reset and add 1 to the Tissue effect exponent.': '物种重置时，将细胞和干细胞恢复到历次物种重置中达到的最高数量。组织效果指数增加 1。',
        'TINE base is log10(Species) but disable Larynx, Primary Bronchi, Trachea, and Bronchioles and Nucleus Milestone 2 does not affect Tissue or Gene gain.': 'TINE 的底数改为 log10(物种)，但喉、一级支气管、气管和细支气管的肺挑战奖励失效，细胞核里程碑 2 也不再加成组织和基因产量。',
        'Per Token II gain 1.1x more genes but disable Chromosome V and Animals XXI, XXIII, and XXIV.': '每枚代币 II 使基因产量乘以 1.1，但染色体 V 以及动物 XXI、XXIII、XXIV 失效。',
        'TINE base is 1.36 but disable Organs IV, VI, VIII, and XI.': 'TINE 的底数改为 1.36，但器官 IV、VI、VIII 和 XI 失效。',
        "Token II via Cell's divider is 40,000 + 500 * Chromosomeless? completion.": '通过细胞获取代币 II 的花费公式中，除数改为 40,000＋500 ×「无染色体？」挑战完成次数。',

        'Species resets all prior content not permanently kept.': '物种重置会清除先前各层尚未永久保留的内容。',
        'Initial effect: Total Species + 1': '初始效果：累计物种数＋1',
        'However, every time the Species effect gets 10x larger,': '每当物种效果增至上一个阈值的 10 倍，',
        'square root effective (further) species.': '此后新增物种带来的增长就再取一次平方根。',
        'Initial gain: (log10(Animals)/900)': '初始收益：(log10(动物)/900)',
        'For unlocking Species, you always autobuy all energy buyables and': '解锁物种后，自动购买所有肠道能量购买项，',
        'you can bulk 5x more Energy and Token II buyables.': '能量和代币 II 购买项的批量购买数也变为 5 倍。',
        'Furthermore, some things in previous layers (Organs and Animals) have some text in': '器官和动物层的部分说明会显示为',
        'purple': '紫色', 'which are effects for unlocking Species.': '，表示解锁物种后生效的效果。',
    });
    dictionary.rules.unshift(
        [/^Effect ([IVX]+)$/, '效果 $1'],
        [/^Upgraded Effect ([IVX]+)$/, '强化效果 $1'],
        [/^Boosted Effect ([IVX]+)$/, '增幅效果 $1'],
        [/^Effect ([IVX]+)'s divider is (\d+)$/, '效果 $1 的除数改为 $2'],
        [/^Effect ([IVX]+)'s ([\d.]+) becomes ([\d.]+)$/, '效果 $1 的 $2 改为 $3'],
        [/^Token II buyables' cost exponent is ([\d.]+)$/, '代币 II 购买项的花费指数变为 $1'],
        [/^Total completions: (\d+)\/(\d+)$/, '完成次数：$1/$2'],
        [/^\*([^ ]+) \(\*([^ ]+) per\)$/, '×$1（每次 ×$2）'],
        [/^You have done (\S+) Species resets$/, '已完成 $1 次物种重置'],
        [/^Current gain: \(log10\(Animals\)(\/[\d,.e+-]+)?\)$/, '当前收益：(log10(动物)$1)'],
        [/^(\S+) Species resets?$/, '$1 次物种重置'],
        [/^affecting various things by (\S+)\.$/, '，当前物种效果为 $1。'],
        [/^The Species effect multiplies row (\d+) Taxonomy amounts per Nucleuses\/(\d*)$/, '分类学第 $1 行的产量乘以物种效果的相应次幂，指数为细胞核数/$2'],
        [/^The Species effect multiplies row (\d+) Taxonomy amounts per log2\(Chromosomes\)\/(\d*)$/, '分类学第 $1 行的产量乘以物种效果的相应次幂，指数为 log2(染色体数)/$2'],
        [/^The Species effect multiplies row (\d+) Taxonomy amounts per log10\(Token II\)\/(\d*)$/, '分类学第 $1 行的产量乘以物种效果的相应次幂，指数为 log10(代币 II)/$2']
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Ecosystems, Token II and the Mastery tree. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    Object.assign(dictionary.terms, {
        'Ecosystems': '生态系统', 'Ecosystem': '生态系统',
        'Mastery Tokens': '精通代币', 'Mastery Token': '精通代币',
        'Mastery tokens': '精通代币', 'Mastery token': '精通代币',
        'Mastery': '精通', 'Biomass': '生物量', 'Plants': '植物',
        'Ecosystem effect': '生态系统效果', 'Boosted Effect': '增幅效果',
        'Plant Milestones': '植物里程碑数', 'Plant Upgrades': '植物升级数',
        'Plant Milestone': '植物里程碑', 'Species Milestone': '物种里程碑',
        'Nucleuse Milestone': '细胞核里程碑', 'Nucleus Milestone': '细胞核里程碑',
        'Chromosome Milestone': '染色体里程碑', 'Animal Milestone': '动物里程碑',
        'Cell Milestone': '细胞里程碑', 'Organ Milestone': '器官里程碑',
    });
    Object.assign(dictionary.exact, {
        'Mastery': '精通 Mastery', 'Upgrade Tree': '升级树', 'Main': '主页',
        'Sell Mastery upgrades': '退还精通树升级', 'Doing so forces a Species reset': '退还时会立即进行一次物种重置',
        'LOCKED': '已锁定', 'Taxonomy Limit': '分类学上限',
        'Chromosomeless?': '无染色体？ Chromosomeless?', 'Nucleusless?': '无细胞核？ Nucleusless?',
        'Energyless?': '无能量？ Energyless?', 'Animaless?': '无动物？ Animaless?',
        'Ecosystems resets all prior content not permanently kept.': '生态系统重置会清除之前各层尚未永久保留的内容。',
        'Initial effect: (Total Ecosystems + 1)': '初始效果：(累计生态系统 + 1)',
        'Current effect: (Total Ecosystems + 1)': '当前效果：(累计生态系统 + 1)',
        'Initial gain: (log10(Species)-154)': '初始收益：(log10(物种)−154)',
        'For unlocking Ecosystems, permanently keep Organ upgrades, milestones, and resets,': '解锁生态系统后，永久保留器官升级、器官里程碑和器官重置次数，',
        "permanently keep Animal Achievements and permanently remove Contaminant buyables' base costs.": '永久保留动物成就，并移除污染物购买项的基础花费。',
        "permanently keep Animal Achievements and permanently remove Contaminant buyables' base costs. Furthermore, bulk 5x Token II.": '永久保留动物成就，并移除污染物购买项的基础花费。代币 II 的批量获取变为 5 倍。',
        'Ecosystem effect affects Species, Animal, Gene amounts.': '生态系统效果作用于物种、动物和基因的数量。',

        'Each milestone subtracts 1 from the Mastery III base and Strange Quark coefficient is 5': '每项生态系统里程碑使精通 III 花费公式的系数减少 1；奇夸克系数变为 5',
        'Up Quark coefficient is x': '上夸克系数变为 x',
        'and gain a Ecosystem reset per second': '；每秒增加 1 次生态系统重置次数',
        'Each Mastery token increases Ecosystem gain by 2% and gain 100% of Ecosystems on reset per second': '每枚精通代币使生态系统收益提高 2%；每秒获得本次重置可获得的全部生态系统',
        'Mastery I coefficient is 1,000 and each Chromosomeless increases the Taxonomy limit by 4': '精通 I 的系数变为 1,000；每次完成生态系统的「无染色体？」挑战，分类学上限增加 4',
        'Each Chromosomeless? gives an effective Chromosome for effect purposes and subtracts 1 from the Mastery IV adder': '「无染色体？」每完成一次，计算染色体效果时额外计入 1 条染色体，且精通 IV 的加数减少 1',
        "The Token II buyables' cost exponent is 1.18 but disable Tissues XV and Effect XXIV": '代币 II 购买项花费指数变为 1.18，组织 XV 和效果 XXIV 失效',
        'Pluripotent cost exponent is 1.05 but Kidney V and Kidney IX no longer affect Stem Cell gain': '多潜能购买项的花费指数变为 1.05；肾脏 V 和 IX 对干细胞产量的加成失效',
        'Strange Quark coefficient is 6 and Up Quark coefficient is x': '奇夸克系数变为 6，上夸克系数变为 x',
        'DNA gain exponent is multiplied by sqrt(Mastery Tokens) and halve Multipotent cost base': 'DNA 产量指数乘以精通代币数的平方根；多能购买项的花费底数减半',
        'Mastery V double exponent is 1.26 and start Energyless? with 10 less Nucleuses than the goal': '精通 V 的双重指数变为 1.26；开始「无能量？」时，初始细胞核数量为挑战目标减 10',
        'This row upgrades counts towards Plants II and log10(Nucleus) exponentiates Multipotent base and multiplies Biomass gain per upgrade': '本行升级也计入植物 II；多能购买项的底数取 log10(细胞核) 次方，每项生态系统升级都使生物量产量乘以 log10(细胞核)',
        "Token II buyables' exponent is 1.17": '代币 II 购买项的花费指数变为 1.17',
        "Token II buyables' exponent is 1.165 and remove the *1000 from the Plant formula": '代币 II 购买项的花费指数变为 1.165，并移除植物公式中的 ×1000',
        'Token II amount multiplies Biomass gain per Plant past 15 until 100 and unlock Biomass buyables': '植物超过 15 株后，每增加一株，生物量产量都乘以代币 II 数量，最多计至第 100 株；解锁生物量购买项',
        'Increase the double exponent of Organ gain to .41 but the Organ gain exponent is 1': '器官基础收益中的双重指数提高到 .41，器官收益指数变为 1',
        "Token II buyables' cost exponent is 1.16 but Bottom Quark base no longer depends on the column amount": '代币 II 购买项的花费指数变为 1.16，底夸克底数不再取决于同列总等级',
        "Token II via Stem Cell's double exponent becomes (200,000 + x/30)": '通过干细胞获取代币 II 的花费公式中，双重指数变为 (200,000 + x/30)',
        'Pluripotent exponent is 1.04 and Plants past 95 until 130 subtracts 1 from Sprout cost base': '多潜能购买项的花费指数变为 1.04；第 96 至 130 株植物每株使幼芽的花费底数减少 1',
        'Gain 1e10': '生物量产量乘以 1e10', '/1e39 biomass': '/1e39',
        'Autobuy Plant buyables and Mastery V': '自动购买植物购买项和精通 V',
        'and Mastery VI': '以及精通 VI',

        'Add .1 to the Chromosome cost exponent': '染色体花费指数增加 .1',
        'Add .1 to the Nucleus cost exponent': '细胞核花费指数增加 .1',
        'You only gain Energy from intestine buyables': '能量来源仅限肠道购买项',
        'Square root Animal and Gene gain': '动物和基因的产量均取平方根',
        'log10(Biomass)': 'log10(生物量)',
        'multiplies Biomass gain. This challenge counts towards Chromosomeless? and Nucleusless? completions for their primary effects.': '乘入生物量产量。本挑战的完成次数也计入「无染色体？」和「无细胞核？」的主要效果。',

        'Keep all prior automation, gain 3x Species resets, add 1 to the Cell effect exponent, and per milestone add 1 to the Species Gain exponent and five to the Taxonomy limit (max +50).': '保留此前全部自动化；物种重置次数变为 3 倍，细胞效果指数增加 1。每项生态系统里程碑使物种收益指数增加 1，分类学上限增加 5（上限合计最多增加 50）。',
        'Halve Multipotent base cost, you can always bulk Chromosomes, bulk 5x Token II buyables, and Mastery I cost adder is 21-milestones (minimum 0).': '多能购买项的基础花费减半，永久启用染色体批量获取；代币 II 购买项批量变为 5 倍，精通 I 花费加数变为 21−生态系统里程碑数（最低为 0）。',
        'Per reset keep a Species, Nucleus, Chromosome, and Animal upgrade and milestone and you can autobuy all Chromosome upgrades.': '每次生态系统重置多保留物种、细胞核、染色体和动物各一项升级及一项里程碑，并可自动购买全部染色体升级。',
        'Keep a Species upgrade and Token II upgrade per reset and unlock autobuyers for Species and Token II upgrades.': '每次生态系统重置多保留一项物种升级和一项代币 II 升级，并解锁这两类升级的自动购买。',
        'Keep a Species reset and Species challenge per reset and unlock an autobuyer for Nucleus upgrades but Animal Milestone 39 no longer multiplies Gene gain.': '每次生态系统重置多保留一次物种重置和一次物种挑战完成次数，解锁细胞核升级自动购买；动物里程碑 39 对基因产量的倍率失效。',
        'Keep a Species challenge per reset and autobuy Mastery I and Mastery II.': '每次生态系统重置多保留一次物种挑战完成次数，自动购买精通 I 和 II。',
        'Bulk 4x Token II, keep the first 3 rows of Mastery upgrades on sell, and autobuy Mastery III and Mastery IV.': '代币 II 的批量获取变为 4 倍，退还精通升级时保留前三行，自动购买精通 III 和 IV。',
        'Keep Token II content on reset and keep best Cells and best Stem Cells.': '重置时保留代币 II 内容，以及细胞和干细胞的历史最高数量。',
        'The Ecosystem effect exponent is milestones and Multipotent base is 2.5x less.': '生态系统效果指数变为生态系统里程碑数，多能购买项的底数除以 2.5。',
        'Unlock an Ecosystem challenge.': '解锁一项生态系统挑战。',
        "Ecosystem challenges count towards Chromosomeless effect and Token II via Cell's divider is 42,000.": '生态系统挑战的完成次数也计入无染色体挑战的效果；通过细胞获取代币 II 的除数变为 42,000。',
        'You start Chromosomeless? with 10 Nucleuses less than the goal and the Ecosystem gain exponent is .2 + .04 * Chromosomeless? completions.': '开始「无染色体？」时，初始细胞核数量为目标减 10。生态系统收益指数变为 .2 + .04 ×「无染色体？」完成次数。',
        'Add 50 to the Cell effect exponent and add 1.4 to the Tissue effect exponent but remove Cell upgrades.': '细胞效果指数增加 50，组织效果指数增加 1.4，移除细胞升级。',
        'You start Nucleusless? with 10 Nucleuses less than the goal and the Chromosome Milestone 19 limit is 500.': '开始「无细胞核？」时，初始细胞核数量为目标减 10；染色体里程碑 19 的上限变为 500。',
        "Token II via Cell's adder is 18 and per 10th Nucleus after 500 (max 1500) subtract .0001 from the Chromosome cost exponent.": '通过细胞获取代币 II 的加数变为 18。细胞核超过 500 后，每多 10 个使染色体花费指数减少 .0001，最多计至 1500 个。',
        'You can bulk buy Nucleuses.': '可批量获取细胞核。',
        'Each 5th Energyless? divides Pluripotent cost base by 10 and unlock Biomass.': '「无能量？」每完成 5 次，多潜能购买项的花费底数就除以 10；解锁生物量。',
        'Stem cost base is 28 and each Leaf divides Sprout base cost by 10 and each Stem divides Leaf base cost by 10 (minimum 1).': '茎的花费底数变为 28。每级叶使幼芽的基础花费除以 10，每级茎使叶的基础花费除以 10（最低为 1）。',
        'Plants after 90 subtract from the Mastery III coefficient until 100 and Plants after 95 subtract 1 from the Stem and Mastery I Cost base until 20.': '植物超过 90 株后，每株使精通 III 的系数减 1，此项最多将系数降至 100。超过 95 株后，每株使茎的花费底数减 1（最低 20）；第 96 至 100 株还各使精通 I 的花费系数减 1。',

        // Token² upgrades I–XXV. The source splits several names and powers across HTML nodes.
        'Up Quark divider is 7 and you can bulk 4x Token II buyables': '上夸克的除数变为 7，代币 II 购买项的批量购买数变为 4 倍',
        'Base Animal gain is 10': '动物的基础收益变为 10',
        'and per upgrade Species multiplies Gene gain': '；每项升级使基因产量乘以物种数量',
        "Token II via Stem Cell's divider is 2 + [this row upgrades]": '通过干细胞获取代币 II 的除数变为 2 + 本行升级数',
        'Per upgrade add 1 to the Species gain exponent and Totipotent cost base is 1e20': '每项升级使物种收益指数增加 1；全能购买项的花费底数变为 1e20',
        'Unlock Mastery Tokens and Chromosome Milestone 19 is capped at 300': '解锁精通代币，染色体里程碑 19 的上限变为 300',
        'Remove Cell minigames and divide Multipotent cost base by 20': '移除细胞小游戏，多能购买项的花费底数除以 20',
        'Each of the first 100 Mastery tokens subtracts 8 from the Species gain base divider': '前 100 枚精通代币每枚使物种基础收益的除数减少 8',
        'Unlock a new way to get Mastery Tokens, each Mastery Token adds 1 to the Species gain exponent (max 1000), and the Up Quark divider is 6': '解锁一种新的精通代币获取方式。每枚精通代币使物种收益指数增加 1（最多增加 1000），上夸克除数变为 6',
        "tesTINE cost base is 1.09 and log10(Energy) multiplies Species gain but disable Animal Milestone 16's gene effects": 'tesTINE 的花费底数变为 1.09，物种收益乘以 log10(能量)；动物里程碑 16 对基因的效果失效',
        "Token II via Cell's divider is 33,000 and unlock Boosted Effects": '通过细胞获取代币 II 的除数变为 33,000，解锁增幅效果',
        'Divide Multipotent base cost by 50 and multiply Organ gain exponent by 50': '多能购买项的基础花费除以 50，器官收益指数乘以 50',
        'Mastery III base cost is 241-[upgrades] and IN': '精通 III 的基础花费变为 241−升级数，IN',
        'tine base is 1.16': 'tine 的底数变为 1.16',
        'Nucleus Primary effect is x*log10(x) but Chromosome effect is x*.03 and disable Progression III': '细胞核的主效果变为 x × log10(x)，染色体效果变为 x × .03，「进程 III」失效',
        'Up Quark divider is 5 and per Mastery Token cbrt(upgrades) multiplies Species gain': '上夸克除数变为 5；每枚精通代币使物种收益乘以升级数的立方根',
        "Token II buyables' cost exponent is 1.2 but I'm divider is 100": "代币 II 购买项的花费指数变为 1.2，I'm 的除数变为 100",
        "Up Quark's divider is 4 and Token II divider is 38,600": '上夸克除数变为 4，通过细胞获取代币 II 的除数变为 38,600',
        'Oligopotent effect base is 2': '寡能购买项效果的底数变为 2',
        'but Omnipotent cost base is 10': '，万能购买项的花费底数变为 10',
        "Mastery I coefficient is 1140 and remove Up Quark's divider": '精通 I 系数变为 1140，移除上夸克的除数',
        "Token II buyables' cost exponent is 1.19": '代币 II 购买项的花费指数变为 1.19',
        "Token II via Cell's divider is 40,000 and INtes": '通过细胞获取代币 II 的除数变为 40,000，INtes',
        'cost base is 1.49': '的花费底数变为 1.49',
        'Upgraded Effect XXIII no longer boosts Species gain, Mastery IV adder is 82-[this row upgrades], and inTES': '强化效果 XXIII 对物种收益的加成失效，精通 IV 的加数变为 82−本行升级数，inTES',
        'cost base is 1.64': '的花费底数变为 1.64',
        'Pluripotent double exponent is 1.06 and log10(Mastery Tokens) multiplies Organ effect exponent': '多潜能购买项花费的双重指数变为 1.06，器官效果指数乘以 log10(精通代币数)',
        'The first five rows of Mastery upgrades are free and divide Multipotent base cost by 10': '精通树前五行免费，多能购买项的基础花费除以 10',
        'Chromosome Milestone 19 limit is 400 but disable Lung VIII and XIII': '染色体里程碑 19 的上限变为 400，肺 VIII 和 XIII 失效',
        'Levels of Token II via X are continually brought up to multiples of 100': '各项「通过资源获取代币 II」的等级会持续向上补齐至 100 的整数倍',

        // Mastery tree M11–M102.
        "Token II buyables' cost exponent is 1.21": '代币 II 购买项的花费指数变为 1.21',
        'Unlock a new way to get Mastery Tokens': '解锁一种新的精通代币获取方式',
        'Per upgrade per total Mastery Token (max 20) you have one more Chromosome for effect purposes': '计算染色体效果时，额外计入的染色体数等于代币升级总数 × 累计精通代币数（代币数最多计 20 枚）',
        'Animals base gain is 10': '动物基础收益变为 10',
        'Double Cell Milestone 40': '细胞里程碑 40 的效果翻倍',
        'make base is (gonna levels)': 'make 的底数变为 (gonna 等级)',
        'and you can buy both M 21 and M 22': '；M 21 和 M 22 可以同时购买',
        "Above upgrades are 1 Mastery Token cheaper, you can buy both M 31 and M 32, and Token II via Cell's divider is 37,200": '上方每项升级少花 1 枚精通代币，可同时购买 M 31 和 M 32；通过细胞获取代币 II 的除数变为 37,200',
        "make base exponent is .62 but Nucleus' secondary effect no longer affects I'm base (without this, the exponent is never above .56)": "make 的底数指数变为 .62；细胞核的次要效果对 I'm 底数的加成失效（没有这项升级时，该指数最多为 .56）",
        'make base exponent is .63, gain 10x Species, and the first three rows are permanently free': 'make 的底数指数变为 .63，物种收益变为 10 倍；精通树前三行永久免费',
        'Mastery I coefficient is 1245 and Up Quark divider is 2': '精通 I 系数变为 1245，上夸克除数变为 2',
        "Mastery III's exponential base is 1.01 and": '精通 III 的指数底数变为 1.01，',
        'testine cost is 1.01': 'testine 的花费变为 1.01',
        "but add 27 to Mastery III's coefficient": '；精通 III 的系数增加 27',
        'Each upgrade in this row or lower adds 1 to the Token II via Stem Cell divider': '精通树本行及下方每项已购买的升级，都使通过干细胞获取代币 II 的除数增加 1',
        'Add 1 to the Tissue effect exponent': '组织效果指数增加 1',
        'Add 1 to the Cell effect exponent': '细胞效果指数增加 1',
        'cost base is 1.81': '的花费底数变为 1.81',
        'M 72, 82, 83 and 84 are all permanently free and unlock a new way to get Mastery Tokens': 'M 72、82、83 和 84 永久免费，并解锁一种新的精通代币获取方式',
        'Each Mastery Token after 300 adds .02 to the Ecosystem effect exponent and get 500 Nucleuses when not in challenges': '精通代币超过 300 枚后，每枚使生态系统效果指数增加 .02；在挑战外获得 500 个细胞核',
        'M 71 and M 61 are permanently free and Strange Quark coefficient is 7': 'M 71 和 M 61 永久免费，奇夸克系数变为 7',
        "Selling Mastery upgrade permanently keeps the first seven rows, Token II via Cell's adder is 19, and subtract 2 from Mastery IV adder": '退还精通升级时永久保留前七行；通过细胞获取代币 II 的加数变为 19，精通 IV 的加数减少 2',
        'Mastery III scaling becomes 1.16': '精通 III 的花费增长项变为 1.16',
        'and make exponent is .67': '，make 的指数变为 .67',
        'Nucleuses past 2030 affect Plants II and each Plant until 300 adds 1 to the Taxonomy cap': '细胞核超过 2030 的部分也计入植物 II；前 300 株植物每株使分类学上限增加 1',
        'Buying a Token II buyable buffs all the other buyables in its column (denoted by C),': '每次购买代币 II 购买项，会强化同列的其他购买项（列等级记作 C），',
        'and nerfs the buyables in its row (denoted by R).': '并削弱同一行的购买项（行等级记作 R）。',
        'Current tetrational scaling formula:': '当前四阶运算缩放公式：',
        'WARNING: The other tabs may cause large amounts of lag.': '其他页签可能明显拖慢游戏。',
        'Only selected currencies have tabs,': '目前仅部分资源有独立页签。',
        "if you'd want a currency to have a tab, let me know!": '可向原作者建议增加其他资源页签。',
        '500 Ecosystems and 2 Chromosomeless?': '500 个生态系统，且「无染色体？」完成 2 次',
        'is initially 1 and is multiplied by the following factors': '初始为 1，再逐项乘以下列系数',
        'is multiplied by the following factors': '逐项乘以下列系数',
        'are initially 1 and boosted as follows.': '初始都为 1，受到下列加成。',
        'are initially 1 and are multiplied by the following factors': '初始都为 1，逐项乘以下列系数',
        'is initially 400 and the following factors add to it': '初始为 400，再加上下列各项',
        'The DNA gain exponent is': 'DNA 产量指数为', 'The Organ effect exponent is': '器官效果指数为',
        'Stem Cell gain is (': '干细胞产量为 (', 'Air gain is': '空气产量为', 'Energy gain is': '能量产量为',
        'Contaminant gain is': '污染物产量为', 'Taxonomy cap is': '分类学上限为',
        'all dilated ^': '整体膨胀，膨胀指数为',
        'Sprout multiplies': '幼芽提供乘数，作用于', 'Leaf multiplies': '叶提供乘数，作用于',
        'Stem multiplies': '茎提供乘数，作用于', 'Flower multiplies': '花提供乘数，作用于',
    });
    dictionary.rules.unshift(
        [/^Current gain: \(log10\(Species\)-([^)]*)\)$/, '当前收益：(log10(物种)−$1)'],
        [/^affecting most prior currency gain by (\S+)\.$/, '使前面大多数资源的产量乘以 $1。'],
        [/^You have done (\S+) Ecosystems resets$/, '已完成 $1 次生态系统重置'],
        [/^(\S+) Ecosystem resets?$/, '$1 次生态系统重置'],
        [/^Chromosomeless base is (\S+)$/, '无染色体挑战的底数为 $1'],
        [/^subtract (\S+) from the Species base gain divider, and add (\S+) to base Ecosystem gain$/, '物种基础收益的除数减少 $1，生态系统基础收益增加 $2'],
        [/^Multiply Ecosystem gain by (\S+) per challenge for a total of (\S+)$/, '每次完成挑战使生态系统收益乘以 $1，当前合计 ×$2'],
        [/^Add (\S+) to the Cell effect exponent and subtract (\S+) from the Mastery I coefficient$/, '细胞效果指数增加 $1，精通 I 系数减少 $2'],
        [/^Completions: (\S+)$/, '完成次数：$1'],
        [/^Purchase (M \d+) to unlock me!$/, '先购买 $1 解锁此项'],
        [/^Purchase (?:either )?(M \d+) or (M \d+) to unlock me!$/, '先购买 $1 或 $2 解锁此项'],
        [/^Purchase both (M \d+) and (M \d+) to unlock me!$/, '同时拥有 $1 和 $2 后解锁此项'],
        [/^You have a total of (\S+) Mastery Tokens\.$/, '累计获得 $1 枚精通代币。'],
        [/^You have a total of (\S+) Token II's$/, '累计获得 $1 枚代币 II'],
        [/^Column total amount: (.+)$/, '列总等级：$1'],
        [/^Left column amount: (.+)$/, '左列总等级：$1'],
        [/^Right column amount: (.+)$/, '右列总等级：$1'],
        [/^(\S+) total tokens$/, '累计获得 $1 枚代币'],
        [/^: \+([^ ]+) to Omnipotent base$/, '：万能购买项底数 +$1'],
        [/^: \+([^ ]+) to Tissue effect exponent$/, '：组织效果指数 +$1'],
        [/^: -([^ ]+) to effective Tokens$/, '：用于计算的有效代币数 −$1'],
        [/^: \+([^ ]+) to Token tetrational divider$/, '：代币四阶运算的除数 +$1'],
        [/^: \*([^ ]+) to Token tetrational divider$/, '：代币四阶运算的除数 ×$1'],
        [/^: \*([^ ]+) to Energy and Air gain$/, '：能量和空气产量均 ×$1'],
        [/^You need (\S+) (Cells|Tissues) to unlock this buyable$/, '达到 $1 $2 后解锁此购买项'],
        [/^(\S+) Chromosomeless\?$/, '「无染色体？」完成 $1 次'],
        [/^(\S+) Nucleusless\?$/, '「无细胞核？」完成 $1 次'],
        [/^(\S+) Energyless\?$/, '「无能量？」完成 $1 次'],
        [/^(\S+) Animaless\?$/, '「无动物？」完成 $1 次'],
        // Formula breakdown tabs color A/B/C/D, splitting the operation and the numeric factor.
        [/^(Ecosystem|Species|Animal|Gene|Cell|Tissue|Organ|DNA) gain is (\S+)\*$/, '$1 产量为 $2 ×'],
        [/^Base biomass gain is (\S+) \($/, '基础生物量产量为 $1 ('],
        [/^(.+) (?:multiplies|multiply|multplies)$/, '$1 提供乘数，作用于'],
        [/^(.+) divides$/, '$1 提供除数，作用于'],
        [/^by (\S+)$/, '：$1'],
        [/^(.+) adds (\S+) to$/, '$1 提供加数 $2，作用于'],
        [/^initally (\S+) and is affected by the following factors$/, '初始为 $1，再应用下列修正'],
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Plants and Biomass in The Tree of Life 2.068 and continuation 2.071.2. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    // The Cell tab also uses "Stem"; only the title of Plant buyable 13 means a plant stem.
    zh.buyableTitles = Object.assign({}, zh.buyableTitles, { pl: { 13: '茎 Stem' } });
    Object.assign(zh.terms, {
        'Plants': '植物', 'Plant': '植物', 'Biomass': '生物量',
        'Nucleus': '细胞核', 'Nucleuses': '细胞核',
        'Ecosystems': '生态系统', 'Humans': '人类',
        'Plant upgrades': '植物升级数', 'Plant milestones': '植物里程碑数',
        'Plant Milestones': '植物里程碑数', 'Leaf levels': '叶等级',
        'Ecosystem Challenges': '生态系统挑战总完成次数',
    });
    Object.assign(zh.exact, {
        'Sprout': '幼芽 Sprout', 'Leaf': '叶 Leaf', 'Flower': '花 Flower',
        'Reset for Plants': '重置以获得植物',
        'Get a Plant upgrade': '获得一项植物升级',
        'multiplying Biomass gain by Biomass': '使生物量产量乘以当前生物量',
        'Plants forces an Ecosystem reset.': '获得植物时会触发生态系统重置。',
        'Effect formula: (.2+x/100)/(1+x/100)': '植物效果公式：(.2+x/100)/(1+x/100)，x 为植物数量。',
        'Initial Biomass gain: log10(Ecosystems)-100': '初始生物量产量：log10(生态系统)−100',
        "Each buyable's effect on Biomass is softcapped at e10000": '每个购买项对生物量的产量倍率在 e10000 处分别触发软上限。',
        '[Ecosystem Challenges]^x': '[生态系统挑战总完成次数]^x',
        '[Leaf levels]^x': '[叶等级]^x',
        '(Nucleus-SUB)^x': '(细胞核−2100)^x',

        // Plants I–XX
        "Mastery V's double exponent is 1.25 and each Plant adds 1 to the Species and Animal gain exponents and .1 to the Ecosystem gain exponent": '精通 V 的二重指数变为 1.25。每株植物使物种与动物的产量指数各增加 1，生态系统产量指数增加 .1。',
        'Per upgrade per Mastery Token past 500 gain 1% more Biomass': '累计精通代币超过 500 后，每多一枚，每项计入的植物升级就使生物量产量再乘以 1.01。',
        "Plants (minimum 1, maximum 160) exponentiate base Biomass gain and Mastery II's base is 7": '生物量基础产量取植物数量次方（指数最低为 1，最高为 160）。精通 II 的底数变为 7。',
        'Taxonomy amounts gains are raised ^1.001 and each Animaless? adds 225 to the Token II via Cell divider': '分类学各格的产量取 1.001 次方。Animaless? 挑战每完成一次，通过细胞获取代币 II 的花费公式中除数增加 225（最多计入 100 次）。',
        'Per upgrade subtract 1 from the Mastery III coefficient and each 8th Animaless? after 20 divides Oligopotent cost base by 10': '每项植物升级使精通 III 的系数减少 1。Animaless? 挑战超过 20 次后，每再完成 8 次，寡能 Oligopotent 的花费底数除以 10。',
        'Each 27th Plant (up to 5 times) divides Totipotent cost base by 10 and adds .2 to the Cells effect exponent': '每获得 27 株植物，全能 Totipotent 的花费底数除以 10，细胞效果指数增加 .2（最多生效 5 次）。',
        'make exponent is .65 and you can bulk 5x Token II': 'make 的指数变为 .65，代币 II 的批量获取上限变为 5 倍。',
        'Up Quark effect is now': '上夸克 Up Quark 的效果变为',
        'multiplies Ecosytem and Biomass gain': '作为生态系统与生物量的产量倍率。',
        'make exponent is .66 and you can bulk buy plants': 'make 的指数变为 .66，可一次重置获得多株植物。',
        "Up Quark exponent's cbrt is sqrt": '上夸克 Up Quark 效果公式中的立方根改为平方根。',
        'make exponent is .69 and you can bulk 1000x Token II buyables': 'make 的指数变为 .69，代币 II 购买项的批量购买上限变为 1000 倍。',
        'make exponent is .70 and you can bulk 5x Token II': 'make 的指数变为 .70，代币 II 的批量获取上限再乘以 5。',
        "Token II buyables' cost exponent is 1.155": '代币 II 购买项的花费指数变为 1.155。',
        "Up Quark's double exponent is .6 and": '上夸克 Up Quark 的效果改为 x^(植物里程碑数^.6)。',
        "per second gain 1e10x less Biomass than the Biomass you'd need have to have equal amount and gain per second": '当生物量存量与每秒产量数值相等时，取对应的生物量，除以 1e10，作为每秒额外生物量产量。',
        'Totipotent double exponent is 1.04 and each 3rd Plant after 105 (max 10 times) subtracts .01 from the Mastery V double exponent': '全能 Totipotent 的花费公式中，等级的指数变为 1.04。植物超过 105 株后，每增加 3 株，精通 V 的二重指数减少 .01（最多生效 10 次）。',
        'Multipotent double exponent is 1.04': '多能 Multipotent 的花费公式中，等级的指数变为 1.04。',
        'Each Plant past 100 multiplies DNA gain exponent by 1.01 (softcap at 500)': '植物超过 100 株后，每多一株，DNA 产量指数乘以 1.01。超过 500 株后，加成增长减缓。',
        'Plants reset nothing': '植物重置保留此前的进度。',
        'Unlock humans': '解锁人类。',
        "and make's exponent is .75": '同时，make 的指数变为 .75。',
        "and make's exponent is .76": '同时，make 的指数变为 .76。',

        // Milestone rewards may be split into several text nodes by colored text or a superscript.
        "Each Energyless after 33 triples Biomass gain and Up Quark's coefficient is C": 'Energyless? 挑战超过 33 次后，每多完成一次，生物量产量变为 3 倍。上夸克 Up Quark 的系数变为 C',
        'Per milestone log10(Chromosomes) multiplies Biomass and Ecosystem gain.': '每项植物里程碑都使生物量与生态系统的产量乘以 log10(染色体)。',
        'Unlock a Ecosystem challenge and each of the first fifty plants subtracts 1 from the Mastery I base and Plants II counts every Mastery Token.': '解锁一项生态系统挑战。前 50 株植物每株使精通 I 的底数减少 1。植物 II 现在计入全部精通代币。',
        'Remove the -100 from Biomass base gain and make exponent is .64.': '移除生物量基础产量公式中的 −100，make 的指数变为 .64。',
        'Animal gain double exponent is .16 .': '动物产量公式中的二重指数变为 .16。',
        'Nucleuses past 1200 count towards Plants II and multiply Ecosystem gain.': '细胞核超过 1200 后，超出的数量计入植物 II，并作为生态系统产量的倍率。',
        "Up Quark's coefficient is C": '上夸克 Up Quark 的系数变为 C',
        'Each Sprout gives an effective Chromosome.': '每级幼芽 Sprout 提供 1 条有效染色体。',
        'Totipotent base is raised to log10(Plants).': '全能 Totipotent 的效果底数取 log10(植物数量) 次方。',
        'Organs effect exponent is multiplied by Token II.': '器官效果的指数乘以累计获得的代币 II 数量。',
        'Mastery II base is 6.': '精通 II 的底数变为 6。',
        'Animal Milestones 13 and 18 no longer multiply Animal gain.': '动物里程碑 13 和 18 对动物产量的倍率加成失效。',
        'Contaminant gain is only affected by its buyables.': '污染物产量仅受污染物购买项影响。',
        'Sprout and Leaf levels divide Stem base by 10 (minimum 1).': '幼芽和叶的每一级都使茎的初始花费除以 10，最低为 1。',
        'Plant Milestone 3 limit is 75 and Token II via Cell becomes 40 + x/400,000.': '植物里程碑 3 的计数上限提高到 75 株。通过细胞获取代币 II 的购买项达到 2,933,333 级后，花费公式的双重指数变为 40 + x/400,000。',
        'Flower subtractor is 3600 - 100 * milestones (min 0).': '花的效果底数中，从细胞核数量扣除的数值变为 3600 − 100 × 植物里程碑数，最低扣除 0。',
        'make exponent is .68 and Plant buyables after the first 440 (maxes at 2222 Plants) multiply Ecosystem gain by 1.2.': 'make 的指数变为 .68。植物购买项的总等级超过 440 后，每多一级使生态系统产量乘以 1.2，总等级最多计入 2222。',
        'make exponent is .71.': 'make 的指数变为 .71。',
        'Chromosome Milestone 26 no longer multiplies DNA gain exponent.': '染色体里程碑 26 对 DNA 产量指数的倍率加成失效。',
        "make exponent is .72 and Up Quark's Plant upgrades becomes Plant milestones.": 'make 的指数变为 .72。上夸克 Up Quark 的效果改用植物里程碑数量计算。',
        "Token II buyables' cost exponent is 1.15.": '代币 II 购买项的花费指数变为 1.15。',
        'Omnipotent double exponent is 1.04.': '万能 Omnipotent 的花费公式中，等级的指数变为 1.04。',
        'Oligopotent double exponent is 1.04 and make exponent is .73.': '寡能 Oligopotent 的花费公式中，等级的指数变为 1.04，make 的指数变为 .73。',
        'Totipotent base is Plants': '全能 Totipotent 的效果底数变为植物数量',
        'and if you have more than 121 Plants the Mastery II base is 5.': '；植物超过 121 株后，精通 II 的底数变为 5。',
        'Mastery III base is .002 less per Plant past 130 (max 5 times).': '植物超过 130 株后，每多一株，精通 III 的底数减少 .002（最多生效 5 次）。',
        'make exponent is .74 .': 'make 的指数变为 .74。',
    });
    zh.rules.unshift(
        [/^Get ([\d,]+) Plant upgrades$/, '获得 $1 项植物升级'],
        [/^Get ([\d,]+) Plants$/, '获得 $1 株植物'],
        [/^raising effective Biomass to the (\S+)-th power$/, '使有效生物量取 $1 次方'],
        [/^(\S+) Plants and (\S+) Biomass$/, '$1 株植物，$2 生物量'],
        [/^: \*([^ ]+) to Biomass gain$/, '：生物量产量 ×$1'],
        [/^Req: (\S+) \/ (\S+) Biomass$/, '重置所需生物量：$1 / $2'],
        [/^Formula: (1000\*10\^x|10\^x)$/, '公式：$1']
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Additional interface text from the Chemistry Continued edition. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'The Tree of Life — Chemistry Continued': '生命树 · 化学续篇',
        'Import from file': '从文件导入', 'Export to file': '导出为文件',
        'Import a local save as a new slot': '从本地文件导入到新存档槽',
        'Reading save file...': '正在读取存档文件……',
        'Your existing save slots are kept. The imported save opens in a separate slot.': '导入的存档将在新槽位打开，原有槽位全部保留。',
        'Invalid save file.': '存档文件无效。',
        'This is not a Tree of Life save.': '请选择《生命树》的存档文件。',
        'Invalid save file. Existing saves were kept.': '存档文件无效。已保留原有存档。',
        'Unlocked': '已解锁', 'Locked': '未解锁',
        'Old': '旧版', 'Sell-all': '卖出全部',
        'Sell all coin upgrades': '卖出全部硬币升级',
        '(Does not give coins back)': '（不返还硬币）',
        'You passively gain coins. Hold shift to see upgrade numbers and when upgrades get locked.': '硬币会自动积累。按住 Shift 可查看升级编号和锁定条件。',
        'At any time you can remove all upgrades, but you do NOT get coins back.': '可随时移除全部硬币升级，花费的硬币不会返还。',
    });
    // The publisher composes unlock hints from predicates. Substitute only the
    // vocabulary of that sentence so identifiers and player-entered text stay intact.
    function unlockHint(_, kind, elsewhere, title, condition) {
        const labels = {
            'more than': '超过', 'at least': '至少', 'less than': '低于', 'at most': '至多',
            'exactly': '恰好', 'purchase': '购买', 'unlock': '解锁', 'complete': '完成',
            'milestone': '里程碑', 'milestones': '里程碑', 'resets': '重置次数',
            'upgrades purchased': '已购升级', 'levels of': '购买项等级：',
            'completions of': '完成次数：', 'effect of Gem': '宝石效果：',
            ' and ': ' 且 ', ' or ': ' 或 ', 'best': '历史最高', 'total': '累计',
        };
        // Milestone requirements use lowercase resource names even when their layer
        // is capitalized. Keep the amount intact, including large-number notation.
        const description = condition
            .replace(/\b([\d.,eE+^-]+) total tokens\b/gi, '累计获得 $1 枚代币')
            .replace(/\bTokens? milestone (\d+)\b/gi, '达成代币里程碑 $1')
            .replace(/ and | or |\b(more than|at least|less than|at most|exactly|purchase|unlock|complete|milestones?|resets|upgrades purchased|levels of|completions of|effect of Gem|best|total)\b/g, word => labels[word])
            .replace(/(购买|解锁|完成) /g, '$1').replace(/ ?\(/g, '（').replace(/\)/g, '）');
        return '下一项' + (kind === 'upgrade' ? '升级' : '购买项') + (elsewhere ? '（其他分区）' : '')
            + '：' + root.LifeI18n.translate(title) + '。解锁条件：' + (
                condition.startsWith('(') && condition.endsWith(')') ? description.slice(1, -1) : description
            );
    }
    zh.rules.unshift(
        [/^Next (upgrade|buyable)( in another section)?: (.+?) — unlocks after (.+)\.$/, unlockHint]
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Hydrogen, deuterium and the H₂ branch. Translate only displayed text. */
(function (root) {
    'use strict';
    const dict = root.LIFE_ZH;
    const resources = { Hydrogen: '氢', Deuterium: '氘', 'Atomic Hydrogen': '氢分子' };
    Object.assign(dict.terms, resources, { tokens: '代币' });
    Object.assign(dict.exact, resources, {
        'Introduction': '新手指南',
        'Welcome to TREE OF LIFE!': '欢迎来到《生命树》！',
        'There are six pieces of information you should be aware of:': '开始前，先了解这六件事。',
        'First, this game has (currently) three modes, Easy, Hard, and Extreme, each having a different effect. To access and select modes go to the info tab (the blue i in the top left corner) and click "Show mod selection tab", though it is recommended to play normal mode first.': '一、初次游玩建议选普通模式。另外还有简单、困难和极限三种模式，各有不同的规则。点击左上角蓝色的 i 打开说明，再点击“显示模式选择”即可切换。',
        'Second, the game is balanced around 60 to 250 second waits (at most), so if you find yourself waiting longer than that for seemingly no reward, try something else!': '二、游戏通常只需要等 60 到 250 秒。如果等得更久仍没有进展，可以试试别的升级或玩法。',
        'Third, there is a save bank. View it by going to the info tab and clicking "Show built in saves" and scrolling down.': '三、游戏内置了不同进度的存档。在说明页点击“显示内置存档”，再向下滚动即可查看。',
        'Fourth, this game is designed to be played on a computer on Google Chrome. If this does not apply to you there might be some bugs or other issues you run into.': '四、游戏以电脑版 Google Chrome 为开发环境。使用其他浏览器或设备时，可能会遇到兼容问题。',
        'Fifth, there are ways to force toggle shift and control for seeing various details in the info tab.': '五、按住 Shift 或 Ctrl 可以查看更多细节。也可以在说明页锁定这两个键的按下状态。',
        'Finally, you can click and drag to buy lots of upgrades at once!': '六、按住鼠标划过多个升级按钮，即可连续购买。',
        'Show mod selection tab': '显示模式选择',
        'Hide mod selection tab': '隐藏模式选择',
        'Show mode selection tab': '显示模式选择',
        'Hide mode selection tab': '隐藏模式选择',
        'ln([best Hydrogen]) multiplies Life Point gain': '生命点产量乘以 ln(氢的历史最高量)',
        'ln([best Hydrogen]) multiplies Life Point gain and unlock the Labratory': '生命点产量乘以 ln(氢的历史最高量)，并解锁实验室',
        'Each upgrade adds 1 to the Hydrogen gain formula maximum': '每项氢层升级使氢的基础产量上限增加 1',
        '1+Achievements multiplies Hydrogen gain': '氢产量乘以（成就数 + 1）',
        'Raise Hydrogen I to ln([Hydrogen upgrades]': '氢 I 的效果取 ln(氢层升级数) 次方',
        'Raise Hydrogen I to ln([Hydrogen upgrades] and unlock the Laboratory': '氢 I 的效果取 ln(氢层升级数) 次方，并解锁实验室',
        // Isotope and molecule symbols span sup/sub elements in the original.
        'Unlock Deuterium (': '解锁氘（',
        'H) and Atomic Hydrogen (H': 'H）和氢分子（H',
        ') upgrades, but buying one vastly increases the price of and hides the other': '）升级。选定一条路线后，另一条会暂时隐藏，价格大幅上涨。',
        'Search through your Hydrogen to find the special .02% -- Deuterium': '每秒从现有的氢中提取 0.02% 作为氘',
        'ln(ln(10+[best Deuterium])) multiplies Life Point and Hydrogen gain': '生命点与氢的产量乘以 ln(ln(10 + 氘的历史最高量))',
        'ln([best Deuterium]) multiplies Deuterium gain': '氘产量乘以 ln(氘的历史最高量)',
        'Raise Deuterium II to the number of upgrades in this row': '氘 II 的效果以本行已购升级数为指数',
        'Each upgrade raises Life Point gain ^1.01': '每项氢层升级使生命点产量取一次 1.01 次方',
        'Wait for your Hydrogen to cool and bond at a brisk .1% rate': '每秒有 0.1% 的氢冷却并结合成氢分子',
        'Upgrades in this row ^ .8 raise Hydrogen III effect': '氢 III 的效果以（本行已购升级数）的 0.8 次方为指数',
        'Make the ln in Hydrogen I a log2': '氢 I 的自然对数改为以 2 为底',
        'Hydrogen III affects Life Points': '氢 III 的倍率也加成生命点产量',
        'You lose .12% less Hydrogen per second': '氢每秒的损耗率降低 0.12 个百分点',
        'ln(3+[Atomic Hydrogen])^': '获得 ln(3 + 氢分子数)^',
        'multiplies Deuterium gain': '倍的氘产量',
        'ln(3+[Deuterium])^': '获得 ln(3 + 氘量)^',
        'multiplies Atomic Hydrogen gain': '倍的氢分子产量',
        'Double Hydrogen II and make the ln in Hydrogen IV a log2': '氢 II 的效果翻倍，氢 IV 的对数改为以 2 为底',
        'Unlock a minigame to increase': '解锁小游戏以提高',
        ', but square Hydrogen X cost': '，同时将氢 X 的价格平方',
        ', but square Hydrogen IX cost': '，同时将氢 IX 的价格平方',
        'Both minigames always tick, autobuy a B buyable once per second, and gain 1e5x A Points': '两个小游戏持续运行。每秒自动购买一项 B 升级，A 点数产量变为 10 万倍',
        'Autobuy A buyables and autobuy 10x as fast, remove the softcap for B buyables, and add 1 to Violet base': '自动购买 A 升级，自动购买速度变为 10 倍。移除 B 升级的软上限，紫色底数加 1',
        'Autobuy A buyables and autobuy 10x as fast, add 1 to Violet base, and unlock a Hydrogen Science buyable': '自动购买 A 升级，自动购买速度变为 10 倍。紫色底数加 1，并解锁一项氢科学购买项',
        'ln(White) multiplies White effect': '白色效果乘以 ln(白色数量)',
        '^.5 in the color production formula becomes ^.52': '颜色产量公式的指数从 0.5 提升至 0.52',
        "^.5 in the color production formula becomes ^.52 and remove 6 Decaseconds' base cost": '颜色产量公式的指数从 0.5 提升至 0.52，并移除“60 秒”的基础花费',
        '^.52 in the A production formula becomes ^.524 and unlock Carbon (C) and Oxygen (O)': 'A 产量指数从 0.52 提升至 0.524，并解锁碳（C）和氧（O）',
        '^.52 in the A production formula becomes ^.57 and unlock Carbon (C) and Oxygen (O)': 'A 产量指数从 0.52 提升至 0.57，并解锁碳（C）和氧（O）',
        'Per upgrade multiply Life Points by Carbon': '每项氢层升级使生命点产量乘一次当前碳量',
        'Oxygen IV affects Carbon gain and double autobuyer speed': '氧 IV 的效果也加成碳产量，自动购买速度翻倍',
        'sqrt(log10(Life Points)) multiplies Carbon and Oxygen gain': '碳和氧的产量乘以 √log₁₀(生命点)',
        'Square the ln(x) term in White and add a log10(x) term to Green': '将白色公式中的 ln(x) 平方，绿色公式增加一项 log₁₀(x)',
        'Unlock tokens': '解锁代币',
        'Unlock tokens and a Oxygen Science upgrade': '解锁代币和一项氧科学升级',
        'Requires token Upgrade 71': '需要代币升级 71',
        'Requires token Upgrade 72': '需要代币升级 72',
        'Hold shift for effect': '按住 Shift 查看效果',
        'Gain 10x coins and min(5, log10(coins + 10)) multiplies Oxygen per upgrade': '硬币产量变为 10 倍。每项氢层升级使氧产量乘以 log₁₀(硬币 + 10)，每项最高 5 倍',
        'Gain 10x coins and max(5, log10(coins)) multiplies Oxygen per upgrade': '硬币产量变为 10 倍。每项氢层升级使氧产量乘以 log₁₀(硬币)，每项最低 1 倍、最高 5 倍',
        'ln(Carbon) multiplies Near-ultraviolet base': '近紫外线底数乘以 ln(碳量 + 10)',
        'Add .01 to Constant base and you can buy all 3 row 7 coin upgrades': '常数底数增加 0.01，硬币第 7 行的三项升级都可购买',
        'Square Oxygen I and remove the -9': '氧 I 的效果平方，并移除公式中的 −9',
        'Change token buyable costs from ceiling to rounding': '代币购买项的花费改为四舍五入',
        'Square Oxygen IV but you lose 50 times more Carbon and Oxygen per second': '氧 IV 的效果平方，碳和氧的每秒损耗变为 50 倍',
        'Per token per upgrade multiply Microwave base by 1.01': '每枚代币使每项氢层升级将微波底数乘以 1.01',
        'Raise token buyable costs ^.9 (ceilinged)': '代币购买项的花费取 0.9 次方，再向上取整',
        'Change token buyable exponent to .8': '代币购买项的花费指数降至 0.8',
        'Change token buyable exponent to .7': '代币购买项的花费指数降至 0.7',
        '[Hydrogen upgrades]': '氢层升级数',
        '[Hydrogen upgrades]*2': '氢层升级数 × 2',
        '1+[Achievements]': '1 + 成就数',
        'ln([Hydrogen upgrades]': 'ln(氢层升级数)',
        'log2([Hydrogen upgrades]': 'log₂(氢层升级数)',
        'ln(ln(10+[best Deuterium]))': 'ln(ln(10 + 氘的历史最高量))',
        '(ln(ln(10+[best Deuterium])))^[this row upgrades]': '(ln(ln(10 + 氘的历史最高量)))^本行已购升级数',
        'ln(best Deuterium])': 'ln(氘的历史最高量)',
        '1.01^[upgrades]': '1.01^氢层升级数',
        '[this row upgrades] ^ .8': '本行已购升级数 ^ 0.8',
        '[upgrades]': '升级数',
        '1.5*[upgrades]': '1.5 × 升级数',
        'sqrt(log10(Life Points))': '√log₁₀(生命点)',
        'min(5, log10(coins + 10))': 'min(5, log₁₀(硬币 + 10))',
        'min(5, log10(coins))': 'min(5, log₁₀(max(10, 硬币)))',
        'ln(Carbon + 10)': 'ln(碳量 + 10)',
        'Formula: .0002 * Hydrogen * [multipliers]': '产量公式：0.0002 × 氢量 × 总倍率',
        'Formula: .001 * Hydrogen * [multipliers]': '产量公式：0.001 × 氢量 × 总倍率',
        'Estimated time: Infinite Time': '按当前产量无法达到',
    });
    dict.rules.unshift(
        [/^You are gaining (.+?) (Hydrogen|Deuterium|Atomic Hydrogen) per second$/, (_, value, name) => '每秒产生 ' + value + ' ' + resources[name]],
        [/^You are losing (.+)% of your (Hydrogen|Deuterium|Atomic Hydrogen) per second$/, (_, rate, name) => '每秒损失现有' + resources[name] + '的 ' + rate + '%'],
        [/^Your best (Hydrogen|Deuterium|Atomic Hydrogen) is (.+) and you are netting (.+) \1 per second$/, (_, name, best, net) => resources[name] + '的历史最高量为 ' + best + '，每秒净增 ' + net],
        [/^Formula: min\((.+),ln\(points\)\)\*\[multipliers\]$/, '产量公式：min($1, ln(生命点)) × 总倍率'],
        [/^(ln|log2)\(\[best Hydrogen\]\)$/, (_, fn) => (fn === 'ln' ? 'ln' : 'log₂') + '(氢的历史最高量)'],
        [/^\((ln|log2)\(\[best Hydrogen\]\)\)\^\[Hydrogen IV effect\]$/, (_, fn) => '(' + (fn === 'ln' ? 'ln' : 'log₂') + '(氢的历史最高量))^(氢 IV 效果)'],
        [/^\(1\+\[Achievements\]\)\^(.+)$/, '(1 + 成就数)^$1'],
        [/^ln\(3\+\[(Atomic Hydrogen|Deuterium)\]\)\^(.+)$/, (_, name, power) => 'ln(3 + ' + resources[name] + '量)^' + power],
        [/^Estimated time: (.+)$/, (_, time) => '预计还需 ' + time.replace(/([\d.]+)(µs|ms|[smhdy])\b/g, (_, n, unit) => n + ({'µs':' 微秒', ms:' 毫秒', s:' 秒', m:' 分', h:' 小时', d:' 天', y:' 年'})[unit])],
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Display text for the color wheel (A), B purchases and the symbol game (C). */
(function (root) {
    'use strict';
    const dict = root.LIFE_ZH;
    const colors = {Red:'红色', Orange:'橙色', Yellow:'黄色', White:'白色', Green:'绿色', Violet:'紫色', Indigo:'靛色', Blue:'蓝色'};
    Object.assign(dict.terms, {
        'A Points': 'A 点数', 'B Points': 'B 点数', 'B points': 'B 点数', 'C Points':'C 点数',
        'Minigames completed': '已完成的小游戏', 'Minigames': '小游戏',
    });
    Object.assign(dict.exact, colors, {
        'You need to be on this tab to keep this minigame ticking!': '停留在此页时，这个小游戏才会继续运行。',
        'Each color produces the next color clockwise!': '每种颜色都会产生顺时针方向的下一种颜色。',
        'Costs after 1000 are increased (x->x*log(x)/log(1000))': '原价 x 超过 1000 后，实际花费变为 x × log(x) / log(1000)。',
        'Formula: amt': '颜色产量公式：数量',
        'levels': '等级',
        '*multipliers': ' × 总倍率',
        '*log10(9+log10(10+B Points))*multipliers': ' × log₁₀(9 + log₁₀(10 + B 点数)) × 总倍率',
        'A Point production is the product of': '每秒获得的 A 点数这样计算：',
        '(1+[amounts])': '将每种颜色的数量各加 1，',
        'over all colors minus 1': '再把结果相乘，最后减 1。',
        'Amount': '数量',
        'ln(10+[A Points])^x': 'ln(10 + A 点数)^x',
        'log2(10+[A Points])^x': 'log₂(10 + A 点数)^x',
        'log10([Life Points] + 10)^x': 'log₁₀(生命点 + 10)^x',
        'log2([B Points] + 10)^x': 'log₂(B 点数 + 10)^x',
        'ln(log8([B points]))^x': 'ln(log₈(B 点数))^x',
        'ln(ln([B Points]))^x': 'ln(ln(B 点数))^x',
        'Remove B13 and 1/n^2 base costs.': '移除 B13 和「1/n²」的基础花费。',
        'Remove B11 and 13.6 eV base costs.': '移除 B11 和「13.6 eV」的基础花费。',
        'Remove B12 base cost and double H Sci III.': '移除 B12 的基础花费，氢科学 III 的效果翻倍。',
        'Per minigame milestone add 1 to H Sci buyable exponent divisors.': '每个小游戏里程碑使氢科学购买项的指数除数加 1。',
        'Per milestone double Hydrogen Science gain.': '每个小游戏里程碑使氢科学产量翻倍。',
        'Hydrogen multiplies B point gain.': 'B 点数产量乘以当前氢量。',
        'Why Hydrogen?.': '为什么是氢？',
        "Remove 1 Minute's base cost.": '移除「1 分钟」的基础花费。',
        'Have not rolled this slot yet':'尚未摇出符号',
        'Not unlocked yet':'尚未解锁',
        'GAMBLE!':'摇一次',
        'Toggle character display':'切换符号显示',
        'Unlock a slot':'解锁转轮',
        'You can only have 15 slots':'最多解锁 15 个转轮',
        'Carbon Increase':'碳产量提升',
        '(C Point gain 5 buyables)':'（C 点数增益 5 的等级）',
        '(Semi-exponential effect)':'（半指数函数效果）',
        'Each character has a given value, and the more of said character you get,':'每个符号都有自己的倍率。',
        'the more powerful its value is.':'同一次摇出的相同符号越多，倍率越高。',
        'Additionally, per set of suits squared, you gain 30x points.':'凑齐四种花色还有额外奖励：套数为 n 时，点数再乘以 30 的 n² 次方。',
        'Finally, C point gain is the product of all above values time multipliers.':'将上述数值和额外倍率相乘，即为这次获得的 C 点数。',
        'Cabbage':'卷心菜', 'Corn':'玉米', 'Cake':'蛋糕', 'Carrot':'胡萝卜', 'Cheese':'奶酪',
        'Cream':'奶油', 'Coffee':'咖啡', 'Crab':'螃蟹', 'Chicken':'鸡肉', 'Cherry':'樱桃',
        'Coconut':'椰子', 'Cod':'鳕鱼', 'Chocolate':'巧克力', 'Cupcake':'纸杯蛋糕', 'Crepe':'可丽饼',
        'Catfish':'鲶鱼', 'Cranberry':'蔓越莓', 'Cookie':'曲奇', 'Crumble':'酥粒点心', 'Clam':'蛤蜊',
        'Add one to all emoji bases per upgrade':'每项小游戏升级使所有表情符号的底数加 1',
        'Warning! May cause lag if this tab is not active in your browser.':'将此页置于浏览器后台时，自动摇奖可能引起卡顿。',
        'log10(C Points) multiplies Ultraviolet base and log10(Ultraviolet) multiplies C Point gain':'紫外线底数乘以 log₁₀(C 点数)，C 点数收益乘以 log₁₀(紫外线数量)',
        'log10(Life Points) multiplies C Point gain and reduce Corn interval to 9':'C 点数收益乘以 log₁₀(生命点)，玉米的自动摇奖间隔缩至 9 秒',
        'log10(B Points) multiplies C Point gain and reduce Corn interval to 8':'C 点数收益乘以 log₁₀(B 点数)，自动摇奖间隔缩至 8 秒',
        'Add .1 to':'增加 0.1 至',
        'increase 1 base and reduce Corn interval to 7':'强化 1 的底数，自动摇奖间隔缩至 7 秒',
        'Autobuy C buyables, log10(Hydrogen) multiplies C point gain, and reduce Corn interval to 6':'自动购买 C 购买项，C 点数收益乘以 log₁₀(氢量)，自动摇奖间隔缩至 6 秒',
        'Change the log10 to ln in C Point gain 4 and reduce Corn interval to 5':'C 点数增益 4 的 log₁₀ 改为 ln，自动摇奖间隔缩至 5 秒',
        'Unlock a new symbol and add .05 to':'解锁新符号，并增加 0.05 至',
        "Unlock a new symbol, remove C Point gain 4's base cost, and add .05 to":'解锁新符号，移除 C 点数增益 4 的基础花费，并增加 0.05 至',
        'increase 1 base':'强化 1 的底数',
        'Remove 🛑 and remove the +1 from Unlock a slot exponent base':'移除 🛑 符号，同时移除转轮花费公式指数底数中的 +1',
        'Square suits base, triple 💰 base, and you can buy and keep row 7 and 8 coin upgrades':'四种花色的底数平方，💰 的底数变为 3 倍。可购买并保留硬币第 7、8 行升级',
        'C Points ^.01 multiplies C point gain, but square root the character effect on C point gain':'C 点数收益乘以现有 C 点数的 0.01 次方，同时将符号带来的收益倍率开平方',
        'Remove 📪 and reduce token buyable exponent to .6':'移除 📪 符号，代币购买项的花费指数降至 0.6',
        'Remove 🌲, apply Cod again, and you can gamble every 3 seconds':'移除 🌲 符号，鳕鱼的效果再生效一次，每 3 秒可摇奖一次',
        'Reduce the unlock a slot base to 50 and each upgrade multiplies C point gain by 50':'解锁转轮的花费底数降至 50，每项小游戏升级使 C 点数收益变为 50 倍',
        "C Point gain 7's log10 becomes log2 and you can bulk C buyables 5x":'C 点数增益 7 的 log₁₀ 改为 log₂，C 购买项的批量购买数变为 5 倍',
        'Unlock a slot exponent is 6, you can gamble every .1 seconds, and C Points multiply B points':'解锁转轮的指数上限为 6，每 0.1 秒可摇奖一次。B 点数产量乘以 C 点数',
        'Each C Point gain 3 adds 1 to its base and you can gamble every tick (.05 seconds)':'C 点数增益 3 每升一级，自身底数加 1。每个游戏刻（0.05 秒）可摇奖一次',
        'C Point gain 6 outer ln becomes log2 and you can bulk twice as much':'C 点数增益 6 最外层的 ln 改为 log₂，批量购买数翻倍',
        'Unlock Nitrogen, a new layer, and C Points multiply A Points':'解锁氮层，A 点数产量乘以 C 点数',
    });
    const gains = {
        'Atomic Hydrogen gain':'氢分子', 'A Point gain':'A 点数', Deuterium:'氘',
        'Life Points':'生命点', Hydrogen:'氢', 'B Points gain':'B 点数',
        'B Points and Hydrogen gain':'B 点数和氢', 'C Point':'C 点数', 'C Point gain':'C 点数', 'Carbon gain':'碳',
    };
    dict.rules.unshift(
        [/^You are currently getting (.+) B Points per second$/, '每秒获得 $1 B 点数'],
        [/^:\s*\*(.+) to (Atomic Hydrogen gain|A Point gain|Deuterium|Life Points|Hydrogen|B Points gain|B Points and Hydrogen gain|C Point|C Point gain|Carbon gain)$/, (_, mult, res) => '：' + gains[res] + '产量 × ' + mult],
        [/^:\s*\+(.+) to (Red, Orange, and Yellow base|Violet base)$/, (_, add, base) => '：' + (base === 'Violet base' ? '紫色' : '红、橙、黄色') + '底数 + ' + add],
        [/^:\s*\+(.+) to$/, '：+$1 →'],
        [/^([-+0-9.,eEF^]+)\/sec$/, '$1/秒'],
        [/^Remove (Blue|Yellow|Violet|Green)'s base cost and each \1 doubles Hydrogen Science gain\.$/, (_, color) => '移除' + colors[color] + '的基础花费。该颜色每升一级，氢科学产量翻倍。'],
        [/^SLOT (\d+)$/, '转轮 $1'],
        [/^C Point [Gg]ain (\d+)$/, 'C 点数增益 $1'],
        [/^increase ([123])$/, '强化 $1'],
        [/^(Time until next spin:|The next trigger is in) (.+?)(µs|ms|s)$/, (_, label, value, unit) => (label === 'Time until next spin:' ? '距下次摇奖：' : '距自动摇奖：') + value + ({'µs':' 微秒', ms:' 毫秒', s:' 秒'})[unit]],
        [/^Automatically gamble if you have not gambled in the last (.+) seconds$/, '连续 $1 秒没有摇奖时会自动摇一次'],
        [/^Multipliers: x(.+) C Point gain$/, 'C 点数的额外倍率：×$1'],
        [/^(.*?)\s*gives (.+) times the points\.$/, '$1 的点数倍率：×$2'],
        [/^The cheapest buyable \((\d+)\) costs (.+?)\. You have 0 points\.$/, '最便宜的是购买项 $1，需 $2 点。当前为 0 点。'],
        [/^The cheapest buyable \((\d+)\) costs (.+?)\. You have (.+) times (more|less) points\.$/, (_, id, cost, ratio, side) => '最便宜的是购买项 ' + id + '，需 ' + cost + ' 点。' + (side === 'more' ? '现有点数是花费的 ' + ratio + ' 倍。' : '花费是现有点数的 ' + ratio + ' 倍。')],
        [/^The cheapest buyable \((\d+)\) costs (.+)\.$/, '最便宜的是购买项 $1，需 $2 点。'],
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Text nodes emitted by the Carbon and Oxygen upgrade descriptions and rate displays. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'Begin Production of Carbon, but vastly increase the cost of Oxygen I': '开始产生碳，同时大幅提高氧 I 的花费。',
        '(log2(Life Points)/256-3)*multipliers': '(log2(生命点)/256−3) × 总倍率',
        '*multipliers': '× 总倍率',
        'Add to the A point exponent .126-.126/': 'A 点数的产量指数增加 0.126−0.126/',
        '(1+cbrt([Carbon])/50)': '(1+∛碳量/50)',
        'Add a ln(e+sqrt(x)/10) term to B32': 'B32 的公式增加一项 ln(e+√x/10)。',
        "Add a ln(e+sqrt(x)/10) term to B32, double Carbon gain, and remove B22 and B23's base cost": 'B32 的公式增加一项 ln(e+√x/10)，碳产量翻倍，B22 与 B23 的基础花费降为零。',
        "ln(Deuterium)/1000 multiplies Carbon and Indigo's ln becomes log2": '碳产量乘以 max(1, ln(氘)/1000)，靛色公式中的 ln 改为 log2。',
        'Deuterium V multiplies and then exponentiates Carbon gain': '碳产量先乘以氘 V 的效果值，再取该值次方。',
        'multiplies Carbon gain and X-Rays base and unlock coins': '作为碳产量与 X 射线底数的倍率，并解锁硬币。',
        'cbrt(max(10h, seconds played)) multiplies Ultraviolet base and add .01 to Polynomial base': '紫外线底数乘以已游玩秒数的立方根（至少按 10 小时计），多项式函数底数增加 0.01。',
        'cbrt(max(36000, seconds played))': '∛max(36000, 已游玩秒数)',
        'cbrt(max(36000, seconds played))+1000': '∛max(36000, 已游玩秒数)+1000',
        'Add .01 to Polynomial base and multiply Ultraviolet base by 17': '多项式函数底数增加 0.01，紫外线底数乘以 17。',
        'Change token buyable cost scaling from exponential to linear': '代币购买项的花费改为线性增长。',
        'Add 1000 to Carbon VII and halve the Double-exponential divider': '碳 VII 的倍率增加 1000，双指数函数的除数减半。',
        'Halve the Double-exponential divider': '双指数函数的除数减半。',
        'Halve the Double-exponential divider and add .01 to Polynomial base': '双指数函数的除数减半，多项式函数底数增加 0.01。',
        'Square base Nitrogen gain': '氮的基础产量变为原来的平方。',
        'Respecting addition log base is decreased by .2 for each upgrade in this row but it is initially 3': '「保持加法」的对数底数从 3 起算，本行每项升级使其降低 0.2。',
        'Square addition is associative level effect and unlock a D buyable': '将「加法结合律」的等级效果平方，并解锁一项 D 购买项。',
        'Square the ln(x) component in Quadratic': '将二次函数中的 ln(x) 项平方。',
        'Add a ln(x) component to Constant': '常数的公式增加一项 ln(x)。',

        'Begin Production of Oxygen, but vastly increase the cost of Carbon I': '开始产生氧，同时大幅提高碳 I 的花费。',
        'Multiply oxygen gain by log10(Atomic Hydrogen)*': '氧产量乘以 log10(原子氢) ×',
        'log10(Atomic Hydrogen)*': 'log10(原子氢) ×',
        'Each upgrade raises B Point and Life Point gain ^1.02': '每项氧升级都使 B 点数与生命点产量各取一次 1.02 次方。',
        'Each upgrade raises B Point and Life Point gain ^1.02 and unlock Oxygen Science': '每项氧升级都使 B 点数与生命点产量各取一次 1.02 次方，并解锁氧科学。',
        '1.02^upgrades': '1.02^氧升级数',
        'ln(Oxygen) multiplies Oxygen gain': '氧产量乘以 ln(氧量)。',
        'Oxygen^upgrades multiplies Life Point gain and square Oxygen IV': '生命点产量乘以氧量的「氧升级数」次方，氧 IV 的效果平方。',
        'min(1ee6, Oxygen) ^[upgrades]': 'min(1ee6, 氧量)^[氧升级数]',
        'min(1ee6, Oxygen) ^([upgrades]+3)': 'min(1ee6, 氧量)^([氧升级数]+3)',
        'Oxygen multiplies Hydrogen gain and Hydrogen multiplies B Point gain': '氢产量乘以氧量，B 点数产量乘以氢量。',
        'Multiply Gamma Ray base by log10(Life Points) and double coin gain': '伽马射线底数乘以 log10(生命点+10)，硬币产量翻倍。',
        'Multiply Near-ultraviolet base by log10(Life Points) and Infrared and Visible effects are raised to [tokens]^3': '近紫外线底数乘以 log10(生命点)，红外线与可见光的效果取「累计代币数³」次方。',
        'Multiply Radio Wave base by log10(Life Points) and square it': '无线电波的底数乘以 max(1, ln(生命点))，随后平方。',
        'Multiply and then exponentiate X-Ray base by the number of upgrades*pi': 'X 射线底数先乘以「氧升级数 × π」，再取该值次方。',
        'You can bulk 10x A, B, and C buyables': 'A、B、C 购买项的批量购买数变为 10 倍。',
        'Add .08 to color gain exponent and apply the prior upgrade again': '颜色产量指数增加 0.08，氧 XI 的批量购买效果再生效一次。',
        'Square': '取平方：',
        'and you bulk 2x E buyables per upgrade in this row': '。本行每项升级使 E 购买项的批量购买数翻倍。',
        'Commutativity of addition outer log10 becomes ln': '「加法交换律」最外层的 log10 改为 ln。',
        'multiplies E Point gain and you bulk 5x E buyables': '作为 E 点数产量的倍率，E 购买项的批量购买数变为 5 倍。',
        'Estimated time: Infinite Time': '按当前产量无法达到',
    });

    const elements = { Carbon: '碳', Oxygen: '氧' };
    zh.rules.unshift(
        [/^You are gaining (.+) (Carbon|Oxygen) per second$/, (_, amount, element) => '每秒产生 ' + amount + ' ' + elements[element]],
        [/^You are losing (.+)% of your (Carbon|Oxygen) per second$/, (_, percent, element) => '每秒损耗现有' + elements[element] + '的 ' + percent + '%'],
        [/^Your best (Carbon|Oxygen) is (.+?) and you are netting (.+?) \1 per second$/, (_, element, best, net) => elements[element] + '的历史最高值为 ' + best + '，每秒净增 ' + net],
        [/^Estimated time: (.+)$/, (_, duration) => {
            const units = { 'µs': '微秒', 'ms': '毫秒', s: '秒', m: '分', h: '小时', d: '天', y: '年' };
            return '预计还需 ' + duration.replace(/(µs|ms|s|m|h|d|y)\b/g, unit => units[unit]);
        }],
    );
})(globalThis);

/* Nitrogen and Phosphorus, including their challenges, milestone variants and Shift details. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.terms, { Phosphate: '磷酸盐', 'D Points': 'D 点', 'E Points': 'E 点' });
    Object.assign(zh.exact, {
        'All previous primary currencies (hold shift to see) gain is raised ^ 1.001': '此前所有主要资源的产量取 1.001 次方（按住 Shift 查看资源）',
        'Life Points, Hydrogen, Oxygen, Carbon, A Points, B Points, C Points, and Coins': '生命点、氢、氧、碳、A 点、B 点、C 点和硬币',
        'Life Points, Hydrogen, Oxygen, Carbon, A Points, B Points, C Points, Science, and Coins': '生命点、氢、氧、碳、A 点、B 点、C 点、科学点和硬币',
        'A Point gain is raised ^ 1.02': 'A 点产量取 1.02 次方',
        'B Point gain is raised ^ 1.02': 'B 点产量取 1.02 次方',
        'Add .001 to Cubic base': '三次函数的底数增加 0.001',
        'Add .001 to Polynomial base': '多项式的底数增加 0.001',
        'Each upgrade adds .001 to Exponential base': '每项升级使指数函数的底数增加 0.001',
        'Keep the first row of Oxygen and Carbon upgrades upon Nitrogen reset and each upgrade raises C point gain ^1.0002': '氮重置时保留首行氧升级和碳升级。每项升级使 C 点产量取 1.0002 次方',
        'Per upgrade multiply C Point and Carbon gain by best Nitrogen': '每项升级使 C 点和碳的产量乘以历史最高氮量',
        'Token cost exponent is .55 and ln(Nitrogen) multiplies Nitrogen gain': '代币花费指数变为 0.55，氮产量乘以 ln(氮)',
        'ln(Max(e,Nitrogen))': 'ln(max(e, 氮))',
        'ln(Max(e,Nitrogen)) ^[challenges]': 'ln(max(e, 氮)) ^ [氮挑战完成次数]',
        'Double-exponential divider is 1 and raise Nitrogen effect to the number of upgrades': '双指数的除数变为 1，氮效果取升级数量次方',
        'Token buyable exponent is .5': '代币购买项的指数变为 0.5',
        'You lose 100x Oxygen, Carbon, and Hydrogen': '氧、碳和氢的流失速度变为 100 倍',
        'Fuel': '燃料',
        'multiplies D Point gain': '倍增 D 点产量',
        'Per upgrade D Points': '每项升级都使 D 点数',
        'multiplies maxmimum fuel': '倍增燃料上限',
        'log10(log10(Points))': 'log10(log10(生命点))',
        'multiplies Nitrogen gain': '倍增氮产量',
        'log10(Nitrogen) multiplies E Point gain and log10(E Points) multiplies Nitrogen gain': 'E 点产量乘以 log10(氮)，氮产量乘以 log10(E 点)',
        'Add .1 to': '将 0.1 加到',
        'and Quadratic gains a ln(x) term': '，二次函数增加一项 ln(x)',
        'Per existence of 1 add .01 to': '「1 的存在性」每级都将 0.01 加到',
        'log10(E Points) multiplies E Points and each existence of 0 past 21 multiplies E Point gain by 2': 'E 点产量乘以 log10(E 点)。「0 的存在性」超过 21 级后，每多一级，E 点产量翻倍',
        'Each upgrade in this row reapplies the second part of Nitrogen XX and doubles E Point gain': '本行每项升级额外应用一次氮 XX 的第二项效果，并使 E 点产量翻倍',
        'Autobuy E buyables': '自动购买 E 点购买项',
        'Each Quadratic multiplies Nitrogen gain by 1.01': '二次函数每级使氮产量乘以 1.01',
        'Existence of 0 affects fuel square rooting factor and you can buy each buyable every tick': '「0 的存在性」影响燃料开方系数，每个游戏刻都可购买每种购买项',
        'E Points multiply D Points (up to 1e50000)': 'D 点产量乘以 E 点数，倍率上限为 1e50000',

        'Token resets keep Hydrogen upgrades, the A and B buyable autobuyer bulks 5x, and per milestone squared multiply C Point gain by 10.': '代币重置时保留氢升级。A、B 点自动购买的批量变为 5 倍，C 点产量乘以 10^(氮里程碑数²)。',
        'Token resets keep Hydrogen upgrades, the A and B buyable autobuyer bulks 5x, keep Hydrogen Science buyable autobuyers, and per milestone squared multiply C Point gain by 10.': '代币重置时保留氢升级和氢科学购买项的自动购买器。A、B 点自动购买的批量变为 5 倍，C 点产量乘以 10^(氮里程碑数²)。',
        'You can bulk 5x C buyables, 4x A and B buyables, gain 10x coins, and keep a token milestone per Nitrogen reset.': 'C 点购买批量变为 5 倍，A、B 点变为 4 倍，硬币产量变为 10 倍。每次氮重置多保留一个代币里程碑。',
        'You can bulk 5x C buyables, 4x A and B buyables, gain 10x coins, keep Oxygen Science buyable autobuyers, and keep a token milestone per Nitrogen reset.': 'C 点购买批量变为 5 倍，A、B 点变为 4 倍，硬币产量变为 10 倍。保留氧科学购买项的自动购买器，每次氮重置多保留一个代币里程碑。',
        'Keep Corn and Deuterium VIII, Corn interval is at most 5, and gain 100x A, B, and C Points.': '保留「玉米」和氘 VIII，玉米的间隔最多为 5。A、B、C 点产量变为 100 倍。',
        'Keep Corn and Deuterium VIII, Corn interval is at most 5, autobuy Hydrogen Science upgrades, Carbon Science upgrades do not have C Point requirements, and gain 100x A, B, and C Points.': '保留「玉米」和氘 VIII，玉米的间隔最多为 5。自动购买氢科学升级，碳科学升级免除 C 点要求。A、B、C 点产量变为 100 倍。',
        'Keep Coffee, autobuy tokens, and you can bulk 4x C buyables.': '保留「咖啡」，自动购买代币，C 点购买批量变为 4 倍。',
        'Keep Cookie and here..., coin upgrades are always possible to buy, and tokens do not reset Oxygen upgrades.': '保留「饼干」和「相当近……」。硬币升级随时可买，代币重置时保留氧升级。',
        'Keep Cookie and here..., coin upgrades are always possible to buy, autobuy Oxygen Science upgrades, and tokens do not reset Oxygen upgrades.': '保留「饼干」和「相当近……」。硬币升级随时可买，自动购买氧科学升级，代币重置时保留氧升级。',
        'Keep Carbon and Oxygen upgrades unlocked and tokens do not reset Carbon upgrades.': '保留碳、氧升级的解锁状态，代币重置时保留碳升级。',
        'Keep Carbon and Oxygen upgrades unlocked, autobuy Carbon Science upgrades, and tokens do not reset Carbon upgrades.': '保留碳、氧升级的解锁状态，自动购买碳科学升级，代币重置时保留碳升级。',
        'Keep one C point upgrade per reset and unlock an autobuyer for Radio Waves.': '每次重置多保留一项 C 点升级，解锁无线电波自动购买器。',
        'Gain 20x coins, keep Egg is here., and you can autobuy the first level of C buyables.': '硬币产量变为 20 倍，保留「就在这里。」，可自动购买各 C 点购买项的第一级。',
        'Keep coin upgrades on Nitrogen reset.': '氮重置时保留硬币升级。',
        'Keep the first ten Oxygen and Carbon upgrades upon Nitrogen reset.': '氮重置时保留前十项氧升级和前十项碳升级。',
        'Keep the first ten Oxygen and Carbon upgrades upon Nitrogen or Phosphorus resets.': '氮或磷重置时保留前十项氧升级和前十项碳升级。',
        "Token resets don't reset anything.": '代币重置时保留所有内容。',
        'Start with 50 tokens.': '初始拥有 50 枚代币。',
        'Remove the ability to reset for Nitrogen, but get 100% of Nitrogen gain per second.': '关闭手动氮重置，每秒自动获得氮重置收益的 100%。',
        "Unlock Nitrogen challenges which only keep content from before tokens and C Point gain 5's log10 becomes ln.": '解锁氮挑战，进入挑战仅保留代币之前的内容。「C 点增益 5」的 log10 改为 ln。',
        "Unlock Nitrogen challenges which only keep content from before tokens, unlock Nitrogen Science, and C Point gain 5's log10 becomes ln.": '解锁氮挑战和氮科学。进入挑战仅保留代币之前的内容。「C 点增益 5」的 log10 改为 ln。',
        'Raise Nitrogen IX to the number of N challenge completions.': '氮 IX 的效果取氮挑战完成次数次方。',
        'C Point gain 10 amount multiplies its base.': '「C 点增益 10」的底数乘以自身等级。',
        'You can bulk 5x E buyables.': 'E 点购买批量变为 5 倍。',
        'Add .01 to left distributivity.': '左分配律的底数增加 0.01。',

        'Four': '四', 'Six': '六', 'Nine': '九', 'Ten': '十',
        'Fourteen': '十四', 'Fifteen': '十五', 'Sixteen': '十六', 'Twenty-one': '二十一',
        'A buyables and': 'A 点购买项和',
        'increase 1 effects are nullified': '增益 1 的效果失效',
        'Per N challenge completion add .001 to Semi-exponential base': '每完成一次氮挑战，半指数函数的底数增加 0.001',
        'Square root Oxygen gain': '氧产量取平方根',
        "C Point gain 9's log10 becomes ln": '「C 点增益 9」的 log10 改为 ln',
        'Four and C Point gain 6 is nullified': '沿用挑战「四」的限制，另使「C 点增益 6」失效',
        'increase 1 base is multiplied by the square root of the number of challenge completions': '增益 1 的底数乘以挑战完成次数的平方根',
        'Six and': '沿用挑战「六」的限制，另使',
        'increase 2 is nullified': '增益 2 失效',
        "C Point Gain 7's base is multiplied by log10(Nitrogen)": '「C 点增益 7」的底数乘以 log10(氮)',
        'Nine and you cannot reset for more than fifty tokens': '沿用挑战「九」的限制，每次重置最多可获得 50 枚代币',
        'Nitrogen multiplies Near-ultraviolet base and cube Near-ultraviolet base': '近紫外线的底数乘以氮量，并取三次方',
        'Ten and C Point gain 5 is nullified': '沿用挑战「十」的限制，另使「C 点增益 5」失效',
        'log10(Oxygen)^': 'log10(氧)^',
        'multiplies Carbon gain and unlock a minigame for': '倍增碳产量，并解锁小游戏以提升',
        "Fourteen and you can't gain A Points": '沿用挑战「十四」的限制，且无法获得 A 点',
        'Per challenge completion add .03 to fuel square rooting factor': '每完成一次挑战，燃料开方系数增加 0.03',
        'Per challenge completion add .01 to fuel square rooting factor': '每完成一次挑战，燃料开方系数增加 0.01',
        'Fifteen and Oxygen gain cannot be increased from base': '沿用挑战「十五」的限制，氧产量仅取基础值',
        'Add .001 to Exponential Increase base': '指数增益的底数增加 0.001',
    });
    Object.assign(zh.exact, {
        'Gain .5 Nitrogen per second and you have one less token for prestige purposes': '每秒获得 0.5 氮。计算代币重置需求时，代币数视为少 1 枚',
        'What is the imaginary period of exponential speed on two? Dm me: pg132#7975': '以 2 为底的指数速度，其虚周期是多少？把答案私信给 pg132#7975',
        'Tire affects E Point gain': '轮胎的效果也作用于 E 点产量',
        'Hint: There are generally an even number, and you should depress your shift key.': '提示：数量通常是偶数。试试按住 Shift 键。',
        'Remove the ability to prestige but gain 100% of Phosphorus/s per second': '关闭手动磷重置。每秒将相当于一次重置的全部收益加入磷的基础产速',
        'Per Iteration Phosphorus multiplies Nitrogen': '每次迭代都使氮产量乘以磷量',
        "Log10(E Points) multiplies base Phosphorus gain and commutativity of addition's outer ln becomes log2": '磷的基础产量乘以 log10(E 点)，加法交换律的外层 ln 改为 log2',
        'Each upgrade adds .01 to left distributivity base': '每项升级使左分配律的底数增加 0.01',
        'Each upgrade makes E Points': '每项升级都使 E 点数',
        'multiply D Point gain': '倍增 D 点产量',
        'Each respect scalar multiples E Point gain by 1 + [upgrades]/10': '「数乘相容」每级使 E 点产量乘以（1 ＋ 升级数/10）',
        'Each upgrade multiplies base Phosphorus gain by log10(log10(E Points))': '每项升级使磷的基础产量乘以 log10(log10(E 点))',
        'Inner ln of commutativity of addition becomes log2, square': '加法交换律的内层 ln 改为 log2，平方系数',
        'and unlock another layer': '，同时解锁新层级',
        'Square initial Phosphorus gain and': '以下两项均取平方：磷的初始产量和',
        'You can bulk 100x more C Point buyables': 'C 点购买项的批量变为 100 倍',
        'Per µ iterations multiply Phosphorus gain': '每拥有 1 µ，磷产量就乘以迭代次数',
        'If you have less than 10,000 seconds of base Phosphorus production gain 1000x base Phosphorus': '磷的基础产速低于 10,000 秒可累积的量时，基础产速的增长速度变为 1,000 倍',
        'Add .05 to P → ΔP base': 'P → ΔP 的底数增加 0.05',
        'Add .01 to Constant base': '常数的底数增加 0.01',
        'N → ΔP cost base is 5.5 and each upgrade squares Life Point gain': 'N → ΔP 的花费底数变为 5.5，每项升级使生命点产量平方',
        'N → ΔP cost base is 4.5 and each N → ΔN adds .01 to its base': 'N → ΔP 的花费底数变为 4.5，N → ΔN 每级使其自身底数增加 0.01',
        'N → ΔP cost base is 4 and autobuy N → ΔN': 'N → ΔP 的花费底数变为 4，自动购买 N → ΔN',
        'Each Dilation completion after 90 doubles Life gain and keep token content upon Life reset': '膨胀挑战超过 90 次后，每再完成一次，生命产量翻倍。生命重置时保留代币相关内容',
        'Each Dilation completion after 90 quintuples Life gain and keep token content upon Life reset': '膨胀挑战超过 90 次后，每再完成一次，生命产量变为 5 倍。生命重置时保留代币相关内容',
        'Each Dilation completion after 90 doubles Life gain and token cost exponent is .44': '膨胀挑战超过 90 次后，每再完成一次，生命产量翻倍。代币的花费指数变为 0.44',
        'Per Phosphate upgrade log10(Phosphorus) multiplies Phosphorus/s gain': '每项磷酸盐升级使磷产速的增量乘以 log10(磷)',
        "Remove Gas Tank's base cost": '移除油箱的基础花费',
        'Per upgrade multiply Nitrogen Science gain by min(1e30, log10(Phosphorus))': '每项升级使氮科学产量乘以 min(1e30, log10(磷))',
        'Reuse is exponential and keep Nitrogen upgrades on Phosphorus reset': '「再利用」按指数增长，磷重置时保留氮升级',
        "Remove µ → ΔP's base cost": '移除 µ → ΔP 的基础花费',
        'Per upgrade in this row gain 100x Phosphorus and subtract sqrt(min(4, this row upgrades)) from the µ cost base': '本行每项升级使磷产量乘以 100。µ 的花费底数减去 sqrt(min(4, 本行升级数))',
        'Halve effective Reuse levels for cost purposes': '计算花费时，「再利用」的有效等级减半',
        "You have one less effective tokens for prestige purposes and µ's base cost is 1e5x less": '计算代币重置需求时，代币数视为少 1 枚。µ 的基础花费除以 1e5',
        'Keep Nitrogen Science upgrades on reset': '重置时保留氮科学升级',
        'Keep Oxygen Science upgrades on reset': '重置时保留氧科学升级',

        'Keep one Nitrogen milestone per reset, you have one less token for prestige purposes, and bulk 5x D buyables.': '每次重置多保留一个氮里程碑。计算代币重置需求时，代币数视为少 1 枚。D 点购买批量变为 5 倍。',
        'Keep one Nitrogen milestone per reset, you have one less token for prestige purposes, and bulk 5x C and D buyables.': '每次重置多保留一个氮里程碑。计算代币重置需求时，代币数视为少 1 枚。C、D 点购买批量变为 5 倍。',
        'Each of the first twenty resets doubles Phosphorus gain and bulk 5x E buyables.': '前 20 次重置每次使磷产量翻倍。E 点购买批量变为 5 倍。',
        'Each of the first twenty resets doubles Phosphorus and Oxygen Science gain and bulk 5x E buyables.': '前 20 次重置每次使磷和氧科学产量翻倍。E 点购买批量变为 5 倍。',
        'Unlock a D buyable and E Points': '解锁一项 D 点购买项，并使 E 点数',
        'Unlock a D buyable, keep coin upgrades upon Phosphorus reset, and E Points': '解锁一项 D 点购买项，磷重置时保留硬币升级，并使 E 点数',
        'multiply E Point gain.': '倍增 E 点产量。',
        'Keep a D Point upgrade per reset, keep Nitrogen XXII, and increase effect exponent to 3.1.': '每次重置多保留一项 D 点升级，保留氮 XXII，磷效果指数提高至 3.1。',
        'Keep Nitrogen challenges and Nitrogen resets and increase effect exponent to 3.14.': '保留氮挑战记录及氮重置次数，磷效果指数提高至 3.14。',
        'Keep Nitrogen challenges and Nitrogen resets, autobuy Nitrogen Science upgrades, and increase effect exponent to 3.14.': '保留氮挑战记录及氮重置次数，自动购买氮科学升级，磷效果指数提高至 3.14。',
        'Keep Carbon and Oxygen upgrades and increase effect exponent to π.': '保留碳和氧的升级，磷效果指数提高至 π。',
        'Keep Carbon, Oxygen, and Hydrogen upgrades and increase effect exponent to π.': '保留碳、氧和氢的升级，磷效果指数提高至 π。',
        'Per reset keep a Nitrogen upgrade and you can buy the first level of D buyables.': '每次重置多保留一项氮升级，可购买各 D 点购买项的第一级。',
        'Per reset keep a Nitrogen upgrade, keep Reduce, Reuse, and Recycle levels, and you can buy the first level of D buyables.': '每次重置多保留一项氮升级，保留「减量」「再利用」「回收」的等级，可购买各 D 点购买项的第一级。',
        'You can autobuy Iterations and the first levels of the first four rows of E buyables.': '可自动购买迭代，以及前四行各 E 点购买项的第一级。',
        'Square Phosphorus gain.': '磷产量取平方。',
        'Resetting Phosphorus gives you phosphorus per second instead of flat gain': '每次磷重置都会永久增加每秒获得的磷量。',
        'The base gain formula is (log10(Nitrogen/13)-2026)': '基础收益公式为 (log10(氮/13)−2026)',
        'The base gain formula is (log10(Nitrogen)-2220)': '基础收益公式为 (log10(氮)−2220)',
        'Resetting resets all prior currencies, all prior minigame buyables,': '重置会清除此前的所有资源，以及此前所有的小游戏购买项、',
        'all D and E point content, C Point upgrades,': '全部 D 点和 E 点内容、C 点升级、',
        'Nitrogen content, and third row Oxygen and Carbon upgrades.': '氮相关内容，以及第三行氧升级和碳升级。',
        'The effect on D and E points is hardcapped at 1ee7 and 1ee6 respectively.': '对 D 点和 E 点的加成分别以 1ee7 倍和 1ee6 倍为硬上限。',
        'Capped at 1e10 for Science': '对科学的加成上限为 1e10 倍',
        'effect formula: (sqrt(x)*2+1)': '效果公式：(sqrt(x)×2＋1)',
        'effect formula: 10^(log10(x+1)': '效果公式：10^(log10(x＋1)',
        'You can reset for': '重置可获得',
        'Life Points for the next': '生命点即可再多获得 1 氮',
        'Nitrogen for the next': '氮即可再多获得 1 点基础磷产速',
    });
    // The D and E minigames unlock from Nitrogen. The game colors coefficients
    // and renders exponents as separate nodes, including in its Shift formulas.
    Object.assign(zh.exact, {
        'Linear Increase 1': '线性增益 1', 'Fuel Increase 1': '燃料增益 1', 'Fuel Increase 2': '燃料增益 2',
        'Quadratic Increase': '二次增益', 'Exponential Increase': '指数增益', 'Fuel Efficiency': '燃油效率',
        'Gas Pedal': '油门踏板', 'Engine': '发动机', 'Fuel Gauge': '燃油表', 'Accelerometer': '加速度计',
        'Steering Wheel': '方向盘', 'Air Conditioning': '空调', 'Brake Pedal': '刹车踏板', 'Seat Belt': '安全带',
        'Gas Gauge': '油量计', 'Parking Brake': '驻车制动', 'Gas Tank': '油箱', 'Tire': '轮胎',
        'Iterations': '迭代', 'Respecting Scalars': '数乘相容', 'Respecting Addition': '加法相容',
        'Existence of 0': '0 的存在性', 'Existence of 1': '1 的存在性',
        'Commutativity of Addition': '加法交换律', 'Associativity of addition': '加法结合律',
        'Left Distributivity': '左分配律', 'Right Distributivity': '右分配律', 'Associativity of Multiplication': '乘法结合律',
        'Repetitive clicking': '反复点击', 'Arthritis cure': '关节炎疗法', 'Pre-frontal cortex': '前额叶皮层', 'Frontal cortex': '额叶皮层',
        'Ankle sprain': '脚踝扭伤', 'Splint': '夹板', 'Cast': '石膏', 'Brace': '支具', 'Braces': '矫形器', 'Cyborg': '半机械人',
        'Breakfast': '早餐', 'Brunch': '早午餐', 'Lunch': '午餐', 'Supper': '夜宵', 'Dinner': '晚餐',
        'Multiplicative Identity': '乘法单位元', 'Even Prime': '偶质数', 'Odd Prime': '奇质数', 'Even square': '偶数平方', 'Safe Prime': '安全素数',
        'Once per ten seconds gain fuel': '每 10 秒补充一次燃料',
        'Once per 11 seconds gain fuel, unlock an autobuyer for Speed buyables, and double D Point gain': '每 11 秒补充一次燃料，解锁速度购买项的自动购买器，D 点产量翻倍',
        'The autobuyer buys multiplier buyables and add .01 to quadratic base': '自动购买器也会购买倍率购买项，二次项的底数增加 0.01',
        'Gain .2% of your max fuel per second and Nitrogen multiplies D Point gain': '每秒补充燃料上限的 0.2%，D 点产量乘以氮量',
        'Each Gas Pedal adds 1 to': '每级油门踏板使下列系数增加 1：',
        'and Speed buyables no longer cost anything': '，速度购买项免费',
        'You can buy all buyables at once and per upgrade multiply Linear Increase 1 base by log8(x)^2': '可同时购买所有购买项，每项升级使「线性增益 1」的底数乘以 log8(x)²',
        'Cube upgrade component in Quadratic Increase base': '将二次增益底数中由升级决定的部分取三次方',
        'Square upgrade component in Quadratic Increase base': '将二次增益底数中由升级决定的部分取平方',
        'You can bulk 1.3x buyables per upgrade (floored)': '每项升级使购买批量乘以 1.3，结果向下取整',
        'D Point gain multiplies C point gain and fuel multiplies Carbon gain': 'C 点产量乘以 D 点产量，碳产量乘以燃料量',
        'Each Quadratic increase increases': '每级二次增益使',
        'by 1 and triple D point gain': '增加 1，并使 D 点产量变为 3 倍',
        'The square rooting factor is 11': '燃料开方系数变为 11',
        'The square rooting factor is 12 and unlock a challenge': '燃料开方系数变为 12，并解锁一个挑战',
        'multiplies Nitrogen gain and unlock a challenge': '倍增氮产量，并解锁一个挑战',
        'Bulk 10x and D buyables no longer cost anything': '购买批量变为 10 倍，D 点购买项免费',
        'Each upgrade doubles Nitrogen gain': '每项升级使氮产量翻倍',
        'Square base Nitrogen gain': '氮的基础产量取平方',
        'Make the inner log10 of commutativity of addition ln and E Points': '加法交换律的内层 log10 改为 ln，E 点数',
        'multiplies D Points': '倍增 D 点产量',
        'Each existence of 1 multiples E point gain by 1.02': '「1 的存在性」每级使 E 点产量乘以 1.02',
        'Reduce Iterations exponent to x+1': '迭代的花费指数降低为 x+1',
        'and bulk 5x all minigame buyables': '，所有小游戏购买项的批量变为 5 倍',
        'Gain fuel': '加油', 'Gain 5 + 2% fuel': '补充 5 单位燃料，另加上限的 2%',
        'Speed': '速度', 'Multipliers': '倍率',
        'You can refuel the car by clicking. The car goes faster based on how much fuel it has.': '点击「加油」补充燃料。燃料越多，车速越快。',
        'D Point gain is based on speed (which is based on fuel), but you lose 1% of your fuel every second.': 'D 点产量取决于车速。每秒消耗当前燃料的 1%。',
        'is fuel/10, but every time': '等于燃料量除以 10。每当',
        ')/100, softcapped at 10,000:': ')/100，超过 10,000 后按此公式衰减：',
        'This tab has upgrades for passive fuel generation': '此页的升级可自动补充燃料。',
        'This tab has buyables for increasing point gain': '此页的购买项可提高 D 点产量。',
        'This tab has buyables for increasing speed': '此页的购买项可提高车速。',
        'Gain formula is f': '产量公式为 f',
        '(0) times multipliers': '(0) × 总倍率',
        'Function formula: f(x)=': '函数公式：f(x)=',
        '(x) = f(x) and f': '(x) = f(x)，且 f',
        'and addition is associative base': '及加法结合律的底数',
        '(Gas Pedal levels)': '(油门踏板等级)', '(Linear Increase 1 buyables)': '(线性增益 1 等级)',
        '(log10(D Points))': '(log10(D 点))', '(log10(Fuel))': '(log10(燃料))',
        '(Quadratic Increase levels)': '(二次增益等级)', '(Upgrades)': '(升级数)',
        '2*upgrades': '2 × 升级数', '[upgrades]^3/100*x': '[升级数]³/100 × x',
        '[upgrades]/100*x': '[升级数]/100 × x', 'ln(Linear levels)^x': 'ln(线性函数等级)^x',
        'log10(log10(Points))^x': 'log10(log10(生命点))^x',
    });
    const gainTargets = {
        'Linear speed coefficient': '线性速度系数', 'Maximum Fuel': '燃料上限',
        'Quadratic speed coefficient and Fuel Increase 1 base': '二次速度系数与燃料增益 1 的底数',
        'exponential speed base': '指数速度底数', 'square rooting factor': '燃料开方系数',
        'D Point gain': 'D 点产量', 'E Point gain': 'E 点产量',
        'Linear base per Quadratic': '每级二次函数提供的线性函数底数加成',
        'Constant base per Constant': '每级常数提供的常数底数加成',
        'respecting scalar and Quadratic base': '数乘相容与二次函数的底数',
    };
    for (const [target, label] of Object.entries(gainTargets)) {
        zh.rules.unshift([new RegExp('^:\\s*([+*])(.+) to ' + target + '$'), (_, op, amount) =>
            '：' + label + (op === '+' ? ' ＋ ' : ' × ') + amount]);
    }
    zh.rules.unshift(
        [/^Multipliers: x(.+) Multiplier from fuel: x(.+)$/, '总倍率：×$1　燃料倍率：×$2'],
        [/^Gain per second: (.+)$/, '每秒产量：$1'],
        [/^Current speed formula: (.+)$/, '当前车速公式：$1'],
        [/^gets (.+) times larger, it is square rooted$/, '增至原来的 $1 倍，就再取一次平方根'],
        [/^([\dEeFf.,+^()/ -]+) fuel$/, '燃料：$1'],
        [/^If you have less than 10,000 seconds worth of Nitrogen Production you will gain (\d+)x$/, '当前氮量低于 10,000 秒的产量时，氮产量变为 $1 倍'],
        [/^Next in: (.+)$/, '距下次补充：$1'],
        [/^Current gain is (.+)\/s$/, '当前每秒获得 $1 E 点'],
        [/^log([\d.,]+)\(Linear levels\)\^x$/, 'log$1(线性函数等级)^x'],
        [/^:\s*(.+) ([DE]) Points$/, '：$1 $2 点'],
        [/^:\s*\+(.+) iterations$/, '：迭代次数 ＋ $1'],
        [/^:\s*([+*])(.+) to$/, (_, op, amount) => '：' + amount + (op === '+' ? ' 加到 ' : ' 乘入 ')],
        [/^The cheapest buyable \((\d+)\) costs (.+?)\. You have 0 points\.$/, '最便宜的购买项（$1）花费 $2，当前点数为 0。'],
        [/^The cheapest buyable \((\d+)\) costs (.+?)\. You have (.+) times (more|less) points\.$/, (_, id, cost, factor, relation) =>
            '最便宜的购买项（' + id + '）花费 ' + cost + '，' + (relation === 'more' ? '当前点数为花费的 ' + factor + ' 倍。' : '花费为当前点数的 ' + factor + ' 倍。')],
        [/^The cheapest buyable \((\d+)\) costs (.+)\.$/, '最便宜的购买项（$1）花费 $2。'],
        [/^Req: (.+) E Points$/, '需要 $1 E 点'],
        [/^You need ([\dEeFf.,+^()\s-]+)$/, '需要 $1'],
        [/^You have three less token for prestige purposes and Life Milestone 21 becomes (\S+)$/, '计算代币重置需求时，代币数视为少 3 枚。生命里程碑 21 的门槛变为 $1'],
        [/^N → ΔP cost base is ([\d.]+)$/, 'N → ΔP 的花费底数变为 $1'],
        [/^Life Milestone 21 is (\S+) and add .01 to Constant base$/, '生命里程碑 21 的门槛变为 $1，常数的底数增加 0.01'],
        [/^You have done (.+) (Nitrogen|Phosphorus) resets$/, '你已进行 $1 次$2重置'],
        [/^(.+) (Nitrogen|Phosphorus) resets?$/, '$1 次$2重置'],
        [/^(.+) Nitrogen and (\d+) Nitrogen challenges$/, '$1 氮，完成 $2 个氮挑战'],
        [/^Your best Nitrogen is (.+)$/, '历史最高氮量为 $1'],
        [/^You are gaining (.+) Nitrogen per second$/, '每秒获得 $1 氮'],
        [/^Your best Phosphorus is (.+) and your base Phosphorus\/s is (.+)$/, '历史最高磷量为 $1，当前基础产速为每秒 $2 磷'],
        [/^You are gaining (.+) Phosphorus\/s and (.+) base Phosphorus\/s$/, '每秒获得 $1 磷，基础产速的增量为 $2 磷/秒'],
        [/^You are gaining (.+) Phosphorus\/s$/, '每秒获得 $1 磷'],
        [/^(.+) base Phosphorus\/s$/, '$1 磷/秒的基础产速'],
        [/^multiplying Point, Hydrogen, Oxygen, Carbon, C Point, and color production gain by (.+)\.$/, '使生命点、氢、氧、碳、C 点和颜色的产量乘以 $1。'],
        [/^multiplying Point, Hydrogen, Oxygen, Carbon, C Point, Carbon Science, Oxygen Science and color production gain by (.+)\.$/, '使生命点、氢、氧、碳、C 点、碳科学、氧科学和颜色的产量乘以 $1。'],
        [/^multiplying all minigame point gain by (.+) and Nitrogen gain by (.+)\.$/, '使所有小游戏点数的产量乘以 $1，氮产量乘以 $2。'],
        [/^multiplying all minigame point gain by (.+) and prior prestige gain$/, '使所有小游戏点数的产量乘以 $1，此前各层的重置收益'],
        [/^by (.+)\.$/, '乘以 $1。'],
        [/^(e[\d,]+) Points$/, '$1 生命点']
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Text nodes from the µ layer, including nodes split by colored symbols and exponents. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'Each constant multiplies E Point gain by log10(10+µ) and': '每级常数使 E 点产量乘以 log10(10+µ)，另外',
        'multiplies Phosphorus gain': '也作为磷产量的倍率',
        'Multiply Phosphorus gain by (1 + µ/100)^sqrt(associativity of *) and reduce the µ cost base by ceil(40*[this row upgrades]': '磷产量乘以 (1+µ/100)^√(乘法结合律等级)，µ 的费用底数减去 ceil(40×[本行已购升级数]',
        'Per µ': '每份 µ',
        'Bulk 10x C, D, and E buyables and gain 10x Phosphorus': 'C、D、E 可购买项每次可买 10 级，磷产量 ×10',
        'Bulk 10x C, D, and E buyables and gain 5x Phosphorus per upgrade': 'C、D、E 可购买项每次可买 10 级，每项升级使磷产量 ×5',
        'Note: All future upgrades that cost Phosphorus set µ to 0 and do a µ reset': '注意：此后购买消耗磷的升级会将 µ 归零，并触发 µ 重置。',
        'Unlock µ buyables. Buying any µ buyable forces a µ reset': '解锁 µ 可购买项。每次购买都会触发 µ 重置。',
        'You can buy max µ, you have one less effective token for prestige purposes and µ III becomes log6': 'µ 可一次买到上限。转生时按少一枚代币计算，µ III 的对数底数变为 6。',
        'Per upgrade double Phosphorus gain': '每项升级使磷产量翻倍',
        'You have one less effective token for prestige purposes': '转生时按少一枚代币计算',
        'Buying µ buyables no longer costs µ or Phosphorus and remove the second µ effect softcap': '购买 µ 可购买项不再消耗 µ 或磷，并移除 µ 效果的第二重软上限。',
        'µ resets no longer do anything and you bulk 100x minigame buyables': 'µ 重置不再影响已有进度，小游戏可购买项每次可买 100 级。',
        'Automatically reset for µ and you can bulk unlimited minigame buyables': '自动重置以获得 µ，小游戏可购买项可一次买到上限。',
        'N → ΔP base is 9': 'N → ΔP 的底数变为 9',
        "α → ∂α log8's become log7 and subtract .01 from the µ cost exponent": 'α → ∂α 的对数底数由 8 变为 7，µ 的费用指数降低 0.01。',
        'Oxygen multiplies Point gain and token cost exponent is .48': '生命点产量乘以氧的数量，代币的费用指数变为 0.48。',
        "α → ∂α log6's become log5 and log10(Lives) exponentiates Life Point gain": 'α → ∂α 的对数底数由 6 变为 5，生命点产量提升至 log10(生命数) 次方。',
        'Every upgrade adds .001 to Constant base': '每项升级使常数的底数增加 0.001',
        'N → ΔP cost base is 6': 'N → ΔP 的费用底数变为 6',
        'Per milestone multiply base Phosphorus gain by total tokens and you no longer lose Oxygen or Carbon.': '每达成一个里程碑，磷的基础产量就乘以累计代币数。氧和碳停止流失。',
        'Unlock a new E buyable, and you no longer lose any Hydrogen resources.': '解锁一个新的 E 可购买项，所有氢类资源停止流失。',
        'E Points multiply D Points and each associativity of addition adds .01 to': 'D 点产量乘以 E 点数。每级加法结合律给以下参数加 0.01：',
        'Iterations cost exponent is now x': '迭代的费用指数变为 x',
        'µ^10 multiplies': '将 µ¹⁰ 乘入系数',
        'µ cost exponent is 1.93 and unlock a buyable': 'µ 的费用指数变为 1.93，并解锁一个可购买项。',
        'Oxygen Carbon synergy gets affected by tokens': '代币也会影响氧和碳的协同效果',
        'Each µ adds .001 to the Cubic base and µ cost exponent is 1.92': '每份 µ 使三次项的底数增加 0.001，µ 的费用指数变为 1.92。',
        'Each µ adds .001 to the Polynomial base': '每份 µ 使多项式的底数增加 0.001',
        'Add 1 to µ → ΔN base and µ cost exponent is 1.91': 'µ → ΔN 的底数增加 1，µ 的费用指数变为 1.91。',
        'Nothing!': '无额外效果。',
        'Per µ milestone double Phosphorus gain': '每达成一个 µ 里程碑，磷产量就翻倍。',
        "Remove µ → ΔN's base cost and add 2 to its exponential divisor": '移除 µ → ΔN 的基础费用，并使其指数中的除数增加 2。',
        "Remove P → Δµ's base cost": '移除 P → Δµ 的基础费用',
        "Remove µ's base cost": '移除 µ 的基础费用',
        'Reduce µ cost base by 1': 'µ 的费用底数降低 1',
        'Reduce µ cost base by 1 and halve Recycle scaling': 'µ 的费用底数降低 1，回收的费用增长系数减半。',
        'Reduce µ cost base by 1 and C buyables permanently cost nothing': 'µ 的费用底数降低 1，C 可购买项永久免费。',
        'Note: Can only buy while in Dilation': '仅能在膨胀期间购买',
        'Note: if you are in Dilation then the effect is capped at 1e12': '膨胀期间，该效果的上限为 1e12。',
        'Effect is hardcapped at .5': '效果的硬上限为 0.5',
        'multiplying Phosphorus gain by Phosphorus': '磷产量乘以 磷',
        'effect formula: .01*x (softcapped': '效果公式：0.01×x（已触及软上限',
        "µ resets no longer do anything, remove P → ΔP and P → ΔN's base costs, and you bulk 100x minigame buyables": 'µ 重置不再影响已有进度。移除 P → ΔP 和 P → ΔN 的基础费用，小游戏可购买项每次可买 100 级。',
        'Automatically reset for µ, reduce µ cost base by 1, and you can bulk unlimited minigame buyables': '自动重置以获得 µ，µ 的费用底数降低 1，小游戏可购买项可一次买到上限。',
        'Oxygen multiplies Point gain, Life Milestone 21 is e2e42, and token cost exponent is .48': '生命点产量乘以氧的数量。生命里程碑 21 的要求变为 e2e42，代币的费用指数变为 0.48。',
        "α → ∂α log6's become log5, Life Milestone 21 is e2e44, and log10(Lives) exponentiates Life Point gain": 'α → ∂α 的对数底数由 6 变为 5，生命里程碑 21 的要求变为 e2e44，生命点产量提升至 log10(生命数) 次方。',
        'N → ΔP cost base is 6 and Life Milestone 21 is ee45': 'N → ΔP 的费用底数变为 6，生命里程碑 21 的要求变为 ee45。',
        'and Carbon Science upgrades are kept': '，并保留碳科学升级',
        'µ cost exponent is 1.96 and per milestone gain 5x Phosphorus': 'µ 的费用指数变为 1.96。每达成一个里程碑，磷产量就乘以 5。',
        "µ cost exponent is 1.93, µ's base cost is 100x less, and unlock a buyable": 'µ 的费用指数变为 1.93，基础费用降至 1/100，并解锁一个可购买项。',
        "Each µ adds .001 to the Cubic base, µ's base cost is 100x less, and µ cost exponent is 1.92": '每份 µ 使三次项的底数增加 0.001。µ 的基础费用降至 1/100，费用指数变为 1.92。',
        "Add 1 to µ → ΔN base, µ's base cost is 100x less, and µ cost exponent is 1.91": 'µ → ΔN 的底数增加 1。µ 的基础费用降至 1/100，费用指数变为 1.91。',
    });
    zh.rules.unshift(
        [/^Per µ multiply Phosphorus gain by log(\d+)\(Phosphorus\)$/, '每份 µ 使磷产量乘以 log$1(磷)'],
        [/^multiply Phosphorus gain by log(\d+)\(Phosphorus\)$/, '使磷产量乘以 log$1(磷)'],
        [/^µ III log(\d+) becomes log(\d+)$/, 'µ III 的对数底数由 $1 变为 $2'],
        [/^Per upgrade in this row gain (\d+)x Phosphorus gain$/, '本行每项升级使磷产量 ×$1'],
        [/^α → ∂α log(\d+)'s become log(\d+)$/, 'α → ∂α 的对数底数由 $1 变为 $2'],
        [/^α → ∂α log(\d+)'s become log(\d+) and Life Milestone 21 (?:becomes|is) (\S+)$/, 'α → ∂α 的对数底数由 $1 变为 $2，生命里程碑 21 的要求变为 $3。'],
        [/^µ cost exponent is ([\d.]+)$/, 'µ 的费用指数变为 $1'],
        [/^You are gaining an estimated (.+) µ\/s$/, '预计每秒获得 $1 µ'],
        [/^You are gaining (.+) Phosphorus\/s$/, '每秒获得 $1 磷'],
        [/^: \*(.+) to (Phosphorus(?: gain)?|Protein)$/, (_, amount, resource) => '：' + (resource === 'Protein' ? '蛋白质' : '磷') + '产量 ×' + amount],
        [/^: \+(.+) to prior exponent dividers$/, '：前面各项指数的除数 +$1'],
        [/^: \+(.+) to µ → ΔP base$/, '：µ → ΔP 的底数 +$1'],
        [/^: -(.+) to µ cost exp$/, '：µ 的费用指数 −$1'],
        [/^: \/(.+) to N → ΔP cost$/, '：N → ΔP 的费用 ÷$1'],
        [/^effect formula: \.01\*x( \(softcapped\))? resulting in \^(.+) the Phosphorus\.$/, (_, cap, exponent) => '效果公式：0.01×x' + (cap ? '（已触及软上限）' : '') + '，最终磷数量为原来的 ' + exponent + ' 次方。'],
        [/^\) resulting in \^(.+) the Phosphorus\.$/, '），最终磷数量为原来的 $1 次方。'],
    );
}(typeof window !== 'undefined' ? window : globalThis));

/* Life gain reference and the nested Dilation challenge reference. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    Object.assign(dictionary.exact, {
        'Initial life gain: sqrt(log2(log2(log10(Life Points)))-9)': '初始生命收益：sqrt(log2(log2(log10(生命点)))−9)',
        'Life resets reset everything before Life except achievements': '生命重置会保留成就，并重置生命层之前的所有其他内容。',
        'For unlocking Life, you maintain all minigame autobuyers and token resets do nothing.': '解锁生命后，所有小游戏自动购买器都会保留，代币重置也不会再清空进度。',
        'Life affects most prior currencies:': '生命会影响之前的大部分资源：',
        'Life Points, Hydrogen, Atomic Hydrogen, Deuterium,': '生命点、氢、原子氢、氘、',
        'Carbon, Oxygen, Nitrogen, Phosphorus/s, Coins, Color amounts,': '碳、氧、氮、每秒磷产量、硬币、各颜色的数量、',
        'A Points, B Points, C Points, D Points, and E Points.': 'A、B、C、D 和 E 点数。',
        'Dilation nerfs x → 10^(log10(x)^exp)': '膨胀按以下公式削弱数值：x → 10^(log10(x)^exp)，其中 exp 为膨胀指数。',
        'Exponential dividers are hardcapped at 1e9': '指数除数的硬上限为 1e9。',
        'Capped at 1e10': '上限为 1e10。', 'Capped at 1e10 and not affected by Life milestone 1': '上限为 1e10，不受生命里程碑 1 影响。',
        'Challenge depths': '挑战深度',
        'If you are in challenge AB then you are in challenge A twice and challenge B once.': '在挑战 AB 中，初始计入两层挑战 A 和一层挑战 B。',
        'Additionally each challenge other than challenge 2 puts you in the previous challenge and challenge 2 one more time.': '除挑战 2 外，每层挑战还会额外计入一层前一编号的挑战和一层挑战 2。',
        'For example, challenge 45: By default its challenge 4 twice and challenge 5 once.': '例如，挑战 45 初始计入两层挑战 4 和一层挑战 5。',
        'However, you are also in challenge 4 again because you are in challenge 5.': '其中的挑战 5 又会额外计入一层挑战 4。',
        'So in effect you are in challenges 2/3/4/5 a total of 10/3/3/1 times.': '逐层算下来，挑战 2、3、4、5 的深度分别为 10、3、3、1。',
        'Note: Depths is the number of times you are in the given challenge.': '某项挑战的深度，就是它被重复计入的层数。',
        'The effects of challenges': '各项挑战的效果',
        'Challenge 2: Add .01 to µ cost exponent per depth': '挑战 2：每层深度使 µ 的花费指数增加 0.01。',
        'Challenge 3: Dilate Oxygen and Carbon gain ^.99 per depth+1 choose 2': '挑战 3：以 0.99 为指数对氧和碳的收益施加膨胀削弱，次数为深度 × (深度+1)/2。',
        'Challenge 3: Dilate Oxygen and Carbon gain ^.985-depth/200 per depth+1 choose 2': '挑战 3：以 0.985−深度/200 为指数对氧和碳的收益施加膨胀削弱，次数为深度 × (深度+1)/2。',
        'Challenge 4: Subtract floor(35*depth': '挑战 4：膨胀指数减去 floor(35×深度',
        ')/1000 from the Dilation exponent': ')/1000。',
        'Challenge 5: Dilate Life Point gain ^.665': '挑战 5：生命点收益的膨胀指数为 0.665',
        'Challenge 5: Dilate Life Point gain ^.713': '挑战 5：生命点收益的膨胀指数为 0.713',
        'sqrt(depth)': '√深度',
        'Challenge 6: Per challenge 2 depth + 86 dilate Life Point gain ^(.96^depth': '挑战 6：对生命点收益施加「挑战 2 深度+86」次膨胀削弱，每次的指数为 (0.96^深度',
        'Challenge 6: Per challenge 2 depth + 86 dilate Life Point gain ^(.951^depth': '挑战 6：对生命点收益施加「挑战 2 深度+86」次膨胀削弱，每次的指数为 (0.951^深度',
        'Challenge 7: Challenge 6 base is reduced by .023*depth': '挑战 7：挑战 6 的底数减去 0.023×深度',
        'Challenge 7: Challenge 6 base is reduced by .0188*depth': '挑战 7：挑战 6 的底数减去 0.0188×深度',
        'Challenge 8: Challenge 3 to 7 depths are 3.3 + depths/2 times more and': '挑战 8：挑战 3 至 7 的深度乘以 (3.3+深度/2)，',
        'challenge 2 is .5 + depths/2 times more': '挑战 2 的深度乘以 (0.5+深度/2)。',
        'Challenge 8: Challenge 2 to 7 depths are 2.36 + depths/2 times more': '挑战 8：挑战 2 至 7 的深度乘以 (2.36+深度/2)。',
        'Note: Effect gem amounts above 10,000 are hardcapped and': '计算效果时，宝石数量的硬上限为 10,000。',
        'above 1,000 are softcapped x → (7+log10(x))': '宝石数量超过 1,000 后，按软上限公式折算：x → (7+log10(x))',
        'Base Phosphorus gain is set to 1 so you can still gain Phosphorus': '基础磷收益设为 1，因此挑战中仍能获得磷。',
    });
    dictionary.rules.unshift(
        [/^Current base gain is (\S+) and gain exp is (\S+)$/, '当前基础生命收益为 $1，收益指数为 $2。'],
        [/^Current gain formula is \((log2\(log2\(log10\(Life Points\)\)\)|log2\(log10\(Life Points\)\))([+-]\S+)\)$/,
            (_, formula, adjustment) => '当前生命收益公式：(' + formula.replace('Life Points', '生命点') + adjustment + ')']
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Amino Acid reset effects, RNA production estimates and the Info tab. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'The cheapest buyable other than mRNA and tRNA is': '除 mRNA 和 tRNA 外，当前最便宜的购买项是',
        'Amino resets (in order) all Life content, N → ΔN levels,': '氨基酸重置会依次清空生命层的全部内容、N → ΔN 的等级、',
        'the last two rows of Phosphorus and mu upgrades and finally does a Life reset.': '磷与 µ 的最后两排升级，最后执行一次生命重置。',
        'For unlocking Amino, Nitrogen and Phosphorus resets permanently do nothing and token and Nitrogen content is permanently kept upon Life resets.': '解锁氨基酸后，氮和磷重置不再清空进度，生命重置也会永久保留代币和氮层的内容。',
        'For unlocking Amino, Nitrogen and Phosphorus resets permanently do nothing, Oxygen Science and Nitrogen Science buyables cost nothing, and token and Nitrogen content is permanently kept upon Life resets.': '解锁氨基酸后，氮和磷重置不再清空进度，氧科学与氮科学的购买项免费，生命重置会永久保留代币和氮层的内容。',
        'Note that you have thus reached a point in the game where henceforth': '从现在起，重置时将永久保留',
        'Carbon, Oxygen, minigame, token, and Hydrogen content will not get reset.': '碳、氧、小游戏、代币和氢层的内容。',
        'it makes it so that if you have an odd number of completions you get a free completion.': '挑战完成次数为奇数时，免费补一次完成次数。',
        'passive gain only gives up to 1,000 gems.': '每种宝石最多可被动积累到 1,000 颗。',
        'Base protein gain is log10(10+Amino Acid)': '蛋白质基础产量为 log10(10+氨基酸)。',
        'Currently your mRNA and tRNA make your non-mRNA and non-tRNA boosts': '在当前 mRNA 和 tRNA 的作用下，其余来源的蛋白质产量加成',
        'Amino Acid upgrade': '氨基酸升级',
        'Protein Science upgrade': '蛋白质科学升级',
        'Each': '每项',
        'milestone': '里程碑',
        'gives a': '带来的倍率为',
        'primarily gives a': '提供的基础倍率为',
        'boost to protein gain.': '倍。',
        'The next non-0 gem amount gives a': '多拥有一种宝石，蛋白质倍率变为',
        'and the next miRNA give a': '下一级 miRNA 提供的倍率为',
        'Due to snRNA the next siRNA gives a': '受 snRNA 影响，下一级 siRNA 提供的倍率为',
        'Amino Acid gain from the next shRNA gives a': '下一级 shRNA 提高氨基酸产量，间接提供的倍率为',
        'That means in total,': '综合上述效果，各项的总倍率如下。',
        'The next': '下一级',
        'If you are gaining X protein/s from sources other than tRNA and mRNA,': '若 tRNA 和 mRNA 以外的来源每秒产生 X 蛋白质，',
        'and your mRNA and tRNA net ^Y protein gain': '且 tRNA 和 mRNA 使蛋白质产量取 Y 次方，',
        'then you get an additional (X/1000)': '则每秒额外获得 (X/1000)',
        'protein per second.': '蛋白质。',
        'Note: hardcapped at 1e125 in Customizable': '在「自定义」挑战中，此效果上限为 1e125。',
        '[Non zero gem challenges]^x': '(拥有宝石的挑战数)^x',
        'siRNA levels^x': '(siRNA 等级)^x',
        'ln(siRNA levels)^x': 'ln(siRNA 等级)^x',
        '(Mu)^x': 'µ^x',
        '(Mu*Infrared)^x': '(µ × 红外线)^x',
        '(sqrt(Mu))^x': '(√µ)^x',
        '(sqrt(Mu)*Infrared)^x': '(√µ × 红外线)^x',
    });
    zh.rules.unshift(
        [/^(.+) Amino Acid and (.+) Protein$/, '$1 氨基酸和 $2 蛋白质'],
        [/^multiply Life gain by (.+)\.$/, '生命产量乘以 $1。'],
        [/^You have done (.+) Amino Acid resets$/, '已进行 $1 次氨基酸重置'],
        [/^Current gain is (.+) Protein per second$/, '当前每秒产生 $1 蛋白质'],
        [/^For buyables to take 1ms to be affordable, you would have (.+) protein$/, '若要每毫秒就能购买一次，需要拥有 $1 蛋白质。'],
        [/^Current time to buy a buyable is approximately (.+)$/, '目前约每 $1 可购买一次。'],
        [/^and you are gaining approximately (.+) OoM of protein per second$/, '蛋白质数量每秒约增长 $1 个数量级。'],
        [/^and costs (.+)$/, '，花费为 $1'],
        [/^which is (.+) more than what you have, and is estimated to take (.+)$/, '是现有蛋白质的 $1 倍，预计还需 $2。'],
        [/^Initial Amino Acid gain: \(cbrt\(log2\(Lives\)-([\d,]+)\)-7\)$/, '氨基酸初始产量为 (∛(log2(生命)−$1)−7)'],
        [/^effectively \^(.+?) meaning a 2x boost to protein gain nets (.+?) more total protein$/, '相当于取 $1 次方。因此，其余来源的产量翻倍，相当于蛋白质总量变为 $2 倍。下文各项依次列出直接倍率与实际倍率。'],
        [/^((?:log\d+|ln)\((?:log\d+|ln)\()Points(\)\)\^x)$/, '$1生命点$2'],
        [/^Each ([a-z]+RNA) primarily gives a$/, '每级 $1 提供的基础倍率为'],
        [/^Amino Acid ([IVX]+) makes the next ([a-z]+RNA) give a$/, '受氨基酸 $1 影响，下一级 $2 提供的倍率为'],
        [/^(?:Amino )?Milestone (\d+) makes the next ([a-z]+RNA) give a$/, '受氨基酸里程碑 $1 影响，下一级 $2 提供的倍率为'],
        [/^:\s*\*(.+) to Protein gain$/, '：蛋白质产量 ×$1'],
        [/^:\s*\^(.+) to Life Point gain$/, '：生命点产量取 $1 次方'],
    );
})(globalThis);

/* Cells Info, stem-cell challenge rewards and the Iota timer and formulas. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'Cell effect: (Cells+9)': '细胞效果：(细胞数+9)',
        'Cell resets (in order) DNA content, Amino Acid content, Life buyables and gems.': '细胞重置会依次清空 DNA、氨基酸、生命购买项和宝石。',
        'Note that Anti- challenges are never reset.': '反挑战的完成记录永久保留。',
        'For unlocking Cells permanently keep Dilation completions': '解锁细胞后，永久保留膨胀挑战的完成次数，',
        'add 10 to base Life Point gain, and gems from C55 and easier challenges.': '生命点基础产量增加 10，并永久保留 C55 及更简单挑战的宝石。',
        'Additionally, you permanently autobuy tokens and Radio Waves.': '代币与无线电波也会永久自动购买。',
        'Entering a minigame unlocks a tab for said minigame.': '进入小游戏后，会出现对应的标签页。',
        'The only thing kept upon resetting a minigame is upgrades, unless otherwise stated.': '除非另有说明，每轮小游戏重置时只保留升级。',
        'Initially there is a 60 second timer for the minigame,': '小游戏初始时限为 60 秒。',
        'at which point your progress is reset and you are kicked out of the tab.': '时间一到，本轮进度重置，并自动离开该标签页。',
        'Your total resource gain in each minigame is kept track of, and the basis of some upgrades.': '每项小游戏都会记录累计资源产量，部分升级按这个数值计算。',
        'log10(10+Stem cells) multiplies Cells and all minigame gain': '细胞及所有小游戏的资源产量乘以 log10(10+干细胞)。',
        'Single-Strand DNA-binding protein effect on Stem Cell gain is disabled while in Secondary if you have at least 10 Secondary completions': '完成二级挑战至少 10 次后，在该挑战内，单链 DNA 结合蛋白对干细胞产量的加成失效。',
        'Current Tertiary rewards:': '三级挑战已获得的奖励',
        'Note that Tertiary completions are never reset': '三级挑战的完成次数永久保留。',
        'Starting a challenge resets all Stem Cell content': '开始挑战会重置全部干细胞进度。',
        "If Omnipotent's base is less than 0, you automatically leave the challenge": '万能干细胞的底数小于 0 时，自动退出挑战。',
        'Slow down the game by 100x for five (real-time) seconds': '使游戏以 1/100 速度运行 5 秒（现实时间）。',
        '(shift-click to clear)': '按住 Shift 点击可清除剩余时间',
        '(2 if time = prime, .8 otherwise)^x': '(秒数为质数时取 2，否则取 0.8)^x',
        '(2.5 if time = even, .8 otherwise)^x': '(秒数为偶数时取 2.5，否则取 0.8)^x',
        '(2 if time = odd, .8 otherwise)^x': '(秒数为奇数时取 2，否则取 0.8)^x',
        '(Tertiary Completions + 1)^x': '(三级挑战完成次数+1)^x',
        '(3^Tertiary Completions)^x': '(3^三级挑战完成次数)^x',
        'Up Quark effect^x': '(上夸克效果)^x',
        'x^sqrt(Cell milestones)': 'x^√细胞里程碑数',
        'x^Cell milestones': 'x^细胞里程碑数',
    });
    // These same rewards appear with numbers in Info and without them on the challenge card.
    const rewards = [
        ['Per Cell upgrade log10(log10(Points)) multiplies DNA gain', '每项细胞升级使 DNA 产量乘以 log10(log10(生命点))。'],
        ['Per completion log10(9+log10(10+Best Tissues)) multiplies Tissue gain', '每完成一次三级挑战，组织产量就乘以 log10(9+log10(10+历史最高组织数))。'],
        ['Unlock Heart and another Cell buyable', '解锁心脏和一项新的细胞购买项。'],
        ["Tokens II buyables' cost is ceil(x", '代币 II 购买项的花费变为 ceil(x'],
        ['Remove Neuroscience base cost and log10(Stem Cells) multiplies Contaminant gain per sqrt(he)', '移除神经科学的基础花费，污染物产量乘以 log10(干细胞)^√(he 等级)。'],
    ];
    rewards.forEach(([key, value], index) => {
        if (!Object.prototype.hasOwnProperty.call(zh.exact, key)) zh.exact[key] = value;
        zh.exact[(index + 1) + ': ' + key] = (index + 1) + '．' + value;
    });
    const extremeReward = 'Per Cell upgrade log10(log10(Points)) multiplies DNA and DNA Science gain';
    zh.exact[extremeReward] = '每项细胞升级使 DNA 和 DNA 科学产量乘以 log10(log10(生命点))。';
    zh.exact['1: ' + extremeReward] = '1．' + zh.exact[extremeReward];
    zh.rules.unshift(
        [/^(Initial|Current) Cell gain: (\(DNA\/1e\d+\))$/, (_, stage, formula) => '细胞' + (stage === 'Initial' ? '初始' : '当前') + '产量：' + formula],
        [/^You have spent (.+) in Iota$/, '本轮 ι 小游戏已用时 $1'],
        [/^Real time left: (.+)$/, '剩余现实时间：$1'],
        [/^:\s*\*(.+) to Mu and DNA Science gain$/, '：μ 与 DNA 科学产量 ×$1'],
        [/^Each totipotent adds 1 to DNA effect exponent and N → ΔP's base cost is (.+) but remove N → ΔN$/, '每级全能干细胞使 DNA 效果指数增加 1，N → ΔP 的基础花费变为 $1，并移除 N → ΔN。'],
    );
})(globalThis);

/* Token I shop, milestones, coin upgrades and the achievement grid. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    const shopNames = {
        'Radio Waves': '无线电波', 'Microwaves': '微波', 'Infrared': '红外线', 'Visible': '可见光',
        'Near-ultraviolet': '近紫外线', 'Ultraviolet': '紫外线', 'X-Rays': 'X 射线',
        'Gamma Rays': '伽马射线', 'UHF Gamma Rays': '超高频伽马射线',
        'Constant': '常数', 'Logarithmic': '对数', 'Linear': '线性', 'Quadratic': '二次',
        'Cubic': '三次', 'Polynomial': '多项式', 'Semi-exponential': '半指数',
        'Exponential': '指数', 'Double-exponential': '双指数',
    };
    Object.assign(dictionary.exact, shopNames, {
        'Flat': '倍率', 'Scaling': '指数加成', 'Old': '旧版', 'Old+': '旧版+', 'Coins': '硬币',
        'Levels': '等级', 'Effect formula': '效果公式', 'Cost formula': '花费公式',
        'Shift to see details': '按住 Shift 查看详情', 'Sell-all': '全部出售',
        'Sell all buyables': '出售所有购买项', '(Both pages)': '（两页均生效）',
        'Sell all coin upgrades': '清除全部硬币升级', '(Does not give coins back)': '（硬币不会返还）',
        'Reset for a token': '重置并获得一枚代币',
        'Current tetrational scaling formula:': '当前的迭代乘方增长公式：',
        'Each upgrade boosts something different! You can sell upgrades at any time with no cost.': '每项升级都有不同的效果。你可以随时出售升级，全额取回代币。',
        'Note that selling things that boost decaying resources can cause you to lose resources.': '如果某种资源会衰减，卖掉它的加成升级可能会使你损失该资源。',
        'You passively gain coins. Hold shift to see upgrade numbers and when upgrades get locked.': '硬币会自动产生。按住 Shift 可查看升级编号以及各项升级的锁定条件。',
        'At any time you can remove all upgrades, but you do NOT get coins back.': '你可以随时清除全部硬币升级，已经花掉的硬币不会返还。',
        'Raise Radio Wave effect to the total number of tokens.': '无线电波效果提升至累计代币数次方。',
        'Raise Microwaves effect to the total number of tokens and keep Hydrogen XI and XII.': '微波效果提升至累计代币数次方，重置时保留氢 XI 和 XII。',
        'Multiply and then raise UHF Gamma Rays base to the total number of tokens and the autobuyer bulks 10x. Multiply Oxygen and Carbon gain by the number of achievements.': '超高频伽马射线的底数先乘以累计代币数，再提升至累计代币数次方。自动购买器的批量购买量变为 10 倍。氧和碳的收益乘以已完成的成就数。',
        'Radio Waves and Constant are based on best amount, cube X-Ray effect, and add .05 to color gain exponent': '无线电波和常数按历史最高等级生效，X 射线效果取立方，颜色收益指数增加 0.05。',
        'Microwaves and Logarithimic are based on best amount, add .01 to Exponential and Semi-exponential, and per milestone keep three Hydrogen upgrades.': '微波和对数按历史最高等级生效，指数与半指数的底数各增加 0.01。每完成一项代币里程碑，重置时可多保留三项氢升级。',
        'Infrared and Linear are based on best amount, and raise Gamma Ray effect to the number of tokens.': '红外线和线性按历史最高等级生效，伽马射线效果提升至代币数次方。',
        "Visible and Quadratic are based on best amount, and ln(A Points) multiplies Radio Waves' base.": '可见光和二次按历史最高等级生效，无线电波的底数乘以 ln(A 点数)。',
        'Near-ultraviolet and Cubic are based on best amount, and A Points': '近紫外线和三次按历史最高等级生效，A 点数',
        'multipies B Point gain.': '乘入 B 点数收益。',
        'Ultraviolet and Polynomial are based on best amount, and B Points': '紫外线和多项式按历史最高等级生效，B 点数',
        'multiplies A Point gain.': '乘入 A 点数收益。',
        "X-Rays and Semi-exponential are based on best amount, square Oxygen V exponent, and ln(B Points) multiplies Microwaves' base.": 'X 射线和半指数按历史最高等级生效，氧 V 的指数取平方，微波的底数乘以 ln(B 点数)。',
        'Gamma Rays and Exponential are based on best amount, square Ultraviolet, and keep Oxygen and Carbon upgrades upon token reset.': '伽马射线和指数按历史最高等级生效，紫外线效果取平方，代币重置时保留氧和碳升级。',
        'UHF Gamma Rays and Double-exponential are based on best amount and unlock an Oxygen upgrade.': '超高频伽马射线和双指数按历史最高等级生效，并解锁一项氧升级。',
        'Square Oxygen IV, best token buyables are synchronized, and you can bulk 5x more A and B buyables.': '氧 IV 效果取平方，各项代币购买项的历史最高等级同步。A、B 购买项的批量购买量变为 5 倍。',
        'Total tokens multiply coin gain.': '硬币收益乘以累计代币数。',
        'Each milestone multiplies Near-ultraviolet base by 1.2.': '每完成一项代币里程碑，近紫外线的底数乘以 1.2。',
        'ln(tokens)^[tokens-17] multiplies coin gain (capped at 1000).': '硬币收益乘以 ln(代币数)^(代币数−17)，加成上限为 1,000 倍。',
        'Cube base Oxygen gain': '氧的基础收益取立方。',
        'Keep upgrades 42, 61, and 62 and add .01 to Cubic base': '重置时保留硬币升级 42、61 和 62，三次的底数增加 0.01。',
        'Raise Hydrogen XVI to the 1.5': '氢 XVI 的效果提升至 1.5 次方。',
        'Keep the first six rows of upgrades and add .01 to Cubic base': '重置时保留前六行硬币升级，三次的底数增加 0.01。',
        'Add .03 to Semi-exponential base': '半指数的底数增加 0.03。',
        'Add .03 to Exponential base': '指数的底数增加 0.03。',
        'log10(Carbon)^': 'log10(碳)^',
        'multiplies Oxygen and unlock a minigame for increasing': '乘入氧的收益，并解锁可提高该指数的小游戏。指数为',
        "Unlock another possible character and C Point gain 4's ln becomes log2": '解锁另一名可选角色，C 点数收益 IV 中的 ln 变为 log₂。',
        'Reduce Corn interval to 3': '玉米的生产间隔缩短至 3。',
        'Reduce Corn interval to 1 and you can gamble after 1 second': '玉米的生产间隔缩短至 1，等待 1 秒即可再下注。',
        "Remove C Point gain 8's base cost": '移除 C 点数收益 VIII 的基础花费。',
        'Remove': '移除', "Increase 3's base cost": '增幅 III 的基础花费。',
        'Formula: [total tokens]': '公式：[累计代币数]',
        'Formula: max(1,ln(A Points+1))': '公式：max(1, ln(A 点数+1))',
        'Formula: max(1,ln(B Points+1))': '公式：max(1, ln(B 点数+1))',
        'Formula: ln(tokens)^[tokens-17]': '公式：ln(代币数)^(代币数−17)',
        'Current requirement:': '当前条件：',
        'Add three effective upgrades for Oxygen V': '计算氧 V 效果时额外计入三项升级。',
        'Cube base Oxygen': '取立方：氧的基础', 'Square base Carbon': '取平方：碳的基础', 'gain': '收益',
        'Add .01 to Logarithimic base': '对数的底数增加 0.01。',
        'Tokens multiply Ultraviolet base': '紫外线的底数乘以代币数。',
        'Add .01 to Quadratic base': '二次的底数增加 0.01。',
        'Add .01 to Linear': '增加 0.01：线性的', 'Square X-Rays': '取平方：X 射线的', 'base': '底数',
        'Re-unlock upgrade 21 and 22': '解除升级 21 和 22 的互斥限制。',
        'Oxygen^ .1 multiplies Carbon gain': '碳收益乘以氧的 0.1 次方。',
        'Carbon^ .1 multiplies Oxygen gain': '氧收益乘以碳的 0.1 次方。',
        'Re-unlocks the third row of upgrades': '解除第三行升级的互斥限制。',
        'Re-unlocks the fifth row of upgrades': '解除第五行升级的互斥限制。',
        'Allow for the purchase of the second row of Deuterium upgrades': '可以购买第二行氘升级。',
        'Allow for the purchase of the second row of Atomic Hydrogen upgrades': '可以购买第二行原子氢升级。',
        'You have one fewer token for token prestige requirements': '计算代币重置门槛时，你的代币数视为少一枚。',
        'Gain 81x coins and Oxygen': '硬币和氧的收益变为 81 倍。',
        'Token buyable exponent is .65': '代币购买项的指数变为 0.65。',
        "C Point Gain 1's log10 is buffed to ln (upgrades in this row are never repealed)": 'C 点数收益 I 中的 log₁₀ 变为 ln。本行升级永久保留。',
        'You can (automatically) gamble four times a second and apply Cod again': '每秒可自动下注四次，鳕鱼的效果再生效一次。',
        "C Point gain 6's outer log10 becomes a ln and gain 81x coins": 'C 点数收益 VI 的外层 log₁₀ 变为 ln，硬币收益变为 81 倍。',
        "C Point gain 6's inner log10 becomes a ln and Unlock a slot base is 10": 'C 点数收益 VI 的内层 log₁₀ 变为 ln，「解锁栏位」的底数变为 10。',
        'The autobuyer can buy each buyable once per trigger': '自动购买器每次触发时，可将每个购买项各购买一次。',
        'Start here!': '从这里开始！', 'You get one': '这一行', 'on this row.': '只能选一项。',
        'An old silent pond /': '古池寂寂，', 'A frog jumps into': '一蛙跃入', 'the pond— /': '池中——',
        'Splash! Silence': '扑通一声，', 'again.': '复归于静。', 'by Matsuo Bashō': '松尾芭蕉',
        'Tau': 'τ', 'Rhenium': '铼', 'Electron': '电子', 'Fluorine': '氟', 'Lithium': '锂', 'Iron': '铁',
        'The Easter': '彩蛋', 'Egg is here.': '就在这里。', 'Once Upon': '很久', 'A Time': '以前，',
        'In a galaxy': '在一个星系里，', 'rather near': '离这里', 'here...': '相当近……',
        'Hide the top row': '隐藏最上方一行', 'Shift: Hides top layers until an unfinished layer': '按住 Shift 可连续隐藏顶部已完成的行，直到遇到尚未完成的一行。',
        'Show a row': '显示一行', 'Shift: Show all rows': '按住 Shift 可显示所有行。',
        'Click': '点击', 'Introduction': '游戏简介', 'Welcome to TREE OF LIFE!': '欢迎来到《生命树》！',
        'There are six pieces of information you should be aware of:': '开始前，有六件事值得了解。',
        'First, this game has (currently) three modes, Easy, Hard, and Extreme, each having a different effect. To access and select modes go to the info tab (the blue i in the top left corner) and click "Show mod selection tab", though it is recommended to play normal mode first.': '一、当前有简单、困难和极限三种可选模式，各自会改变游戏规则。打开左上角蓝色 i 的信息页，点击「显示模式选择页」即可切换。初次游玩建议从普通模式开始。',
        'Second, the game is balanced around 60 to 250 second waits (at most), so if you find yourself waiting longer than that for seemingly no reward, try something else!': '二、游戏中的等待通常为 60 至 250 秒。如果等了更久仍没有明显收获，可以试试其他玩法。',
        'Third, there is a save bank. View it by going to the info tab and clicking "Show built in saves" and scrolling down.': '三、游戏提供内置存档。打开信息页，点击「显示内置存档」，再向下滚动即可查看。',
        'Fourth, this game is designed to be played on a computer on Google Chrome. If this does not apply to you there might be some bugs or other issues you run into.': '四、游戏以电脑端 Google Chrome 为开发环境。使用其他设备或浏览器时可能会遇到显示或运行问题。',
        'Fifth, there are ways to force toggle shift and control for seeing various details in the info tab.': '五、信息页可以锁定 Shift 或 Ctrl 键，以便查看各种详细信息。',
        'Finally, you can click and drag to buy lots of upgrades at once!': '六、按住鼠标拖过多项升级，就能一次买下它们。',
    });
    const effectTargets = {
        'Life Point': '生命点收益', 'Hydrogen': '氢收益', 'Atomic Hydrogen': '原子氢收益',
        'Deuterium': '氘收益', 'Carbon': '碳收益', 'Oxygen': '氧收益', 'A Point': 'A 点数收益', 'B Point': 'B 点数收益',
        'Color Production': '颜色产量', 'Color Production Exponent': '颜色产量指数',
        'Stem Cells and Cells': '干细胞与细胞收益', 'Omnipotent base': '万能购买项底数',
        'shRNA base': 'shRNA 底数', 'crRNA': 'crRNA', '𝛾 → ∂β base': '𝛾 → ∂β 的底数',
    };
    const achievementResources = {
        'Hydrogen': '氢', 'Atomic Hydrogen': '原子氢', 'Deuterium': '氘', 'Carbon': '碳', 'Oxygen': '氧',
        'token': '枚代币', 'tokens': '枚代币', 'Tokens': '枚代币', 'Token II': '枚代币 II',
        'Nitrogen': '氮', 'Phosphorus': '磷', 'µ': 'µ', 'lives': '生命', 'Amino Acids': '氨基酸',
        'Protein': '蛋白质', 'DNA': 'DNA', 'Cell': '个细胞', 'Cells': '个细胞', 'Stem Cells': '个干细胞',
        'Mu': 'μ', 'Lambda': 'λ', 'Kappa': 'κ', 'Iota': 'ι',
        'Tissue upgrade': '项组织升级', 'Tissue upgrades': '项组织升级', 'Organ': '个器官', 'Organs': '个器官',
        'Oxygenated Blood': '含氧血', 'Contaminants': '污染物', 'Air': '空气', 'Energy': '能量',
        'Animal': '只动物', 'Animals': '只动物', 'Genes': '基因', 'Chromosome': '条染色体', 'Chromosomes': '条染色体',
        'Nucleuse': '个细胞核', 'Nucleuses': '个细胞核', 'Species': '个物种', 'Ecosystem': '个生态系统',
        'Ecosystems': '个生态系统', 'Plant upgrade': '项植物升级', 'Plant upgrades': '项植物升级', 'Plants': '株植物',
        'thought': '个想法', 'thoughts': '个想法', 'Human upgrades': '项人类升级', 'Human milestones': '个人类里程碑',
    };
    const achResourcesPattern = new RegExp('^Get (a|an|[\\d.,eE+^−-]+) (' + Object.keys(achievementResources).join('|') + ')$');
    const effectPattern = new RegExp('^: ([*^+])(\\S+) to (' + Object.keys(effectTargets).join('|') + ')$');
    const numerals = {
        one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
        ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
        seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
        sixty: 60, seventy: 70, eighty: 80, ninety: 90,
    };
    const word = '(?:' + Object.keys(numerals).join('|') + ')';
    const numberName = new RegExp('^' + word + '(?:[ -](?:' + word + '|Hundred|Thousand|and))*$', 'i');
    function achievementNumber(name) {
        let total = 0;
        let part = 0;
        for (const token of name.toLowerCase().split(/[ -]/)) {
            if (token === 'hundred') part *= 100;
            else if (token === 'thousand') { total += part * 1000; part = 0; }
            else if (token !== 'and') part += numerals[token];
        }
        return '第 ' + (total + part) + ' 项';
    }
    Object.assign(dictionary.exact, {
        'Get a life :(': '获得 1 生命 :(', 'Need Respec': '需要重选升级',
        'Formula: (1+coins)': '公式：(1+硬币数)',
    });
    Object.assign(dictionary.terms, { tokens: '代币', token: '代币', coins: '硬币' });
    dictionary.rules.unshift(
        [effectPattern, (_, op, value, resource) => '：' + effectTargets[resource] + ({ '*': ' × ', '^': ' ^ ', '+': ' + ' })[op] + value],
        [/^Reset for a token \((.+)\)$/, '重置并获得一枚代币（累计 $1 枚）'],
        [/^([\d.,eE+^-]+) total tokens$/, '累计获得 $1 枚代币'],
        [/^The synchronized amount is currently (\S+) levels\. You have (\S+) total tokens\.$/, '同步等级为 $1。已累计获得 $2 枚代币。'],
        [/^You are currently gaining (\S+) coins per second\.$/, '你每秒获得 $1 硬币。'],
        [/^Formula: (\S+)\/\(1\+coins\)$/, '公式：$1/(1+硬币数)'],
        [/^(\S+\^\S+) because$/, '$1，因为'],
        [/^Upgrade (\d+)$/, '升级 $1'], [/^Locks [Uu]pgrades? (\d+)$/, '会锁定升级 $1'],
        [/^Locks upgrades (\d+) and (\d+)$/, '会锁定升级 $1 和 $2'],
        [/^You have completed the first ([\d,]+) rows$/, '你已完成前 $1 行成就。'],
        [achResourcesPattern, (_, amount, resource) => '获得 ' + (/^an?$/.test(amount) ? '1' : amount) + ' ' + achievementResources[resource]],
        [/^Get a (C\d+) Gem$/, '获得一颗 $1 宝石'],
        [/^Get ([\d,]+) Dilation completions$/, '完成 $1 次「膨胀」挑战'],
        [/^Get ([\d,]+) Chromosomeless\? completions?$/, '完成 $1 次「无染色体？」挑战'],
        [/^Get ([\d,]+) Ecosystem challenges$/, '完成 $1 次生态系统挑战'],
        [/^Get (a|[\d,]+) (Species|Human|Researcher) resets?$/, (_, count, layer) => '完成 ' + (count === 'a' ? '1' : count) + ' 次' + ({Species:'物种', Human:'人类', Researcher:'研究员'})[layer] + '重置'],
        [/^(?:Complete|Get) (Anti-(?:Hydrogen|Minigame|Carbon|Oxygen|Nitrogen|Inflammatory|Omega|Psi|Chi|Phi|Upsilon|Tau|Sigma|Rho))$/, (_, challenge) => '完成「' + (dictionary.exact[challenge] || challenge) + '」挑战'],
        [numberName, achievementNumber]
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Shared overlay, information page, settings, and save management. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'Introduction': '入门指南',
        'Show info tab': '查看游戏说明', 'Show mod selection tab': '选择游戏模式',
        'Enter Modes:': '选择模式', 'Toggles:': '操作设置', 'Others:': '其他操作',
        'The Modding Tree': '游戏框架 The Modding Tree', 'by Acamaeda': '作者：Acamaeda',
        'The Prestige Tree made by Jacorb and Aarex': '《The Prestige Tree》由 Jacorb 和 Aarex 制作',
        'Thank you to': '感谢', 'for letting me use his multi save code!': '授权使用多存档代码。',
        'for the idea for the Organ layer!': '提出器官层的构想。',
        'for a specific and accurate bug report on "autobuying"': '详细报告了自动购买功能的问题，',
        'buyables and helping to subsequently fix.': '并协助修复。',
        'for suggesting Taxonomy ranks and the general idea.': '提出分类学玩法及分类阶元的构想。',
        'Generally applicable': '通用操作', 'Jump to locations': '跳转页面', 'Prestige': '重置', 'Other': '其他操作',
        ',: Move one tab to the left': '逗号键：上一标签页', '.: Move one tab to the right': '句号键：下一标签页',
        'Left Arrow: Move one tab to the left': '←：上一标签页', 'Right Arrow: Move one tab to the right': '→：下一标签页',
        'Shift+,: Move all the way to the left': 'Shift＋逗号键：跳到首个标签页',
        'Shift+.: Move all the way to the right': 'Shift＋句号键：跳到末个标签页',
        'Control+S: Save': 'Ctrl＋S：保存', 'Shift+Control+S: Save': 'Shift＋Ctrl＋S：保存',
        'Shift+Control+E: Force endgame': 'Shift＋Ctrl＋E：强制进入结局', 'Space: Toggle Pause': '空格键：暂停或继续',
        'B: Buy Taxonomy level': 'B：提升分类等级', 'Shift+B: Buy Taxonomy buyable x5': 'Shift＋B：购买 5 次分类升级',
        'G: Load Taxonomy State': 'G：载入分类配置', 'H: Save Taxonomy state': 'H：保存分类配置',
        'G: Gamble': 'G：下注', 'S: Sell token buyables (only if on said tab)': 'S：出售代币购买项（仅在代币页生效）',
        'V: Start Customizable': 'V：开始自定义挑战',
        'Previous': '上一', 'Next': '下一', 'page': '页', '(Shift 5x)': '（按住 Shift 翻 5 页）',
        'EXTREME': '极限模式', 'NORMAL': '普通模式',
        'Click anywhere outside this popup to make it disappear.': '点击窗口外的任意位置即可关闭。',
        'Note that changing any save in any way will save the game.': '对任何存档进行更改时，游戏都会自动保存。',
        'Load': '载入', 'Rename': '重命名', 'Delete': '删除', 'New Save': '新建存档', 'Enter save name:': '请输入存档名称：',
        'Would you like to apply that to this save [cancel] or create a new save [okay]?': '选择“取消”将模式应用到当前存档；选择“确定”将新建存档。',
        'Theme: aqua': '主题：水蓝', 'Theme: Aqua': '主题：水蓝', 'Theme: Default': '主题：默认',
        'Infinite Time': '无限时间', 'For the next': '接下来的', 'real seconds,': '（现实时间）内，',
        'the game will tick 100x slower': '游戏以原速的 1/100 运行。',
        'You are past endgame,': '你已超过当前版本的终点，', 'and the game might break here.': '继续游玩可能遇到异常。',
        'Congratulations! You have reached the end of this patch! More content is to come...': '恭喜！你已完成当前版本的内容，后续还有更新……',
        'DNA resets (in order) Amino Acid content, Life content,': 'DNA 重置会依次清除氨基酸进度、生命进度，',
        'the last two rows of Phosphorus and µ upgrades.': '以及磷和 μ 的最后两排升级。',
        'For unlocking DNA permanently keep Nitrogen, Phosphorus,and µ content': '解锁 DNA 后，在此前各层重置时会永久保留氮、磷和 μ 的进度，',
        'on all prior resets except for the final two rows of Phosphorus and µ upgrades.': '但磷和 μ 的最后两排升级仍会重置。',
        'Cell resets (in order) DNA content, Amino Acid content, Life buyables and gems.': '细胞重置会依次清除 DNA 进度、氨基酸进度、生命购买项和宝石。',
        'Note that Anti- challenges are never reset.': '反挑战的进度会永久保留。',
        'For unlocking Cells permanently keep Dilation completions': '解锁细胞后会永久保留膨胀挑战的通关次数，',
        'add 10 to base Life Point gain, and gems from C55 and easier challenges.': '生命点基础产量增加 10，并永久保留 C55 及更低难度挑战的宝石。',
        'Additionally, you permanently autobuy tokens and Radio Waves.': '同时永久开启代币和无线电波的自动购买。',
        'Entering a minigame unlocks a tab for said minigame.': '进入一个小游戏时，会解锁对应的标签页。',
        'The only thing kept upon resetting a minigame is upgrades, unless otherwise stated.': '除非另有说明，小游戏重置时只会保留升级。',
        'Initially there is a 60 second timer for the minigame,': '小游戏最初限时 60 秒，',
        'at which point your progress is reset and you are kicked out of the tab.': '时间到后会重置进度，并自动退出该标签页。',
        'Your total resource gain in each minigame is kept track of, and the basis of some upgrades.': '游戏会记录各小游戏的累计资源收益，部分升级的效果取决于这个数值。',
        'log10(10+Stem cells) multiplies Cells and all minigame gain': '细胞和所有小游戏资源的收益乘以 log10(10 + 干细胞数)。',
        'Current Tertiary rewards:': '当前三级挑战奖励',
        '1: Per Cell upgrade log10(log10(Points)) multiplies DNA gain': '1. 每项细胞升级都使 DNA 收益乘以 log10(log10(生命点))。',
        '2: Per completion log10(9+log10(10+Best Tissues)) multiplies Tissue gain': '2. 每通关一次，组织收益就乘以 log10(9 + log10(10 + 历史最高组织数))。',
        '3: Unlock Heart and another Cell buyable': '3. 解锁心脏和另一项细胞购买项。',
        "4: Tokens II buyables' cost is ceil(x": '4. 代币 II 购买项的价格改为 ceil(x',
        '5: Remove Neuroscience base cost and log10(Stem Cells) multiplies Contaminant gain per sqrt(he)': '5. 移除神经科学的基础花费。每有 1 单位 sqrt(he)，污染物收益就乘以 log10(干细胞数)。',
        'Note that Tertiary completions are never reset': '三级挑战的通关次数会永久保留。',
    });

    const units = { 'µs': '微秒', ms: '毫秒', s: '秒', m: '分', h: '小时', d: '天', y: '年' };
    function duration(value) {
        if (value === 'Infinite Time') return '无限时间';
        return value.replace(/(\d)(µs|ms|[smhdy])(?=\s|$)/g, (_, n, unit) => n + ' ' + units[unit]);
    }
    const flags = { S: 'Shift', C: 'Ctrl', U: '动态色彩', '¬A': '方向键关闭', '¬P': '空格暂停关闭' };
    function lastSave(_, elapsed, markers, tickLabel, tickValue) {
        let result = '距上次保存 ' + duration(elapsed);
        if (markers) result += '（' + markers.split(/,\s*/).map(key => flags[key] || key).join('、') + '）';
        if (tickValue) return result + ' · 每步耗时 ' + tickValue + ' 毫秒';
        // The game highlights slow ticks in a separate, numeric-only DOM node.
        if (tickLabel) result += ' · 每步耗时（毫秒）：';
        return result;
    }
    const destinations = {
        achievements: '成就', changelog: '更新日志', minigames: '小游戏', tokens: '代币',
        Researchers: '研究员', Humans: '人类', Chemistry: '化学', Ecosystems: '生态系统',
    };
    // These are publisher-supplied checkpoint labels, used only on import buttons
    // and their confirmation dialogs. Slot names and import keys stay untouched.
    const checkpoints = {
        'One Coin upgrade': '1 项硬币升级', 'B minigame': '小游戏 B', 'B complete': '小游戏 B 已完成',
        'A into B complete': '从 A 进入 B 并完成', 'CO unlocked': '已解锁碳和氧', 'Cell minigames': '细胞小游戏',
        'Chromosomeless?': '无染色体？', 'Group 3 unlock': '解锁第 3 组', 'Early Chem': '化学初期',
        'Organ Science': '器官科学', 'Best Mu': 'μ 历史最高值', 'Cells on reset': '重置可得细胞',
        'Total Tissues': '累计组织', 'Token 2': '代币 II', 'Lung XXII': '肺 XXII',
        'Amino': '氨基酸', 'mu': 'μ', 'token': '代币', 'tokens': '代币', 'Points': '生命点', 'Researchers': '研究员',
        'anti- challenges': '反挑战', 'Nitrogen challenge completions': '次氮挑战通关',
    };
    const preLayer = {
        amino: '氨基酸', animal: '动物', cell: '细胞', cells: '细胞', dna: 'DNA', ecosystem: '生态系统',
        human: '人类', life: '生命', nitrogen: '氮', nucleus: '细胞核', organ: '器官', phosphorus: '磷',
        protein: '蛋白质', researcher: '研究员', species: '物种', tissue: '组织',
    };
    function checkpoint(name) {
        const split = name.match(/^([\d.,/ek]*\d[\d.,/ek]*) (.+)$/i);
        if (split) return split[1] + ' ' + checkpoint(split[2]);
        if (checkpoints[name]) return checkpoints[name];
        const before = name.match(/^Pre[- ](.+)$/i);
        if (before) return '解锁' + (preLayer[before[1].toLowerCase()] || before[1]) + '前';
        const t = root.LifeI18n.translate;
        return t(name
            .replace(/^Nitrogen (.+) [Tt]okens$/, '氮、$1 枚代币')
            .replace(/^B \+ (.+) A Points$/, '小游戏 B、$1 A 点数')
            .replace(/^([A-E]) Points? unlocked$/, '已解锁 $1 点数')
            .replace(/^([A-E]) Points?$/, '$1 点数')
            .replace(/^(C\d+) Gems$/, '$1 宝石')
            .replace(/^(\S+) [Rr]esets?$/, (_, layer) => (layer === 'P' ? '磷' : preLayer[layer.toLowerCase()] || t(layer)) + '重置')
            .replace(/^(\S+) upgrades$/, (_, layer) => (preLayer[layer.toLowerCase()] || t(layer)) + '升级')
            .replace(/^(\S+) [Cc]hallenges$/, (_, layer) => t(layer) + '挑战')
            .replace(/^(\S+) completions?$/, (_, challenge) => '次' + t(challenge) + '通关'));
    }
    const modes = { hard: '困难', extreme: '极限', easy: '简单' };
    zh.rules.unshift(
        [/^multiplying Life and Protein gain by (.+?) and Amino Acid gain by (.+)\.$/, '生命与蛋白质收益乘以 $1，氨基酸收益乘以 $2。'],
        [/^multiplying Life, Protein, and Amino Acid gain by (.+)\.$/, '生命、蛋白质与氨基酸收益均乘以 $1。'],
        [/^multiplying DNA, Life, and Protein gain and exponentiating Phosphorus gain by (.+)\.$/, 'DNA、生命和蛋白质收益均乘以 $1，磷收益取 $1 次方。'],
        [/^You are gaining (.+) DNA per second$/, '每秒获得 $1 DNA'],
        [/^You are getting (.+) (Mu|Lambda|Kappa|Iota) per second$/, (_, amount, resource) => '每秒获得 ' + amount + ' ' + zh.exact[resource]],
        [/^You have spent (.+) in Iota$/, (_, elapsed) => '本次 Iota（ι）小游戏已用时 ' + duration(elapsed)],
        [/^Currently you are gaining (.+) Stem Cells\/s$/, '每秒获得 $1 干细胞'],
        [/^You have done (.+) (DNA|Cell) resets?$/, (_, count, layer) => '已完成 ' + count + ' 次' + (layer === 'DNA' ? ' DNA ' : '细胞') + '重置'],
        [/^Cell gain is capped at (.+)$/, '细胞收益上限为 $1'],
        [/^(Initial|Current) (DNA|Cell) gain: (.+)$/, (_, when, resource, formula) =>
            (when === 'Initial' ? '初始' : '当前') + (resource === 'DNA' ? ' DNA ' : '细胞') + '收益：' + formula.replace('Animal upgrades', '动物升级数')],
        [/^Cell effect: (.+)$/, '细胞效果：$1'],
        [/^Last save was: (.+?) ago\.(?:\s*\(([^)]+)\))?(?:\s*(ms\/tick\s*=)(?:\s*(\S+))?)?$/, lastSave],
        [/^Time Played: (.+)$/, (_, elapsed) => '游玩时间：' + duration(elapsed)],
        [/^Offline Time: (.+)$/, (_, elapsed) => '离线时间：' + duration(elapsed)],
        [/^It took you (.+) to beat the game\.$/, (_, elapsed) => '通关用时：' + duration(elapsed)],
        [/^Dev Speed: (.+)x$/, '开发者速度倍率：$1×'],
        [/^Dilation exponent is currently 1\/(.+)$/, '当前膨胀指数：1/$1'],
        [/^Made by (.+)$/, '游戏作者：$1'],
        [/^Page (\d+) \/ (\d+)$/, '第 $1 页，共 $2 页'],
        [/^Import '(.+)' save$/, (_, name) => '导入“' + checkpoint(name) + '”存档'],
        [/^Are you sure you want to import the '(.+)' save\?$/, (_, name) => '确定导入“' + checkpoint(name) + '”存档吗？'],
        [/^(?:You are already in (extreme|hard) mode, this is not advised\.)?Are you sure you want to enter (hard|extreme|easy) mode\? This cannot be undone\.$/,
            (_, current, next) => (current ? '当前已处于' + modes[current] + '模式，不建议叠加模式。' : '') + '确定进入' + modes[next] + '模式吗？此操作无法撤销。'],
        [/^((?:Shift\+|Control\+)?[A-Z0-9]): (Go to|Reset for) (.+)$/, (_, key, action, name) =>
            key.replace('Control', 'Ctrl').replace('+', '＋') + '：' + (action === 'Go to' ? '前往' : '重置获得') +
            (destinations[name] || root.LifeI18n.translate(name))],
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Human resources, guide and challenge text. Italic buyable IDs are preserved. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.terms, { Thoughts: '想法', Thought: '想法' });
    Object.assign(zh.exact, {
        First: '第一组', Second: '第二组', Third: '第三组',
        Left: '左', Right: '右', Incorrect: '错误', Correct: '正确', Wrong: '不当',
        Moral: '合乎道德', Immoral: '不道德', Good: '善', Bad: '恶', Great: '卓越', None: '无',
        'Humans reset all prior layers. For unlocking humans, always bulk buy Chromosomes.': '人类重置会重置此前所有层。解锁人类后，染色体始终可以批量购买。',
        'Effect formula: 10': '效果公式：10',
        'sqrt(Thoughts)': '√(想法)',
        'Initial Human gain: (log10(Biomass/1e44,000)/2,000)': '人类初始产量：(log10(生物量/1e44,000)/2,000)',
        'If the next value of 10': '若下一个 10',
        'allows you to have positive production, you get that amount': '能使产量大于零，即按该值生产。',
        'Having a level of': '只要拥有 1 级',
        'makes you produce 10x Humans per second': '，人类每秒产量即变为 10 倍。',
        'Humans LXXIII disables Animal Milestones 23 and 28, Species Milestone 26,': '人类 LXXIII 会移除以下各项对基因产量的加成：动物里程碑 23 和 28、物种里程碑 26、',
        'Nucleus Milestone 1, and Token': '细胞核里程碑 1，以及代币',
        "II's effects on Gene gain": ' II。',

        "You can't get more than 500 Nucleuses": '细胞核上限为 500。',
        'Bulk unlimited Plant buyables, Plant buyables cost nothing, point gain becomes Humans, and subtract 3 from the Token tetration exponent': '植物购买项免费，可一次买到上限。生命点产量等于人类数量，代币的迭代乘方指数减 3。',
        'You can gain above 1e56,000 Humans, Plant buyables cost nothing, point gain becomes Humans, and subtract 3 from the Token tetration exponent': '人类数量可突破 1e56,000。植物购买项免费，生命点产量等于人类数量，代币的迭代乘方指数减 3。',
        'Disable Ecosystems III': '生态系统 III 失效。',
        "Stem's cost base is 1e1000, its base is Humans and per challenge completion after the first two halve the": '茎的花费底数变为 1e1000，效果底数变为人类数量。人类挑战累计完成超过 2 次后，每多一次就减半',
        'cost base': '的花费底数',
        'Add .1 to the Plant cost exponent': '植物花费指数加 0.1。',
        'Plants no longer affect': '植物不再影响',
        'base and': '的底数，',
        'coefficient is .757 and the Mastery III coefficient is .0001 less': '的系数变为 0.757，精通 III 的系数减 0.0001。',
        'coefficient is .75, the Mastery VI coefficient is .001 less': '的系数变为 0.75，精通 VI 的系数减 0.001。',
        'level after 550 halves it base (max 50)': '（仅计超过 550 的部分），其花费底数减半，最多 50 次。',
        'base cost is 1e5950 more but halve its cost base': '的初始花费 ×1e5950，花费底数减半。',
        'base cost is 1e2000 more but divide its cost base by 1.25': '的初始花费再 ×1e2000，花费底数再除以 1.25。',
        'Add 1 to the Chromosome cost exponent': '染色体花费指数加 1。',
        'Double time since last buyable gain and divide the Stem cost base by 1e50 per completion': '上次购买后的计时速度翻倍。每完成一次，茎的花费底数除以 1e50。',
        'Add 1 to the Nucleus cost exponent': '细胞核花费指数加 1。',
        'Reward: Each 5th': '奖励：每增加 5 级',
        'level past 750 halves its cost base (max 38), 1e59,285 Humans the Top Quark exponent is 5/6, and upon 1e59,435 and 1e59,732 Humans subtract .001 from Mastery VI base': '（仅计超过 750 的部分），花费底数减半，最多 38 次。人类达到 1e59,285 时，顶夸克指数变为 5/6；达到 1e59,435 和 1e59,732 时，精通 VI 的底数各减 0.001。',
        'level past 750 halves its cost base (max 38), the Top Quark exponent is 5/6, and subtract .002 from Mastery VI base': '（仅计超过 750 的部分），花费底数减半，最多 38 次。顶夸克指数变为 5/6，精通 VI 的底数减 0.002。',
        'Unlock Mastery VII, autobuy it, double': '解锁并自动购买精通 VII，同时翻倍',
        'Unlock Mastery VII, autobuy it, its base is 4, and double': '解锁并自动购买精通 VII，其底数变为 4，同时翻倍',
        'base and at 1e61,159 / 1e61,217 / 1e61,349 Humans Mastery VII base is 7 / 5 / 4': '的花费底数。人类达到 1e61,159 / 1e61,217 / 1e61,349 时，精通 VII 的底数依次变为 7 / 5 / 4。',
        "'s base cost is 1e200 more but every other": '的初始花费 ×1e200。每增加 2 级',
        'level past 1000 makes it cost 10x less, at 1e63,855 / 1e64,412 Humans raise Chromosome effect ^(10/7) / ^1.3, and at 1e64,026 / 1e64,160 Humans': '（仅计超过 1000 的部分），Siok 的初始花费除以 10。人类达到 1e63,855 / 1e64,412 时，染色体效果分别取 10/7 / 1.3 次方；达到 1e64,026 / 1e64,160 时，',
        'level past 1000 makes it cost 10x less, raise Chromosome effect ^13/7, and': '（仅计超过 1000 的部分），Siok 的初始花费除以 10。染色体效果取 13/7 次方，',
        'divider is 2 / 1': '的除数依次变为 2 / 1。',
        'divider is 1': '的除数变为 1。',
        'and add .2 to the Plant cost exponent': '，并使植物花费指数增加 0.2。',
        'Reward: At 954': '奖励：达到 954 级的',
        'levels and each 8th after halve its base (max 25) and at 1e62,263 / 1e62,353 / 1e62,491 / 1e62,664 / 1e62,882 / 1e63,050 / 1e63,450 Humans Mastery VII base is 3 / 2.5 / 2.2 / 2 / 1.9 / 1.8 / 1.7': '花费底数减半，此后每再升 8 级减半一次，最多 25 次。人类达到 1e62,263 / 1e62,353 / 1e62,491 / 1e62,664 / 1e62,882 / 1e63,050 / 1e63,450 时，精通 VII 的底数依次变为 3 / 2.5 / 2.2 / 2 / 1.9 / 1.8 / 1.7。',
        'Reward: Divide the': '奖励：',
        'base cost by 2': '的花费底数除以 2',
        "and Mastery VII's base is 1.7": '，精通 VII 的底数变为 1.7。',
        'All prior challenges': '同时施加此前所有挑战的限制。',
        'The Top Quark exponent is .86, Mastery III base is 1.0001,': '顶夸克指数变为 0.86，精通 III 的底数变为 1.0001，',
        'level past 1154 / 1234 / 1380 halves its base and subtracts .01 from the Mastery VII base (max 8 / 12 / 10 times), and at 1e65,851 / 1e69,810 Humans the Nucleus exponent in Animal gain is 6.5 / 6.6': '（分别只计超过 1154 / 1234 / 1380 的部分），其花费底数减半，并使精通 VII 的底数减 0.01，最多触发 8 / 12 / 10 次。人类达到 1e65,851 / 1e69,810 时，动物产量公式中的细胞核指数变为 6.5 / 6.6。',
        ', and at 1e65,851 / 1e69,810 Humans the Nucleus exponent in Animal gain is 6.5 / 6.6': '。人类达到 1e65,851 / 1e69,810 时，动物产量公式中的细胞核指数变为 6.5 / 6.6。',
        ', and the Nucleus exponent is Animal gain is 6.6': '，动物产量公式中的细胞核指数变为 6.6。',
        'All right column challenges': '同时施加右列挑战的限制。',
        "Human Milestone 75 now longer affects Human gain, Mastery VI's base is 1.004, each 20th": '人类里程碑 75 不再影响人类产量，精通 VI 的底数变为 1.004。每增加 20 级',
        "Human Milestone 75 now longer affects Human gain, Mastery VI's base is 1.004, divide": '人类里程碑 75 不再影响人类产量，精通 VI 的底数变为 1.004，',
        'level past 1561 halves its cost base (max 15 times, becomes every 21st / 22nd etc. for times 6+), and at 1e75,950 Humans the': '（仅计超过 1561 的部分），其花费底数减半，最多 15 次。第 6 次起，间隔逐渐延长（按住 Shift 查看等级）。人类达到 1e75,950 时，',
        ', and at 1e75,950 Humans the': '。人类达到 1e75,950 时，',
        'base is .172 and the Token II via Animal exponent is .18': '的底数变为 0.172，通过动物获得代币 II 的购买项指数变为 0.18。',
        'The halvings occur at 1581, 1601, 1621, 1641, 1661, 1687, 1715, 1745, 1777, 1811, 1847, 1885, 1925, 1967, and 2011 levels.': '花费底数减半的等级为 1581、1601、1621、1641、1661、1687、1715、1745、1777、1811、1847、1885、1925、1967 和 2011。',
    });
    zh.rules.unshift(
        [/^multiplying Biomass \(max 1e100\), Ecosystem \(max 1e500\), Species, and Oligopotent base by (\S+)\.$/, '使生物量、生态系统和物种的产量，以及寡能购买项的底数乘以 $1（生物量最高 ×1e100，生态系统最高 ×1e500）。'],
        [/^(\S+) Humans and (\S+) Thoughts$/, '$1 人类，$2 想法'],
        [/^You have done (\S+) Human resets$/, '已完成人类重置 $1 次'],
        [/^\(\+(\S+)\/s\) (\S+)s$/, '每秒 +$1 想法，距上次购买 $2 秒'],
        [/^Current Human gain: \(log10\(Biomass\/1e44,000\)(\/[^)]+)?\)$/, (_, divider) => '当前人类产量：(log10(生物量/1e44,000)' + (divider || '') + ')'],
        [/^per challenge keep (\.[23]5)% of time since last buyable$/, '每次挑战完成使购买后保留的计时比例增加 $1%。'],
        [/^coefficient is \.75, the Mastery VI coefficient is \.001 less, and upon (\S+) Humans increase the Nucleus exponent in Animal gain to (\S+)$/, '的系数变为 0.75，精通 VI 的系数减 0.001。人类达到 $1 时，动物产量公式中的细胞核指数提高至 $2。'],
        [/^Stem cost base is 1e500,( buy 10x Token II buyables,)? and upon 1e55,352 \/ 1e55,460 Humans every 5th \/ 4th$/, (_, bulk) => '茎的花费底数变为 1e500。' + (bulk ? '代币 II 购买项可一次买 10 级。' : '') + '人类达到 1e55,352 / 1e55,460 时，每增加 5 / 4 级'],
        [/^base is \.179, the Mastery III base is 1\.0003, (bulk 20x Mastery Tokens, )?and (at 1e58,925 Humans )?the Mastery VI cost base is 1\.01$/, (_, bulk, threshold) => '的底数变为 0.179，精通 III 的底数变为 1.0003。' + (bulk ? '精通代币可一次买 20 枚。' : '') + (threshold ? '人类达到 1e58,925 时，' : '') + '精通 VI 的花费底数变为 1.01。'],
        [/^base is \.173, (bulk 100x Up Quarks, Mastery Tokens, and Token II buyables, )?(at each 10th \/ 12th \/ 15th|divide)$/, (_, bulk, ending) => '的底数变为 0.173。' + (bulk ? '上夸克、精通代币和代币 II 购买项可一次买 100 个。' : '') + (ending === 'divide' ? '' : '每增加 10 / 12 / 15 级')],
    );
})(typeof window === 'undefined' ? globalThis : window);

/* Human upgrade descriptions. Inline names, exponents and authored line breaks stay in place. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {

        // Humans I–X
        "Keep Thoughts on reset and per upgrade Thoughts multiply Biomass gain (softcap at 1e250)": "重置时保留想法。每项人类升级使生物量产量乘以想法数（软上限 1e250）。",
        "Up Quark's exponent is Animaless? completions - 100 (min 7) and apply Humans I per milestone": "上夸克指数变为「无动物？」完成次数−100，最低为 7。每个人类里程碑再应用一次人类 I。",
        "Add 1 to the Human gain exponent per upgrade - 2 and bulk 10x Token II buyables": "人类产量指数增加（人类升级数−2）。代币 II 购买项的批量 ×10。",
        "Add 1 to the Human gain exponent per upgrade - 2": "人类产量指数增加（人类升级数−2）。",
        "Animaless? is easier, bulk 10x Up Quarks, and the make exponent is .78": "「无动物？」难度降低，上夸克购买批量 ×10，make 指数变为 0.78。",
        "Animaless? is easier and the make exponent is .78": "「无动物？」难度降低，make 指数变为 0.78。",
        "Each other Plant past 358 subtracts .001 from the Mastery III base (max 10)": "植物超过 358 株后，每多 2 株，精通 III 底数降低 0.001，最多 10 次。",
        "You can bulk 5x Plant buyables and Multipotent's exponent is sqrt(Plants)": "植物购买项的批量 ×5，多能干细胞的指数变为 √植物数。",
        "Multipotent's exponent is sqrt(Plants)": "多能干细胞的指数变为 √植物数。",
        "Omnipotent's exponent is 1.03 but its cost base is 1000-Plants (min 10) and disable Kidney VIII": "万能干细胞的指数变为 1.03，花费底数变为 1000−植物数（最低 10）。肾脏 VIII 失效。",
        "Animal gain double exponent is .2 but remove Nucleus' effect": "动物产量的二重指数变为 0.2，细胞核的效果失效。",
        "Each 6th Plant after 886 subtracts .1 from Mastery IV exponent (max 7) (and 1.22 at 949) and Token II buyables' exponent is 1.14": "植物超过 886 株后，每增 6 株，精通 IV 指数降低 0.1，最多 7 次；达到 949 株时变为 1.22。代币 II 购买项的花费指数变为 1.14。",
        "The Mastery IV exponent is 1.22 and Token II buyables' exponent is 1.14": "精通 IV 指数变为 1.22，代币 II 购买项的花费指数变为 1.14。",
        "make exponent is .8 and each 6th/5th/4th Plant after 1074/1103/1129 subtracts .001 from the Mastery III base (max 5/5/15 times)": "make 指数变为 0.8。超过 1074／1103／1129 株植物后，每增 6／5／4 株，精通 III 底数降低 0.001，各最多 5／5／15 次。",
        "make exponent is .8 and subtract .025 from the Mastery III base": "make 指数变为 0.8，精通 III 底数降低 0.025。",

        // Humans XI–XX
        "Leaf base is Plants/4 and autobuy Plants if you can buy more than one": "叶的底数变为植物数÷4。能一次获得至少 2 株植物时自动购买。",
        "Leaf base is Plants/4": "叶的底数变为植物数÷4。",
        "Chromosomes subtract from Multipotent's base (max 99,900,000) and Flower's base is 15,000 - Plants": "多能干细胞的底数减去染色体数，最多减去 99,900,000。花的底数变为 15,000−植物数。",
        "Token II buyables' exponent is 1.13, unlock Human buyables, and bulk 4x Plant buyables": "代币 II 购买项的花费指数变为 1.13。解锁人类购买项，植物购买项的批量 ×4。",
        "Token II buyables' exponent is 1.13 and unlock Human buyables": "代币 II 购买项的花费指数变为 1.13，并解锁人类购买项。",
        "The Chromosome cost exponent is 1.25 but the Human gain divider is 3000": "染色体花费指数变为 1.25，人类产量公式的除数变为 3000。",
        "The Chromosome cost exponent is 1.24 but the Human gain divider is 5000": "染色体花费指数变为 1.24，人类产量公式的除数变为 5000。",
        "Autobuy Plants but the Human gain divider is 7000": "自动购买植物。人类产量公式的除数变为 7000。",
        "The Human gain divider is 7000": "人类产量公式的除数变为 7000。",
        "Up Quark's exponent is log3(x)": "上夸克指数变为 log₃(x)",
        "and each 25th Plant after 9175 subtracts 1 from": "。植物超过 9175 株后，每增 25 株，就降低",
        "base, max 10 times": "的底数 1 点，最多 10 次。",
        "and subtract 10 from": "，并从以下底数减去 10：",
        "'s base": "的底数",
        "Human gain divider is 11,000 but is 1000 lower per 100 Plants after 13100 max 4 times": "人类产量公式的除数变为 11,000。植物超过 13,100 株后，每增 100 株，除数降低 1000，最多 4 次。",
        "Human Milestone 27 also counts": "人类里程碑 27 也计入",
        "and Human gain divider is 15,000": "的等级。人类产量公式的除数变为 15,000。",
        "Token II buyables' cost exponent is 1.12 and Omnipotent cost is 1e20^x": "代币 II 购买项的花费指数变为 1.12，万能干细胞的花费变为 (1e20)^x",

        // Humans XXI–XXX
        "Token II buyables' cost exponent is 1.11 and at 1e4502 Humans the Mastery VI base is 1.35": "代币 II 购买项的花费指数变为 1.11。人类达到 1e4502 时，精通 VI 底数变为 1.35。",
        "Token II buyables' cost exponent is 1.11 and the Mastery VI base is 1.35": "代币 II 购买项的花费指数变为 1.11，精通 VI 底数变为 1.35。",
        "Token II buyables' cost exponent is 1.10 and at 5e4602 Humans the Mastery VI base is 1.30": "代币 II 购买项的花费指数变为 1.10。人类达到 5e4602 时，精通 VI 底数变为 1.30。",
        "Token II buyables' cost exponent is 1.10 and the Mastery VI base is 1.30": "代币 II 购买项的花费指数变为 1.10，精通 VI 底数变为 1.30。",
        "Token II buyables' cost exponent is 1.09 and at 1e4705 Humans the Mastery VI base is 1.28": "代币 II 购买项的花费指数变为 1.09。人类达到 1e4705 时，精通 VI 底数变为 1.28。",
        "Token II buyables' cost exponent is 1.09 and the Mastery VI base is 1.28": "代币 II 购买项的花费指数变为 1.09，精通 VI 底数变为 1.28。",
        "Token II buyables' cost exponent is 1.08 and at 1e4823 Humans the Mastery VI base is 1.26": "代币 II 购买项的花费指数变为 1.08。人类达到 1e4823 时，精通 VI 底数变为 1.26。",
        "Token II buyables' cost exponent is 1.08 and the Mastery VI base is 1.26": "代币 II 购买项的花费指数变为 1.08，精通 VI 底数变为 1.26。",
        "Token II buyables' cost exponent is 1.07 and at 2e5162 Humans the": "代币 II 购买项的花费指数变为 1.07。人类达到 2e5162 时，",
        "cost base is 50": "的花费底数变为 50。",
        "Token II buyables' cost exponent is 1.07 and the": "代币 II 购买项的花费指数变为 1.07，",
        "Bulk 100x Plant buyables and after 1e5551 Humans Thoughts multiply Biomass gain per milestone": "植物购买项的批量 ×100。人类达到 1e5551 后，每个人类里程碑都使生物量产量乘以想法数。",
        "After 1e5551 Humans Thoughts multiply Biomass gain per milestone": "人类达到 1e5551 后，每个人类里程碑都使生物量产量乘以想法数。",
        "Thoughts multiply Biomass gain per milestone": "每个人类里程碑都使生物量产量乘以想法数。",
        "Sprout base is Nucleuses, the Flower base is Chromosomes, and at 1e5809 Humans the Leaf exponent is 1.3": "幼芽的底数变为细胞核数，花的底数变为染色体数。人类达到 1e5809 时，叶的指数变为 1.3。",
        "Sprout base is Nucleuses, the Leaf exponent is 1.3, and the Flower base is Chromosomes": "幼芽的底数变为细胞核数，叶的指数变为 1.3，花的底数变为染色体数。",
        "The Nucleus cost exponent is 1.66 and at 1e6105 Humans divide the": "细胞核的花费指数变为 1.66。人类达到 1e6105 时，",
        "cost base by 100/7": "的花费底数除以 (100/7)。",
        "The Nucleus cost exponent is 1.66 and Humans divide the": "细胞核的花费指数变为 1.66，",
        "At 1e6219 Humans divide": "人类达到 1e6219 时，",
        "cost base by 7 and Token II buyables' cost exponent is 1.06": "的花费底数除以 7，代币 II 购买项的花费指数变为 1.06。",
        "Divide": "将",
        "base is 5 and is increased to 7.5 at 58 levels and 10 / 12.5 / 15 at 1213 / 1215 / 1216": "的底数变为 5，自身达到 58 级时升至 7.5；底数再升至 10／12.5／15，分别需要 1213／1215／1216 级",
        "levels": "等级",
        "base is 15": "的底数变为 15。",

        // Humans XXXI–XL
        "At 3e11,156 / 1e11,179 / 1e11,197 / 3e11,221 Humans the": "人类分别达到 3e11,156／1e11,179／1e11,197／3e11,221 时，",
        "cost base is divided by 12.5 / 8 / 10 / 10": "的花费底数依次除以 12.5／8／10／10。",
        "cost base is divided by 1000": "的花费底数除以 1000。",
        "At 4e11,624 / 2e11,653 / 2e11,691 / 1e11,721 / 1e11,759 add .001 to the": "人类分别达到 4e11,624／2e11,653／2e11,691／1e11,721／1e11,759 时，每次给以下底数加 0.001：",
        "base and at 1e11,778 Humans double these effects": "的底数。人类达到 1e11,778 时，上述加成翻倍。",
        "Add .01 to the": "增加 0.01：",
        "base": "底数",
        "Bulk 100x Plant buyables and at 3e12,683 / 3e12,704 Humans the Flower cost base is 8 / 2": "植物购买项的批量 ×100。人类达到 3e12,683／3e12,704 时，花的花费底数变为 8／2。",
        "At 3e12,683 / 3e12,704 Humans the Flower cost base is 8 / 2": "人类达到 3e12,683／3e12,704 时，花的花费底数变为 8／2。",
        "The Flower cost base is 2": "花的花费底数变为 2。",
        "At 3e12,943 / 1e13,045 / 1e13,133 / 1e13,482 Humans the Token II via Animals divider is 4e6/6e6/8e6/1e7": "人类达到 3e12,943／1e13,045／1e13,133／1e13,482 时，以动物获取代币 II 的除数变为 4e6／6e6／8e6／1e7。",
        "The Token II via Animals divider is 1e7": "以动物获取代币 II 的除数变为 1e7。",
        "levels past 200 (halve after 30/160) reduce its cost base by 1.3% or 4% / 5.1% at 1e14,802 / 1e14,855 Humans": "超出 200 级的部分每级使其花费底数降低 1.3%（超出 30／160 级后折半计入）。人类达到 1e14,802／1e14,855 时，降幅变为 4%／5.1%。",
        "levels past 200 (halve after 30/160) reduce its cost base by 5.1%": "超出 200 级的部分每级使其花费底数降低 5.1%（超出 30／160 级后折半计入）。",
        "base is .178, add 1.2 to the Nucleus exponent in Animal gain, and Flower exponent is 1.4": "的底数变为 0.178。动物产量公式中的细胞核指数增加 1.2，花的指数变为 1.4。",
        "base is .177 and the Mastery III base is 1.0002": "的底数变为 0.177，精通 III 底数变为 1.0002。",
        "base cost is 1e297 more and Mastery VI cost base is 1.007": "的基础花费乘以 1e297，精通 VI 花费底数变为 1.007。",
        "base is .176, bulk 10x Up Quarks, multiply Token II via Animals' divider by 3.2, and add 1 to the Human gain exponent": "的底数变为 0.176，上夸克购买批量 ×10，以动物获取代币 II 的除数 ×3.2，人类产量指数 +1。",
        "base is .176, multiply Token II via Animals' divider by 3.2, and add 1 to the Human gain exponent": "的底数变为 0.176，以动物获取代币 II 的除数 ×3.2，人类产量指数 +1。",
        "base is .175, Mastery VI cost base is 1.006, and raise Chromosome's effect ^7": "的底数变为 0.175，精通 VI 花费底数变为 1.006，染色体效果取 7 次方。",

        // Humans XLI–L
        "Mastery VII base is 3.7 -": "精通 VII 底数变为 3.7 −",
        "levels / 1000 and costs Thoughts, autobuy": "等级÷1000，购买改用想法。自动购买",
        ", and bulk 10x Token II buyables": "，代币 II 购买项批量 ×10。",
        "levels / 1000": "等级÷1000。",
        "(Capped at 2650 levels)": "（最多计入 2650 级）",
        "Mastery VI base is 1.003, Nucleus Animal exponent is 7.2, and": "精通 VI 底数变为 1.003，动物产量公式中的细胞核指数变为 7.2，",
        "base is .171, autobuy": "的底数变为 0.171。自动购买",
        "base is .171": "的底数变为 0.171。",
        "Mastery III is now 1.39": "精通 III 的效果变为 1.39",
        "base is .170, autobuy": "的底数变为 0.170。自动购买",
        "base is .170": "的底数变为 0.170。",
        "Mastery VI base is 1.002, subtract 3 from the Human gain exponent, and at 1e88,819 Humans the Token II via Animals exponent is .17": "精通 VI 底数变为 1.002，人类产量指数 −3。人类达到 1e88,819 时，以动物获取代币 II 的指数变为 0.17。",
        "Mastery VI base is 1.002, subtract 3 from the Human gain exponent, and the Token II via Animals exponent is .17": "精通 VI 底数变为 1.002，人类产量指数 −3，以动物获取代币 II 的指数变为 0.17。",
        "Bulk unlimited Up Quarks and 10x Token II buyables, halve": "上夸克可一次买到上限，代币 II 购买项的批量 ×10。减半",
        "base and multiply its base cost by 1e1111": "的底数，并将其基础花费乘以 1e1111。",
        "Halve": "减半",
        "The Token tetrational adder is removed and at 1e89,853 Humans halve": "移除代币迭代乘方公式中的加数。人类达到 1e89,853 时，减半",
        "base cost but its base cost is 1e1111 more": "的底数，并将其基础花费乘以 1e1111。",
        "base is .003, subtract 7 from": "的底数变为 0.003，同时下调",
        "bases, add 2.3 to the Human gain exponent, and divide": "的底数各 7 点，人类产量指数 +2.3，再将",
        "cost base by 64": "的花费底数除以 64。",
        "Divide the Token II via Animal divider by 3.2 but its exponent is .16 and at 1e92,297 Humans the Mastery III base is 1.383": "以动物获取代币 II 的除数 ÷3.2，指数变为 0.16。人类达到 1e92,297 时，精通 III 底数变为 1.383。",
        "The Sprout cost exponent is 1.3 and at 1e93,075 / 1e93,246 Humans the Chromosome effect exponent is 10/1.3 / 4 times more": "幼芽的花费指数变为 1.3。人类达到 1e93,075／1e93,246 时，染色体效果的指数分别乘以 (10/1.3)／4。",
        "The Token II buyables' exponent is 1.044 and 1.040 at 1e93,477 Humans and subtract .3 from the Human gain exponent": "代币 II 购买项的花费指数变为 1.044，人类达到 1e93,477 时变为 1.040。人类产量指数 −0.3。",

        // Humans LI–LX
        "levels are set to 14000, its cost base is 2, Mastery III / VI base is 1.3275 / 1.001, and bulk 10x Mastery Tokens": "的等级设为 14,000，花费底数变为 2，精通 III／VI 底数变为 1.3275／1.001，精通代币批量 ×10。",
        "levels are set to 14000, its cost base is 2, Mastery III / VI base is 1.3275 / 1.001, and": "的等级设为 14,000，花费底数变为 2，精通 III／VI 底数变为 1.3275／1.001，并",
        "reduce Bulk CD by 3s": "将批量购买的冷却缩短 3 秒",
        "The Token II via Animals' exponent is .15, bulk 100x Token II buyables, and at 1e93,936, 1e94,391, and 1e94,884 Humans halve": "以动物获取代币 II 的指数变为 0.15，代币 II 购买项的批量 ×100。人类达到 1e93,936、1e94,391、1e94,884 时，分别减半",
        "The Token II via Animals' exponent is .15, at 1e93,936, 1e94,391, and 1e94,884 Humans halve": "以动物获取代币 II 的指数变为 0.15。人类达到 1e93,936、1e94,391、1e94,884 时，分别减半",
        "base, and": "的底数，并",
        "cost base is 1e15,000 more and each": "的花费底数乘以 1e15,000。每有 1 级",
        "level after 3100 (3095 at 1e95,455 Humans) divides its cost base by 1.001": "超过 3100 级，就将花费底数除以 1.001（人类达到 1e95,455 时改为 3095 级）。",
        "base is 128x less, its cost base is 1e12,000 more, and at 1e95,763 Humans the Token II via Animal exponent is .14": "的底数除以 128，花费底数乘以 1e12,000。人类达到 1e95,763 时，以动物获取代币 II 的指数变为 0.14。",
        "Stem cost base is 10, at 1e97,111 Humans the Leaf exponent is 1.2, and at 1e98,196 Humans the": "茎的花费底数变为 10。人类达到 1e97,111 时，叶的指数变为 1.2；达到 1e98,196 时，",
        "base is 9,990": "的底数变为 9,990。",
        "The Top Quark exponent is .87, the": "顶夸克的指数变为 0.87，",
        "base is 14,200 - levels, and bulk 100x Token II and Mastery Tokens": "的底数变为 14,200−自身等级，代币 II 和精通代币的批量 ×100。",
        "base is 14,200 - levels": "的底数变为 14,200−自身等级。",
        "base is .01 less per level past 3700 and at 1e98,955 Humans": "超过 3700 级后，每级使其底数降低 0.01。人类达到 1e98,955 时，",
        "levels past 2600 also count": "超过 2600 的等级也计入。",
        "levels squared add to": "的等级平方加到",
        "base (": "的底数上（",
        "too at 1e99,405 / 1e100,331 Humans)": "的等级平方分别在人类达到 1e99,405／1e100,331 时也计入）。",
        "Disable Milestone 24, 25, 32, and 38's effects on Thought gain and the Flower exponent is 1.2 and base is 10,000": "里程碑 24、25、32、38 对想法产量的加成失效。花的指数变为 1.2，底数变为 10,000。",
        "cbrt(": "∛(",
        "levels) multiplies Ecosystem effect exponent and at 1e101,781 Humans the Stem exponent is 1.5": "等级) 乘入生态系统效果指数。人类达到 1e101,781 时，茎的指数变为 1.5。",

        // Humans LXI–LXX
        "The Chromosome exponent is raised to the 2.5th power, multiply the Taxonomy cap by 5, and autobuy": "染色体指数取 2.5 次方，分类学上限 ×5，并自动购买",
        "The Chromosome exponent is raised to the 2.5th power and multiply the Taxonomy cap by 5": "染色体指数取 2.5 次方，分类学上限 ×5。",
        "The Strange Quark coefficient is": "奇夸克的系数变为",
        "effect, the Token II via Animals exponent is .139, and": "的效果，以动物获取代币 II 的指数变为 0.139，",
        "base is 72": "的底数变为 72。",
        "The Sprout exponent is 1.25, its base is 1e10 - (total Human buyable levels)^2, and bulk 10x Mastery Tokens": "幼芽的指数变为 1.25，底数变为 1e10−(人类购买项总等级)²，精通代币的批量 ×10。",
        "The Sprout exponent is 1.25 and its base is 1e10 - (total Human buyable levels)^2 (min 10)": "幼芽的指数变为 1.25，底数变为 1e10−(人类购买项总等级)²，最低为 10。",
        "base is .001 less and halve": "的底数降低 0.001，同时减半",
        "base, repeated at 1e107,161 and 1e109,220 Humans, the final one also adds 1 to the Human gain exponent": "的底数。人类达到 1e107,161 和 1e109,220 时各再生效一次，最后一次还使人类产量指数 +1。",
        "base is .003 less, eigth": "的底数降低 0.003，同时将",
        "base, and add 1 to the Human exponent": "的底数除以 8，人类产量指数 +1。",
        "cost base is one more and halve": "的花费底数 +1，同时减半",
        "base (again at 1e110,996 but +2)": "的底数。人类达到 1e110,996 时再次生效，此次花费底数 +2。",
        "base is .002, subtract 3 from the": "的底数变为 0.002，同时降低",
        "base, and at 1e113,523 Humans": "的底数 3 点。人类达到 1e113,523 时，",
        "base is 50,000 - 2*": "的底数变为 50,000 − 2 ×",
        "Bulk unlimited Token II buyables, the Token II via Animals exponent is .13, and at 1e113,783 Humans halve": "代币 II 购买项可一次买到上限，以动物获取代币 II 的指数变为 0.13。人类达到 1e113,783 时，减半",
        "cost base": "的花费底数",
        "The Token II via Animals exponent is .13, and at 1e113,783 Humans halve": "以动物获取代币 II 的指数变为 0.13。人类达到 1e113,783 时，减半",
        "The Token II buyables' exponent is 1.035 and Mastery VI becomes 1.03": "代币 II 购买项的花费指数变为 1.035。精通 VI 的效果变为 1.03",
        "base and each 1 / 2": "的底数。",
        "levels past 3300 subtract 1 / .01 from the": "超过 3300 级后，每多 1／2 级，分别从下列底数减去 1／0.01：",
        "levels past 3300 subtract .0001 from the": "超过 3300 级后，每级使以下底数降低 0.0001：",
        "base and at 1e114,260 Humans Stem base is 2": "的底数。人类达到 1e114,260 时，茎的底数变为 2。",

        // Humans LXXI–LXXV
        "The Token II buyables' cost exponent is 1.03 and at 1e114,367 / 1e114,390 Humans multiply the Taxonomy cap by 10": "代币 II 购买项的花费指数变为 1.03。人类达到 1e114,367 和 1e114,390 时，分类学上限各乘以 10。",
        "levels from 3000 to 10,000 multiply its base by 1.001 and levels from 3300 to 3340 subtract .001 from Mastery VII base": "从 3000 到 10,000 级，每级使其底数乘以 1.001。从 3300 到 3340 级，每级还使精通 VII 底数降低 0.001。",
        "Disable a bunch of stuff (see info tab) and the Sprout exponent is 1.24 (and at 1e114,592 / 1e114,627 Humans, 1.23 / 1.22)": "多项效果失效（详见「说明」）。幼芽指数变为 1.24，人类达到 1e114,592／1e114,627 时变为 1.23／1.22。",
        "Each 8th": "每累积 8 级",
        "level past 3300 adds .001 to": "超出 3300 级的部分，就提高",
        "'s base (max 250 times) and at 1e114,844 Humans Mastery III's base is 1.325": "的底数 0.001，最多 250 次。人类达到 1e114,844 时，精通 III 底数变为 1.325。",
        "Humans LXXIV becomes every 7th and at 1e115,019/1e115,460 / 1e115,559 Humans Token II via Animals' exponent is .128 / .127 / .126": "人类 LXXIV 改为每 7 级生效。人类达到 1e115,019／1e115,460／1e115,559 时，以动物获取代币 II 的指数依次变为 0.128／0.127／0.126。",
    });
    // These descriptions share short English fragments with unrelated layers.
    // Translate the full sentence, retaining the author's inline names and exponents.
    Object.assign(zh.exactHTML, {
        "Up Quark's exponent is log3(x)<sup>2</sup> and subtract 10 from <i>IttIa</i>'s base":
            "上夸克指数变为 log₃(x)<sup>2</sup>，<i>IttIa</i> 的底数降低 10。",
        "<i>Tinhiragt</i> base is 5 and is increased to 7.5 at 58 levels and 10 / 12.5 / 15 at 1213 / 1215 / 1216 <i>Tgwitlcwl</i> levels":
            "<i>Tinhiragt</i> 底数变为 5，自身达到 58 级时升至 7.5。<i>Tgwitlcwl</i> 达到 1213／1215／1216 级时，底数升至 10／12.5／15。",
        "The <i>Siok</i> cost base is divided by 1000":
            "将 <i>Siok</i> 的花费底数除以 1000。",
        "Add .01 to the <i>Siok</i> base": "使 <i>Siok</i> 的底数增加 0.01。",
        "<bdi style='font-size: 80%'>At 4e11,624 / 2e11,653 / 2e11,691 / 1e11,721 / 1e11,759 add .001 to the <i>Siok</i> base and at 1e11,778 Humans double these effects</bdi>":
            "<bdi style='font-size: 80%'>人类达到 4e11,624、2e11,653、2e11,691、1e11,721、1e11,759 时，<i>Siok</i> 底数各增加 0.001。达到 1e11,778 时，上述加成翻倍。</bdi>",
        "<i>Siok</i> cost base is 1e15,000 more and each <i>Siok</i> level after 3100 (3095 at 1e95,455 Humans) divides its cost base by 1.001":
            "<i>Siok</i> 的花费底数乘以 1e15,000。<i>Siok</i> 超过 3100 级后，每级使其花费底数除以 1.001。人类达到 1e95,455 后，从 3095 级开始计。",
        "Halve <i>Hual</i> base and each 1 / 2 <i>Hual</i> levels past 3300 subtract 1 / .01 from the <i>Badwaftapw</i> / <i>Tulinwl</i> base":
            "将 <i>Hual</i> 的底数减半。<i>Hual</i> 超过 3300 级后，每级使 <i>Badwaftapw</i> 底数降低 1，每 2 级使 <i>Tulinwl</i> 底数降低 0.01。",
        "Each <i>Hual</i> levels past 3300 subtract .0001 from the <i>Tgwitlcwl</i> base and at 1e114,260 Humans Stem base is 2":
            "当 <i>Hual</i> 超过 3300 级后，每级使 <i>Tgwitlcwl</i> 底数降低 0.0001。人类达到 1e114,260 时，茎的底数变为 2。",
        "Each 8th <i>Hual</i> level past 3300 adds .001 to <i>Tgwitlcwl</i>'s base (max 250 times) and at 1e114,844 Humans Mastery III's base is 1.325":
            "当 <i>Hual</i> 超过 3300 级后，每增 8 级，<i>Tgwitlcwl</i> 的底数增加 0.001，最多 250 次。人类达到 1e114,844 时，精通 III 底数变为 1.325。",
    });
})(typeof window === 'undefined' ? globalThis : window);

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

/* Human milestone rewards include inline abbreviations, powers and researcher bonuses. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    const rewards = [
        [
            "You autocomplete Species and Ecosystem challenges, Plants resets nothing, keep an Ecosystem milestone per reset, and Contaminant gain is automaxed (<sup>*</sup>).",
            "自动完成物种与生态系统挑战。植物重置保留所有进度；每次人类重置可多保留一项生态系统里程碑。污染物产量自动取最大值（<sup>*</sup>）。",
        ],
        [
            "Permanently reduce Nucleus upgrade costs, autobuy Plant buyables, and subtract 1 from the Mastery III base (max 75) per reset.",
            "永久降低细胞核升级花费，自动购买植物购买项。每次人类重置使精通 III 的底数降低 1，最多降低 75。",
        ],
        [
            "Per reset per milestone keep an Ecosystem reset and challenge and upgrade Plants XIX and XX.",
            "人类重置次数与人类里程碑数的乘积决定可保留的生态系统重置次数和挑战完成次数。强化植物 XIX 和 XX。",
        ],
        [
            "Animaless? cap is 150, per reset keep an Ecosystem upgrade, and Pluripotent double exponent is 1.03 but disable Heart XXV.",
            "「无动物？ Animaless?」挑战上限提高至 150。每次人类重置多保留一项生态系统升级。多潜能的二重指数变为 1.03，心脏 XXV 失效。",
        ],
        [
            "Keep a Plant upgrade and milestone per reset and you can bulk (Human resets + 1) more Energy buyables.",
            "每次人类重置多保留一项植物升级和一项植物里程碑。能量购买项的批量购买上限乘以（人类重置次数 + 1）。",
        ],
        [
            "Keep Plant buyables and make exponent is .77 .",
            "保留植物购买项。make 的指数变为 .77。",
        ],
        [
            "Remove Flower base cost, Multipotent cost exponent is 1.03, and bulk 10x Token II buyables.",
            "移除花的基础花费。多能的花费指数变为 1.03。代币 II 购买项的批量购买上限变为 10 倍。",
        ],
        [
            "Totipotent cost exponent is 1.03 but remove Heart.",
            "全能的花费指数变为 1.03，并移除心脏。",
        ],
        [
            "Mastery II base is 4, gain 10% of your Humans on reset per second, and each second Plant after 283 reduces the Mastery III coefficient by 1 (max 15).",
            "精通 II 的底数变为 4。每秒获得当前人类重置收益的 10%。植物超过 283 株后，每增加 2 株，精通 III 的系数降低 1，最多降低 15。",
        ],
        [
            "Mastery II base is 3 and if you have 330 Plants then it is 2.",
            "精通 II 的底数变为 3；达到 330 株植物时变为 2。",
        ],
        [
            "make exponent is .79, Oligopotent exponent is 1.03, and gain a human reset per second.",
            "make 的指数变为 .79，寡能的指数变为 1.03。人类重置次数每秒增加 1。",
        ],
        [
            "Flower subtractor is 0 and Nucleuses XII uses Organs dilated to 3 but remove Air.",
            "花的减数变为 0。细胞核 XII 使用按 3 次方膨胀的器官数，移除空气。",
        ],
        [
            "Pluripotent base is 3<sup>Mastery Tokens</sup>, Sprout base is log10(log10(Stem Cells)), gain 4x Humans, and Top Quark's coefficient is .5 but remove Cell, DNA, and Tissues, and remove Token II via Cell.",
            "多潜能的底数变为 3<sup>精通代币数</sup>，幼芽的底数变为 log10(log10(干细胞数))。人类产量 ×4，顶夸克系数变为 .5。移除细胞、DNA、组织及通过细胞获取代币 II 的途径。",
        ],
        [
            "Energy buyable's cost bases are 1.01/1.02/1.03 etc and at 725 Plants Strange Quark's is coefficient*(C<sup>.95</sup>).",
            "各能量购买项的花费底数依次变为 1.01 / 1.02 / 1.03 等。达到 725 株植物时，奇夸克的列效果变为系数 × C<sup>.95</sup>。",
        ],
        [
            "Taxonomy cap is 9000 + Plants, the number of milestones multiplies Human gain, and Human Milestone 1 uses 10<sup>a<sup>x</sup></sup> where a is uniformly randomly chosen between 2 and 3.",
            "分类学上限变为 9000 + 植物数。人类产量乘以人类里程碑数。人类里程碑 1 改用 10<sup>a<sup>x</sup></sup>，其中 a 在 2 到 3 之间均匀随机取值。",
        ],
        [
            "The Token II in Multipotent's base is log10(Animals) and milestones<sup>milestones-14</sup> multiplies Human gain.",
            "多能底数公式中的代币 II 数量改为 log10(动物数)。人类产量乘以里程碑数<sup>里程碑数−14</sup>。",
        ],
        [
            "The log10(Animals) in Multipotent's base is log10(Organs) and each 6th Plant after 1460 subtracts .001 from the Mastery III base (max 15 times) but it's cost base is 1e8 and reset it's levels.",
            "多能底数公式中的 log10(动物数) 改为 log10(器官数)，多能的花费底数变为 1e8，等级归零。植物超过 1460 株后，每增加 6 株，精通 III 的底数降低 .001，最多 15 次。",
        ],
        [
            "Disable Ecosystems XI, XIV, XIX boosts to Biomass gain, upon 1660/1675/1685 Plants and Mastery IV exponent is 1.2/1.19/1.18, and each Plant past 1600 subtracts .08 from the Mastery I coefficient (max 150 times).",
            "取消生态系统 XI、XIV、XIX 对生物量产量的加成。植物达到 1660 / 1675 / 1685 株时，精通 IV 的指数依次变为 1.2 / 1.19 / 1.18。超过 1600 株后，每株使精通 I 的系数降低 .08，最多 150 次。",
        ],
        [
            "Plants XV no longer has the divided by 1e10 and is the time in [milestones] seconds rather than one.",
            "植物 XV 移除除以 1e10 的项，计入的时长从 1 秒改为与人类里程碑数相同的秒数。",
        ],
        [
            "Subtract Nucleuses from the Multipotent cost base (max 99,900) and Mastery IV exponent is 1.17 .",
            "多能的花费底数减去细胞核数，最多减去 99,900。精通 IV 的指数变为 1.17。",
        ],
        [
            "Up Quark exponent is log10(x)<sup>2</sup> and remove Token II via Stem Cell's adder.",
            "上夸克的指数变为 log10(x)<sup>2</sup>。移除通过干细胞获取代币 II 的公式中的加数。",
        ],
        [
            "Bulk 5x Plant and Mastery buyables and <i>Hiawd</i>'s past 40 count towards <i>Tgwitlcwl</i>, but thought effect doesn't multiply Oligopotent.",
            "植物和精通购买项的批量购买上限变为 5 倍。<i>Hiawd</i> 超过 40 的等级计入 <i>Tgwitlcwl</i>。想法的效果不再乘入寡能的效果。",
        ],
        [
            "Up Quark's log10 is log6, upon 5600 / 5700 Plants the <i>Hiawd</i> cost base is 550,000 / 400,000, and unlock \"Bulk\" (see buyables tab).",
            "上夸克的 log10 改为 log6。植物达到 5600 / 5700 株时，<i>Hiawd</i> 的花费底数依次变为 550,000 / 400,000。在购买项页解锁「批量购买」。",
        ],
        [
            "Each 50th Plant after 6400 subtracts 1 from the Mastery III coefficient (max 9 times) and at 6675 Plants gain 10x Thoughts.",
            "植物超过 6400 株后，每增加 50 株，精通 III 的系数降低 1，最多 9 次。达到 6675 株时，想法产量 ×10。",
        ],
        [
            "Each Plant past 7200 subtracts .01 from the Mastery I coefficient and multiplies Thought gain by 1.01 (and 1.02 if you have 7500 Plants), each maxing at 700, and at 7285 Plants, Nucleuses subtract from <i>Hiawd</i> base (max 390,000).",
            "植物超过 7200 株后，每株使精通 I 的系数降低 .01，并使想法产量 ×1.01；达到 7500 株后，每株的产量倍率提高至 1.02。两项效果各最多计入 700 株。达到 7285 株时，<i>Hiawd</i> 的底数减去细胞核数，最多减去 390,000。",
        ],
        [
            "Each 10th Plant after 10,000 subtracts .0001 from the Chromosome cost exponent, max 100 times, Top Quark's coefficient is .6, and at 10,125 / 10,365 / 10,615 Plants, Nucleus' cost exponent is 1.69 / 1.68 / 1.67 .",
            "植物超过 10,000 株后，每增加 10 株，染色体的花费指数降低 .0001，最多 100 次。顶夸克系数变为 .6。植物达到 10,125 / 10,365 / 10,615 株时，细胞核的花费指数依次变为 1.69 / 1.68 / 1.67。",
        ],
        [
            "<i>IttIa</i> subtracts from <i>Tulinwl</i>'s base (max 900), upon 12,345 Plants the <i>Hiawd</i> cost base is 20,000 - Plants (min 400), and Up Quark's log3 becomes log2.",
            "<i>IttIa</i> 的等级从 <i>Tulinwl</i> 的底数中扣除，最多扣除 900。植物达到 12,345 株时，<i>Hiawd</i> 的花费底数变为 20,000 − 植物数，最低 400。上夸克的 log3 改为 log2。",
        ],
        [
            "After 14,300, 15,250, and each 138 more thereafter Plants subtract 1 from the <i>IttIa</i> base (max 10 total). Bulk 10x Plant and Mastery Token buyables.",
            "植物达到 14,300 株、15,250 株以及此后每增加 138 株，<i>IttIa</i> 的底数就降低 1，共最多 10 次。植物和精通代币购买项的批量购买上限变为 10 倍。",
        ],
        [
            "At 18,350 Plants <i>Hiawd</i> base is sqrt(Plants) and at 18,610 / 18,900 / 19,920 / 20,030 Plants <i>IttIa</i> base is reduced by 1.",
            "植物达到 18,350 株时，<i>Hiawd</i> 的底数变为 √植物数。植物达到 18,610 / 18,900 / 19,920 / 20,030 株时，<i>IttIa</i> 的底数各降低 1。",
        ],
        [
            "Each 15th Plant after 20,800 subtracts .0001 from the Chromosome exponent (max 100 times), bulk 5x Plant buyables, Leaf cost base is 1e11 - Chromosomes (min 1e8), and at 21,000, 21,290, 21,580, and 21,960 subtract 1 from the <i>IttIa</i> base.",
            "植物超过 20,800 株后，每增加 15 株，染色体指数降低 .0001，最多 100 次。植物购买项的批量购买上限变为 5 倍。叶的花费底数变为 1e11 − 染色体数，最低 1e8。植物达到 21,000 / 21,290 / 21,580 / 21,960 株时，<i>IttIa</i> 的底数各降低 1。",
        ],
        [
            "Human gain divider is 40,000 - Plants (min 200) and each 240th Plant after 24220 (max 8 times) and again at 26,550, 26,870, 27,250, 27,570, 27,980, 28,390, 28,940, and 29,760 subtracts 1 from the <i>IttIa</i> base.",
            "人类产量的除数变为 40,000 − 植物数，最低 200。植物超过 24,220 株后，每增加 240 株（最多 8 次），以及达到 26,550 / 26,870 / 27,250 / 27,570 / 27,980 / 28,390 / 28,940 / 29,760 株时，<i>IttIa</i> 的底数各降低 1。",
        ],
        [
            "Multipotent exponent is 1.02 and it's base is 1e80 divided by 1.002 per Plant (min 1e30) and each 20th Plant after 31,100 subtracts .0001 from the Chromosome cost exponent and each 150th adds .5 to the Token II via Stem Cell divider and triple Thought gain (each max at 100).",
            "多能的指数变为 1.02，底数从 1e80 起，每株植物使其除以 1.002，最低 1e30。超过 31,100 株后，每增加 20 株，染色体花费指数降低 .0001；每增加 150 株，通过干细胞获取代币 II 的除数增加 .5，想法产量变为 3 倍。两种间隔各最多触发 100 次。",
        ],
        [
            "Oligopotent base is 3 and at 35,000 Plants and each 100 thereafter subtract 1 from the <i>Hiawd</i> base (max 250 times). At 35,130, 35,860, 36,590, and 37,390 Plants subtract 1 from the <i>IttIa</i> base. At 38,280 Plants Leaf's /4 is /1.4.",
            "寡能的底数变为 3。植物达到 35,000 株及此后每增加 100 株，<i>Hiawd</i> 的底数降低 1，最多 250 次。植物达到 35,130 / 35,860 / 36,590 / 37,390 株时，<i>IttIa</i> 的底数各降低 1。达到 38,280 株时，叶公式中的 ÷4 改为 ÷1.4。",
        ],
        [
            "Pluripotent's base is 1e7 - Nucleuses (min 10,000), at 41,444 Plants remove Leaf's divider, and at 41,710 the Chromosome cost exponent is 1.2 .",
            "多潜能的底数变为 1e7 − 细胞核数，最低 10,000。植物达到 41,444 株时移除叶的除数，达到 41,710 株时染色体花费指数变为 1.2。",
        ],
        [
            "Per sqrt(Nucleuses) divide Omnipotent base by 1.01 (minimum 100) and at 4.44e4444 Thoughts increase the Taxonomy cap exponent by 1000.",
            "万能的底数除以 1.01^√细胞核数，最低 100。想法达到 4.44e4444 时，分类学上限的指数增加 1000。",
        ],
        [
            "The Human gain divider is 300 - <i>GmaptsaIwmte</i> (min 3) and if you have 51,550 / 52,075 / 52,790 / 53,170 / 53,790 / 54,930 / 57,450 / 58,970 / 60,190 Plants the Mastery IV exponent base is 1.1 / 1.06 / 1.05 / 1.04 / 1.03 / 1.02 / 1.017 / 1.015 / 1.014 .",
            "人类产量的除数变为 300 − <i>GmaptsaIwmte</i> 等级，最低 3。植物达到 51,550 / 52,075 / 52,790 / 53,170 / 53,790 / 54,930 / 57,450 / 58,970 / 60,190 株时，精通 IV 的指数底数依次变为 1.1 / 1.06 / 1.05 / 1.04 / 1.03 / 1.02 / 1.017 / 1.015 / 1.014。",
        ],
        [
            "The <i>GmaptsaIwmte</i> base is 30,000,000 - Nucleuses (min 1e6), at 66,010 Plants the Mastery V base is 2, and per milestone subtract .5s from the Bulk cooldown.",
            "<i>GmaptsaIwmte</i> 的底数变为 30,000,000 − 细胞核数，最低 1e6。植物达到 66,010 株时，精通 V 的底数变为 2。每项人类里程碑使批量购买冷却缩短 .5 秒。",
        ],
        [
            "At 71,800 Plants and each 100th afterwards double Thought gain and subtract .1 from <i>Tulisnwl</i> base (doubles at 73,360 Plants), max 100 times and at 73,700 Plants the Stem cost base is 18.",
            "植物达到 71,800 株及此后每增加 100 株，想法产量翻倍，<i>Tulinwl</i> 的底数降低 .1（达到 73,360 株时减幅翻倍），最多 100 次。达到 73,700 株时，茎的花费底数变为 18。",
        ],
        [
            "Increase the make exponent to .81 and at 87,540 / 89,150 / 91,140 / 92,510 / 93,910 / 94,350 Plants the <i>Tgwitlcwl</i> coefficient is .31 / .32 / .33 / .34 / .35 / .36 .",
            "make 的指数提高至 .81。植物达到 87,540 / 89,150 / 91,140 / 92,510 / 93,910 / 94,350 株时，<i>Tgwitlcwl</i> 的系数依次变为 .31 / .32 / .33 / .34 / .35 / .36。",
        ],
        [
            "The <i>GmaptsaIwmte</i> .01 limits are .08, the Plurpotent cost exponent is 1.02 but it's cost base is 1e308, and each 125th Plant after 100,425 subtracts .15 from the <i>Tulinwl</i> base (max 200 times). At 101,200 / 104,680 / 112,430 / 132,970 Plants the <i>Tgwitlcwl</i> coefficient is .37 / .38 / .39 / .4 .",
            "<i>GmaptsaIwmte</i> 的 .01 限值改为 .08。多潜能的花费指数变为 1.02，花费底数变为 1e308。植物超过 100,425 株后，每增加 125 株，<i>Tulinwl</i> 的底数降低 .15，最多 200 次。植物达到 101,200 / 104,680 / 112,430 / 132,970 株时，<i>Tgwitlcwl</i> 的系数依次变为 .37 / .38 / .39 / .4。",
        ],
        [
            "Sprout base is Nucleuses<sup>.25</sup>, per Mastery Token / 1.6 Biomass multiplies Gene gain, Animal gain is Plants<sup>Nucleuses<sup>2.3</sup></sup>, Token II via Stem Cell is renamed and now costs Animals but its divider is 700 and exponent is .2, Top Quark coefficient is 36, remove Mastery IV, unlock Mastery VI, Animals dilated ^12 dilates point gain, and deactivate all Organ content and Stem Cells.",
            "幼芽的底数变为细胞核数<sup>.25</sup>。基因产量乘以生物量^(精通代币数/1.6)。动物产量变为植物数<sup>细胞核数<sup>2.3</sup></sup>。通过干细胞获取代币 II 的购买项改名，改为消耗动物，除数为 700，指数为 .2。顶夸克系数变为 36。移除精通 IV，解锁精通 VI。动物数经 12 次方膨胀后的值用于膨胀生命点产量。停用全部器官内容和干细胞。",
        ],
        [
            "<i>Hiawd</i> base is 149 / 147 / 146 / 144 / 143 / 142 / 140 at 204,670 / 210,800 / 214,220 / 217,830 / 230,510 / 258,000 / 373,280 Plants. At 221,750, 235,880, 441,270, and 450,200 Plants decrease the <i>Badwaftapw</i> cost base by 10, 100, 10, 10 times respectively.",
            "<i>Hiawd</i> 的底数在植物达到 204,670 / 210,800 / 214,220 / 217,830 / 230,510 / 258,000 / 373,280 株时依次变为 149 / 147 / 146 / 144 / 143 / 142 / 140。植物达到 221,750 / 235,880 / 441,270 / 450,200 株时，<i>Badwaftapw</i> 的花费底数依次除以 10 / 100 / 10 / 10。",
        ],
        [
            "Chromosome effect is Chromosomes<sup>Human milestones</sup>, bulk 20x Token II buyables and Up Quarks, and at 412,850 Plants the Top Quark coefficient is 8 and its Column effect is C<sup>.8</sup>.",
            "染色体效果变为染色体数<sup>人类里程碑数</sup>。代币 II 购买项和上夸克的批量购买上限变为 20 倍。植物达到 412,850 株时，顶夸克系数变为 8，列效果变为 C<sup>.8</sup>。",
        ],
        [
            "The Taxonomy cap is 10*Plants and at 496,860 / 500,750 / 508,420 / 516,030 / 519,850 / 527,470 / 558,390 / 565,750 Plants <i>Hiawd</i> base is 139 / 138 / 134 / 133 / 131 / 129 / 128 / 126.",
            "分类学上限变为 10 × 植物数。植物达到 496,860 / 500,750 / 508,420 / 516,030 / 519,850 / 527,470 / 558,390 / 565,750 株时，<i>Hiawd</i> 的底数依次变为 139 / 138 / 134 / 133 / 131 / 129 / 128 / 126。",
        ],
        [
            "<i>GmaptsaIwmte</i> cost base is 1,500,000 - Plants (max 250,000) and at 550,930 / 554,670 Plants the <i>Badwaftapw</i> cost base is 3e9 / 1.8e9 - Nucleuses (min 1e7).",
            "<i>GmaptsaIwmte</i> 的花费底数变为 1,500,000 − 植物数，最低 250,000。植物达到 550,930 株时，<i>Badwaftapw</i> 的花费底数变为 3e9；达到 554,670 株时变为 1.8e9 − 细胞核数，最低 1e7。",
        ],
        [
            "Remove Animal's effect, the Nucleus exponent in Animal gain is 2.5, and at 628,550 / 635,780 / 646,646 / 653,960 / 661,230 / 668,580 / 675,960 / 683,360 / 690,690 / 698,120 / 712,980 / 720,490 / 735,510 Plants the <i>Hiawd</i> base is 124 / 122 / 120 / 119 / 117 / 115 / 113 / 112 / 111 / 109 / 108 / 107 / 105.",
            "移除动物效果。动物产量公式中细胞核数的指数变为 2.5。植物达到 628,550 / 635,780 / 646,646 / 653,960 / 661,230 / 668,580 / 675,960 / 683,360 / 690,690 / 698,120 / 712,980 / 720,490 / 735,510 株时，<i>Hiawd</i> 的底数依次变为 124 / 122 / 120 / 119 / 117 / 115 / 113 / 112 / 111 / 109 / 108 / 107 / 105。",
        ],
        [
            "The Human gain divider is 100 - <i>Badwaftapw</i> (min 3), it's effect base is .14, bulk buy 10x Plant buyables, and at 828,140 / 840,000 / 847,970 / 852,070 Plants the <i>Hiawd</i> base is 103 / 102 / 101 / 100.",
            "人类产量的除数变为 100 − <i>Badwaftapw</i> 等级，最低 3。该购买项的效果底数变为 .14。植物购买项的批量购买上限变为 10 倍。植物达到 828,140 / 840,000 / 847,970 / 852,070 株时，<i>Hiawd</i> 的底数依次变为 103 / 102 / 101 / 100。",
        ],
        [
            "The Stem cost exponent is 1.6 and at 981,540 / 1,015,390 / 1,054,330 / 1,148,770 Plants it's cost base is 10 / 5 / 3 / 2.",
            "茎的花费指数变为 1.6。植物达到 981,540 / 1,015,390 / 1,054,330 / 1,148,770 株时，茎的花费底数依次变为 10 / 5 / 3 / 2。",
        ],
        [
            "Remove the Human gain divider and per <i>Hiawd</i> (max 3200) subtract .01 from the <i>Tulinwl</i> cost base but <i>IttIa</i> cost base is 51.",
            "移除人类产量的除数。<i>Hiawd</i> 每级使 <i>Tulinwl</i> 的花费底数降低 .01，最多计入 3200 级。<i>IttIa</i> 的花费底数变为 51。",
        ],
        [
            "Bulk 10x Up Quarks, Token II buyables, and Mastery Tokens, Mastery VI base is 1.24 and at 1e4880 / 1e4914 / 1e5337 / 1e5376 / 1e5397 / 1e5419 Humans is 1.23 / 1.22 / 1.21 / 1.20 / 1.18 / 1.16, at 1e5341 Humans Plants subtract from the <i>Badwaftapw</i> base (min 400,000).",
            "上夸克、代币 II 购买项和精通代币的批量购买上限变为 10 倍。精通 VI 的底数变为 1.24，人类达到 1e4880 / 1e4914 / 1e5337 / 1e5376 / 1e5397 / 1e5419 时依次变为 1.23 / 1.22 / 1.21 / 1.20 / 1.18 / 1.16。人类达到 1e5341 时，<i>Badwaftapw</i> 的底数减去植物数，最低 400,000。",
        ],
        [
            "Bulk 100x Up Quarks and Token II buyables, <i>Tinhiragt</i> cost base is divided by it's levels<sup>1.7</sup> (min 100,000) and at 1e5581 / 1e6292 / 1e6317 / 1e6356 Humans the <i>GmaptsaIwmte</i> cost base is 200,000 / 186,000 / 170,000 / 158,000.",
            "上夸克和代币 II 购买项的批量购买上限变为 100 倍。<i>Tinhiragt</i> 的花费底数除以其等级<sup>1.7</sup>，最低 100,000。人类达到 1e5581 / 1e6292 / 1e6317 / 1e6356 时，<i>GmaptsaIwmte</i> 的花费底数依次变为 200,000 / 186,000 / 170,000 / 158,000。",
        ],
        [
            "Bulk 100x Up Quarks and Token II buyables, <i>Tinhiragt</i> cost base is divided by it's levels<sup><bdi style='color:#CC0033'>1.71</bdi></sup> (min 100,000) and at 1e5581 / 1e6292 / 1e6317 / 1e6356 Humans the <i>GmaptsaIwmte</i> cost base is 200,000 / 186,000 / 170,000 / 158,000.",
            "上夸克和代币 II 购买项的批量购买上限变为 100 倍。<i>Tinhiragt</i> 的花费底数除以其等级<sup><bdi style='color:#CC0033'>1.71</bdi></sup>，最低 100,000。人类达到 1e5581 / 1e6292 / 1e6317 / 1e6356 时，<i>GmaptsaIwmte</i> 的花费底数依次变为 200,000 / 186,000 / 170,000 / 158,000。",
        ],
        [
            "The <i>GmaptsaIwmte</i> cost base is 150,000, at 1e6591 Humans the <i>Hiawd</i> base is 99 and the Flower cost base is 50, and at 3e6615 / 1e7007 / 1e7049 / 1e7110 Humans the <i>Badwaftapw</i> effect base is .15 / .15 / .15 / .15 and <i>GmaptsaIwmte</i> base is 148,000 / 145,000 / 140,000 / 139,000.",
            "<i>GmaptsaIwmte</i> 的花费底数变为 150,000。人类达到 1e6591 时，<i>Hiawd</i> 的底数变为 99，花的花费底数变为 50。人类达到 3e6615 / 1e7007 / 1e7049 / 1e7110 时，<i>Badwaftapw</i> 的效果底数依次变为 .15 / .15 / .15 / .15，<i>GmaptsaIwmte</i> 的底数依次变为 148,000 / 145,000 / 140,000 / 139,000。",
        ],
        [
            "Human Milestone 51 no longer divides <i>Tinhiragt</i> base but per level divide its cost base by 1.1 (min 1e7), and at 1e7374 / 1e7386 / 5e7402 Humans its base is 16 / 18 / 21.",
            "人类里程碑 51 移除对 <i>Tinhiragt</i> 花费底数的除法加成。改为每级使其花费底数除以 1.1，最低 1e7。人类达到 1e7374 / 1e7386 / 5e7402 时，其底数依次变为 16 / 18 / 21。",
        ],
        [
            "Human Milestone 51 no longer divides <i>Tinhiragt</i> base but per level divide its cost base by <bdi style='color:#CC0033'>1.11</bdi> (min 1e7), and at 1e7374 / 1e7386 / 5e7402 Humans its base is 16 / 18 / 21.",
            "人类里程碑 51 移除对 <i>Tinhiragt</i> 花费底数的除法加成。改为每级使其花费底数除以 <bdi style='color:#CC0033'>1.11</bdi>，最低 1e7。人类达到 1e7374 / 1e7386 / 5e7402 时，其底数依次变为 16 / 18 / 21。",
        ],
        [
            "<i>Badwaftapw</i> base is 543,210/1.001<sup>its levels</sup> (min 1e4), at 5e7456 / 1e7616 / 1e7706 / 1e7729 Humans the <i>GmaptsaIwmte</i> base is 133,000 / 126,000 / 123,000 / 120,000, and at 1e7483 / 5e7630 / 1e7734 Humans double / triple / quadruple <i>GmaptsaIwmte</i> base.",
            "<i>Badwaftapw</i> 的底数变为 543,210 / 1.001<sup>自身等级</sup>，最低 1e4。人类达到 5e7456 / 1e7616 / 1e7706 / 1e7729 时，<i>GmaptsaIwmte</i> 的底数依次变为 133,000 / 126,000 / 123,000 / 120,000；达到 1e7483 / 5e7630 / 1e7734 时，<i>GmaptsaIwmte</i> 的底数分别乘以 2 / 3 / 4。",
        ],
        [
            "Bulk 10x Mastery Tokens, <i>Hiawd</i> base is 214 - <i>Tinhiragt</i> min 95, at 1e7913 Humans the Top Quark coefficient is <i>Tulinwl</i> / 100.",
            "精通代币的批量购买上限变为 10 倍。<i>Hiawd</i> 的底数变为 214 − <i>Tinhiragt</i> 等级，最低 95。人类达到 1e7913 时，顶夸克系数变为 <i>Tulinwl</i> 等级 / 100。",
        ],
        [
            "Add .0001 to the <i>GmaptsaIwmte</i> base, at 1e8089 Humans halve the <i>Tinhiragt</i> cost base, and at 1e8193 / 1e8245 Humans the <i>GmaptsaIwmte</i> cost base is 117,000 / 112,000.",
            "<i>GmaptsaIwmte</i> 的底数增加 .0001。人类达到 1e8089 时，<i>Tinhiragt</i> 的花费底数减半；达到 1e8193 / 1e8245 时，<i>GmaptsaIwmte</i> 的花费底数依次变为 117,000 / 112,000。",
        ],
        [
            "The <i>Tinhiragt</i> cost base is 2,500,000 and is decreased by 1% per level (min 1e4) and at 1e8323 / 1e8435 / 1e8542 / 1e8693 Humans add .0001 to the <i>GmaptsaIwmte</i> base.",
            "<i>Tinhiragt</i> 的花费底数变为 2,500,000，每级再降低 1%，最低 1e4。人类达到 1e8323 / 1e8435 / 1e8542 / 1e8693 时，<i>GmaptsaIwmte</i> 的底数各增加 .0001。",
        ],
        [
            "Each <i>GmaptsaIwmte</i> level past 900 divides it's base by 1.001 (min 19,000) and double / triple / quadruple / quintuple the effect at 1e8838 / 3e8860 / 3e8893 / 1e8930.",
            "<i>GmaptsaIwmte</i> 超过 900 级后，每级使其底数除以 1.001，最低 19,000。人类达到 1e8838 / 3e8860 / 3e8893 / 1e8930 时，这项效果的强度依次变为 2 / 3 / 4 / 5 倍。",
        ],
        [
            "The <i>Tulinwl</i> effect base is .02 and at 2e9041 / 1e9057 / 1e9086 / 3e9110 Humans the Mastery VI base is 1.15 / 1.14 / 1.13 / 1.12 .",
            "<i>Tulinwl</i> 的效果底数变为 .02。人类达到 2e9041 / 1e9057 / 1e9086 / 3e9110 时，精通 VI 的底数依次变为 1.15 / 1.14 / 1.13 / 1.12。",
        ],
        [
            "Mastery V exponent is 1.14 and is 1.12 / 1.10 / 1.09 / 1.08 / 1.07 / 1.06 at 1e9203 / 3e9232 / 3e9252 / 5e9271 / 1e9932 / 3e9973 Humans.",
            "精通 V 的指数变为 1.14。人类达到 1e9203 / 3e9232 / 3e9252 / 5e9271 / 1e9932 / 3e9973 时，该指数依次变为 1.12 / 1.10 / 1.09 / 1.08 / 1.07 / 1.06。",
        ],
        [
            "Per <i>Tinhiragt</i> past 200 (max 100) subtract .0001 from the Mastery III base and at 3e9346 Humans add .0001 to the <i>GmaptsaIwmte</i> base.",
            "<i>Tinhiragt</i> 超过 200 级后，每级使精通 III 的底数降低 .0001，最多计入 100 级。人类达到 3e9346 时，<i>GmaptsaIwmte</i> 的底数增加 .0001。",
        ],
        [
            "At 1e10,233 / 1e10,560 Humans add 1 / 3 to the <i>Tinhiragt</i> base and at 1e10,518 Humans Humans I is not softcapped.",
            "人类达到 1e10,233 / 1e10,560 时，分别增加 1 / 3 点 <i>Tinhiragt</i> 底数。人类达到 1e10,518 时，移除人类 I 的软上限。",
        ],
        [
            "At 1e10,233 / 1e10,560 Humans add <bdi style='color:#CC0033'>2</bdi> / 3 to the <i>Tinhiragt</i> base and at 1e10,518 Humans Humans I is not softcapped.",
            "人类达到 1e10,233 / 1e10,560 时，分别增加 <bdi style='color:#CC0033'>2</bdi> / 3 点 <i>Tinhiragt</i> 底数。人类达到 1e10,518 时，移除人类 I 的软上限。",
        ],
        [
            "Bulk 100x Token II, Mastery Tokens, and Up Quarks, The Token II via Animals divider is 100,000 and at 5e10,751 / 3e10,877 it is 500,000 / 2,000,000.",
            "代币 II、精通代币与上夸克的批量购买上限变为 100 倍。通过动物获取代币 II 的除数变为 100,000，人类达到 5e10,751 / 3e10,877 时依次变为 500,000 / 2,000,000。",
        ],
        [
            "<i>Siok</i> applies to <i>Hiawd</i> and at 1e11,266 / 3e11,316 / 3e11,335 / 1e11,379 Humans the Mastery VI base is 1.1 / 1.09 / 1.08 / 1.07 .",
            "<i>Siok</i> 的效果也作用于 <i>Hiawd</i>。人类达到 1e11,266 / 3e11,316 / 3e11,335 / 1e11,379 时，精通 VI 的底数依次变为 1.1 / 1.09 / 1.08 / 1.07。",
        ],
        [
            "Stem base is log10(Animals) and at 1e11,989 / 1e12,015 / 1e12,057 / 1e12,109 / 3e12,164 Humans divide the <i>Siok</i> base by 1.1 / 1.2 / 1.26 / 1.27 / 1.28 per level past 60 (max 1e4).",
            "茎的底数变为 log10(动物数)。人类达到 1e11,989 / 1e12,015 / 1e12,057 / 1e12,109 / 3e12,164 时，<i>Siok</i> 超过 60 级的每一级会使其底数分别除以 1.1 / 1.2 / 1.26 / 1.27 / 1.28，累计除数最高为 1e4。",
        ],
        [
            "Each <i>Siok</i> after 130 subtracts .0001 from the Mastery III base (max 60 times), Mastery VI base is 1.06, at 3e13,332 Humans add .001 to the <i>Siok</i> base, and at 3e13,537 / 1e13,569 / 3e13,616 / 3e13,652 / 3e13,704 / 1e13,748 / 3e13,853 / 3e13,949 / 3e14,412 Humans its cost base is 8e11 / 6e11 / 5e11 / 4e11 / 3e11 / 2e11 / 1.5e11 / 1.25e11 / 1e11.",
            "<i>Siok</i> 超过 130 级后，每级使精通 III 的底数降低 .0001，最多 60 次。精通 VI 的底数变为 1.06。人类达到 3e13,332 时，<i>Siok</i> 的底数增加 .001；达到 3e13,537 / 1e13,569 / 3e13,616 / 3e13,652 / 3e13,704 / 1e13,748 / 3e13,853 / 3e13,949 / 3e14,412 时，其花费底数依次变为 8e11 / 6e11 / 5e11 / 4e11 / 3e11 / 2e11 / 1.5e11 / 1.25e11 / 1e11。",
        ],
        [
            "At 1e14,045, 1e14,077, 1e14,145, 1e14,182, 1e14,192, 1e14,260, 1e14,312, and 1e14,386 Humans add 1 to the <i>Tinhiragt</i> base.",
            "人类达到 1e14,045 / 1e14,077 / 1e14,145 / 1e14,182 / 1e14,192 / 1e14,260 / 1e14,312 / 1e14,386 时，<i>Tinhiragt</i> 的底数各增加 1。",
        ],
        [
            "Humans XXVI affects Ecosystem gain and at 3e15,690 / 1e15,877 / 1e16,018 / 3e16,374 / 1e16,492 Humans the Mastery V exponent is 1.04 / 1.03 / 1.02 / 1.01 / 1.",
            "人类 XXVI 的效果也作用于生态系统产量。人类达到 3e15,690 / 1e15,877 / 1e16,018 / 3e16,374 / 1e16,492 时，精通 V 的指数依次变为 1.04 / 1.03 / 1.02 / 1.01 / 1。",
        ],
        [
            "<i>GmaptsaIwmte</i> base is 20,960 - levels and at 3e16,881 Humans <i>Tinhragt</i> levels subtract from its cost base, multiplied by 1.3 / 1.6 / 2 at 1e17,975 / 3e18,160 / 3e18,221 Humans.",
            "<i>GmaptsaIwmte</i> 的底数变为 20,960 − 自身等级。人类达到 3e16,881 时，其花费底数再减去 <i>Tinhiragt</i> 的等级；达到 1e17,975 / 3e18,160 / 3e18,221 时，扣除量依次乘以 1.3 / 1.6 / 2。",
        ],
        [
            "<i>GmaptsaIwmte</i> base is <bdi style='color:#CC0033'>20,900</bdi> - levels and at 3e16,881 Humans <i>Tinhragt</i> levels subtract from its cost base, multiplied by 1.3 / 1.6 / 2 at 1e17,975 / 3e18,160 / 3e18,221 Humans.",
            "<i>GmaptsaIwmte</i> 的底数变为 <bdi style='color:#CC0033'>20,900</bdi> − 自身等级。人类达到 3e16,881 时，其花费底数再减去 <i>Tinhiragt</i> 的等级；达到 1e17,975 / 3e18,160 / 3e18,221 时，扣除量依次乘以 1.3 / 1.6 / 2。",
        ],
        [
            "<i>Hual</i> cost base is 2<sup>1029</sup> and halves per level and it's exponent is 1.3 (1.19 / 1.1 at 1e19,689 / 3e21,015 Humans), at 1e19,134 / 3e19,718 / 1e19,854 Humans the Mastery VI base is 1.05 / 1.048 / 1.046, and at 3e19,555 Humans Mastery Tokens<sup>.6</sup> adds to the Ecosystem effect and gain exponents.",
            "<i>Hual</i> 的花费底数变为 2<sup>1029</sup>，每级使其减半。花费指数变为 1.3，人类达到 1e19,689 / 3e21,015 时依次变为 1.19 / 1.1。人类达到 1e19,134 / 3e19,718 / 1e19,854 时，精通 VI 的底数依次变为 1.05 / 1.048 / 1.046。达到 3e19,555 时，生态系统的效果指数和产量指数都加上精通代币数<sup>.6</sup>。",
        ],
        [
            "<i>Siok</i> base is .02 and each level divides its cost base by 1.002, at 3e20,678, 1e20,705, 3e20,805, 1e20,968, 1e21,040, and 1e21,118 Humans subtract .001 from the Mastery VI base, and at 1e20,579 / 1e20,831 Humans increase the Taxonomy cap by 100 / 500x.",
            "<i>Siok</i> 的底数变为 .02，每级使其花费底数除以 1.002。人类达到 3e20,678 / 1e20,705 / 3e20,805 / 1e20,968 / 1e21,040 / 1e21,118 时，精通 VI 的底数各降低 .001；达到 1e20,579 / 1e20,831 时，分类学上限分别变为原来的 100 / 500 倍。",
        ],
        [
            "Each <i>Hual</i> level past 17 adds .001 to the <i>Tgwitlcwl</i> base and multiply the Ecosystem effect exponent by 100 / 200 / 320 / 440 at 1e21,317 / 3e21,385 / 1e21,536 / 3e21,649 Humans.",
            "<i>Hual</i> 超过 17 级后，每级使 <i>Tgwitlcwl</i> 的底数增加 .001。人类达到 1e21,317 / 3e21,385 / 1e21,536 / 3e21,649 时，生态系统的效果指数依次乘以 100 / 200 / 320 / 440。",
        ],
        [
            "At 1e21,862, 1e21,916, 3e21,920, 3e22,052, 1e22,175, and 3e23,190 Humans subtract .0002 from the Mastery III base and at 3e22,278 / 1e22,422 / 3e22,558 / 3e22,779 / 3e22,964 / 1e23,935 Humans Ecosystems III becomes 3 / 4 / 5 / 6 / 7 / 7.2%.",
            "人类达到 1e21,862 / 1e21,916 / 3e21,920 / 3e22,052 / 1e22,175 / 3e23,190 时，精通 III 的底数各降低 .0002；达到 3e22,278 / 1e22,422 / 3e22,558 / 3e22,779 / 3e22,964 / 1e23,935 时，生态系统 III 的效果依次变为 3 / 4 / 5 / 6 / 7 / 7.2%。",
        ],
        [
            "The <i>Tinhiragt</i> base is <i>Hual</i> levels, each second since the previous purchase of a Human buyable increases the thought gain by 2% (max 3 minutes, exponential), and at 1e25,589, 3e25,624, 1e25,652, 1e25,700, and 1e25,774 Humans the Nucleus cost exponent is decreased by 0.002 .",
            "<i>Tinhiragt</i> 的底数变为 <i>Hual</i> 的等级。距上次购买人类购买项每过一秒，想法产量就 ×1.02，复利计算，最多 3 分钟。人类达到 1e25,589 / 3e25,624 / 1e25,652 / 1e25,700 / 1e25,774 时，细胞核的花费指数各降低 .002。",
        ],
        [
            "Each second since the last Human buyable purchase multiplies Human gain by 1.2 (max 40s), double Milestone 70's affect to <i>Hual</i>, and each <i>GmaptsaIwmte</i> level after 2650 subtracts .0002 from the <i>Tgwitlcwl</i> base (halved after 4300).",
            "距上次购买人类购买项每过一秒，人类产量就 ×1.2，最多 40 秒。里程碑 70 对 <i>Hual</i> 的效果翻倍。<i>GmaptsaIwmte</i> 超过 2650 级后，每级使 <i>Tgwitlcwl</i> 的底数降低 .0002；超过 4300 级后的减幅减半。",
        ],
        [
            "<i>Badwaftapw</i> base is .18 but other sources of Humans gain exponent are nullified, <i>Siok</i> levels past 700 reduce it's cost base by 1.002, and at 1e26,279 / 1e26,308 / 1e26,335 Humans Ecosystems III becomes 8 / 9 / 10%.",
            "<i>Badwaftapw</i> 的底数变为 .18，其他来源的人类产量指数加成失效。<i>Siok</i> 超过 700 级后，每级使其花费底数除以 1.002。人类达到 1e26,279 / 1e26,308 / 1e26,335 时，生态系统 III 的效果依次变为 8 / 9 / 10%。",
        ],
        [
            "<i>Badwaftapw</i> base is .18 but other sources of Humans gain exponent are nullified, <i>Siok</i> levels past <bdi style='color:#CC0033'>690</bdi> reduce it's cost base by 1.002, and at 1e26,279 / 1e26,308 / 1e26,335 Humans Ecosystems III becomes 8 / 9 / 10%.",
            "<i>Badwaftapw</i> 的底数变为 .18，其他来源的人类产量指数加成失效。<i>Siok</i> 超过 <bdi style='color:#CC0033'>690</bdi> 级后，每级使其花费底数除以 1.002。人类达到 1e26,279 / 1e26,308 / 1e26,335 时，生态系统 III 的效果依次变为 8 / 9 / 10%。",
        ],
        [
            "The Top Quark column exponent is .82, bulk 100x Token II buyables and Up Quarks, and at 3e26,567 Humans the <i>Hual</i> cost exponent is 1.09 .",
            "顶夸克的列指数变为 .82。代币 II 购买项和上夸克的批量购买上限变为 100 倍。人类达到 3e26,567 时，<i>Hual</i> 的花费指数变为 1.09。",
        ],
        [
            "<i>Siok</i> levels squared and at 1e26,777 Humans, <i>Tinhiragt</i> levels squared, add to the <i>Hual</i> base and at 1e26,903 / 1e26,980 / 1e27,030 / 1e27,130 / 1e27,156 Humans subtract 1 / 2 / 2 / 1 / 2 divided by 10,000 from the Mastery III base.",
            "<i>Siok</i> 等级的平方，以及人类达到 1e26,777 后 <i>Tinhiragt</i> 等级的平方，均加到 <i>Hual</i> 的底数上。人类达到 1e26,903 / 1e26,980 / 1e27,030 / 1e27,130 / 1e27,156 时，精通 III 的底数依次降低（1 / 2 / 2 / 1 / 2）/ 10,000。",
        ],
        [
            "<i>Siok</i> levels <bdi style='color:#CC0033'>raised to the 2.1st power</bdi> and at 1e26,777 Humans, <i>Tinhiragt</i> levels squared, add to the <i>Hual</i> base and at 1e26,903 / 1e26,980 / 1e27,030 / 1e27,130 / 1e27,156 Humans subtract 1 / 2 / 2 / 1 / 2 divided by 10,000 from the Mastery III base.",
            "<i>Siok</i> 等级的<bdi style='color:#CC0033'>2.1 次方</bdi>，以及人类达到 1e26,777 后 <i>Tinhiragt</i> 等级的平方，均加到 <i>Hual</i> 的底数上。人类达到 1e26,903 / 1e26,980 / 1e27,030 / 1e27,130 / 1e27,156 时，精通 III 的底数依次降低（1 / 2 / 2 / 1 / 2）/ 10,000。",
        ],
        [
            "<i>Hiawd</i> no longer adds to its base and Human Milestone 72's subtract is decreased by 1 every <i>Hual</i> after 50, min 0.",
            "<i>Hiawd</i> 的底数不再加上自身等级。<i>Hual</i> 超过 50 级后，每级使人类里程碑 72 中扣除的等级数减少 1，最低为 0。",
        ],
        [
            "<i>Siok</i> base is .009, subtract 5.5 from <i>IttIa</i> and <i>Hiawd</i> base, and at 1e28,045, 1e28,074, 1e28,234, 1e28,389, and 1e28,665 Humans decrease the Mastery VI base by .002 .",
            "<i>Siok</i> 的底数变为 .009。<i>IttIa</i> 和 <i>Hiawd</i> 的底数各降低 5.5。人类达到 1e28,045 / 1e28,074 / 1e28,234 / 1e28,389 / 1e28,665 时，精通 VI 的底数各降低 .002。",
        ],
        [
            "The Nucleus exponent in Animal gain is 3.",
            "动物产量公式中细胞核数的指数变为 3。",
        ],
        [
            "The Animal gain base is Thoughts.",
            "动物产量的底数变为当前想法数。",
        ],
        [
            "Each <i>Tinhiragt</i> level decreases it's cost base by 1.001 but its initial cost is 1e6,600 times more and at 1e29,897 Humans Mastery III's base is decreased by .0001 per <i>Hual</i> after 75 (max 5).",
            "<i>Tinhiragt</i> 每级使其花费底数除以 1.001，但其初始花费变为原来的 1e6,600 倍。人类达到 1e29,897 时，<i>Hual</i> 超过 75 级的每一级使精通 III 的底数降低 .0001，最多 5 次。",
        ],
        [
            "At 86, 89, 94, 100, and 101 <i>Hual</i> levels subtract .001 from the Mastery VI base.",
            "<i>Hual</i> 达到 86 / 89 / 94 / 100 / 101 级时，精通 VI 的底数各降低 .001。",
        ],
        [
            "<i>Hual</i> level past 100 subtract .0001 from the Nucleus and Chromosome exponent (max 100), Human Milestone 75 now multiplies by <i>Hual</i> levels / 80 per second, and at 1e33,328, 1e33,428, and 1e33,556 Humans double Species gain exponent.",
            "<i>Hual</i> 超过 100 级后，每级使细胞核和染色体的指数降低 .0001，最多计入 100 级。人类里程碑 75 的每秒倍率改为 <i>Hual</i> 等级 / 80。人类达到 1e33,328 / 1e33,428 / 1e33,556 时，物种产量指数各翻一倍。",
        ],
        [
            "<i>Hual</i> levels past 105 divide the <i>GmaptsaIwmte</i> cost base by 1.001 (maxes at 2000 levels) and at 1e33,932 and 1e34,278 Humans subtract .0001 from the Mastery III base.",
            "<i>Hual</i> 从第 106 级到第 2000 级，每级使 <i>GmaptsaIwmte</i> 的花费底数除以 1.001。人类达到 1e33,932 / 1e34,278 时，精通 III 的底数各降低 .0001。",
        ],
        [
            "Remove the Species gain divider, instead of setting the time since last bought to 0s, it is halved upon purchase, and at 1e35,157 / 1e35,951 Humans Mastery VI base is 1.024 / 1.023 .",
            "移除物种产量的除数。购买人类购买项后，距上次购买的计时减半。人类达到 1e35,157 / 1e35,951 时，精通 VI 的底数依次变为 1.024 / 1.023。",
        ],
        [
            "The Ecosystem (and at 1e36,188 Humans, Species) gain exponent is multiplied by log10(<i>Hual</i>) and keep 20% of time since last bought.",
            "生态系统的产量指数乘以 log10(<i>Hual</i> 等级)，人类达到 1e36,188 时也作用于物种产量指数。购买时保留距上次购买的计时的 20%。",
        ],
        [
            "The Token II buyables' cost exponent is 1.05, bulk 10x Up Quarks, Token II buyables, and Mastery Tokens, and keep 10% of time since last bought.",
            "代币 II 购买项的花费指数变为 1.05。上夸克、代币 II 购买项和精通代币的批量购买上限变为 10 倍。购买时保留距上次购买的计时的 10%。",
        ],
        [
            "The Animal gain Nucleus exponent is 3.1 and 3.25 / 3.4 / 3.55 / 3.7 / 3.85 / 4 at 1e36,817 / 1e36,918 / 1e37,027 / 1e37,126 / 1e37,292 / 1e37,416 Humans.",
            "动物产量公式中细胞核数的指数变为 3.1。人类达到 1e36,817 / 1e36,918 / 1e37,027 / 1e37,126 / 1e37,292 / 1e37,416 时，该指数依次变为 3.25 / 3.4 / 3.55 / 3.7 / 3.85 / 4。",
        ],
        [
            "Mastery III base is .0001 less and again .0001 less at 1e37,788, 1e37,976, 1e38,182, and 1e38,592 Humans, keep 10% of time since last bought, and Human Milestone 74 is 4%.",
            "精通 III 的底数降低 .0001，人类达到 1e37,788 / 1e37,976 / 1e38,182 / 1e38,592 时各再降低 .0001。购买时保留距上次购买的计时的 10%。人类里程碑 74 的每秒加成升至 4%。",
        ],
        [
            "At 1e39,052 / 1e39,223 / 1e39,389 / 1e39,629 / 1e39,941 / 1e42,880 / 1e43,135 / 1e43,473 Humans, Mastery VI base is 1.022 / 1.021 / 1.020 / 1.019 / 1.018 / 1.017 / 1.016 / 1.015 .",
            "人类达到 1e39,052 / 1e39,223 / 1e39,389 / 1e39,629 / 1e39,941 / 1e42,880 / 1e43,135 / 1e43,473 时，精通 VI 的底数依次变为 1.022 / 1.021 / 1.020 / 1.019 / 1.018 / 1.017 / 1.016 / 1.015。",
        ],
        [
            "Human Milestone 85 counts every third <i>Hual</i> level past 200 for Nucleuses (max 1100) and each seventh for Chromosomes upon 1e44,444 Humans (max 500).",
            "人类里程碑 85 对 <i>Hual</i> 超过 200 级的部分，每 3 级额外计入一级细胞核加成（总计最多 1100 级）；人类达到 1e44,444 后，每 7 级额外计入一级染色体加成（总计最多 500 级）。",
        ],
        [
            "At 1e45,334 / 1e45,693 / 1e45,748 / 1e45,769 / 1e45,772 / 1e45,896 Humans <i>IttIa</i> / <i>Tgwitlcwl</i> / <i>Hiawd</i> / <i>Tulinwl</i> / <i>GmaptsaIwmte</i> / <i>Badwaftapw</i> levels<sup>1.5</sup> add to <i>Hual</i> base.",
            "人类达到 1e45,334 / 1e45,693 / 1e45,748 / 1e45,769 / 1e45,772 / 1e45,896 时，依次将 <i>IttIa</i> / <i>Tgwitlcwl</i> / <i>Hiawd</i> / <i>Tulinwl</i> / <i>GmaptsaIwmte</i> / <i>Badwaftapw</i> 的等级<sup>1.5</sup>加到 <i>Hual</i> 的底数上。",
        ],
        [
            "At 1e45,334 / 1e45,693 / 1e45,748 / 1e45,769 / 1e45,772 / 1e45,896 Humans <i>IttIa</i> / <i>Tgwitlcwl</i> / <i>Hiawd</i> / <i>Tulinwl</i> / <i>GmaptsaIwmte</i> / <i>Badwaftapw</i> levels<sup><bdi style='color:#CC0033'>1.53</bdi></sup> add to <i>Hual</i> base.",
            "人类达到 1e45,334 / 1e45,693 / 1e45,748 / 1e45,769 / 1e45,772 / 1e45,896 时，依次将 <i>IttIa</i> / <i>Tgwitlcwl</i> / <i>Hiawd</i> / <i>Tulinwl</i> / <i>GmaptsaIwmte</i> / <i>Badwaftapw</i> 的等级<sup><bdi style='color:#CC0033'>1.53</bdi></sup>加到 <i>Hual</i> 的底数上。",
        ],
        [
            "Double Taxonomy amount cap and double it again at 1e46,005, 1e46,110, and 1e46,289 Humans and at 1e46,645 and 1e47,118 Humans subtract .0001 from the Mastery III base.",
            "分类学数量上限翻倍，人类达到 1e46,005 / 1e46,110 / 1e46,289 时各再翻一倍。人类达到 1e46,645 / 1e47,118 时，精通 III 的底数各降低 .0001。",
        ],
        [
            "Bulk 100x Token II buyables and Up Quark levels and at 1e48,403 / 1e51,649 / 1e52,041 Humans the Nucleus exponent in Animal gain is 4.02 / 4.1 / 4.2 .",
            "代币 II 购买项和上夸克的批量购买上限变为 100 倍。人类达到 1e48,403 / 1e51,649 / 1e52,041 时，动物产量公式中细胞核数的指数依次变为 4.02 / 4.1 / 4.2。",
        ],
        [
            "Every other <i>Hual</i> level after 420 halves its base (max 65 times) and at 1e52,150, 1e52,253, and 1e52,415 Humans subtract .001 from the Mastery VI base.",
            "<i>Hual</i> 超过 420 级后，每增加 2 级使其底数减半，最多 65 次。人类达到 1e52,150 / 1e52,253 / 1e52,415 时，精通 VI 的底数各降低 .001。",
        ],
        [
            "At 1e52,623 / 1e52,675 / 1e52,743 / 1e52,770 / 1e52,855 / 1e52,933 / 1e53,583 / 1e53,651 Humans Ecosystems III becomes 10.5 / 11.5 / 12 / 13 / 14 / 15 / 15.5 / 16%.",
            "人类达到 1e52,623 / 1e52,675 / 1e52,743 / 1e52,770 / 1e52,855 / 1e52,933 / 1e53,583 / 1e53,651 时，生态系统 III 的效果依次变为 10.5 / 11.5 / 12 / 13 / 14 / 15 / 15.5 / 16%。",
        ],
        [
            "Every <i>Siok</i> level after 1900 divides its base by 1.001 (min 500,000), at 1e53,082 Humans subtract .0001 from the Mastery III base, and at 1e53,346 Humans the <i>Hual</i> cost exponent is 1.1 but divide its base by 2<sup>25</sup>.",
            "<i>Siok</i> 超过 1900 级后，每级使其底数除以 1.001，最低 500,000。人类达到 1e53,082 时，精通 III 的底数降低 .0001。达到 1e53,346 时，<i>Hual</i> 的花费指数变为 1.1，底数除以 2<sup>25</sup>。",
        ],
        [
            "Increase <i>Siok</i>'s base cost by 1e5,555 but halve its cost base, at 1e53,778 Humans <i>Tulinwl</i> effect is sqrt(x) / 5 and at 1e53,832 Humans unlock challenges.",
            "<i>Siok</i> 的基础花费提高 1e5,555 倍，花费底数减半。人类达到 1e53,778 时，<i>Tulinwl</i> 的效果变为 √x / 5；人类达到 1e53,832 时解锁挑战。",
        ],
    ];
    const html = zh.exactHTML || (zh.exactHTML = Object.create(null));
    for (const [source, localized] of rewards) {
        html['Reward: ' + source] = '奖励：' + localized;
        if (!source.includes('<')) zh.exact[source] = localized;
    }
    zh.exact['Unknown for now. Reach 20 Human resets to view!'] = '完成人类重置 20 次后可查看条件。';
    zh.rules.unshift([/^([\d.,eE+-]+) Human reset(?:s)?$/, '完成人类重置 $1 次'],
        [/^([\d.,eE+-]+) Humans?$/, '$1 人类']);
})(typeof window === 'undefined' ? globalThis : window);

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

/* Chemistry Info uses one HTML string. Keep its symbols, formatting and unlock order intact. */
(function (root) {
    'use strict';
    const html = root.LIFE_ZH.exactHTML;
    const effects = {
        H: ['per level subtract .01 from <i>IttIa</i> base (max 150)', '每级使 <i>IttIa</i> 的底数降低 0.01，最多计入 150 级。'],
        He: ['per level multiply Researcher gain by 1+levels/30', '每级使研究员产量乘以 (1+等级/30)。'],
        Li: ['per level subtract .0001 from Nucleus cost exponent (max 200)', '每级使细胞核的花费指数降低 0.0001，最多计入 200 级。'],
        Be: ['per level<sup>.5</sup> subtract .01 from Mastery VII exponent (max 100)', '精通 VII 的指数降低 等级<sup>0.5</sup> × 0.01，最多计入 100 级。'],
        B: ['per level subtract .0007 from Mastery III base (max 100)', '每级使精通 III 的底数降低 0.0007，最多计入 100 级。'],
        C: ['per level add .01 to the Researcher gain exponent (the first level removes the -9)', '每级使研究员产量指数增加 0.01，第 1 级还会移除公式中的 −9。'],
        N: ['per 2 levels gain a Chemist (this one only is based on best)', '每 2 级获得 1 名化学家。此项按氮的历史最高等级计算。'],
        O: ['per level<sup>.5</sup> multiply worker speed by 1 + levels', '工人速度倍率的指数为 等级<sup>0.5</sup>，底数为 1+等级。'],
        F: ['per level log10(Ecosystems) multiplies Human gain', '每级使人类产量乘以 log₁₀(生态系统数)。'],
        Ne: ['multiply the Researcher effect exponent by 1 + levels / 8', '研究员效果的指数乘以 (1+等级/8)。'],
        Na: ['Mastery VI exponent is .11 and base is 1.7 - levels / 400', '精通 VI 的指数变为 0.11，底数变为 1.7−等级/400。'],
        Mg: ['Multiply <i>Hual</i> base by log2(2 + levels)<sup>sqrt(levels)</sup>', '将 <i>Hual</i> 的底数乘以 log₂(2+等级)<sup>√等级</sup>。'],
        Al: ['Per level subtract .0001 from Chromosome cost exponent (max 100)', '每级使染色体的花费指数降低 0.0001，最多计入 100 级。'],
        Si: ['Simplify Species gain and multiply its gain exponent by 1 + levels / 1000', '简化物种产量公式，并将其指数乘以 (1+等级/1000)。'],
        P: ['Add 1.2 - levels/1e4 to Plant buyables exponent and remove their softcap (max 100)', '植物购买项的指数增加 (1.2−等级/1e4)，并移除软上限。最多计入 100 级。'],
        S: ['Per level reduce decay by .01%/s (max 100)', '每级使元素的每秒衰减率降低 0.01 个百分点，最多计入 100 级。'],
        Cl: ['Per level subtract .01 from the <i>Tulinwl</i> base (max 100)', '每级使 <i>Tulinwl</i> 的底数降低 0.01，最多计入 100 级。'],
        Ar: ['Per level subtract 2 from the <i>GmaptsaIwmte</i> base (max 100)', '每级使 <i>GmaptsaIwmte</i> 的底数降低 2，最多计入 100 级。'],
        K: ['per level multiply worker speed by 1.05 (max 100 levels)', '每级使工人速度乘以 1.05，最多计入 100 级。'],
        Ca: ['per level multiply scientist speed by 1.05 (max 100 levels)', '每级使科学家速度乘以 1.05，最多计入 100 级。'],
    };
    function effectLine(symbol, language) {
        return "<bdi style='color:#66E000'>" + symbol + '</bdi> - ' + effects[symbol][language];
    }
    const intro = [
        'Welcome to <b>Chemistry</b>!<br><br>Each scientiest produces <u>B</u>(1.1)<sup><u>B</u></sup> elements per second, where <u>B</u> is the number of buildings<br>At 10 of an element and each doubling thereafter, you gain buffs, as follows:',
        '欢迎来到<b>化学</b>！<br><br>每名科学家每秒产生 <u>B</u> × 1.1<sup><u>B</u></sup> 单位元素，其中 <u>B</u> 为建筑数。<br>某种元素的数量达到 10 时获得第 1 级效果，此后每翻一倍再升 1 级。',
    ];
    function infoPage(nobleGases, thirdPeriod, language) {
        const groups = [
            nobleGases ? ['H', 'He'] : ['H'],
            nobleGases ? ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'] : ['Li', 'Be', 'B', 'C', 'N', 'O', 'F'],
            thirdPeriod ? ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'] : [],
        ];
        const rows = groups.map(group => group.map(symbol => effectLine(symbol, language) + '<br>').join(''));
        return intro[language] + '<br><br>' + rows.join('<br>') + '<br>';
    }
    for (const nobleGases of [false, true]) {
        for (const thirdPeriod of [false, true]) {
            html[infoPage(nobleGases, thirdPeriod, 0)] = infoPage(nobleGases, thirdPeriod, 1);
        }
    }
    const notice = [
        'Continuation preview. Original saves can be imported through Options.',
        '续篇预览版。原版存档可在「设置」中导入。',
    ];
    const endgame = [
        'Current endgame: Chemistry V, 55 best Potassium and Calcium levels, and 1e32 Researchers.',
        '当前版本的通关条件为获得「化学 V」，钾和钙的历史最高等级均达到 55，并拥有 1e32 名研究员。',
    ];
    function preview(unlocked, language) {
        const extra = unlocked ? '<br><br>' + effectLine('K', language) + '<br>' + effectLine('Ca', language) : '';
        return "<small class='unlock-hint'>" + notice[language] + '</small>' + extra + '<br><br>' + endgame[language];
    }
    for (const unlocked of [false, true]) html[preview(unlocked, 0)] = preview(unlocked, 1);
})(typeof window === 'undefined' ? globalThis : window);

/* Navigation and controls shared by the Micro layer and the Cells minigames. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    zh.terms.Micro = '微观';
    Object.assign(zh.exact, {
        'Micro': '微观',
        'Activate': '启动',
        'Jump to Stem Cells': '前往干细胞',
        'Base gain = log10(log10(log10(Points)))/1000': '基础产量 = log10(log10(log10(生命点))) / 1000',
        'Warning: This tab does not do anything, except provide side entertainment': '本页是独立的小游戏。',
        'That means you can safely ignore this tab': '可以跳过，主线进度不受影响。',
    });
    zh.rules.unshift(
        [/^Unlock the (Mu|Lambda|Kappa|Iota) minigame$/, (_, name) => '进入 ' + zh.exact[name] + '小游戏'],
        [/^Time left: (?:(\d+)m )?([\d.,]+)(µs|ms|s)$/, (_, minutes, value, unit) =>
            '剩余时间：' + (minutes ? minutes + ' 分 ' : '') + value + ' ' + ({ 'µs': '微秒', ms: '毫秒', s: '秒' })[unit]],
        [/^The bar value is currently (\S+)$/, '进度条当前值：$1'],
        [/^You are getting (\S+) Micro per second$/, '每秒获得 $1 微观'],
    );
})(typeof window === 'undefined' ? globalThis : window);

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

/* Upgrade and buyable text shared by Cells and the four Micro minigames. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    const symbols = { Mu: 'μ', Lambda: 'λ', Kappa: 'κ', Iota: 'ι' };
    Object.assign(zh.exact, {
        'Sinusoidal (Mu)': '正弦波（μ）',
        'Squeeze (Mu)': '挤压（μ）',
        'Prime (Iota)': '质数（ι）',
        'Even (Iota)': '偶数（ι）',
        'Odd (Iota)': '奇数（ι）',
        'Slowdown': '减速',
        '1+Kappa': '1+κ',
        'multiplies Kappa gain and the bar changes twice as fast': '是 κ 产量的倍率，进度条变化速度翻倍。',
        'Sinusoidal exponent is not square rooted and shRNA base is sqrt(Mu)': '正弦波的指数不再开平方，shRNA 的底数变为 √μ。',
        'Cells multiply Kappa gain, log10(Kappa) multiplies DNA Science gain, and the bar changes twice as fast': 'κ 产量乘以细胞数，DNA 科学产量乘以 log10(κ)，进度条变化速度翻倍。',
        'Tokens multiply Infrared base and dilate Life Point gain': '红外线的底数和生命点产量的膨胀指数均乘以累计代币数。',
        'Prime is always activated, Prime levels are no longer reset, and log10(Prime levels)': '质数始终生效，重置时保留等级。log10(质数等级)',
        'multiply Stem Cell gain': '是干细胞产量的倍率。',
    });
    zh.rules.unshift(
        [/^(Mu|Lambda|Kappa|Iota) (I|II|III|IV|V)$/, (_, name, rank) => zh.exact[name] + ' ' + rank],
        [/^:\s*\*(\S+) to (Mu|Iota) gain$/, (_, value, name) => '：' + symbols[name] + ' 产量 ×' + value],
        [/^(:\s*)?([\d.,eEF+^-]+) (Mu|Lambda|Kappa|Iota)$/, (_, prefix, value, name) => (prefix ? '：' : '') + value + ' ' + symbols[name]],
    );
}(typeof window !== 'undefined' ? window : globalThis));

/* The Micro shortcut reuses Cells' Stem buyables and challenges. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'Multiply Stem Cell and DNA Science gain per Cell challenge completion':
            '每次完成细胞挑战，都为干细胞和 DNA 科学的产量提供一份倍率加成。',
    });
    const stemTargets = {
        'Stem Cell and DNA': '干细胞和 DNA 的产量',
        'Stem Cell and DNA Science': '干细胞和 DNA 科学的产量',
        'Stem Cell, DNA Science, and DNA': '干细胞、DNA 科学和 DNA 的产量',
    };
    zh.rules.unshift(
        [/^: \*(\S+) to (Stem Cell and DNA(?: Science)?|Stem Cell, DNA Science, and DNA) gain$/,
            (_, amount, targets) => '：' + stemTargets[targets] + ' ×' + amount],
        // UnlockHints inserts the English name of the previous Micro buyable into a sentence.
        [/^Next buyable( in another section)?: (\.\.\.(?:soft|phone)) — unlocks after more than (\S+) levels of (\.\.\.(?:waves|soft))\.$/,
            (_, elsewhere, target, levels, prerequisite) => '下一项购买项' + (elsewhere ? '（其他分区）' : '') +
                '：' + zh.exact[target] + '。解锁条件：' + zh.exact[prerequisite] + '等级超过 ' + levels + '。'],
    );
})(globalThis);

/* In the heart tooltip and production summary, the blood labels are separate colored elements. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;

    // format() can omit the mantissa (e10,000,000) or switch to F notation.
    zh.rules.push([/^and (Infinity|[eF]*\d[\d,.eF+\-]*)$/, '和 $1']);
})(globalThis);

/* Extreme Mode research and the shared Life challenge controls. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    const branches = { H: '氢', O: '氧', C: '碳', N: '氮', Protein: '蛋白质', DNA: 'DNA ', Organ: '器官', RNA: 'RNA ' };
    const resources = { Hydrogen: '氢', Oxygen: '氧', Carbon: '碳', Nitrogen: '氮', Protein: '蛋白质', DNA: 'DNA ', Organ: '器官', Nucleus: '细胞核', RNA: 'RNA ' };
    for (const [key, name] of Object.entries(branches)) {
        zh.exact[key + ' Research'] = name + '研究';
    }
    for (const [key, name] of Object.entries(resources)) {
        zh.terms[key + ' Science'] = name + '科学';
        zh.exact[key + ' Science base gain is'] = name + '科学基础产量为';
    }
    zh.buyableTitles.sci = { 611: '过滤', 612: '过滤<sup>2</sup>', 613: '过滤<sup>3</sup>' };
    const pairedGains = {
        'A Point': 'A 点', Hydrogen: '氢', 'Life Point': '生命点',
        'B point': 'B 点', Carbon: '碳', color: '颜色', Oxygen: '氧',
    };
    zh.rules.unshift(
        [/^: \*(\S+) to (Hydrogen|Oxygen) Science and (A Point|Hydrogen|Life Point|B point|Carbon|color|Oxygen) gain$/,
            (_, value, key, second) => '：' + resources[key] + '科学和' + pairedGains[second] + '产量 ×' + value],
        [/^: -([\d,.e]+) effective tokens for prestige purposes$/, '：转生时按少 $1 枚代币计算'],
        [/^: Remove (.+) E Point buyable base costs$/, '：移除 $1 个 E 点购买项的基础花费'],
        [/^(H|O|C|N|Protein|DNA|Organ|RNA) Sci ([IVXLCDM]+)$/, (_, key, numeral) => branches[key] + '科学 ' + numeral],
        [/^(Hydrogen|Oxygen|Carbon|Nitrogen|Protein|DNA|Organ|Nucleus|RNA) Science gain is currently (.+)\/s$/, (_, key, amount) => resources[key] + '科学产量：' + amount + '/秒'],
        [/^You are currently getting (.+) science per second$/, '每秒获得 $1 科学'],
        [/^: \*(.+) to (Hydrogen|Oxygen|Carbon|Nitrogen|Protein|DNA|Organ|Nucleus|RNA) Science gain$/, (_, amount, key) => '：' + resources[key] + '科学产量 ×' + amount],
    );
    Object.assign(zh.exact, {
        "Display Gems": "显示宝石",
        "Square base Nitrogen gain": "氮基础产量取平方。",
        "Hardcapped at 1e50": "硬上限为 1e50。",
        "Remove respecting addition's base cost": "移除「保持加法」的基础花费。",
        "Linear cost exponent is 1.1": "线性花费指数变为 1.1。",
        "Gain an iteration": "增加 1 次迭代。",
        "Secondary is 1e5x harder": "次级挑战难度 ×1e5。",
        "Single-stranded DNA-binding protein": "单链 DNA 结合蛋白",
        "The Stem Cell nerf only applies if you have 1e5,000,000 Stem Cells": "干细胞达到 1e5,000,000 时才会受到削弱。",
        "If you don't have DNA Sci XLIII, XLIV, and XLV, then Multipotent base cannot go below 1e50": "尚未集齐 DNA 科学 XLIII、XLIV 和 XLV 时，多能底数最低为 1e50。",
        "Multipotent cost base is 1e50": "多能花费底数变为 1e50。",
        "make is not affected by Extreme mode nerf and gonna base is removed": "「make」免受极限模式削弱，移除「gonna」的基础花费。",
        "Add 4 to the Purification base and remove make's base cost": "净化底数 +4，移除「make」的基础花费。",
        "Maxes at 1000 levels": "上限为 1000 级。",
        "him is not affected by Extreme Mode's nerf and the Token II via Stem Cell adder is 34": "「him」免受极限模式削弱，干细胞兑换代币 II 的加数变为 34。",
        "Maxes at exponent being 1234 for Organ Science": "器官科学的指数最高为 1234。",
        "1 + Organ Science / 1e155 multiplies Contaminant and Tissue gain": "污染物和组织产量乘以 (1 + 器官科学 / 1e155)。",
        "Effects are maxed at 1e40,000 and 1e100": "两项效果的上限分别为 1e40,000 和 1e100。",
        "Add .5 to Filtering base and unlock two new buyables": "过滤底数 +0.5，解锁 2 个购买项。",
        "cbrt(1 + Organ Science/1e3000) multiplies Air and Organ Science gain (softcaps at 100, 1e10)": "空气和器官科学产量乘以 ∛(1 + 器官科学/1e3000)，软上限为 100 和 1e10。",
        "Display description (shift for effect)": "显示说明（按住 Shift 查看效果）",
        "Toggle": "切换",
        "Science": "科学",
        "60 Seconds": "60 秒",
        "1 Minute": "1 分钟",
        "6 Decaseconds": "6 个十秒",
        "Atomic": "原子",
        "Cyclic": "循环",
        "Artificial": "人工",
        "Natural": "天然",
        "Reduce": "减量",
        "Reuse": "再利用",
        "Recycle": "回收",
        "Topoisomerase": "拓扑异构酶",
        "DNA helicase": "DNA 解旋酶",
        "DNA polymerase": "DNA 聚合酶",
        "DNA clamp": "DNA 滑动夹",
        "DNA ligase": "DNA 连接酶",
        "Primase": "引物酶",
        "DNA gyrase": "DNA 旋转酶",
        "Telomerase": "端粒酶",
        "Purification": "净化",
        "Conditioning": "调节",
        "Neuroscience": "神经科学",
        "Nephrology": "肾脏病学",
        "Cardiology": "心脏病学",
        "Dermotology": "皮肤病学",
        "Orthopedic": "骨科学",
        "Pulmonologist": "呼吸科医生",
        "Gastroenterology": "胃肠病学",
        "Thanatology": "死亡学",
        "Pathology": "病理学",
        "Hydrogen Science base gain formula is": "氢科学基础产量公式",
        "H Sci III only counts the first three buyables and \"60 Seconds\"": "氢科学 III 只计入前 3 个购买项和「60 秒」。",
        "Oxygen Science base gain is log10(Hydrogen Science)*log10(Oxygen)*log10(Carbon)": "氧科学基础产量为 log10(氢科学)×log10(氧)×log10(碳)",
        "Carbon Science base gain is log10(Oxygen Science)*log10(C Points)*10": "碳科学基础产量为 log10(氧科学)×log10(C 点数)×10",
        "tokens+slots-50": "代币数+槽位数−50",
        "Nitrogen to Carbon Science multiplier is hardcapped at 1e500": "氮对碳科学的倍率上限为 1e500。",
        "tokens+4*[Nitrogen challenge completions]-90": "代币数+4×氮挑战完成次数−90",
        "tokens+4*[Non-0 gem challenges]-400": "代币数+4×宝石数非零的挑战数−400",
        "tokens+5*[Anti- challenge completions]+2*[Non-0 gem challenges]-600": "代币数+5×反挑战完成次数+2×宝石数非零的挑战数−600",
        "Token II + 2*[Organ upgrades] + 2*[Organ milestones]-525": "代币 II 数量+2×器官升级数+2×器官里程碑数−525",
        "is the product of log10(amount) over all Organ subcurrencies and Tissues": "为所有器官子资源及组织各自数量取 log10 后的乘积。",
        "Animal Achievements": "动物成就数",
        "/ 10 + Chromosome Milestones + Nucleus Milestones * 2": "/ 10 + 染色体里程碑数 + 细胞核里程碑数 × 2",
        "Chromosome Upgrades * 4 + Nucleus Upgrades * 8 - 250": "染色体升级数 × 4 + 细胞核升级数 × 8 − 250",
        "Per upgrade add .01 to 6 Decaseconds' base": "每项升级使「6 个十秒」的底数增加 0.01。",
        "log10(log10(Points)) multiplies Protein gain": "蛋白质产量乘以 log10(log10(生命点))。",
        "Each DNA Science buyable after 650 doubles Stem Cell gain": "DNA 科学购买项总等级超过 650 后，每多一级使干细胞产量翻倍。",
        "Multiply Heart I base by log10(10 + Token II)": "心脏 I 底数乘以 log10(10 + 代币 II 数量)。",
        "DNA Sci IV exponent and DNA Science gain is multiplied by 1+": "DNA 科学 IV 的指数和 DNA 科学产量均乘以 1+",
        "Per upgrade add .03 to DNA Polymerase base and": "每项升级使 DNA 聚合酶底数 +0.03，",
        "Raise Stem Cell gain ^1.01 and": "干细胞产量取 1.01 次方，",
        "Per upgrade add .01 to Omnipotent base and": "每项升级使万能底数 +0.01，",
        "multiplies Stem Cell gain and": "乘入干细胞产量，",
        "Each Secondary completion (up to 5) adds .04 to S-S DNA-binding protein and": "次级挑战每完成一次，单链 DNA 结合蛋白底数 +0.04（最多 5 次），",
        "Bulk 100x N → Δµ and": "N → Δµ 每次可购买 100 级，",
        "Per DNA Science buyable multiply Stem Cell gain by 1.01 and": "DNA 科学购买项每级使干细胞产量 ×1.01，",
        "multiplies Cell gain and per upgrade add .01 to DNA helicase base and double Stem Cell gain": "乘入细胞产量。每项升级使 DNA 解旋酶底数 +0.01，干细胞产量翻倍。",
        "Token cost exponent is .25 and per this tab upgrade": "代币花费指数变为 0.25。本页每项升级都使",
        "Per this tab upgrade": "本页每项升级都使",
        "multiplies Stem Cell gain and double Tissue gain": "乘入干细胞产量，并使组织产量翻倍。"
    });
    Object.assign(zh.exact, {
        "Begin production of Hydrogen Science and Science effect affects Hydrogen gain": "开始生产氢科学，科学效果也作用于氢产量。",
        "Unlock three buyables and double Deuterium and Atomic Hydrogen gain": "解锁 3 个购买项，氘和氢分子的产量翻倍。",
        "Remove 60 Seconds' base cost": "移除「60 秒」的基础花费。",
        "Remove Orange's base cost and each Orange doubles Hydrogen Science gain": "移除橙色的基础花费，每级橙色使氢科学产量翻倍。",
        "Remove Indigo's base cost and each Indigo doubles Hydrogen Science gain": "移除靛色的基础花费，每级靛色使氢科学产量翻倍。",
        "Remove White's base cost and each White doubles Hydrogen Science gain": "移除白色的基础花费，每级白色使氢科学产量翻倍。",
        "Remove Red's base cost and each Red doubles Hydrogen Science gain": "移除红色的基础花费，每级红色使氢科学产量翻倍。",
        "Science effect affects Oxygen gain and remove B21's base cost": "科学效果也作用于氧产量，移除 B21 的基础花费。",
        "Unlock three buyables and remove B31's base cost": "解锁 3 个购买项，移除 B31 的基础花费。",
        "Unlock a buyable and remove B32's base cost": "解锁 1 个购买项，移除 B32 的基础花费。",
        "Oxygen Science multiplies B Point and color gain, gain 4x Oxygen Science, and remove 21%'s base cost": "B 点和颜色产量乘以氧科学，氧科学产量 ×4，移除「21%」的基础花费。",
        "Remove Artificial's base cost": "移除「人工」的基础花费。",
        "Remove Cyclic's base cost": "移除「循环」的基础花费。",
        "Remove Atomic and B33's base cost": "移除「原子」和 B33 的基础花费。",
        "Remove Chemistry's base cost": "移除「化学」的基础花费。",
        "21%'s log10s become ln and triple coin gain but lose 20x Oxygen": "「21%」的 log10 改为 ln，硬币产量 ×3，氧流失量 ×20。",
        "All Hydrogen Science buyable's log10s become ln and add 1 to Artificial base": "氢科学购买项中的 log10 均改为 ln，「人工」底数 +1。",
        "Per token multiply Oxygen Science gain by tokens": "每枚代币使氧科学产量乘以代币数。",
        "Per fifth token add 1 to all Oxygen and Hydrogen buyables' exponential dividers": "每 5 枚代币使氧和氢所有购买项的指数除数 +1。",
        "Per upgrade multiply C Point gain by log10(Carbon)": "每项升级使 C 点产量乘以 log10(碳)。",
        "Per upgrade multiply Life Point gain by C Points": "每项升级使生命点产量乘以 C 点数。",
        "You have one less token for prestige purposes": "转生时按少 1 枚代币计算。",
        "Remove C Point Gain 1's base cost": "移除「C 点数增益 1」的基础花费。",
        "Per upgrade triple Carbon Science gain": "每项升级使碳科学产量 ×3。",
        "Remove C Point Gain 2's base cost": "移除「C 点数增益 2」的基础花费。",
        "Carbon Science multiplies C Point gain": "C 点产量乘以碳科学。",
        "Per upgrade log10(Carbon Science) multiplies C Point gain": "每项升级使 C 点产量乘以 log10(碳科学)。",
        "Per upgrade double Carbon Science gain but you can only gain 10 seconds of Carbon Science production": "每项升级使碳科学产量翻倍，最多储存 10 秒的碳科学产出。",
        "Per upgrade double Carbon Science gain": "每项升级使碳科学产量翻倍。",
        "Remove the C Point Gain 3's base cost but square root the character effect on C point gain": "移除「C 点数增益 3」的基础花费，角色对 C 点产量的加成取平方根。",
        "C Point Gain 1 cost exponent is 1.21": "「C 点数增益 1」的花费指数变为 1.21。",
        "C Point Gain 1 cost exponent is 1.2": "「C 点数增益 1」的花费指数变为 1.2。",
        "Reduce corn interval to 4 and you can gamble every 4 seconds": "玉米间隔缩短至 4，每 4 秒可下注一次。",
        "Per upgrade C Points^.001 multiplies C Point gain": "每项升级使 C 点产量乘以 C 点数^0.001。",
        "C Point Gain 1's ln becomes log2": "「C 点数增益 1」的 ln 改为 log2。",
        "Remove C Point Gain 5's base cost": "移除「C 点数增益 5」的基础花费。",
        "Remove C Point Gain 6's base cost": "移除「C 点数增益 6」的基础花费。",
        "Remove Carbon Increase's base cost": "移除「碳增益」的基础花费。",
        "Per fifth upgrade you have one less effective token for prestige purposes": "每 5 项升级使转生时计入的代币数减少 1。",
        "Remove C Point gain 7's base cost": "移除「C 点数增益 7」的基础花费。",
        "Remove C Point gain 9's base cost and per upgrade multiply A Point gain by 1e5,000": "移除「C 点数增益 9」的基础花费，每项升级使 A 点产量 ×1e5,000。",
        "You have one less effective token for prestige purposes and per upgrade add 100 to Blue base": "转生时按少 1 枚代币计算，每项升级使蓝色底数 +100。",
        "Per upgrade Nitrogen multiplies Oxygen Science gain": "每项升级使氧科学产量乘以氮。",
        "Per upgrade squared multiply D Point gain by 1.01 and remove Linear Increase 1's base cost": "D 点产量乘以 1.01^(升级数²)，移除「线性增益 1」的基础花费。",
        "Per upgrade multiply Nitrogen Science gain by 1.4 and remove Gas Pedal's base cost": "每项升级使氮科学产量 ×1.4，移除油门踏板的基础花费。",
        "Gas Pedal cost exponent is 1.2": "油门踏板的花费指数变为 1.2。",
        "Remove Fuel Increase 1's base cost, Linear Increase 1 does not cost anything, and per upgrade double D Point gain": "移除「燃料增益 1」的基础花费，「线性增益 1」免费，每项升级使 D 点产量翻倍。",
        "Remove Engine's base cost": "移除发动机的基础花费。",
        "Remove Accelerometer's base cost": "移除加速度计的基础花费。",
        "Remove Steering Wheel's base cost": "移除方向盘的基础花费。",
        "Remove Exponential Increase's base cost": "移除指数增长的基础花费。",
        "Remove Quadratic Increase and Fuel Increase 2's base cost": "移除二次增长与「燃料增益 2」的基础花费。",
        "Remove Air Conditioning and Fuel Efficiency's base cost": "移除空调与燃油效率的基础花费。",
        "Remove Brake Pedal's base cost and Sixteen becomes .03 per challenge": "移除刹车踏板的基础花费，「十六」改为每次挑战加成 0.03。",
        "Remove Gas Gauge's base cost and Quadratic Increase base is multiplied by upgrades": "移除油量表的基础花费，二次增长底数乘以升级数。",
        "Accelerometer cost exponent is 1.1": "加速度计的花费指数变为 1.1。",
        "Remove Parking Brake's base cost and its cost exponent is 1.2": "移除手刹的基础花费，花费指数变为 1.2。",
        "Remove Constant's base cost and ln(ln(ln(D Points))) multiplies E Point gain": "移除常数的基础花费，E 点产量乘以 ln(ln(ln(D 点数)))。",
        "Remove Linear's base cost and Constant costs nothing": "移除一次项的基础花费，常数免费。",
        "Remove Quadratic's base cost and Linear cost exponent is 1.15": "移除二次项的基础花费，一次项花费指数变为 1.15。",
        "Add .05 to Quadratic base and per upgrade in this row triple E Point gain": "二次项底数 +0.05，本行每项升级使 E 点产量 ×3。",
        "Per upgrade in this row add .1 to Constant base": "本行每项升级使常数底数 +0.1。",
        "Remove respecting scalar multiplication's base cost and double Nitrogen gain": "移除「保持数乘」的基础花费，氮产量翻倍。",
        "Remove respecting addition's base cost but gain 20x less E Points": "移除「保持加法」的基础花费，E 点产量 ÷20。",
        "Each Linear multiplies E Point gain by 1.33 and triple Nitrogen gain": "每级一次项使 E 点产量 ×1.33，氮产量 ×3。",
        "Each Quadratic multiplies E Point gain by 1.1 and double Nitrogen gain": "每级二次项使 E 点产量 ×1.1，氮产量翻倍。",
        "Unlock three buyables, bulk 2x E Point buyables": "解锁 3 个购买项，E 点购买项的批量购买上限翻倍。",
        "Per upgrade double Protein and Protein Science gain": "每项升级使蛋白质与蛋白质科学产量翻倍。",
        "Per upgrade Amino Acid muliplies Nitrogen Science gain but remove Oxygen Science": "每项升级使氮科学产量乘以氨基酸，移除氧科学。",
        "Each upgrade doubles Amino Acid gain": "每项升级使氨基酸产量翻倍。",
        "Tokens multiply Protein Science gain but you can only get 10 seconds worth of Protein Science": "蛋白质科学产量乘以代币数，最多储存 10 秒的产出。",
        "Remove miRNA's base cost and Protein Science exponentiates Life Point gain": "移除 miRNA 的基础花费，生命点产量以蛋白质科学为指数取幂。",
        "Protein Science multiplies Protein gain and permanently keep Nitrogen Science content": "蛋白质产量乘以蛋白质科学，永久保留氮科学进度。",
        "Reuse post-100 cost scaling exponent is 7/3 and Reuse base multiplies Protein gain": "再利用超过 100 级后的花费增长指数变为 7/3，蛋白质产量乘以再利用底数。",
        "Reuse post-100 cost scaling exponent is 2": "再利用超过 100 级后的花费增长指数变为 2。",
        "Per upgrade you have one less token for prestige purposes but remove Carbon Science": "每项升级使转生时计入的代币数减少 1，移除碳科学。",
        "Per upgrade add .025 to 𝛾 → ∂𝛾 base": "每项升级使 𝛾 → ∂𝛾 的底数增加 0.025。",
        "Remove rRNA's base cost": "移除 rRNA 的基础花费。",
        "Reuse post-100 cost scaling exponent is 1.5": "再利用超过 100 级后的花费增长指数变为 1.5。",
        "Double Gem gain": "宝石产量翻倍。",
        "Remove siRNA's base cost and Lives multiply Nitrogen Science gain": "移除 siRNA 的基础花费，氮科学产量乘以生命数。",
        "Per maxed gem amount (10,000) double Protein Science gain": "每种宝石达到上限（10,000）时，蛋白质科学产量翻倍。",
        "miRNA cost exponent is 1.9": "miRNA 花费指数变为 1.9。",
        "miRNA cost exponent is 1.8": "miRNA 花费指数变为 1.8。",
        "Per upgrade double Amino Acid gain": "每项升级使氨基酸产量翻倍。",
        "Per upgrade log10(log10(Protein)) multiplies Protein gain": "每项升级使蛋白质产量乘以 log10(log10(蛋白质))。",
        "miRNA cost exponent is 1.7": "miRNA 花费指数变为 1.7。",
        "Per upgrade add 1 to Life Milestone 1 limit": "每项升级使生命里程碑 1 的上限 +1。",
        "miRNA cost exponent is 1.6": "miRNA 花费指数变为 1.6。",
        "Remove crRNA's base cost": "移除 crRNA 的基础花费。",
        "Challenge 6 dilation base becomes .952": "挑战 6 的膨胀底数变为 0.952。",
        "Per upgrade you have 3.5 less tokens for prestige purposes but disable Nitrogen Science": "每项升级使转生时计入的代币数减少 3.5，禁用氮科学。",
        "Remove shRNA's base cost and DNA III's effect exponent is multiplied by the number of DNA upgrades": "移除 shRNA 的基础花费，DNA III 的效果指数乘以 DNA 升级数。",
        "Each of the first nine upgrades unlocks a buyable": "前 9 项升级各解锁 1 个购买项。",
        "Per upgrade multiply DNA Science gain by log10(log10(DNA))": "每项升级使 DNA 科学产量乘以 log10(log10(DNA))。",
        "Per upgrade in this row double all minigame and Cell gain": "本行每项升级使所有小游戏和细胞的产量翻倍。",
        "Raise all minigame gain ^1.28": "所有小游戏产量取 1.28 次方。",
        "Per upgrade (up to 13) raise Stem Cell gain ^1.02 and add .035 to DNA Ligase base": "每项升级使干细胞产量取 1.02 次方，DNA 连接酶底数 +0.035，最多计 13 项。",
        "log10(Stem Cells) multiplies Cells and DNA Science gain": "细胞和 DNA 科学产量乘以 log10(干细胞)。",
        "log10(DNA Science) multiplies Kappa gain": "κ 产量乘以 log10(DNA 科学)。",
        "log10(DNA Science) multiplies Mu gain": "μ 产量乘以 log10(DNA 科学)。",
        "log10(DNA Science) multiplies Lambda gain": "λ 产量乘以 log10(DNA 科学)。",
        "Squeeze cost exponent is 1.09": "挤压花费指数变为 1.09。",
        "Uncap DNA Sci XVIII and the number of upgrades multiplies Stem Cell gain": "移除 DNA 科学 XVIII 的上限，干细胞产量乘以升级数。",
        "Tokens exponentiate Infrared base and miRNA base is µ": "红外线底数以代币数为指数取幂，miRNA 底数变为 µ。",
        "Sinusoidal affects DNA Science gain and Squeeze effect is log2(DNA)^x": "正弦波也影响 DNA 科学产量，挤压效果变为 log2(DNA)^x。",
        "Per upgrade in this tab log10(DNA Science) multiplies Cell gain and Secondary is 1e9x easier": "本页每项升级使细胞产量乘以 log10(DNA 科学)，次级挑战难度 ÷1e9。",
        "Per upgrade in this row double Tissue and Stem Cell gain": "本行每项升级使组织和干细胞产量翻倍。",
        "Pluripotent affects DNA gain and tokens multiply Stem Cell gain": "多潜能也影响 DNA 产量，干细胞产量乘以代币数。",
        "DNA Science buyables cost nothing and Primary is 5e6x easier per upgrade": "DNA 科学购买项免费，每项升级使初级挑战难度 ÷5e6。",
        "Token II via Token's 25 becomes 24 and Secondary is 1e15x easier per Tissue milestone - 15": "用代币获取代币 II 时，参数 25 改为 24。组织里程碑超过 15 项后，每项使次级挑战难度 ÷1e15。",
        "Remove DNA buyables' base costs and each Secondary Completion after 75 adds .02 to Primase's base": "移除 DNA 购买项的基础花费，次级挑战完成 75 次后，每多一次使引物酶底数 +0.02。",
        "Per upgrade in this row or below, multiply Tissue gain by log10(log10(DNA Science))": "本行及下方每项升级使组织产量乘以 log10(log10(DNA 科学))。",
        "Secondary is 1e193x harder if you have 87 completions and S-S D-B P (shift) works in secondary": "完成 87 次时，次级挑战难度 ×1e193。单链 DNA 结合蛋白在次级挑战中生效（按住 Shift 查看）。",
        "DNA gyrase coefficient is 2": "DNA 旋转酶系数变为 2。",
        "Per this row upgrade per Token II add .01 / .02 / .03 to DNA clamp / DNA ligase / Primase base": "本行每项升级使每枚代币 II 给 DNA 滑动夹、DNA 连接酶和引物酶的底数分别增加 0.01、0.02、0.03。",
        "DNA Science multiplies DNA gain": "DNA 产量乘以 DNA 科学。",
        "Multipotent cost base is 1e90 but each upgrade in this row divides Stem Cell gain by 1e2000": "多能的花费底数变为 1e90，本行每项升级使干细胞产量 ÷1e2000。",
        "Multipotent cost base is 1e70 but each upgrade in this row divides Stem Cell gain by 1e2000": "多能的花费底数变为 1e70，本行每项升级使干细胞产量 ÷1e2000。",
        "Per this row upgrade multiply Organ and DNA Sci XXXVIII gain by 1.2": "本行每项升级使器官产量和 DNA 科学 XXXVIII 的收益 ×1.2。",
        "Each upgrade in this row adds .64 to the Single-strand DNA-binding protein base": "本行每项升级使单链 DNA 结合蛋白底数 +0.64。",
        "DNA Sci XLVI becomes Token II / 90 (min 1.2) and Token II via Token adder is 2 less per this row upgrade": "DNA 科学 XLVI 变为代币 II 数量 ÷90（最低 1.2）。本行每项升级使代币兑换代币 II 的加数减少 2。",
        "Unlock Organ Research and log10(log10(DNA Science)) multiplies Contaminant gain": "解锁器官研究，污染物产量乘以 log10(log10(DNA 科学))。",
        "The first 200 him levels add .02 to the Purificiation base and at 1e473 Contaminants remove make's base cost": "「him」前 200 级每级使净化底数 +0.02，污染物达到 1e473 时移除「make」的基础花费。",
        "him is not affected by Extreme Mode's nerf and at 1e1024 Contaminants the Token II via Stem Cell adder is 34": "「him」免受极限模式削弱，污染物达到 1e1024 时，干细胞兑换代币 II 的加数变为 34。",
        "Token II after 200 give 1.1x Organs, 2x Tissues, and 11x Contaminants": "代币 II 超过 200 枚后，每枚使器官产量 ×1.1、组织产量 ×2、污染物产量 ×11。",
        "him is not affected by Extreme Mode's nerfs and at 3e765 Organ Science remove offer's base cost": "「him」免受极限模式削弱，器官科学达到 3e765 时移除「offer」的基础花费。",
        "Organs multiplies Organ Science gain and double Organ gain per sqrt(can't levels)-5.4 (max 0)": "器官科学产量乘以器官数，器官产量乘以 2^min(0, √「无法」等级 − 5.4)。",
        "Unlock a buyable and this upgrade and the next five double Air gain and raise it ^1.04": "解锁 1 个购买项。本项及之后的 5 项升级各使空气产量翻倍并取 1.04 次方。",
        "At 1e1900 Organ Science, remove can't base cost": "器官科学达到 1e1900 时移除「无法」的基础花费。",
        "At each 6th Filtering level after 14 adds .1 to its base and unlock a new buyable (max 5 times)": "过滤超过 14 级后，每 6 级使底数 +0.1 并解锁 1 个购买项，最多 5 次。",
        "Third row air challenges make air challenges 4/1 before it multiply Organ Science gain (softcap at 1e100)": "第三行空气挑战使其前第 4／1 个空气挑战为器官科学产量提供倍率，软上限为 1e100。",
        "Per this row upgrade, divide Organ Science gain by 1e140 and at 1e3831 Organ Science add 1 to I'm base": "本行每项升级使器官科学产量 ÷1e140，器官科学达到 1e3831 时「I'm」底数 +1。",
        "Token II via Cell divider is 40 and per Token II - 400 multiply Energy gain by this row upgrades": "细胞兑换代币 II 的除数变为 40。代币 II 超过 400 枚后，每枚使能量产量乘以本行升级数。",
        "Token II via Stem Cell adder is 50 but divide Organ Science gain by 1e555": "干细胞兑换代币 II 的加数变为 50，器官科学产量 ÷1e555。",
        "Each of the next five upgrades raises Gene gain and Taxonomy amounts ^1.05 / 1.04 / 1.03 / 1.02 / 1.01": "接下来 5 项升级依次使基因产量和分类学数量取 1.05／1.04／1.03／1.02／1.01 次方。",
        "At 55 Sapien levels, its levels add .01 to Conditioning base and autobuy Pathology": "智人达到 55 级后，每级使调节底数 +0.01，并自动购买病理学。",
        "Organ Sci XXXI multiplies Animal gain per upgrade in this row or below and affects Energy amounts": "本行及下方每项升级使动物产量乘以器官科学 XXXI 的效果，该效果也影响能量数量。",
        "At 502,400 Animals, this row upgrades multiply Organ Science XXXI by 1.01": "动物达到 502,400 时，本行每项升级使器官科学 XXXI 的效果 ×1.01。",
        "At 22 Primates levels double Animals IV and at 27 levels remove Dermotology and Filtering base cost": "灵长目达到 22 级时动物 IV 效果翻倍，达到 27 级时移除皮肤病学与过滤的基础花费。",
        "Gain 1e1111x less Organ Science": "器官科学产量 ÷1e1111。",
        "The Chromosome cost exponent is 1.33 but its cost base is multiplied by 1.5, reduced to 1.4 at 110 Aves levels": "染色体花费指数变为 1.33，底数 ×1.5。鸟纲达到 110 级时倍率降至 1.4。",
        "Mammalia III levels add .01 to Conditioning base": "哺乳纲 III 每级使调节底数 +0.01。",
        "Organ Sci XLIII is 1.3 and 1.2 / 1.1 / 1 at 780 / 790 / 799 Carnivora II levels": "器官科学 XLIII 变为 1.3，食肉目 II 达到 780／790／799 级时依次变为 1.2／1.1／1。",
        "Organ Sci XXXII is .01 more but divide gene gain by 1e420; reapply this at 1e11,111 and 1e11,328 best genes": "器官科学 XXXII 的效果 +0.01，基因产量 ÷1e420。基因历史最高值达到 1e11,111 和 1e11,328 时各再生效一次。",
        "Totipotent cost base is 1e9 and at per chromosome from 246 to 268 add 1 to Conditioning base": "全能的花费底数变为 1e9，染色体从 246 到 268 条期间每条使调节底数 +1。",
        "Each RNA Sci upgrade adds 1 to I'm base and I'm extreme effect is now ^.83": "每项 RNA 科学升级使「I'm」底数 +1，其极限模式效果改为取 0.83 次方。",
        "Single-strand DNA-binding protein": "单链 DNA 结合蛋白"
    });
    zh.rules.unshift([/^Requires: ([\d,]+) (Constant|Linear) levels$/, (_, amount, name) =>
        '需要：' + (name === 'Constant' ? '常数' : '线性') + '达到 ' + amount + ' 级']);
    Object.assign(zh.exact, {
        "Per buyable(": "每级购买项（",
        ") add 1 to Hydrogen gain formula maximum and effective achievements for Hydrogen III": "）使氢产量公式上限和氢 III 的有效成就数各增加 1。",
        "Unlock another buyable and each buyable multiplies B Point gain by 1+amount": "解锁 1 个购买项，每个购买项使 B 点产量乘以 (1+该项数量)。",
        "Per A buyable, multiply Hydrogen Science and A Point gain by 1.1 and unlock another buyable": "每级 A 点购买项使氢科学和 A 点产量 ×1.1，并解锁 1 个购买项。",
        "Remove Natural's base cost and per token squared multiply Oxygen Science gain by 1.05": "移除「天然」的基础花费，氧科学产量乘以 1.05^(代币数²)。",
        "Science effect affects C point gain, total C buyables multiplies Oxygen science gain, and unlock Carbon Research": "科学效果也作用于 C 点产量，氧科学产量乘以 C 点购买项总等级，解锁碳研究。",
        "multiply Science gain but you can only gain 20 seconds of Science production": "乘入科学产量，科学最多储存 20 秒的产出。",
        "Increase 1's base cost": "增益 1 的基础花费",
        "Per upgrade add .005 to": "每项升级为以下项目增加 0.005：",
        "Increase 1 base": "增益 1 的底数",
        "Increase 2's base cost": "增益 2 的基础花费",
        "Permanently remove all A, B, and C minigame buyable's base costs and per upgrade multiply Life Point gain by 1e10,000": "永久移除 A、B、C 小游戏全部购买项的基础花费，每项升级使生命点产量 ×1e10,000。",
        "Per upgrade multiply Hydrogen gain by 1e1,500 and 21%'s base is log10(Science) but remove Hydrogen Science": "每项升级使氢产量 ×1e1,500，「21%」的底数变为 log10(科学)，移除氢科学。",
        "log10(Nitrogen Science) multiplies D Point gain and log10(D Points) multiplies Nitrogen Science gain": "D 点产量乘以 log10(氮科学)，氮科学产量乘以 log10(D 点数)。",
        "Note: Formula softcaps at a 1e100 multiplier x -> log10(x)": "倍率达到 1e100 后进入软上限，x → log10(x)。",
        "Remove Fuel Gauage's base cost, D Points": "移除油量表的基础花费，D 点数",
        "multiplies Nitrogen Science gain, but you can only get ten seconds of Nitrogen Science production": "乘入氮科学产量，氮科学最多储存 10 秒的产出。",
        "Remove Seat Belt's base cost and log10(Nitrogen) multiplies Nitrogen Science gain and log10(Nitrogen Science) multiplies Nitrogen gain": "移除安全带的基础花费。氮科学产量乘以 log10(氮)，氮产量乘以 log10(氮科学)。",
        "log10(Amino Acid) multiplies Protein Science gain and per upgrade log10(Protein Science) multiplies Protein gain": "蛋白质科学产量乘以 log10(氨基酸)。每项升级使蛋白质产量乘以 log10(蛋白质科学)。",
        "Per upgrade log10(DNA)": "每项升级使 log10(DNA)",
        "multiplies Protein gain but disable Protein Sci VIII's effect on Protein gain": "乘入蛋白质产量，蛋白质科学 VIII 对蛋白质产量的效果失效。",
        "Life IV base becomes 1.6^upgrades": "生命 IV 的底数变为 1.6^升级数。",
        "Per upgrade multiply DNA Science gain by the number of upgrades and each ncRNA and each miRNA exponentiates Life Point gain ^DNA": "每项升级使 DNA 科学产量乘以升级数。每级 ncRNA 和 miRNA 都使生命点产量以 DNA 为指数取幂。",
        "exponentiates Life Point gain and multiplies Life gain": "作为生命点产量的指数，并乘入生命产量。",
        "Softcapped at 1e100 in challenges": "挑战中软上限为 1e100。",
        "Remove I'm base cost": "移除「I'm」的基础花费。",
        "less tokens for prestige purposes, and remove Protein Research": "枚代币不计入转生，并移除蛋白质研究。",
        "Unlock a buyable, per upgrade you have 50 less tokens for prestige purposes, and remove Protein Research": "解锁 1 个购买项，每项升级使转生时计入的代币数减少 50，移除蛋白质研究。",
        "from the Omnipotent base and add": "从万能底数中扣除，并增加",
        "The first 50 make levels subtract .01 from the Omnipotent base and add .02 to the Purificiation base": "「make」前 50 级每级使万能底数减少 0.01，净化底数增加 0.02。",
        "make is not affected by Extreme mode nerf and gonna base is removed at 18 levels": "「make」免受极限模式削弱，「gonna」达到 18 级时移除其基础花费。",
        "Double token tetrational divider and Token II": "代币四阶超运算的除数翻倍，代币 II 数量",
        "Double token tetrational divider and per this row upgrade Token II multiplies Contaminant gain": "代币四阶超运算的除数翻倍，本行每项升级使污染物产量乘以代币 II 数量。",
        "less tokens for prestige purposes and add": "枚代币不计入转生，并增加",
        "The first 2000 I'm levels make you have 1 less token for prestige purposes and per upgrade add .1 to Purification": "「I'm」前 2000 级每级使转生时计入的代币数减少 1，每项升级使净化",
        "Unlock a new buyable and multiply Cell and Stem Cell gain by": "解锁 1 个购买项，细胞和干细胞的产量乘以",
        "Unlock a new buyable and at 1e720 Contaminants, him levels multiply Cell and Stem Cell gain by 1e1000": "解锁 1 个购买项，污染物达到 1e720 时，「him」每级使细胞和干细胞产量 ×1e1000。",
        "to I'm base and": "至「I'm」底数，并将",
        "Per upgrade add .01 to the I'm base and at 637 I'm levels it adds to Purification": "每项升级使「I'm」底数 +0.01，达到 637 级时以双倍效果增加净化",
        "'s base at double the effect": "的底数。",
        "Double Organ Sci XI and triple it at 714 I'm levels": "器官科学 XI 效果翻倍，「I'm」达到 714 级时改为 3 倍。",
        "multiply Contaminant gain and Oligopotent levels": "乘入污染物产量，寡能等级",
        "multiplies Organ Science gain": "乘入器官科学产量。",
        "Organs multiply Contaminant gain and Oligopotent levels multiply Organ Science gain per sqrt(him levels)-10 (max 0)": "每 √(him 等级)−10 次（上限 0），污染物产量乘以器官数，器官科学产量乘以寡能等级。",
        "Remove Purification": "移除净化",
        "him's base cost": "「him」的基础花费",
        "base cost and at 1125 I'm levels remove him's base cost": "的基础花费，「I'm」达到 1125 级时移除「him」的基础花费。",
        "an base cost and Token II via Stem Cell adder": "「an」的基础花费，干细胞兑换代币 II 的加数",
        "At 1e283 Organ Science remove an base cost and at 1e295 Token II via Stem Cell adder is 33": "器官科学达到 1e283 时移除「an」的基础花费，达到 1e295 时干细胞兑换代币 II 的加数变为 33。",
        "to the I'm base and": "至「I'm」的底数，并",
        "Nephrology's base cost": "肾脏病学的基础花费",
        "Cardiology levels past 15 add .1 to the I'm base (max 30 times) and at 17 Neuroscience levels, remove Nephrology's base cost": "心脏病学超过 15 级后，每级使「I'm」底数 +0.1，最多 30 次。神经科学达到 17 级时移除肾脏病学的基础花费。",
        "him is not affected by Extreme Mode's nerfs and": "「him」免受极限模式削弱，同时",
        "offer's base cost": "「offer」的基础花费",
        "Multiply Organ Science gain by": "器官科学产量乘以",
        "and Organ gain by": "，器官产量乘以",
        "and raise is ^": "，再取以下次方：",
        "can't base cost": "「无法」的基础花费",
        "Per this row upgrade raise Energy gain ^1.01 and unlock a buyable (double at 3 in": "本行每项升级使能量产量取 1.01 次方，并解锁 1 个购买项（达到 3 级时翻倍：in",
        "tine levels)": "tine）",
        "Remove first row buyables base costs, autobuy them, and at 1e10,629 Organ Science remove Orthopedic's base cost": "移除第一行购买项的基础花费并自动购买。器官科学达到 1e10,629 时移除骨科学的基础花费。"
    });
    Object.assign(zh.exactHTML, {
        "Remove Gastroenterology base cost, Conditioning<sup>2</sup> base is .5, and is no longer softcapped": "移除胃肠病学的基础花费，将调节<sup>2</sup>的底数改为 0.5，并移除软上限。",
        "At 8 Primates levels Canis levels add .02 to Filtering<sup>2</sup> base and Carnivora levels add .1 (max 80) to Purification<sup>2</sup> base": "灵长目达到 8 级时，犬属每级使过滤<sup>2</sup>底数 +0.02，食肉目每级使净化<sup>2</sup>底数 +0.1（最高 80）。",
        "At 37 / 41 / 52 Primates levels, Homo levels add .02 to Purification / Filtering / Filtering<sup>2</sup> base": "灵长目达到 37／41／52 级时，人属每级分别使净化、过滤、过滤<sup>2</sup>的底数增加 0.02。",
        "Unlock a new buyable and at 6e439 / 6e470 Genes, remove Conditioning / Filtering<sup>2</sup> base cost": "解锁 1 个购买项。基因达到 6e439／6e470 时，分别移除调节和过滤<sup>2</sup>的基础花费。",
        "At 1e486 Genes, Conditioning<sup>3</sup> base becomes Row 6 taxonomy levels / 200": "基因达到 1e486 时，调节<sup>3</sup>底数变为分类学第 6 行总等级 ÷200。",
        "At 4e548 Genes remove Primates base cost and at 8e564 / 1e571 / 6.6e576, add .5 / .33 / .15 to Conditioning<sup>3</sup> base": "基因达到 4e548 时移除灵长目基础花费，达到 8e564／1e571／6.6e576 时，调节<sup>3</sup>底数分别增加 0.5／0.33／0.15。",
        "Each 100th Aves level (up to 1000) adds .01 to Conditioning<sup>2</sup> base": "鸟纲每 100 级使调节<sup>2</sup>底数增加 0.01，最多计 1000 级。",
        "Aves levels after 300 add .05 to Conditioning<sup>3</sup> base and at 308 levels, Organ Sci XXXII is 1.22": "鸟纲超过 300 级后，每级使调节<sup>3</sup>底数增加 0.05。达到 308 级时，器官科学 XXXII 变为 1.22。",
        "Add 3 to Filtering<sup>3</sup> base": "过滤<sup>3</sup>底数 +3。",
        "Each upgrade tenths Nucleus Science gain and Chromosomes after 297 add 2.4 to Filtering<sup>3</sup> base (max 50 times)": "每项升级使细胞核科学产量 ÷10。染色体超过 297 条后，每条使过滤<sup>3</sup>底数增加 2.4，最多 50 次。",
        "Each upgrade tenths Nucleus Science gain and Chromosomes after 298 add .7 to Filtering<sup>2</sup> base (max 12 times)": "每项升级使细胞核科学产量 ÷10。染色体超过 298 条后，每条使过滤<sup>2</sup>底数增加 0.7，最多 12 次。"
    });
})(globalThis);

/* The original changelog renders each line with a leading dash. */
(function (root) {
    'use strict';
    Object.assign(root.LIFE_ZH.exact, {
        "- Continued Chemistry with Potassium, Calcium, five upgrades, and three milestones.": "- 化学新增钾、钙、5 项升级和 3 项里程碑。",
        "- Added next-unlock notes for upgrades and buyables.": "- 为升级和购买项添加下一项的解锁提示。",
        "- Preserved the original Human and Researcher layers.": "- 沿用原有的人类和研究员阶段。",
        "- Added the Widget gain per second display.": "- 新增每秒零件产量显示。",
        "- Unlock worker and scientist assignment sliders at 20 total Chemists.": "- 累计获得 20 名化学家后，解锁工人和科学家的分配滑块。",
        "- Fixed Researcher milestone 17's Factory I thresholds to match its description.": "- 修正研究员里程碑 17 的工厂 I 等级要求，使其与说明一致。",
        "- Normal Mode update notes are orange.": "- 普通模式的更新说明以橙色显示。",
        "- Added a release pacing check for meaningful progression within 100 seconds.": "- 新增进度检查，确认玩家在 100 秒内能取得实质进展。",
        "- Reduced each Researcher milestone 17 factory-base bonus from +.1 to +.07 (max +.42). The 20 / 22 / 24 / 26 / 28 / 30 level requirements are unchanged.": "- 研究员里程碑 17 每次为工厂底数提供的加成从 0.1 降至 0.07，最高 0.42。等级要求仍为 20／22／24／26／28／30。",
        "- Updated the milestone reward text to match the new bonus.": "- 同步更新里程碑奖励说明。",
        "- Fixed the heading and body colors of Normal Mode update notes.": "- 修复普通模式更新说明的标题和正文颜色。",
        "- Rechecked the active-play route and factory threshold boundaries. Existing resources and purchased levels are retained.": "- 复查主动游玩流程与工厂等级临界值，保留已有资源和已购等级。",
        "- Normal Mode update headings are orange and body text is white.": "- 普通模式更新标题为橙色，正文为白色。",
        "- Researcher milestone 17 now counts at most 750 Hiawd levels per purchased Factory I level past 18 for its Widget bonus. Existing Hiawd levels no longer grant the full bonus immediately at Factory I level 19.": "- 研究员里程碑 17 的零件加成改为工厂 I 已购等级超过 18 后，每级最多计入 750 级 Hiawd。工厂 I 达到 19 级时，已有的 Hiawd 等级只提供相应部分的加成。",
        "- Kept the six factory-base bonuses at 20 / 22 / 24 / 26 / 28 / 30, each +.07 (max +.42).": "- 工厂底数仍在 20／22／24／26／28／30 级时各增加 0.07，最高增加 0.42。",
        "- Rechecked the opening factory burst and the full active-play route. Existing resources and purchased levels are retained.": "- 复查工厂初期产量增长和完整的主动游玩流程，保留已有资源和已购等级。",
        "- Placed Potassium below Sodium and Calcium below Magnesium in the periodic table.": "- 周期表中钾移至钠下方，钙移至镁下方。",
        "- Raised and staggered Chemistry upgrade and milestone targets. The endpoint now requires Chemistry V, 55 best K/Ca levels, and 1e24 Researchers.": "- 提高并错开化学升级与里程碑的门槛。通关需要化学 V、钾和钙历史最高等级均达到 55 级，以及 1e24 名研究员。",
        "- 40 total Chemists unlock optional automatic full staffing of H–Ne. Manual staff in these elements are returned to the free pool when enabled.": "- 累计获得 40 名化学家后，可开启氢至氖自动满员。开启后，手动分配给这些元素的人员会转为空闲。",
        "- Factory I levels 19–21 now provide a small Widget ramp, x1.5 per level (max x3.375). Chemistry I requires 3 Factory VI levels after Researcher milestone 18.": "- 工厂 I 的第 19 至 21 级每级使零件产量 ×1.5，最高 ×3.375。达成研究员里程碑 18 后，化学 I 还需工厂 VI 达到 3 级。",
        "- Moved Researcher milestone 17 to 22 Factory I levels and its six base bonuses to 24 / 27 / 30 / 33 / 36 / 39. The Hiawd allowance now starts above 21 purchased levels.": "- 研究员里程碑 17 改为需要工厂 I 达到 22 级，六次底数加成改在 24／27／30／33／36／39 级获得。已购等级超过 21 后开始计入 Hiawd。",
        "- Revalidate free Chemistry milestones against their new requirements on update; preserve resources, buildings, and purchased upgrades.": "- 更新时按新条件重新核对免费获得的化学里程碑，保留资源、建筑和已购升级。",
        "- Added a local-file import option that opens the save in a separate slot and keeps existing saves.": "- 可从本地文件导入存档至独立存档槽，保留原有存档。",
        "- Audit both long waits and clustered progression, including a supplied late-Chemistry reference save.": "- 使用玩家提供的化学后期存档等样本，检查等待过久和进度过于集中的情况。",
        "- Moved Auto H–Ne into the 40-Chemist milestone, using the standard ON/OFF toggle and Chemistry color.": "- 氢至氖自动满员移入 40 名化学家的里程碑，采用标准开关和化学主题色。",
        "- Automated elements have a gold inner outline while full staffing is ON.": "- 开启自动满员后，相关元素显示金色内框。",
        "- Research V now unlocks and costs 5e22 Researchers (Normal Mode). Chemistry I–V now unlock and cost 1e25 / 1e29 / 1e30 / 1e31 / 8e31 Researchers. Factory prerequisites remain; Chemistry II–V require K51 / Ca53 / both54 / both54 best levels.": "- 普通模式下，研究 V 的解锁条件与花费改为 5e22 名研究员。化学 I 至 V 分别需要 1e25／1e29／1e30／1e31／8e31 名研究员。沿用工厂前置条件，化学 II 至 V 依次要求钾最高 51 级、钙最高 53 级、两者最高均达 54 级、两者最高均达 54 级。",
        "- The endpoint now requires Chemistry V, 55 best K/Ca levels, and 1e32 current Researchers. Existing purchases and progress are retained.": "- 通关需要化学 V、钾和钙历史最高等级均达到 55 级，以及当前拥有 1e32 名研究员。保留已有购买和进度。",
        "- Fixed loading older completed Chemistry saves before temporary layer data is initialized.": "- 修复临时层数据初始化前读取已通关的旧化学存档时出现的问题。",
        "- Rechecked native progression for long waits and clustered numerical rewards.": "- 复查正常游玩中等待过久或数值奖励过于集中的情况。",
        "- Normal Mode balance only; no new content.": "- 本次仅调整普通模式平衡。",
        "- Hydrogen XVI / XVII / XVIII / XIX / XX now cost 7.77e777 / 1e800 / 1e1000 / 1e1040 / 1e1319 Hydrogen.": "- 氢 XVI 至 XX 的花费依次调整为 7.77e777／1e800／1e1000／1e1040／1e1319 氢。",
        "- The first two Tokens now require 1e6600 and 1e7760 Life Points and are affordable at their exact thresholds. Token 3 onward keeps its original formula.": "- 前两枚代币分别需要 1e6600 和 1e7760 生命点，刚好达到门槛即可购买。第 3 枚起沿用原公式。",
        "- Upgrade prerequisites and effects, existing progress, and Hard/Extreme Mode prices are preserved.": "- 保留升级前置条件、效果、已有进度及困难和极限模式的价格。",
        "- Normal Mode Token prices now read directly from TOKEN_COSTS in tokenSupport.js. Removed the separate first/second Token price overrides.": "- 普通模式的代币价格直接读取 tokenSupport.js 中的 TOKEN_COSTS 表，移除前两枚代币的单独定价。",
        "- Tokens 1 / 2 / 3 require 1e6600 / 1e7760 / 1e7780 Life Points. Exact table thresholds are affordable.": "- 前 3 枚代币分别需要 1e6600／1e7760／1e7780 生命点，刚好达到表中门槛即可购买。",
        "- Normal Mode table edits do not change the independent Easy/Hard or Extreme Mode schedules.": "- 简单、困难和极限模式继续使用各自的价格表。",
        "- Saved progress and the later effective-Token/tetration mechanics are retained. No new content.": "- 保留存档进度和后期的有效代币、四阶超运算机制。本次未新增内容。"
    });
})(globalThis);

/* Display-only localization. No game state, IDs, formulas, or saves are translated. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
    const missing = new Set();
    const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const termPattern = new RegExp('\\b(?:' + Object.keys(dictionary.terms)
        .sort((a, b) => b.length - a.length).map(escape).join('|') + ')\\b', 'g');
    let language = 'zh-CN';
    try { language = localStorage.getItem('life-translation-language') || language; } catch (_) {}
    if (root.location) {
        const requested = new URLSearchParams(root.location.search).get('lang');
        if (requested === 'en' || requested === 'zh-CN') language = requested;
    }
    const htmlCache = new Map();
    function translateTerms(text) {
        return text.replace(termPattern, (match, offset, source) => {
            const translated = dictionary.terms[match];
            if (translated.endsWith(match) && translated !== match) {
                const prefix = translated.slice(0, -match.length);
                if (source.slice(0, offset).endsWith(prefix)) return match;
            }
            return translated;
        });
    }
    function translate(text) {
        if (language !== 'zh-CN' || typeof text !== 'string' || !/[A-Za-z]/.test(text)) return text;
        const key = text.trim().replace(/\s+/g, ' ');
        if (/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+$/.test(key)) return text;
        let result;
        if (own(dictionary.exact, key)) result = dictionary.exact[key];
        else {
            const label = key.match(/^(Reward|Currently|Next|Cost|Goal):\s*(.+)$/);
            // The game wraps effectDescription and milestone requirements after it evaluates them.
            const effect = key.match(/^,\s+(.+)$/);
            const milestone = key.match(/^Requires: (.+) \((\d+)\)$/);
            if (milestone) {
                result = '需要：' + translate(milestone[1]) + ' (' + milestone[2] + ')';
            } else if (label) {
                const labels = { Reward: '奖励：', Currently: '当前：', Next: '下一项：', Cost: '花费：', Goal: '目标：' };
                result = labels[label[1]] + translate(label[2]);
            } else if (effect) {
                // Some effect descriptions already include the separator in Chinese.
                result = '，' + translate(effect[1]).replace(/^[，,]+\s*/, '');
            } else {
                for (const [pattern, replacement] of dictionary.rules) {
                    if (pattern.test(key)) { result = key.replace(pattern, replacement); break; }
                }
            }
            if (result === undefined) {
                // Only record stable, short strings; do not store changing giant numbers or saves.
                if (key.length < 240 && !/[0-9]/.test(key) && missing.size < 2000) missing.add(key);
                result = key;
            }
            // Translate complete resources, never isolated substrings inside identifiers.
            if (!label && !effect && !milestone) result = translateTerms(result);
            // Option values occur inside labels as well as in their own nodes.
            if (/^(Autosave|Offline Prod|Theme|Show Milestones|High-Quality Tree|Completed Challenges|Single-Tab Mode|Shift-Click to Toggle Tooltips|Popups are):/.test(key)) {
                for (const word of ['ALL (recommended)', 'LAST, AUTO, INCOMPLETE', 'AUTOMATION, INCOMPLETE', 'INCOMPLETE', 'NONE', 'HIDDEN', 'SHOWN', 'ALWAYS', 'AUTO', 'ON', 'OFF', 'default']) {
                    result = result.replace(word, dictionary.exact[word]);
                }
            }
        }
        if (result === key) return text;
        return text.slice(0, text.length - text.trimStart().length) + result + text.slice(text.trimEnd().length);
    }
    function translateHTML(html) {
        if (language !== 'zh-CN' || typeof html !== 'string') return html;
        if (own(dictionary.exactHTML, html)) return dictionary.exactHTML[html];
        if (htmlCache.has(html)) return htmlCache.get(html);
        const template = document.createElement('template');
        template.innerHTML = html;
        const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement?.closest('script,style,textarea,code,pre,[translate="no"]')) {
                node.nodeValue = translate(node.nodeValue);
            }
        }
        const result = template.innerHTML;
        if (htmlCache.size >= 512) htmlCache.delete(htmlCache.keys().next().value);
        htmlCache.set(html, result);
        return result;
    }
    function translateVNode(node, component) {
        if (!node) return;
        if (Array.isArray(node)) { node.forEach(child => translateVNode(child, component)); return; }
        const name = component?.$options?.name;
        if (language === 'zh-CN' && (name === 'chemClickable' || name === 'chem1' || name === 'chem-assignment-sliders'
            || (name === 'toggle' && node.data?.attrs?.['aria-label'] === 'Auto H–Ne'))) {
            const attrs = node.data?.attrs;
            if (attrs && (attrs.title || attrs['aria-label'])) {
                const localized = Object.assign({}, attrs);
                for (const key of ['title', 'aria-label']) {
                    if (typeof attrs[key] === 'string') localized[key] = translate(attrs[key]);
                }
                node.data = Object.assign({}, node.data, { attrs: localized });
            }
        }
        if (/^(input|textarea|script|style|code|pre)$/.test(node.tag || '') || node.data?.attrs?.translate === 'no') return;
        if (typeof node.text === 'string') node.text = translate(node.text);
        if (node.data?.domProps && typeof node.data.domProps.innerHTML === 'string') {
            // Copy shared data objects instead of modifying the source component's props.
            const html = node.data.domProps.innerHTML;
            let title;
            if (language === 'zh-CN' && node.tag === 'h2' && component) {
                const kind = component.$options.name;
                const titles = kind === 'buyable' ? dictionary.buyableTitles : kind === 'clickable' ? dictionary.clickableTitles : undefined;
                if (titles && html === root.tmp?.[component.layer]?.[kind + 's']?.[component.data]?.title) {
                    title = titles[component.layer]?.[component.data];
                }
            }
            node.data = Object.assign({}, node.data, {
                domProps: Object.assign({}, node.data.domProps, { innerHTML: title ?? translateHTML(html) }),
            });
        }
        if (node.children) node.children.forEach(child => translateVNode(child, component));
    }
    function installRender() {
        const render = this.$options.render;
        if (!render || render.lifeTranslated) return;
        function localizedRender() {
            const vnode = render.apply(this, arguments);
            translateVNode(vnode, this);
            return vnode;
        }
        localizedRender.lifeTranslated = true;
        this.$options.render = localizedRender;
    }
    if (root.Vue) root.Vue.mixin({ beforeMount: installRender });
    function refreshTree(vm) {
        if (!vm) return;
        installRender.call(vm);
        vm._staticTrees = null;
        vm.$forceUpdate();
        vm.$children.forEach(refreshTree);
    }
    const gameRoot = () => typeof document === 'undefined' ? null : document.querySelector('#app')?.__vue__;
    for (const name of ['alert', 'confirm', 'prompt']) {
        if (typeof root[name] !== 'function') continue;
        const original = root[name].bind(root);
        root[name] = function (message, ...args) { return original(translate(message), ...args); };
    }
    function setLanguage(next) {
        if (!['zh-CN', 'en'].includes(next)) return;
        language = next;
        htmlCache.clear();
        try { localStorage.setItem('life-translation-language', language); } catch (_) {}
        refreshTree(gameRoot());
        if (typeof document !== 'undefined') document.documentElement.lang = language;
    }
    root.LifeI18n = {
        translate, translateHTML, translateVNode, setLanguage,
        get language() { return language; },
        getMissing: () => Array.from(missing).sort(),
    };
    if (typeof document !== 'undefined') {
        document.documentElement.lang = language;
        // Userscripts can be installed after Vue has mounted.
        const refresh = () => refreshTree(gameRoot());
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh, { once: true });
        else refresh();
    }
})(typeof window === 'undefined' ? globalThis : window);

})();
