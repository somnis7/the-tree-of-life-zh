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
