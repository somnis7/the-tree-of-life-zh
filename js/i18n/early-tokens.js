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
