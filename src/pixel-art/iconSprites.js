/* ============================================================
   装备图标像素数据
   尺寸：每个 16×16 像素
   使用与 characterSprite 相同的辅助函数
   ============================================================ */

function fillRect(grid, x, y, w, h, colorIdx) {
  for (let row = y; row < y + h && row < grid.length; row++) {
    for (let col = x; col < x + w && col < grid[0].length; col++) {
      grid[row][col] = colorIdx;
    }
  }
}

function setPixel(grid, x, y, colorIdx) {
  if (y >= 0 && y < grid.length && x >= 0 && x < grid[0].length) {
    grid[y][x] = colorIdx;
  }
}

function createGrid() {
  return Array.from({ length: 16 }, () => Array(16).fill(0));
}

// 颜色索引别名（与调色板一致）
const T = 0;  // 透明
const K = 1;  // 纯黑
const G = 2;  // 深灰
const g = 3;  // 中灰
const L = 4;  // 浅灰
const S = 5;  // 肤色
const H = 7;  // 黑发
const J = 8;  // 深蓝
const j = 9;  // 中蓝
const Y = 11; // 金色
const N = 13; // 棕色
const Gr = 14;// 绿
const R = 15; // 红
const W = 1;  // 白（与K同索引区分使用）

/* ---------- 乒乓球拍 ---------- */
function drawPingpong(grid) {
  // 拍面（红色圆形区域）
  fillRect(grid, 4, 2, 8, 8, R);
  // 拍面边缘（黑色）
  setPixel(grid, 3, 3, K);
  setPixel(grid, 3, 4, K);
  setPixel(grid, 3, 5, K);
  setPixel(grid, 3, 6, K);
  setPixel(grid, 3, 7, K);
  setPixel(grid, 11, 3, K);
  setPixel(grid, 11, 4, K);
  setPixel(grid, 11, 5, K);
  setPixel(grid, 11, 6, K);
  setPixel(grid, 11, 7, K);
  setPixel(grid, 4, 2, K);
  setPixel(grid, 5, 1, K);
  setPixel(grid, 6, 1, K);
  setPixel(grid, 7, 1, K);
  setPixel(grid, 8, 1, K);
  setPixel(grid, 9, 1, K);
  setPixel(grid, 10, 2, K);
  setPixel(grid, 4, 10, K);
  setPixel(grid, 5, 10, K);
  setPixel(grid, 6, 10, K);
  setPixel(grid, 7, 10, K);
  setPixel(grid, 8, 10, K);
  setPixel(grid, 9, 10, K);
  setPixel(grid, 10, 10, K);

  // 拍面白色胶皮高光
  setPixel(grid, 5, 4, L);
  setPixel(grid, 6, 3, L);
  setPixel(grid, 7, 3, L);

  // 拍柄（棕色）
  fillRect(grid, 6, 10, 4, 5, N);
  // 拍柄深色条纹
  fillRect(grid, 7, 11, 2, 3, G);
}

/* ---------- 土豆 ---------- */
function drawPotato(grid) {
  // 土豆主体（棕色椭圆）
  fillRect(grid, 3, 4, 10, 8, N);
  fillRect(grid, 4, 3, 8, 2, N);
  fillRect(grid, 4, 12, 8, 1, N);
  fillRect(grid, 2, 5, 2, 6, N);
  fillRect(grid, 12, 5, 2, 6, N);

  // 土豆高光
  setPixel(grid, 5, 5, Y);
  setPixel(grid, 6, 4, Y);
  setPixel(grid, 7, 4, Y);
  setPixel(grid, 8, 5, Y);

  // 土豆斑点（深色小点）
  setPixel(grid, 6, 7, G);
  setPixel(grid, 9, 8, G);
  setPixel(grid, 5, 10, G);
  setPixel(grid, 8, 6, G);

  // 小芽眼
  setPixel(grid, 4, 7, G);
  setPixel(grid, 11, 9, G);
}

/* ---------- 运动鞋 ---------- */
function drawSneakers(grid) {
  // 左鞋（侧视图）
  // 鞋底（黑色）
  fillRect(grid, 1, 13, 6, 2, K);
  setPixel(grid, 7, 13, K);

  // 鞋面（白色/浅灰）
  fillRect(grid, 1, 9, 7, 4, L);
  fillRect(grid, 2, 8, 5, 2, L);

  // 鞋头
  fillRect(grid, 1, 11, 2, 2, L);

  // 鞋舌
  fillRect(grid, 3, 7, 3, 2, L);

  // 灰色条纹装饰
  fillRect(grid, 4, 10, 3, 1, G);

  // 鞋带孔
  setPixel(grid, 4, 7, K);
  setPixel(grid, 5, 7, K);

  // 右鞋（侧视图，偏移)
  // 鞋底
  fillRect(grid, 9, 13, 6, 2, K);

  // 鞋面
  fillRect(grid, 9, 9, 6, 4, L);
  fillRect(grid, 10, 8, 4, 2, L);

  // 鞋头
  fillRect(grid, 13, 11, 2, 2, L);

  // 鞋舌
  fillRect(grid, 10, 7, 3, 2, L);

  // 灰色条纹
  fillRect(grid, 10, 10, 3, 1, G);

  // 鞋带孔
  setPixel(grid, 11, 7, K);

  // 标志细节
  setPixel(grid, 6, 11, g);
  setPixel(grid, 13, 11, g);
}

/* ---------- 书（叠放） ---------- */
function drawBook(grid) {
  // 第一本书（左边，红色封面）
  fillRect(grid, 2, 7, 5, 7, R);      // 封面
  fillRect(grid, 2, 7, 5, 1, K);      // 上边缘
  fillRect(grid, 2, 13, 5, 1, K);     // 下边缘
  fillRect(grid, 7, 8, 1, 5, L);      // 书页边缘

  // 书名条纹
  fillRect(grid, 3, 9, 3, 1, Y);      // 金色条纹
  fillRect(grid, 3, 11, 2, 1, L);     // 白色标签

  // 书签
  fillRect(grid, 5, 6, 1, 2, Gr);     // 绿色书签带

  // 第二本书（右边，蓝色封面，叠放）
  fillRect(grid, 7, 5, 6, 7, B);      // 封面 (10=亮蓝)
  fillRect(grid, 7, 5, 6, 1, K);      // 上边缘
  fillRect(grid, 7, 11, 6, 1, K);     // 下边缘
  fillRect(grid, 13, 6, 1, 5, L);     // 书页边缘

  // 书名条纹
  fillRect(grid, 9, 7, 3, 1, Y);      // 金色条纹

  // 书签
  fillRect(grid, 11, 4, 1, 2, R);     // 红色书签带

  // 第三本书（最下面，绿色，半露）
  fillRect(grid, 3, 13, 4, 2, Gr);    // 仅露出顶部
  fillRect(grid, 3, 13, 4, 1, K);
}

/* ---------- 图标数据 ---------- */
const iconDrawers = {
  pingpong: drawPingpong,
  potato: drawPotato,
  sneakers: drawSneakers,
  book: drawBook,
};

const iconCache = new Map();

/**
 * 获取指定 ID 的图标网格数据
 * @param {string} id - 'pingpong' | 'potato' | 'sneakers' | 'book'
 * @returns {number[][]} 16×16 的颜色索引数组
 */
export function getIcon(id) {
  if (!iconCache.has(id)) {
    const drawer = iconDrawers[id];
    if (!drawer) {
      console.warn(`[iconSprites] Unknown icon: "${id}"`);
      return createGrid();
    }
    const grid = createGrid();
    drawer(grid);
    iconCache.set(id, grid);
  }
  return iconCache.get(id);
}

/**
 * 预生成所有图标
 */
export function preloadIcons() {
  Object.keys(iconDrawers).forEach(id => getIcon(id));
}
