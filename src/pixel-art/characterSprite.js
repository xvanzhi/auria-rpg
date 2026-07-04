/* ============================================================
   Auria 角色像素精灵数据
   尺寸：48×64 像素（设计分辨率）
   使用编程绘制方式，通过基础几何形状组合角色
   ============================================================ */

/**
 * 在网格上填充矩形区域
 */
function fillRect(grid, x, y, w, h, colorIdx) {
  for (let row = y; row < y + h && row < grid.length; row++) {
    for (let col = x; col < x + w && col < grid[0].length; col++) {
      grid[row][col] = colorIdx;
    }
  }
}

/**
 * 在网格上设置单个像素
 */
function setPixel(grid, x, y, colorIdx) {
  if (y >= 0 && y < grid.length && x >= 0 && x < grid[0].length) {
    grid[y][x] = colorIdx;
  }
}

/**
 * 在网格上绘制水平线段
 */
function hLine(grid, x1, x2, y, colorIdx) {
  for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
    setPixel(grid, x, y, colorIdx);
  }
}

/**
 * 在网格上绘制竖直线段
 */
function vLine(grid, x, y1, y2, colorIdx) {
  for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
    setPixel(grid, x, y, colorIdx);
  }
}

/**
 * 创建一个空网格
 */
function createGrid(w, h) {
  return Array.from({ length: h }, () => Array(w).fill(0));
}

// ---- 颜色索引别名 ----
const T = 0;  // 透明
const K = 1;  // 纯黑
const G = 2;  // 深灰
const g = 3;  // 中灰
const L = 4;  // 浅灰
const S = 5;  // 肤色
const s = 6;  // 肤色阴影
const H = 7;  // 黑发
const J = 8;  // 深蓝/工装主色
const j = 9;  // 中蓝/工装高光
const B = 10; // 亮蓝
const Y = 11; // 金色
const y = 12; // 亮金
const N = 13; // 棕色
const Gr = 14;// 绿
const R = 15; // 红

/**
 * 绘制 Auria 待机帧（站姿，正面）
 */
function drawIdle(grid) {
  const W = grid[0].length;
  const cx = Math.floor(W / 2); // 水平中心 = 24

  // ---- 头发 (黑色) ----
  // 头顶 - 短发
  fillRect(grid, cx - 10, 2, 20, 4, H);   // 头顶主体
  fillRect(grid, cx - 12, 4, 24, 2, H);   // 头发蓬松扩展
  fillRect(grid, cx - 12, 6, 4, 8, H);    // 左侧发鬓
  fillRect(grid, cx + 8, 6, 4, 8, H);     // 右侧发鬓
  fillRect(grid, cx - 13, 7, 2, 6, H);    // 左鬓角延伸
  fillRect(grid, cx + 11, 7, 2, 6, H);    // 右鬓角延伸

  // ---- 面部 (肤色) ----
  fillRect(grid, cx - 8, 8, 16, 12, S);   // 脸部主体
  fillRect(grid, cx - 6, 7, 12, 2, S);    // 额头
  fillRect(grid, cx - 7, 19, 14, 2, S);   // 下巴

  // 颈部
  fillRect(grid, cx - 4, 20, 8, 3, s);    // 脖子阴影
  fillRect(grid, cx - 3, 20, 6, 3, S);    // 脖子

  // ---- 黑框眼镜 ----
  fillRect(grid, cx - 9, 12, 18, 5, K);   // 眼镜粗框
  fillRect(grid, cx - 8, 13, 7, 3, g);    // 左镜片（灰色反光）
  fillRect(grid, cx + 1, 13, 7, 3, g);    // 右镜片
  fillRect(grid, cx - 10, 14, 2, 1, K);   // 眼镜腿左
  fillRect(grid, cx + 8, 14, 2, 1, K);    // 眼镜腿右

  // 嘴（小微笑）
  setPixel(grid, cx - 1, 19, s);
  setPixel(grid, cx, 19, K);
  setPixel(grid, cx + 1, 19, s);

  // ---- 上衣：深蓝工装风格 ----
  // 内搭浅色
  fillRect(grid, cx - 5, 22, 10, 4, L);   // 内搭领口
  fillRect(grid, cx - 4, 23, 8, 3, L);

  // 工装外套主体
  fillRect(grid, cx - 10, 24, 20, 16, J);  // 外套主体（深蓝）
  fillRect(grid, cx - 9, 25, 18, 14, j);   // 外套内层（中蓝高光）
  fillRect(grid, cx - 7, 26, 14, 12, J);   // 外套中心区域

  // 外套中线（拉链/纽扣线）
  vLine(grid, cx, 26, 38, K);               // 中线
  setPixel(grid, cx, 27, Y);                // 第一颗纽扣（金色）
  setPixel(grid, cx, 30, Y);               // 第二颗
  setPixel(grid, cx, 33, Y);               // 第三颗

  // 外套翻领
  fillRect(grid, cx - 9, 24, 3, 4, J);     // 左领
  fillRect(grid, cx + 6, 24, 3, 4, J);     // 右领
  setPixel(grid, cx - 9, 25, j);            // 左领高光
  setPixel(grid, cx + 8, 25, j);            // 右领高光

  // 左臂
  fillRect(grid, cx - 13, 24, 4, 14, J);   // 左臂
  fillRect(grid, cx - 13, 25, 3, 12, j);   // 左臂高光

  // 右臂
  fillRect(grid, cx + 9, 24, 4, 14, J);    // 右臂
  fillRect(grid, cx + 10, 25, 3, 12, j);   // 右臂高光

  // ---- 左手腕：黑金色手表 ----
  fillRect(grid, cx - 13, 30, 4, 3, K);    // 表带
  fillRect(grid, cx - 13, 31, 4, 1, Y);    // 金色表盘

  // 左手（自然下垂/微插口袋）
  fillRect(grid, cx - 14, 36, 4, 4, S);    // 左手
  // 右手（自然下垂/微插口袋）
  fillRect(grid, cx + 10, 36, 4, 4, S);    // 右手

  // ---- 裤子 (深灰) ----
  fillRect(grid, cx - 9, 38, 18, 14, G);   // 裤子主体
  fillRect(grid, cx - 8, 39, 16, 12, g);   // 裤子中灰
  fillRect(grid, cx - 4, 46, 8, 4, G);     // 裤裆区域

  // 左腿
  fillRect(grid, cx - 9, 44, 8, 10, G);    // 左腿
  fillRect(grid, cx - 8, 45, 6, 8, g);     // 左腿高光

  // 右腿
  fillRect(grid, cx + 1, 44, 8, 10, G);    // 右腿
  fillRect(grid, cx + 2, 45, 6, 8, g);     // 右腿高光

  // ---- 鞋子 (运动鞋) ----
  // 左脚
  fillRect(grid, cx - 9, 54, 10, 6, L);    // 鞋子主体（白/浅灰）
  fillRect(grid, cx - 9, 54, 10, 2, g);    // 鞋面灰色条纹
  fillRect(grid, cx - 9, 58, 10, 2, K);    // 鞋底

  // 右脚
  fillRect(grid, cx - 1, 54, 10, 6, L);    // 鞋子主体
  fillRect(grid, cx - 1, 54, 10, 2, g);    // 鞋面灰色条纹
  fillRect(grid, cx - 1, 58, 10, 2, K);    // 鞋底

  // 鞋子高光细节
  setPixel(grid, cx - 7, 56, L);            // 左脚白色高光
  setPixel(grid, cx + 1, 56, L);            // 右脚白色高光
}

/**
 * 绘制呼吸帧（身体微升1-2像素的变体）
 * 在 idle 基础上整体上移 1-2 像素或微调
 */
function drawBreathe(grid) {
  // 复用 idle 绘制，但整体上移 1 像素（在渲染时处理偏移）
  // 实际上，我们可以直接调用 drawIdle 然后做细微调整
  drawIdle(grid);

  // 或者我们可以在这里做更精细的呼吸效果
  // 对于像素风格，呼吸时肩膀微抬即可，我们在渲染器里用整体偏移实现
  // 这里保持内容一致
}

/**
 * 绘制眨眼帧（闭眼）
 */
function drawBlink(grid) {
  drawIdle(grid);

  const cx = Math.floor(grid[0].length / 2);

  // 覆盖眼睛区域为闭眼状态（一条黑色细线）
  fillRect(grid, cx - 8, 14, 16, 1, K);    // 闭眼线
  fillRect(grid, cx - 8, 13, 16, 1, S);    // 覆盖灰色镜片
}

/**
 * 绘制重心转移帧（肩膀微微偏移）
 */
function drawShift(grid) {
  // 基本复制 idle，但整体右移 1 像素（在渲染器处理）
  drawIdle(grid);
}

export function createFrame(type) {
  const grid = createGrid(48, 64);

  switch (type) {
    case 'idle':
      drawIdle(grid);
      break;
    case 'breathe':
      drawIdle(grid);  // 呼吸通过渲染偏移实现
      break;
    case 'blink':
      drawBlink(grid);
      break;
    case 'shift':
      drawIdle(grid);  // 重心转移通过渲染偏移实现
      break;
    default:
      drawIdle(grid);
  }

  return grid;
}

/**
 * 帧时序配置
 * type: 帧类型
 * duration: 该帧持续毫秒数
 * offsetX/offsetY: 相对偏移（用于呼吸、重心转移等效果）
 */
export const FRAME_CONFIG = {
  idle:    { duration: 1800, offsetX: 0, offsetY: 0 },
  breathe: { duration: 1800, offsetX: 0, offsetY: -1 },
  blink:   { duration: 120,  offsetX: 0, offsetY: 0 },
  shift:   { duration: 400,  offsetX: 1, offsetY: 0 },
};

/**
 * 待机动画序列（循环播放）
 */
export const IDLE_SEQUENCE = [
  { type: 'idle',    ...FRAME_CONFIG.idle },
  { type: 'breathe', ...FRAME_CONFIG.breathe },
];

/**
 * 生成所有帧的网格数据（惰性生成）
 */
const frameCache = new Map();

export function getFrame(type) {
  if (!frameCache.has(type)) {
    frameCache.set(type, createFrame(type));
  }
  return frameCache.get(type);
}

/**
 * 预生成所有帧
 */
export function preloadFrames() {
  const types = ['idle', 'breathe', 'blink', 'shift'];
  types.forEach(type => getFrame(type));
}
