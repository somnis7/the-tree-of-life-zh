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
