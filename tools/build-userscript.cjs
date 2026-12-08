// Run with Node.js from any directory. The installer uses the same files as the game.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const files = Array.from(read('classic.html').matchAll(/<script src="(js\/i18n\/[^"]+)"><\/script>/g), match => match[1]);
const header = `// ==UserScript==
// @name         生命树续篇 · 简体中文
// @namespace    https://github.com/somnis7/the-tree-of-life-zh
// @version      2026.12.08.1
// @description  The Tree of Life — Chemistry Continued 普通模式汉化至植物阶段
// @match        https://tzh391.github.io/The-Modding-Tree/next/*
// @run-at       document-end
// @grant        none
// @noframes
// @license      MIT
// ==/UserScript==`;
const styles = read('css/translation.css');
const script = [
    header,
    '(function () {',
    "    'use strict';",
    '    if (window.LifeI18n) return;',
    "    const style = document.createElement('style');",
    '    style.textContent = ' + JSON.stringify(styles) + ';',
    '    document.head.appendChild(style);',
    ...files.map(read),
    '})();', ''
].join('\n');
fs.writeFileSync(path.join(root, 'continuation.user.js'), script);
