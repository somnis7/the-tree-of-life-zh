/* The Micro shortcut reuses Cells' Stem buyables and challenges. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'Multiply Stem Cell and DNA Science gain per Cell challenge completion':
            '每次完成细胞挑战，都为干细胞和 DNA 科学的产量提供一份倍率加成。',
    });
    const stemTargets = {
        'Stem Cell and DNA': '干细胞和 DNA 的产量',
        'Stem Cell and DNA Science': '干细胞和 DNA 科学的产量',
        'Stem Cell, DNA Science, and DNA': '干细胞、DNA 科学和 DNA 的产量',
    };
    zh.rules.unshift(
        [/^: \*(\S+) to (Stem Cell and DNA(?: Science)?|Stem Cell, DNA Science, and DNA) gain$/,
            (_, amount, targets) => '：' + stemTargets[targets] + ' ×' + amount],
        // UnlockHints inserts the English name of the previous Micro buyable into a sentence.
        [/^Next buyable( in another section)?: (\.\.\.(?:soft|phone)) — unlocks after more than (\S+) levels of (\.\.\.(?:waves|soft))\.$/,
            (_, elsewhere, target, levels, prerequisite) => '下一项购买项' + (elsewhere ? '（其他分区）' : '') +
                '：' + zh.exact[target] + '。解锁条件：' + zh.exact[prerequisite] + '等级超过 ' + levels + '。'],
    );
})(globalThis);
