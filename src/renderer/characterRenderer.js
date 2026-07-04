/* ============================================================
   角色渲染引擎 — Canvas 像素渲染 & 动画循环
   ============================================================ */

import PALETTE from '../pixel-art/palette.js';
import { getFrame, IDLE_SEQUENCE } from '../pixel-art/characterSprite.js';

/**
 * 角色渲染器类
 * 管理 Canvas 绘制和动画循环
 */
class CharacterRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    // 设计分辨率（精灵图尺寸）
    this.spriteW = 48;
    this.spriteH = 64;

    // 缩放因子 = canvas显示尺寸 / 设计尺寸
    this.scale = canvas.width / this.spriteW;

    // 动画状态
    this.frameIndex = 0;
    this.frameTime = 0;
    this.elapsed = 0;

    // 眨眼计时
    this.blinkTimer = 0;
    this.blinkInterval = 3000 + Math.random() * 2000; // 3-5秒
    this.isBlinking = false;

    // 重心转移计时
    this.shiftTimer = 0;
    this.shiftInterval = 8000 + Math.random() * 4000;

    // 渲染偏移（用于呼吸、重心转移等微动）
    this.offsetX = 0;
    this.offsetY = 0;

    // 运行状态
    this.running = false;
    this.animFrameId = null;

    // 亮色背景区域（角色站立的地面装饰）
    this.groundY = this.spriteH - 4;
  }

  /**
   * 启动动画循环
   */
  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  /**
   * 停止动画循环
   */
  stop() {
    this.running = false;
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  /**
   * 主循环
   */
  loop = (currentTime) => {
    if (!this.running) return;

    const dt = currentTime - this.lastTime;
    this.lastTime = currentTime;

    this.update(dt);
    this.render();

    this.animFrameId = requestAnimationFrame(this.loop);
  };

  /**
   * 更新动画状态
   * @param {number} dt - 距离上一帧的毫秒数
   */
  update(dt) {
    this.elapsed += dt;

    // ---- 呼吸序列帧切换 ----
    this.frameTime += dt;
    const currentFrameConfig = IDLE_SEQUENCE[this.frameIndex];
    if (this.frameTime >= currentFrameConfig.duration) {
      this.frameTime -= currentFrameConfig.duration;
      this.frameIndex = (this.frameIndex + 1) % IDLE_SEQUENCE.length;

      // 应用当前帧的偏移
      const newFrame = IDLE_SEQUENCE[this.frameIndex];
      this.offsetX = newFrame.offsetX;
      this.offsetY = newFrame.offsetY;
    }

    // ---- 眨眼检测 ----
    this.blinkTimer += dt;
    if (!this.isBlinking && this.blinkTimer >= this.blinkInterval) {
      this.isBlinking = true;
      this.blinkTimer = 0;
      // 眨眼持续120ms后恢复
      setTimeout(() => {
        this.isBlinking = false;
        this.blinkInterval = 3000 + Math.random() * 2000;
      }, 120);
    }

    // ---- 重心转移检测 ----
    this.shiftTimer += dt;
    if (this.shiftTimer >= this.shiftInterval) {
      this.shiftTimer = 0;
      this.shiftInterval = 8000 + Math.random() * 4000;
      // 短暂偏移再恢复
      this.offsetX = 1;
      setTimeout(() => {
        if (this.offsetX === 1) this.offsetX = 0;
      }, 400);
    }
  }

  /**
   * 渲染当前帧到 Canvas
   */
  render() {
    const ctx = this.ctx;
    if (!ctx) return;
    const scale = this.scale;

    try {
      // 填充深色背景（替代透明背景，确保角色可见）
      ctx.fillStyle = '#0f0f23';
      ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

      // 绘制地面装饰线（像素风格的地面阴影）
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
      ctx.fillRect(
        this.canvas.width * 0.1,
        (this.spriteH + this.offsetY) * scale - 2,
        this.canvas.width * 0.8,
        4
      );

    // 确定当前显示的帧
    let frameType;
    if (this.isBlinking) {
      frameType = 'blink';
    } else {
      frameType = IDLE_SEQUENCE[this.frameIndex].type;
    }

    // 获取精灵网格数据
    const grid = getFrame(frameType);

    // 逐像素绘制（nearest-neighbor 效果由逐像素绘制保证）
    const startX = Math.round((this.canvas.width - this.spriteW * scale) / 2) + this.offsetX * scale;
    const startY = Math.round((this.canvas.height - this.spriteH * scale) / 2) + this.offsetY * scale;

    let drawnPixels = 0;
    for (let row = 0; row < this.spriteH; row++) {
      for (let col = 0; col < this.spriteW; col++) {
        const colorIdx = grid[row][col];
        if (colorIdx === 0) continue; // 透明

        const color = PALETTE[colorIdx];
        if (!color) continue;

        ctx.fillStyle = color;
        ctx.fillRect(
          startX + col * scale,
          startY + row * scale,
          scale,
          scale
        );
        drawnPixels++;
      }
    }

    // 首帧输出诊断信息
    if (this.frameCount === undefined) {
      this.frameCount = 0;
    }
    if (this.frameCount < 5) {
      console.log(`[RENDER] Frame ${this.frameCount}: drawn ${drawnPixels} pixels, frameType="${frameType}"`);
      this.frameCount++;
    }

    } catch (e) {
      console.error('[RENDER] Render error:', e);
      // 显示错误到 Canvas
      ctx.fillStyle = '#ef4444';
      ctx.font = '14px monospace';
      ctx.fillText('Render Error: ' + e.message, 10, 30);
    }
  }

  /**
   * 销毁渲染器
   */
  destroy() {
    this.stop();
    this.ctx = null;
    this.canvas = null;
  }
}

export default CharacterRenderer;
