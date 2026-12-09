/* Navigation and controls shared by the Micro layer and the Cells minigames. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    zh.terms.Micro = '微观';
    Object.assign(zh.exact, {
        'Micro': '微观',
        'Activate': '启动',
        'Jump to Stem Cells': '前往干细胞',
        'Base gain = log10(log10(log10(Points)))/1000': '基础产量 = log10(log10(log10(生命点))) / 1000',
        'Warning: This tab does not do anything, except provide side entertainment': '本页是独立的小游戏。',
        'That means you can safely ignore this tab': '可以跳过，主线进度不受影响。',
    });
    zh.rules.unshift(
        [/^Unlock the (Mu|Lambda|Kappa|Iota) minigame$/, (_, name) => '进入 ' + zh.exact[name] + '小游戏'],
        [/^Time left: (?:(\d+)m )?([\d.,]+)(µs|ms|s)$/, (_, minutes, value, unit) =>
            '剩余时间：' + (minutes ? minutes + ' 分 ' : '') + value + ' ' + ({ 'µs': '微秒', ms: '毫秒', s: '秒' })[unit]],
        [/^The bar value is currently (\S+)$/, '进度条当前值：$1'],
        [/^You are getting (\S+) Micro per second$/, '每秒获得 $1 微观'],
    );
})(typeof window === 'undefined' ? globalThis : window);
