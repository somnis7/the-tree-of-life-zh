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
