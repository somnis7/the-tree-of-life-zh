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
