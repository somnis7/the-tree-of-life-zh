/* Display-only localization. No game state, IDs, formulas, or saves are translated. */
(function (root) {
    'use strict';
    const dictionary = root.LIFE_ZH;
    const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
    const missing = new Set();
    const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const termPattern = new RegExp('\\b(?:' + Object.keys(dictionary.terms)
        .sort((a, b) => b.length - a.length).map(escape).join('|') + ')\\b', 'g');
    let language = 'zh-CN';
    try { language = localStorage.getItem('life-translation-language') || language; } catch (_) {}
    const textSizes = [0.9, 1, 1.12];
    let textSize = 1;
    try {
        const stored = Number(localStorage.getItem('life-translation-text-size'));
        if (textSizes.includes(stored)) textSize = stored;
    } catch (_) {}
    const htmlCache = new Map();
    function translateTerms(text) {
        return text.replace(termPattern, (match, offset, source) => {
            const translated = dictionary.terms[match];
            if (translated.endsWith(match) && translated !== match) {
                const prefix = translated.slice(0, -match.length);
                if (source.slice(0, offset).endsWith(prefix)) return match;
            }
            return translated;
        });
    }
    function translate(text) {
        if (language !== 'zh-CN' || typeof text !== 'string' || !/[A-Za-z]/.test(text)) return text;
        const key = text.trim().replace(/\s+/g, ' ');
        if (/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+$/.test(key)) return text;
        let result;
        if (own(dictionary.exact, key)) result = dictionary.exact[key];
        else {
            const label = key.match(/^(Reward|Currently|Next|Cost|Goal):\s*(.+)$/);
            // The game wraps effectDescription and milestone requirements after it evaluates them.
            const effect = key.match(/^,\s+(.+)$/);
            const milestone = key.match(/^Requires: (.+) \((\d+)\)$/);
            if (milestone) {
                result = '需要：' + translate(milestone[1]) + ' (' + milestone[2] + ')';
            } else if (label) {
                const labels = { Reward: '奖励：', Currently: '当前：', Next: '下一项：', Cost: '花费：', Goal: '目标：' };
                result = labels[label[1]] + translate(label[2]);
            } else if (effect) {
                result = '，' + translate(effect[1]);
            } else {
                for (const [pattern, replacement] of dictionary.rules) {
                    if (pattern.test(key)) { result = key.replace(pattern, replacement); break; }
                }
            }
            if (result === undefined) {
                // Only record stable, short strings; do not store changing giant numbers or saves.
                if (key.length < 240 && !/[0-9]/.test(key) && missing.size < 2000) missing.add(key);
                result = key;
            }
            // Translate complete resources, never isolated substrings inside identifiers.
            if (!label && !effect && !milestone) result = translateTerms(result);
            // Option values occur inside labels as well as in their own nodes.
            if (/^(Autosave|Offline Prod|Theme|Show Milestones|High-Quality Tree|Completed Challenges|Single-Tab Mode|Shift-Click to Toggle Tooltips|Popups are):/.test(key)) {
                for (const word of ['ALL (recommended)', 'LAST, AUTO, INCOMPLETE', 'AUTOMATION, INCOMPLETE', 'INCOMPLETE', 'NONE', 'HIDDEN', 'SHOWN', 'ALWAYS', 'AUTO', 'ON', 'OFF', 'default']) {
                    result = result.replace(word, dictionary.exact[word]);
                }
            }
        }
        if (result === key) return text;
        return text.slice(0, text.length - text.trimStart().length) + result + text.slice(text.trimEnd().length);
    }
    function translateHTML(html) {
        if (language !== 'zh-CN' || typeof html !== 'string') return html;
        if (htmlCache.has(html)) return htmlCache.get(html);
        const template = document.createElement('template');
        template.innerHTML = html;
        const walker = document.createTreeWalker(template.content, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement?.closest('script,style,textarea,code,pre,[translate="no"]')) {
                node.nodeValue = translate(node.nodeValue);
            }
        }
        const result = template.innerHTML;
        if (htmlCache.size >= 512) htmlCache.delete(htmlCache.keys().next().value);
        htmlCache.set(html, result);
        return result;
    }
    function translateVNode(node, component) {
        if (!node) return;
        if (Array.isArray(node)) { node.forEach(child => translateVNode(child, component)); return; }
        if (/^(input|textarea|script|style|code|pre)$/.test(node.tag || '') || node.data?.attrs?.translate === 'no') return;
        if (typeof node.text === 'string') node.text = translate(node.text);
        if (node.data?.domProps && typeof node.data.domProps.innerHTML === 'string') {
            // Copy shared data objects instead of modifying the source component's props.
            const html = node.data.domProps.innerHTML;
            let title;
            if (language === 'zh-CN' && node.tag === 'h2' && component) {
                const kind = component.$options.name;
                const titles = kind === 'buyable' ? dictionary.buyableTitles : kind === 'clickable' ? dictionary.clickableTitles : undefined;
                if (titles && html === root.tmp?.[component.layer]?.[kind + 's']?.[component.data]?.title) {
                    title = titles[component.layer]?.[component.data];
                }
            }
            node.data = Object.assign({}, node.data, {
                domProps: Object.assign({}, node.data.domProps, { innerHTML: title ?? translateHTML(html) }),
            });
        }
        if (node.children) node.children.forEach(child => translateVNode(child, component));
    }
    // Standard upgrades end in two line breaks followed by a price and a currency.
    // Group those existing nodes so the footer can align across cards of different lengths.
    function layoutUpgrade(vnode, component) {
        const content = vnode?.children?.[0];
        const children = content?.children;
        if (!children) return;
        const cost = children.findIndex(child => /^\s*Cost:/.test(child.text || ''));
        if (cost < 2 || children[cost - 1].tag !== 'br' || children[cost - 2].tag !== 'br') return;
        const footer = component.$createElement('span', { staticClass: 'life-card-cost' }, children.slice(cost));
        content.data = Object.assign({}, content.data, { staticClass: 'life-upgrade-content' });
        content.children = [...children.slice(0, cost - 2), footer];
    }
    function installRender() {
        const render = this.$options.render;
        if (!render || render.lifeTranslated) return;
        function localizedRender() {
            const vnode = render.apply(this, arguments);
            if (this.$options.name === 'upgrade') layoutUpgrade(vnode, this);
            translateVNode(vnode, this);
            return vnode;
        }
        localizedRender.lifeTranslated = true;
        this.$options.render = localizedRender;
    }
    if (root.Vue) root.Vue.mixin({ beforeMount: installRender });
    function refreshTree(vm) {
        if (!vm) return;
        installRender.call(vm);
        vm._staticTrees = null;
        vm.$forceUpdate();
        vm.$children.forEach(refreshTree);
    }
    const gameRoot = () => typeof document === 'undefined' ? null : document.querySelector('#app')?.__vue__;
    for (const name of ['alert', 'confirm', 'prompt']) {
        if (typeof root[name] !== 'function') continue;
        const original = root[name].bind(root);
        root[name] = function (message, ...args) { return original(translate(message), ...args); };
    }
    function setLanguage(next) {
        if (!['zh-CN', 'en'].includes(next)) return;
        language = next;
        htmlCache.clear();
        try { localStorage.setItem('life-translation-language', language); } catch (_) {}
        refreshTree(gameRoot());
        if (typeof document !== 'undefined') updateControls();
    }
    function setTextSize(size) {
        if (!textSizes.includes(size)) return;
        textSize = size;
        try { localStorage.setItem('life-translation-text-size', String(size)); } catch (_) {}
        if (typeof document !== 'undefined') {
            document.documentElement.style.setProperty('--life-text-scale', size);
            const button = document.getElementById('life-text-size');
            if (button) button.textContent = language === 'zh-CN'
                ? '字号：' + ({ 0.9: '紧凑', 1: '标准', 1.12: '大' })[size]
                : 'Text: ' + ({ 0.9: 'Small', 1: 'Normal', 1.12: 'Large' })[size];
        }
    }
    root.LifeI18n = {
        translate, translateHTML, translateVNode, setLanguage, setTextSize,
        get language() { return language; },
        get textSize() { return textSize; },
        getMissing: () => Array.from(missing).sort(),
    };
    function updateControls() {
        document.documentElement.lang = language === 'zh-CN' ? 'zh-CN' : 'en';
        const button = document.getElementById('life-language');
        button.textContent = language === 'zh-CN' ? 'English' : '简体中文';
        button.setAttribute('aria-label', language === 'zh-CN' ? 'Switch to English' : '切换为简体中文');
        document.getElementById('life-controls').setAttribute('aria-label', language === 'zh-CN' ? '显示设置' : 'Display settings');
        setTextSize(textSize);
    }
    function mountControls() {
        if (document.getElementById('life-controls')) return;
        if (!document.querySelector('meta[name="viewport"]')) {
            const viewport = document.createElement('meta');
            viewport.name = 'viewport';
            viewport.content = 'width=device-width, initial-scale=1';
            document.head.appendChild(viewport);
        }
        const toolbar = document.createElement('div');
        toolbar.id = 'life-controls';
        toolbar.setAttribute('role', 'group');
        const sizeButton = document.createElement('button');
        sizeButton.id = 'life-text-size';
        sizeButton.className = 'opt';
        sizeButton.addEventListener('click', () => setTextSize(textSizes[(textSizes.indexOf(textSize) + 1) % textSizes.length]));
        toolbar.appendChild(sizeButton);
        const button = document.createElement('button');
        button.id = 'life-language';
        button.className = 'opt';
        button.addEventListener('click', () => setLanguage(language === 'zh-CN' ? 'en' : 'zh-CN'));
        toolbar.appendChild(button);
        document.body.appendChild(toolbar);
        updateControls();
        // A userscript can be installed after the game's first Vue mount.
        refreshTree(gameRoot());
    }
    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountControls, { once: true });
        else mountControls();
    }
})(typeof window === 'undefined' ? globalThis : window);
