/* In the heart tooltip and production summary, the blood labels are separate colored elements. */
(function (root) {
    'use strict';
    const zh = root.LIFE_ZH;

    // format() can omit the mantissa (e10,000,000) or switch to F notation.
    zh.rules.push([/^and (Infinity|[eF]*\d[\d,.eF+\-]*)$/, '和 $1']);
})(globalThis);
