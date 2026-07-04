# Auria RPG 个人主页 — 工作指引

## 项目概述
星露谷风格的复古RPG个人主页，展示 Auria 的个人装备、成就与任务。

## 文档索引

| 文档 | 路径 | 说明 |
|------|------|------|
| 需求文档 | `docs/01-requirements.md` | 完整需求整理与功能清单 |
| 技术选型 | `docs/02-tech-stack.md` | 技术栈选择理由 |
| 设计规范 | `docs/03-design-spec.md` | 颜色、字体、像素风格、布局 |
| 数据模型 | `docs/04-data-model.md` | 角色/装备/成就/任务结构定义 |
| 开发步骤 | `docs/05-dev-steps.md` | 9个开发阶段详细计划 |
| 部署指南 | `docs/06-deployment-guide.md` | 构建与部署步骤 |

## 开发日志
日志文件位于 `dev-journal/` 目录，按日期命名 `YYYY-MM-DD.md`。
每日开发前先读最新日志，开发后记录完成事项与待办。

## 技术约束
- 构建工具：Vite（Vanilla JS 模板）
- 语言：Vanilla JavaScript（无框架）
- 像素渲染：Canvas API（nearest-neighbor 缩放，禁止抗锯齿）
- 音效：Web Audio API（浏览器端合成，无外部音频文件）
- 样式：CSS3 自定义属性（无 CSS 框架）
- 字体：Press Start 2P（标题）+ VT323（正文），来自 Google Fonts

## 开发工作流
1. 读取 `docs/05-dev-steps.md` 确认当前阶段
2. 读取 `dev-journal/` 最新日志了解进展
3. 按阶段任务列表逐个完成
4. 每个任务完成后记录到当日日志
5. 每个阶段完成后做验证测试

## 项目结构
```
auria-rpg/
├── CLAUDE.md              # 本文件
├── docs/                  # 项目文档
├── dev-journal/           # 开发日志
├── src/
│   ├── main.js            # 入口
│   ├── styles/            # CSS 样式
│   ├── data/              # 数据模型 & 字符串表
│   ├── components/        # UI 组件
│   ├── pixel-art/         # 像素精灵数据
│   ├── renderer/          # Canvas 渲染引擎
│   └── audio/             # 音效系统
├── index.html             # 主页面
├── package.json
├── vite.config.js
└── public/                # 静态资源
```
