# 部署指南 — Auria 复古RPG个人主页

## 构建生产版本

```bash
# 在项目根目录执行
npm run build
```

构建产物在 `dist/` 目录，为纯静态文件（HTML + CSS + JS）。

## 部署方案

### 方案 A：GitHub Pages（推荐）

1. **在 GitHub 上创建仓库**
   - 仓库名建议：`auria-rpg` 或 `Auria` 或 `<你的用户名>.github.io`

2. **初始化 Git 并推送**
   ```bash
   git init
   git add .
   git commit -m "🎮 Auria RPG 个人主页 v1.0"
   git remote add origin https://github.com/<用户名>/<仓库名>.git
   git push -u origin main
   ```

3. **配置 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 "GitHub Actions"
   - 创建 `.github/workflows/deploy.yml`：

   ```yaml
   name: Deploy to Pages
   on:
     push:
       branches: [main]
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

4. **配置 Vite 基础路径**
   修改 `vite.config.js`：
   ```javascript
   export default {
     base: '/<仓库名>/'  // 如果使用 <用户名>.github.io 则不需要
   }
   ```

5. **访问地址**
   `https://<用户名>.github.io/<仓库名>/`

### 方案 B：Vercel（更简单）

1. 安装 Vercel CLI 或直接使用网页端
   ```bash
   npm install -g vercel
   ```

2. 部署
   ```bash
   # 在项目根目录
   vercel
   # 按提示登录并部署，Vercel 自动识别 Vite 项目
   ```

3. **配置**（自动完成）
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **访问地址**
   `https://<项目名>-<随机串>.vercel.app`
   可在 Vercel 控制台绑定自定义域名

### 方案 C：自定义域名（可选）

如有自己的域名：
- GitHub Pages：在仓库 Settings → Pages 中填写自定义域名
- Vercel：在项目控制台 Domains 中添加

## 部署后检查

- [ ] 页面正常加载，无 404 错误
- [ ] 像素字体正确显示（Google Fonts 加载无跨域问题）
- [ ] Canvas 角色动画正常工作
- [ ] 语言切换功能正常
- [ ] 音效（首次交互后）正常播放
- [ ] 移动端访问布局正常
- [ ] 社交链接跳转正确
