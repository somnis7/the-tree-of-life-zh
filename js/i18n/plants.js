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
