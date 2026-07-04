# 开发步骤与里程碑 — Auria 复古RPG个人主页

## 开发原则
- **增量验证**：每个 Phase 完成后独立验证，不积攒问题
- **从小开始**：先做核心功能（静态布局 → 数据 → 角色渲染 → 交互），再做增强功能（音效 → 响应式）
- **数据驱动**：先定义数据结构，再实现视图

---

## Phase 0：项目脚手架与文档体系

**目标**：搭好项目架子，写好所有规范文档，再写一行业务代码。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 0.1 | 初始化 Vite 项目 | 根目录 | `npm run dev` 能启动 |
| 0.2 | 创建完整目录结构 | `src/`, `docs/`, `dev-journal/` | 目录存在 |
| 0.3 | 编写 CLAUDE.md | `CLAUDE.md` | 文件存在 |
| 0.4 | 编写 6 份文档 | `docs/01~06` | 文件存在 |
| 0.5 | 编写日志模板 & 今日日志 | `dev-journal/` | 文件存在 |
| 0.6 | 确认 npm install 完成 | `node_modules/` | 依赖安装成功 |

---

## Phase 1：HTML 骨架 + 全局样式

**目标**：页面静态布局可见，不涉及 JavaScript。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 1.1 | 重写 `index.html` | `index.html` | 语义化结构 |
| 1.2 | 编写全局 CSS | `src/styles/style.css` | 复古 RPG 主题色 |
| 1.3 | 实现网格布局 | `src/styles/style.css` | 左右分栏 |
| 1.4 | 引入像素字体 | `index.html` <link> | 字体加载成功 |
| 1.5 | 编写 HTML 占位内容 | `index.html` | 所有区域有内容 |
| ✔️ | **验证** | 浏览器 | 布局显示正确 |

---

## Phase 2：数据层

**目标**：所有内容数据与文本独立于视图。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 2.1 | 角色数据 | `src/data/character.js` | 数据结构完整 |
| 2.2 | 中文字符串 | `src/data/zh.js` | 覆盖所有 key |
| 2.3 | 英文字符串 | `src/data/en.js` | 覆盖所有 key |
| 2.4 | i18n 引擎 | `src/i18n.js` | t() / onChange() 正常 |
| ✔️ | **验证** | 浏览器 Console | `t('equip.paddle')` 返回正确文本 |

---

## Phase 3：像素美术数据

**目标**：角色和图标像素数据就绪。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 3.1 | 调色板 | `src/pixel-art/palette.js` | 16色 |
| 3.2 | 角色帧数据 | `src/pixel-art/characterSprite.js` | 4帧 × 48×64 |
| 3.3 | 装备图标数据 | `src/pixel-art/iconSprites.js` | 4个 × 16×16 |
| ✔️ | **验证** | Console | 数据结构可遍历 |

---

## Phase 4：角色渲染引擎

**目标**：Canvas 像素角色待机动画。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 4.1 | Canvas 初始化 + 缩放渲染 | `src/renderer/characterRenderer.js` | Canvas 显示角色 |
| 4.2 | 呼吸动画循环 | `src/renderer/characterRenderer.js` | 帧切换流畅 |
| 4.3 | 随机眨眼 | `src/renderer/characterRenderer.js` | 眨眼可见 |
| 4.4 | CharacterPanel 组件 | `src/components/CharacterPanel.js` | 左侧面板完整 |
| ✔️ | **验证** | 浏览器 | 角色在页面中动起来 |

---

## Phase 5：UI 组件

**目标**：所有交互组件功能完整。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 5.1 | Modal 弹窗组件 | `src/components/Modal.js` | 打开/关闭正常 |
| 5.2 | EquipmentPanel | `src/components/EquipmentPanel.js` | 4卡片 + 点击弹详情 |
| 5.3 | AchievementPanel | `src/components/AchievementPanel.js` | 2卡片 + 点击弹详情 |
| 5.4 | QuestPanel | `src/components/QuestPanel.js` | 5任务列表 |
| 5.5 | Header 组件 | `src/components/Header.js` | 等级/名字/语言切换 |
| ✔️ | **验证** | 浏览器 | 点击卡片弹窗正确 |

---

## Phase 6：音效系统

**目标**：8-bit BGM + 交互音效。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 6.1 | BGM 生成器 | `src/audio/bgm.js` | 旋律循环播放 |
| 6.2 | 交互音效 | `src/audio/bgm.js` | 点击/弹窗有音效 |
| 6.3 | 开关控制 | Header 组件 | 静音/取消静音 |
| ✔️ | **验证** | 浏览器 | BGM 和 SFX 正常工作 |

---

## Phase 7：Footer + 响应式

**目标**：完善底部和移动端。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 7.1 | Footer 组件 | `src/components/Footer.js` | 社交链接可点击 |
| 7.2 | 响应式 CSS | `src/styles/style.css` | 手机端堆叠布局 |
| ✔️ | **验证** | 浏览器 DevTools | 缩窄窗口布局正常 |

---

## Phase 8：集成联调

**目标**：所有模块串联，全功能可运行。

| # | 任务 | 路径 | 验证方式 |
|---|------|------|----------|
| 8.1 | `main.js` 串联 | `src/main.js` | 所有组件初始化 |
| 8.2 | 语言切换全量刷新 | `src/main.js` | 切换后所有文本更新 |
| 8.3 | 动画 + 音效 + 语言全流程测试 | 浏览器 | 集成验证 |
| 8.4 | 样式打磨 | `src/styles/` | 视觉细节完善 |

---

## Phase 9：构建 & 部署

**目标**：发布上线。

| # | 任务 | 验证方式 |
|---|------|----------|
| 9.1 | `npm run build` | 构建产物 dist/ 无报错 |
| 9.2 | GitHub Pages 或 Vercel 部署 | 线上可访问 |
| 9.3 | 更新 README.md | 项目说明 + 部署链接 |

---

## 最终验收清单

- [ ] `npm run dev` 正常启动
- [ ] 角色呼吸动画流畅，眨眼随机触发
- [ ] 点击装备卡片 → 物品详情弹窗
- [ ] 点击成就卡片 → 成就详情弹窗
- [ ] 中/英切换 → 所有文本同步更新
- [ ] BGM 循环播放，喇叭开关可控
- [ ] 交互音效响应正确
- [ ] 底部社交链接可点击跳转
- [ ] 手机尺寸下布局正常堆叠
- [ ] `npm run build` 无报错
