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
