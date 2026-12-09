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
