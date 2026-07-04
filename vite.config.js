import { defineConfig } from 'vite';

export default defineConfig({
  // 如果部署到 GitHub Pages 的子路径，修改这里
  // 例如: '/auria-rpg/' 或 '/'
  base: '/auria-rpg/',

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },

  server: {
    port: 5173,
    host: true,
  },
});
