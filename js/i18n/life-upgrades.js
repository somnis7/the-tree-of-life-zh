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
