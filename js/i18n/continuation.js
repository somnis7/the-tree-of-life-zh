/* Additional interface text from the Chemistry Continued edition. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;
    Object.assign(zh.exact, {
        'The Tree of Life — Chemistry Continued': '生命树 · 化学续篇',
        'Import from file': '从文件导入', 'Export to file': '导出为文件',
        'Import a local save as a new slot': '从本地文件导入到新存档槽',
        'Reading save file...': '正在读取存档文件……',
        'Your existing save slots are kept. The imported save opens in a separate slot.': '导入的存档将在新槽位打开，原有槽位全部保留。',
        'Invalid save file.': '存档文件无效。',
        'This is not a Tree of Life save.': '请选择《生命树》的存档文件。',
        'Invalid save file. Existing saves were kept.': '存档文件无效。已保留原有存档。',
        'Unlocked': '已解锁', 'Locked': '未解锁',
        'Old': '旧版', 'Sell-all': '卖出全部',
        'Sell all coin upgrades': '卖出全部硬币升级',
        '(Does not give coins back)': '（不返还硬币）',
        'You passively gain coins. Hold shift to see upgrade numbers and when upgrades get locked.': '硬币会自动积累。按住 Shift 可查看升级编号和锁定条件。',
        'At any time you can remove all upgrades, but you do NOT get coins back.': '可随时移除全部硬币升级，花费的硬币不会返还。',
    });
    // The publisher composes unlock hints from predicates. Substitute only the
    // vocabulary of that sentence so identifiers and player-entered text stay intact.
    function unlockHint(_, kind, elsewhere, title, condition) {
        const labels = {
            'more than': '超过', 'at least': '至少', 'less than': '低于', 'at most': '至多',
            'exactly': '恰好', 'purchase': '购买', 'unlock': '解锁', 'complete': '完成',
            'milestone': '里程碑', 'milestones': '里程碑', 'resets': '重置次数',
            'upgrades purchased': '已购升级', 'levels of': '购买项等级：',
            'completions of': '完成次数：', 'effect of Gem': '宝石效果：',
            ' and ': ' 且 ', ' or ': ' 或 ', 'best': '历史最高', 'total': '累计',
        };
        // Milestone requirements use lowercase resource names even when their layer
        // is capitalized. Keep the amount intact, including large-number notation.
        const description = condition
            .replace(/\b([\d.,eE+^-]+) total tokens\b/gi, '累计获得 $1 枚代币')
            .replace(/\bTokens? milestone (\d+)\b/gi, '达成代币里程碑 $1')
            .replace(/ and | or |\b(more than|at least|less than|at most|exactly|purchase|unlock|complete|milestones?|resets|upgrades purchased|levels of|completions of|effect of Gem|best|total)\b/g, word => labels[word])
            .replace(/(购买|解锁|完成) /g, '$1').replace(/ ?\(/g, '（').replace(/\)/g, '）');
        return '下一项' + (kind === 'upgrade' ? '升级' : '购买项') + (elsewhere ? '（其他分区）' : '')
            + '：' + root.LifeI18n.translate(title) + '。解锁条件：' + (
                condition.startsWith('(') && condition.endsWith(')') ? description.slice(1, -1) : description
            );
    }
    zh.rules.unshift(
        [/^Next (upgrade|buyable)( in another section)?: (.+?) — unlocks after (.+)\.$/, unlockHint]
    );
})(typeof window === 'undefined' ? globalThis : window);
