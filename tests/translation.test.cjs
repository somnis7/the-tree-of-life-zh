const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const page = fs.readFileSync(path.join(root, 'classic.html'), 'utf8');
const scripts = Array.from(page.matchAll(/<script\s+src="(js\/i18n\/[^"]+\.js)"/g),
    ([, src]) => new vm.Script(fs.readFileSync(path.join(root, src), 'utf8'), { filename: src }));

function runtime(language = 'zh-CN') {
    const context = vm.createContext({
        localStorage: { getItem: key => key === 'life-translation-language' ? language : null },
    });
    for (const script of scripts) script.runInContext(context);
    return context.LifeI18n;
}

test('heart descriptions distinguish historical levels, column totals, and reset income', () => {
    const t = runtime().translate;
    assert.equal(t("Right Column Token II buyable's total column amount is based on best but Strange Quark coefficient is 10"), '右列代币 II 购买项的整列等级总和改用历史最高值，但奇夸克 Strange Quark 的系数变为 10');
    assert.equal(t('gain and Token II amounts (the x in the formula) are based on best'), '产量翻倍；代币 II 购买项等级（公式中的 x）改用历史最高值');
    assert.equal(t('gain and gain 10% of your Organs on reset per second'), '产量；每秒获得器官重置收益的 10%');
    assert.equal(t("Token II buyables' cost exponent is .75"), '代币 II 购买项的花费指数变为 .75');
});

test('organ milestones preserve counters and distinguish costs from effects', () => {
    const t = runtime().translate;
    assert.equal(t('21 Organ resets'), '21 次器官重置');
    assert.equal(t('Cost: 1e300 OB'), '花费：1e300 OB');
    assert.equal(t('Cost: 5e127 DB'), '花费：5e127 DB');
    assert.equal(t('Reward: Organ milestones*.75 count towards Tissues IX.'), '奖励：器官里程碑数量 × .75 也计入组织 IX。');
    assert.equal(t('You can potentially gain 1.234e567'), '对应搏动阶段的产量：1.234e567');
    assert.equal(t('and 20.92'), '和 20.92');
    assert.equal(t('sqrt(1+C)'), 'sqrt(1+C)');
    assert.equal(t('player.or.deoxygenated_blood.points'), 'player.or.deoxygenated_blood.points');
});

test('kidney upgrades keep filtering side and exponent distinct', () => {
    const t = runtime().translate;
    const left = t('Autobuy gonna and if you are filtering from your left kidney then gain ^1.001 Stem Cells');
    assert.match(left, /左肾/);
    assert.match(left, /干细胞/);
    assert.match(left, /1\.001/);
    const right = t('Autobuy make and if you are filtering from your right kidney then raise base Cell gain ^(99/98)');
    assert.match(right, /右肾/);
    assert.match(right, /细胞/);
    assert.match(right, /99\s*\/\s*98/);
});

test('Kidney XV preserves the underlined letters identifying its intestinal buyable', () => {
    const underline = { tag: 'u', children: [{ text: 'TES' }] };
    const description = { tag: 'bdi', children: [
        { text: 'in' }, underline,
        { text: 'tine effect multiplies Air gain and per Organ upgrade Energy/1e200 multiplies Contaminant gain' },
    ] };
    runtime().translateVNode(description);
    assert.equal(description.children[0].text, 'in');
    assert.deepEqual(description.children[1], { tag: 'u', children: [{ text: 'TES' }] });
    assert.match(description.children[2].text, /^tine.*空气.*污染物.*1e200/);
});

test('air challenge unlocks and intestinal production show full formatted amounts in both languages', () => {
    const zh = runtime().translate;
    const en = runtime('en').translate;
    const amount = '1.23e4,567';
    const gain = `Amount gain/s: ${amount}`;
    const unlock = `Get ${amount} Air to unlock the next challenge`;
    assert.ok(zh(unlock).includes(amount));
    assert.match(zh(unlock), /空气/);
    assert.match(zh(unlock), /解锁/);
    assert.ok(zh(gain).includes(amount));
    assert.doesNotMatch(zh(gain), /Amount|gain/);
    assert.match(zh(gain), /秒|\/s/);
    assert.equal(en(unlock), unlock);
    assert.equal(en(gain), gain);
});

test('late organ milestone keeps the normal-mode Token II cost formula', () => {
    const source = 'Reward: If you are filtering from your left Kidney then raise Cell gain ^(99/98) and Token II via Cell cost formula is 10^10^(5+x/40).';
    const translated = runtime().translate(source);
    assert.match(translated, /左肾/);
    assert.match(translated, /99\s*\/\s*98/);
    assert.ok(translated.includes('10^10^(5+x/40)'));
    assert.doesNotMatch(translated, /cost formula/);
});

test('continuation unlock hints retain current thresholds and operators', () => {
    const t = runtime().translate;
    const hint = t('Next upgrade in another section: Plants XVI — unlocks after (at least 1174 Chromosomes or more than 5e521 Animals).');
    for (const phrase of ['植物', '其他分区', '至少 1174', '染色体', '或', '超过 5e521', '动物']) {
        assert.ok(hint.includes(phrase), hint);
    }
});

test('Micro tab translates its buyables, dynamic amounts and Shift formulas', () => {
    const zh = runtime().translate;
    const en = runtime('en').translate;
    const amount = '1.25e18,945';
    assert.deepEqual(['Micro', '...waves', '...soft', '...phone'].map(zh), ['微观', '微波', '微软', '麦克风']);
    assert.equal(zh(`You are getting ${amount} Micro per second`), `每秒获得 ${amount} 微观`);
    assert.equal(zh(`: *${amount} to Micro gain`), `：微观产量 ×${amount}`);
    assert.equal(zh('log10(log10(Cells))^x'), 'log10(log10(细胞数))^x');
    assert.equal(en('...waves'), '...waves');
    assert.equal(en(`You are getting ${amount} Micro per second`), `You are getting ${amount} Micro per second`);
});

test('Life challenge controls and Extreme research tabs translate independently of the save', () => {
    const t = runtime().translate;
    assert.equal(t('Display Gems'), '显示宝石');
    assert.equal(t('Display description (shift for effect)'), '显示说明（按住 Shift 查看效果）');
    assert.equal(t('H Research'), '氢研究');
    assert.equal(t('DNA Sci XLIII'), 'DNA 科学 XLIII');
    assert.equal(t('Oxygen Science gain is currently 1.23e5,000/s '), '氧科学产量：1.23e5,000/秒 ');
    assert.equal(t(': *1e35 to Oxygen Science and B point gain'), '：氧科学和B 点产量 ×1e35');
    assert.equal(runtime('en').translate('Display Gems'), 'Display Gems');
});

test('continuation changelog lines include the dash added by normalUpdate', () => {
    const t = runtime().translate;
    const script = fs.readFileSync(path.join(root, 'next/js/chemistryContinuation.js'), 'utf8');
    const lines = script.split('const normalUpdate =')[1].matchAll(/^        ("[^\n]+"),\r?$/gm);
    let checked = 0;
    for (const [, literal] of lines) {
        const label = '- ' + JSON.parse(literal);
        assert.match(t(label), /^- .*[\u3400-\u9fff]/, label);
        checked++;
    }
    assert.ok(checked >= 38);
});

test('plant stems and stem cells have different titles', () => {
    const api = runtime();
    assert.equal(api.translate('Stem'), '干细胞');
    const context = vm.createContext({ tmp: { pl: { buyables: { 13: { title: 'Stem' } } } } });
    for (const script of scripts) script.runInContext(context);
    const title = { tag: 'h2', data: { domProps: { innerHTML: 'Stem' } } };
    context.LifeI18n.translateVNode(title, { $options: { name: 'buyable' }, layer: 'pl', data: 13 });
    assert.equal(title.data.domProps.innerHTML, '茎 Stem');
});

test('game-generated headers translate the effect and preserve the milestone number', () => {
    const t = runtime().translate;
    assert.equal(t(', raising effective Biomass to the 3.813-th power'), '，使有效生物量取 3.813 次方');
    const species = ',  affecting various things by 45,664,414.';
    assert.equal(t(species), '，当前物种效果为 45,664,414。');
    assert.equal(runtime('en').translate(species), species);
    assert.equal(t('Requires: 1e11,457 Humans (65)'), '需要：1e11,457 人类 (65)');
    assert.equal(t('Requires: 1 Animal reset (1)'), '需要：1 次动物重置 (1)');
    assert.equal(t('Requires: 120 Species resets and total Species combined (5)'), '需要：物种重置次数与累计获得的物种数量之和达到 120 (5)');
});

test('exact terms stay distinct and include the English names', () => {
    const t = runtime().translate;
    assert.equal(t('Totipotent'), '全能 Totipotent');
    assert.equal(t('Pluripotent'), '多潜能 Pluripotent');
    assert.equal(t('Multipotent'), '多能 Multipotent');
});
test('dynamic amounts and formulas are preserved exactly', () => {
    const t = runtime().translate;
    assert.equal(t('Goal: 1e36963 Cells'), '目标：1e36963 细胞');
    assert.equal(t(' Cost: 5e58 Tissues '), ' 花费：5e58 组织 ');
    assert.equal(t('α → ∂γ = x^1.05'), 'α → ∂γ = x^1.05');
    assert.equal(t('1.23e456 OOM^2s'), '1.23e456 OOM^2s');
    assert.equal(t('stem_cells.points'), 'stem_cells.points');
});
test('option values and complete resource names translate without duplicate fragments', () => {
    const t = runtime().translate;
    assert.equal(t('Autosave: ON'), '自动保存：开启');
    assert.equal(t('Show Milestones: ALL (recommended)'), '里程碑显示：全部（推荐）');
    assert.equal(t('Stem Cells'), '干细胞');
    assert.equal(t('Reset for'), '重置获得 ');
});
test('display translation skips editable text and changes only visible text nodes', () => {
    const api = runtime();
    const child = { text: 'Save' };
    const node = { tag: 'button', children: [child] };
    api.translateVNode(node);
    assert.equal(child.text, '保存');
    const input = { tag: 'textarea', children: [{ text: 'Save' }] };
    api.translateVNode(input);
    assert.equal(input.children[0].text, 'Save');
});
test('multiplier explanations preserve the exact large number', () => {
    assert.equal(runtime().translate(': *1.49e16,614 to Stem Cell gain'), '：×1.49e16,614（干细胞产量）');
});
test('reward labels resolve complete sentences without repeating bilingual terms', () => {
    const t = runtime().translate;
    assert.equal(t('Reward: Top Quark effect is its best ever and autobuy Multipotent'), '奖励：顶夸克 Top Quark 的效果改用历史最高值；自动购买多能 Multipotent');
    assert.equal(t('Omnipotent cost base is 9.25'), '万能 Omnipotent 的花费底数变为 9.25');
    assert.equal(t('Next: Unlock Heart and another Cell buyable'), '下一项：解锁心脏和另一项细胞购买项');
});
test('challenge rules keep coefficients, exponents, and goals intact', () => {
    const t = runtime().translate;
    assert.equal(t('Subtract 14.15 from Omnipotent base'), '万能 Omnipotent 底数减少 14.15');
    assert.equal(t('Raise Stem Cell gain ^0.02'), '干细胞产量取 0.02 次方');
    assert.equal(t('Requires: 6e11 Cells on reset'), '需要：细胞重置收益达到 6e11');
    assert.equal(t('α  →  ∂γ = x^1.05'), 'α  →  ∂γ = x^1.05');
});
test('a language link overrides the saved preference without adding controls', () => {
    for (const [search, expected] of [['?lang=en', 'en'], ['?lang=zh-CN', 'zh-CN'], ['?lang=unknown', 'zh-CN']]) {
        const document = { documentElement: {}, readyState: 'loading', addEventListener() {} };
        const context = vm.createContext({ location: { search }, URLSearchParams, document, localStorage: { getItem: () => 'zh-CN' } });
        for (const script of scripts) script.runInContext(context);
        assert.equal(context.LifeI18n.language, expected);
        assert.equal(document.documentElement.lang, expected);
    }
});

test('a Human reward keeps the publisher’s superscript and switches back to English', () => {
    const original = 'Reward: You autocomplete Species and Ecosystem challenges, Plants resets nothing, keep an Ecosystem milestone per reset, and Contaminant gain is automaxed (<sup>*</sup>).';
    const translated = runtime().translateHTML(original);
    assert.match(translated, /物种.*生态系统/);
    assert.deepEqual(translated.match(/<[^>]+>/g), original.match(/<[^>]+>/g));
    assert.equal(runtime('en').translateHTML(original), original);
});

test('achievement spelling variants point to the corresponding Human buyables', () => {
    const t = runtime().translate;
    assert.match(t('Get 16 The unexamined life in not worh living levels'), /未经省察.*Tulinwl.*16/);
    assert.match(t('Get a There is no harm with repeating a good thing level'), /好事.*Tinhiragt.*1/);
    assert.match(t('Get 4 Researcher resets'), /4.*研究员重置/);
});

test('Human upgrade translations preserve inline tags and the placement of the surrounding text', () => {
    const dictionary = { exact: {}, exactHTML: {} };
    const source = fs.readFileSync(path.join(root, 'js/i18n/human-upgrades.js'), 'utf8');
    vm.runInNewContext(source, { LIFE_ZH: dictionary });
    const structure = html => html.match(/<[^>]+>|[^<]+/g).map(part => part.startsWith('<') ? part : '#text');
    for (const [english, chinese] of Object.entries(dictionary.exactHTML)) {
        assert.deepEqual(structure(chinese), structure(english), english);
    }
});

test('factory milestone requirements keep the tier superscript and the displayed milestone number', () => {
    const api = runtime();
    assert.equal(api.translateHTML('Requires: 22 Factory<sup>1</sup> levels (17)'), '需要：工厂<sup>1</sup>达到 22 级（17）');
    assert.equal(api.translateHTML('Requires: 2 Factory<sup>6</sup> levels (18)'), '需要：工厂<sup>6</sup>达到 2 级（18）');
});

test('the translated staffing slider retains its element ID and input binding', () => {
    const attrs = { type: 'range', id: 'chem-assign-workers', 'aria-label': 'Workers in K', max: 40 };
    const listener = () => {};
    const slider = { tag: 'input', data: { attrs, on: { input: listener } } };
    runtime().translateVNode(slider, { $options: { name: 'chem-assignment-sliders' } });
    assert.deepEqual({ ...slider.data.attrs }, { ...attrs, 'aria-label': 'K 的工人' });
    assert.equal(slider.data.on.input, listener);
    assert.equal(attrs['aria-label'], 'Workers in K');
});

test('new-game hydrogen cards, production, loss and unlock requirements render complete sentences', () => {
    const t = runtime().translate;
    assert.equal(t('You are gaining 2.12 Hydrogen per second'), '每秒产生 2.12 氢');
    assert.equal(t('You are losing 1.00% of your Hydrogen per second'), '每秒损失现有氢的 1.00%');
    assert.match(t('ln([best Hydrogen]) multiplies Life Point gain'), /生命点.*ln\(氢的历史最高量\)/);
    assert.match(t('Each upgrade adds 1 to the Hydrogen gain formula maximum'), /氢.*上限.*1/);
    const hint = t('Next upgrade: Hydrogen III — unlocks after (purchase Hydrogen II or Tokens milestone 2 (3 total tokens)).');
    assert.match(hint, /氢 III.*购买.*氢 II.*或.*代币里程碑 2（累计获得 3 枚代币）/);
    assert.doesNotMatch(hint, /tokens|purchase|milestone/i);
    assert.equal(t('player.tokens.points'), 'player.tokens.points');
});

test('all six paragraphs emitted by the opening guide have Chinese text', () => {
    const source = fs.readFileSync(path.join(root, 'next/js/layers.js'), 'utf8');
    const start = source.indexOf('addLayer("h",');
    assert.notEqual(start, -1);
    const h = source.slice(start, source.indexOf('addLayer(', start + 10));
    let layer;
    vm.runInNewContext(h, {
        addLayer: (_, data) => { layer = data; }, br: '<br>', br2: '<br><br>', makeRed: text => '<b>' + text + '</b>',
        decimalZero: 0, decimalOne: 1, decimalTwo: 2, decimalThree: 3, decimalFour: 4,
        decimalFive: 5, decimalTen: 10,
    });
    const box = Object.values(layer.infoboxes).find(box => box.title === 'Introduction');
    const paragraphs = box.body().split(/<[^>]*>/).map(text => text.trim())
        .filter(text => /^(First|Second|Third|Fourth|Fifth|Finally),/.test(text));
    assert.equal(paragraphs.length, 6);
    const t = runtime().translate;
    const en = runtime('en').translate;
    for (const [index, paragraph] of paragraphs.entries()) {
        assert.ok(t(paragraph).startsWith('一二三四五六'[index] + '、'), t(paragraph));
        assert.equal(en(paragraph), paragraph);
    }
});
test('Anti- challenge restrictions keep their exact Dilation exponent', () => {
    const t = runtime().translate;
    assert.equal(t('Dilation at 110 completions and subtract .26 from the Dilation exponent'), '以完成 110 次的膨胀挑战为基础，膨胀指数再减少 .26');
    assert.equal(t('Requires being in C88. Customizable and raise dilation effect ^1.4'), '需要选择 C88；进入自定义挑战，并将膨胀效果取 1.4 次方');
    assert.equal(t('Goal: e1e1,989,000 Points'), '目标：e1e1,989,000 生命点');
});
test('nested rewards keep RNA names, logarithm bases, and quantities', () => {
    const t = runtime().translate;
    assert.equal(t('Reward: Add .001 to tRNA base.'), '奖励：tRNA 底数增加 .001。');
    assert.equal(t("β → ∂α's log10 becomes log8."), 'β → ∂α 的 log10 改为 log8。');
    assert.equal(t('Life IV becomes every Dilation completion'), '生命升级 IV 改为每次膨胀挑战完成均生效');
});
test('gem descriptions distinguish resource multipliers from initial costs', () => {
    const t = runtime().translate;
    assert.equal(t('Divide N → ΔP initial cost'), '降低 N → ΔP 初始花费');
    assert.equal(t('DNA gain per non-0 gem'), '每种非零宝石对 DNA 产量的加成');
    assert.equal(t('Remove the /4.4e144 in DNA gain formula'), '移除 DNA 产量公式中的 /4.4e144');
    assert.equal(t('Add to α → ∂𝛾 base'), '增加 α → ∂𝛾 底数');
    assert.equal(t('1+x^log10(DNA)/100'), '1+x^log10(DNA)/100');
});
