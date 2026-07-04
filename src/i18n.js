/* ============================================================
   国际化引擎 (i18n)
   支持中/英文切换，发布-订阅模式
   ============================================================ */

import zh from './data/zh.js';
import en from './data/en.js';

const LANGUAGES = { zh, en };

let currentLang = 'zh';
let subscribers = [];

/**
 * 获取当前语言下 key 对应的文本
 * @param {string} key - 点号分隔的 key，如 'equip.paddle'
 * @returns {string}
 */
export function t(key) {
  const keys = key.split('.');
  let value = LANGUAGES[currentLang];

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      console.warn(`[i18n] Missing key: "${key}" in language "${currentLang}"`);
      return key;
    }
  }

  return typeof value === 'string' ? value : key;
}

/**
 * 切换语言
 * @param {'zh'|'en'} lang
 */
export function setLanguage(lang) {
  if (lang === currentLang) return;
  if (!LANGUAGES[lang]) {
    console.warn(`[i18n] Unsupported language: "${lang}"`);
    return;
  }

  currentLang = lang;
  notify();
}

/**
 * 获取当前语言
 * @returns {'zh'|'en'}
 */
export function getLanguage() {
  return currentLang;
}

/**
 * 订阅语言变化
 * @param {Function} callback - 语言变化时调用
 * @returns {Function} 取消订阅函数
 */
export function onChange(callback) {
  subscribers.push(callback);
  return () => {
    subscribers = subscribers.filter(cb => cb !== callback);
  };
}

function notify() {
  subscribers.forEach(cb => {
    try { cb(currentLang); } catch (e) { console.error('[i18n] subscriber error:', e); }
  });
}

/**
 * 更新页面上所有 data-i18n 元素的文本
 * 扫描 [data-i18n="key"] 元素，设置 textContent
 */
export function updateI18nElements() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
}
