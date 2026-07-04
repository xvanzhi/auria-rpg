/* ============================================================
   Auria RPG 个人主页 — 入口文件
   ============================================================ */
import './styles/style.css';
import { preloadFrames } from './pixel-art/characterSprite.js';
import { preloadIcons, getIcon } from './pixel-art/iconSprites.js';
import PALETTE from './pixel-art/palette.js';
import CharacterRenderer from './renderer/characterRenderer.js';
import { setLanguage, updateI18nElements, t } from './i18n.js';
import character from './data/character.js';
import {
  playBGM, playClickSFX, playOpenSFX, playCloseSFX,
  toggleMute, initOnInteraction
} from './audio/bgm.js';

// ---- 全局状态 ----
let renderer = null;
let audioInitialized = false;

function ensureAudio() {
  if (!audioInitialized) {
    audioInitialized = true;
    try { initOnInteraction(); playBGM(); } catch (e) { console.warn('Audio init:', e); }
  }
}

// ============================================================
// DOMContentLoaded
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('🌟 Auria RPG 个人主页已加载');

  try {
    // 全局点击初始化音频
    document.addEventListener('click', ensureAudio, { once: true });
    document.addEventListener('keydown', ensureAudio, { once: true });

    // ---- 预生成像素数据 ----
    console.log('🖼️ 预加载像素数据...');
    preloadFrames();
    preloadIcons();
    console.log('✅ 像素数据就绪');

    // ---- 初始化角色渲染 ----
    const canvas = document.getElementById('character-canvas');
    if (canvas) {
      console.log('🎨 初始化角色渲染器 canvas:', canvas.width, '×', canvas.height);
      renderer = new CharacterRenderer(canvas);
      renderer.start();
      console.log('✅ 角色动画已启动');
    } else {
      console.warn('⚠️ 未找到 #character-canvas');
    }

    // ---- 初始化语言切换 ----
    initLanguageToggle();

    // ---- 初始化交互 ----
    initModal();
    initSoundToggle();
    populateEquipment();
    populateAchievements();
    populateQuests();

    // 更新 i18n 元素
    updateI18nElements();

    console.log('🎮 Auria RPG 页面完全加载');

  } catch (err) {
    console.error('🚨 初始化失败:', err);
    // 显示错误信息在页面上
    const app = document.getElementById('app');
    if (app) {
      app.insertAdjacentHTML('afterbegin',
        `<div class="panel" style="border-color:#ef4444;margin:12px">
          <h3 style="color:#ef4444;font-family:var(--font-title);font-size:11px">⚠️ 页面加载出错</h3>
          <p style="font-size:16px;margin-top:8px">${err.message}</p>
          <p style="font-size:14px;color:var(--text-secondary)">请查看浏览器控制台(Console)获取详细信息</p>
        </div>`
      );
    }
  }
});

// ============================================================
// 语言切换
// ============================================================
function initLanguageToggle() {
  const buttons = document.querySelectorAll('.lang-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (!lang) return;
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setLanguage(lang);
      updateI18nElements();
      populateEquipment();
      populateAchievements();
      populateQuests();
    });
  });
}

// ============================================================
// 音效开关
// ============================================================
function initSoundToggle() {
  const btn = document.querySelector('.sound-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const muted = toggleMute();
    btn.classList.toggle('muted', muted);
    btn.textContent = muted ? '🔇' : '🔊';
  });
}

// ============================================================
// Modal 弹窗
// ============================================================
function initModal() {
  const overlay = document.getElementById('modal-overlay');
  const closeBtn = document.getElementById('modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }
}

function openModal(contentHTML) {
  const overlay = document.getElementById('modal-overlay');
  const body = document.getElementById('modal-body');
  if (!overlay || !body) return;
  body.innerHTML = contentHTML;
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  playOpenSFX();
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  overlay.classList.add('hidden');
  document.body.style.overflow = '';
  playCloseSFX();
}

// ============================================================
// 装备面板
// ============================================================
function populateEquipment() {
  const grid = document.getElementById('equipment-grid');
  if (!grid) return;

  grid.innerHTML = character.equipment.map(item => {
    const name = t(item.nameKey);
    const desc = t(item.descKey);
    const shortDesc = desc.split('\n')[0];
    return `
      <div class="equip-card" data-id="${item.id}" data-type="equipment">
        <div class="card-icon">
          <canvas width="32" height="32" data-icon-id="${item.iconId}"></canvas>
        </div>
        <div class="card-info">
          <div class="card-name">${name}</div>
          <div class="card-desc">${shortDesc}</div>
        </div>
        <span class="card-click-hint">▼</span>
      </div>
    `;
  }).join('');

  renderIconCanvases();

  grid.querySelectorAll('.equip-card').forEach(card => {
    card.addEventListener('click', () => {
      playClickSFX();
      const id = card.dataset.id;
      const item = character.equipment.find(eq => eq.id === id);
      if (!item) return;
      const name = t(item.nameKey);
      const desc = t(item.descKey);
      openModal(`
        <div class="modal-header">
          <div class="modal-icon"><canvas width="48" height="48" data-icon-id="${item.iconId}"></canvas></div>
          <div>
            <div class="modal-title">${name}</div>
            <div class="modal-type">${t('modal.equipmentTitle')}</div>
          </div>
        </div>
        <div class="modal-description">${desc}</div>
      `);
      renderIconCanvases();
    });
  });
}

// ============================================================
// 成就面板
// ============================================================
function populateAchievements() {
  const list = document.getElementById('achievement-list');
  if (!list) return;

  list.innerHTML = character.achievements.map(item => {
    const title = t(item.titleKey);
    const desc = t(item.descKey);
    const shortDesc = desc.split('\n')[0];
    return `
      <div class="achieve-card" data-id="${item.id}" data-type="achievement">
        <div class="card-icon">${item.icon}</div>
        <div class="card-info">
          <div class="card-name">${title}</div>
          <div class="card-desc">${shortDesc}</div>
        </div>
        <span class="card-click-hint">▼</span>
      </div>
    `;
  }).join('');

  list.querySelectorAll('.achieve-card').forEach(card => {
    card.addEventListener('click', () => {
      playClickSFX();
      const id = card.dataset.id;
      const item = character.achievements.find(ach => ach.id === id);
      if (!item) return;
      openModal(`
        <div class="modal-header">
          <div class="modal-icon" style="font-size:36px">${item.icon}</div>
          <div>
            <div class="modal-title">${t(item.titleKey)}</div>
            <div class="modal-type">${t('modal.achievementTitle')}</div>
          </div>
        </div>
        <div class="modal-description">${t(item.descKey)}</div>
      `);
    });
  });
}

// ============================================================
// 任务面板
// ============================================================
function populateQuests() {
  const list = document.getElementById('quest-list');
  if (!list) return;

  list.innerHTML = character.quests.map(item => {
    const title = t(item.titleKey);
    const statusText = t(`questStatus.${item.status}`);
    return `
      <div class="quest-item">
        <span class="quest-icon">${item.icon}</span>
        <span class="quest-name">${title}</span>
        <span class="quest-status">${statusText}</span>
      </div>
    `;
  }).join('');
}

// ============================================================
// 图标渲染
// ============================================================
function renderIconCanvases() {
  document.querySelectorAll('canvas[data-icon-id]').forEach(canvas => {
    const iconId = canvas.dataset.iconId;
    const grid = getIcon(iconId);
    const ctx = canvas.getContext('2d');
    if (!ctx || !grid) return;

    const scale = canvas.width / grid[0].length;

    for (let row = 0; row < grid.length; row++) {
      for (let col = 0; col < grid[0].length; col++) {
        const colorIdx = grid[row][col];
        if (colorIdx === 0) continue;
        ctx.fillStyle = PALETTE[colorIdx] || '#000';
        ctx.fillRect(col * scale, row * scale, scale, scale);
      }
    }
  });
}
