# 技术选型文档 — Auria 复古RPG个人主页

## 技术栈概览

| 层面 | 选择 | 版本 |
|------|------|------|
| 构建工具 | Vite | ^6.x |
| 语言 | Vanilla JavaScript | ES2020+ |
| 像素渲染 | Canvas API | — |
| 音效 | Web Audio API | — |
| 样式 | CSS3 Custom Properties | — |
| 字体 | Google Fonts | Press Start 2P + VT323 |
| 部署 | GitHub Pages / Vercel | — |
| 版本控制 | Git | — |

## 选择理由

### Vite
- **极速冷启动**：无需打包即可开发，HMR 反应迅速
- **零配置起步**：vanilla 模板开箱即用
- **构建优化**：生产构建自动代码分割、压缩
- **初学者友好**：配置简单，文档完善

### Vanilla JavaScript（无框架）
- **零学习成本**：不需要学习 React/Vue 等框架
- **轻量无依赖**：不引入额外运行时
- **完全控制**：DOM 操作、Canvas 渲染不受框架约束
- **易于理解**：代码结构直白，方便未来修改

### Canvas API
- **像素级控制**：精确绘制每个像素的颜色
- **nearest-neighbor 缩放**：保持像素画的锐利边缘，无模糊
- **requestAnimationFrame 驱动**：平滑动画，性能优秀
- **无需外部资源**：像素数据在 JS 中定义，不依赖图片文件

### Web Audio API
- **浏览器原生合成**：无需加载外部音频文件
- **零网络依赖**：音效在客户端即时生成
- **轻量**：几 KB 代码即可生成 8-bit 风格音乐
- **可控性高**：音量、音调、播放时机完全可编程

## 未选方案说明

| 方案 | 未选择理由 |
|------|-----------|
| React / Vue | 本项目页面结构简单，无需框架；框架增加学习成本和构建复杂度 |
| PixiJS / Phaser | 游戏引擎过重；只需要单角色的简单动画，Canvas API 足够 |
| 预渲染精灵图 PNG | 需要外部绘图工具；JS 定义像素数据更灵活，易于修改和维护 |
| 音频文件 (mp3/ogg) | 增加加载体积；Web Audio API 合成更轻量，且无版权问题 |
| Tailwind CSS | 与复古RPG风格不匹配；自定义 CSS 更灵活地控制像素风格 |

## 开发依赖

```json
{
  "devDependencies": {
    "vite": "^6.x"
  }
}
```

无运行时依赖。
