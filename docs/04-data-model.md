# 数据模型定义 — Auria 复古RPG个人主页

## 1. 角色数据结构

```javascript
// src/data/character.js

const character = {
  name: 'Auria',
  level: 21,
  titleKey: 'explorer',        // 对应 i18n key
  stats: {
    hp: { current: 100, max: 100 },
    mp: { current: 45, max: 60 },
    exp: { current: 75, max: 100 }
  },
  equipment: [ /* 见 2.1 */ ],
  achievements: [ /* 见 2.2 */ ],
  quests: [ /* 见 2.3 */ ]
};
```

## 2. 子数据结构

### 2.1 装备 (equipment)

```javascript
{
  id: 'pingpong-paddle',       // 唯一 ID
  icon: 'pingpong',             // 图标 key，对应 iconSprites 中的 ID
  nameKey: 'equip.paddle',      // 名称的 i18n key
  descKey: 'equip.paddle.desc', // 描述的 i18n key
  type: 'equipment'             // 类型标识
}
```

装备列表：

| id | icon | nameKey | descKey |
|----|------|---------|---------|
| `pingpong-paddle` | `pingpong` | `equip.paddle` | `equip.paddle.desc` |
| `potato` | `potato` | `equip.potato` | `equip.potato.desc` |
| `sneakers` | `sneakers` | `equip.sneakers` | `equip.sneakers.desc` |
| `book` | `book` | `equip.book` | `equip.book.desc` |

### 2.2 成就 (achievements)

```javascript
{
  id: 'table-tennis-champion',  // 唯一 ID
  icon: '🏆',                   // 显示用 emoji
  titleKey: 'achieve.champion', // 标题 i18n key
  descKey: 'achieve.champion.desc' // 描述 i18n key
}
```

### 2.3 任务 (quests)

```javascript
{
  id: 'robot-algorithm',        // 唯一 ID
  icon: '🤖',                   // 显示用 emoji
  titleKey: 'quest.robot',      // 标题 i18n key
  status: 'in-progress'         // 'in-progress' | 'completed' | 'locked'
}
```

## 3. 国际化数据结构

```javascript
// src/data/zh.js
const zh = {
  // 页面标题
  siteTitle: 'Auria 的冒险手册',
  
  // Header
  header: {
    level: 'LV',
    title: '探索者',
    langSwitch: 'EN'
  },
  
  // 面板标题
  panel: {
    equipment: '装 备',
    achievements: '已解锁成就',
    quests: '可接任务'
  },
  
  // 装备
  equip: {
    paddle: '乒乓球拍',
    'paddle.desc': '从小学接触开始一直有着断断续续的缘分。\n虽然中间搁置过很长时间，但每次捡起来都还能感受到最初的快乐。也许这就是所谓的——\n「真正喜欢的东西，隔多久都不会生疏。」',
    potato: '土豆',
    'potato.desc': '标志着 Auria 第一次清楚地知道自己不喜欢吃什么。\n高中某天，面对一碗土豆，突然惊觉：我不喜欢土豆。\n并发现这个世界——是个土豆脑袋。',
    sneakers: '运动鞋',
    'sneakers.desc': '尝试过帆布鞋、小皮鞋、马丁靴……\n它们拍照确实比运动鞋好看。\n但只有运动鞋，能让 Auria 自在地走路、奔跑、跳跃。\n无法割舍的舒适。',
    book: '书',
    'book.desc': '书架上的书越堆越多，阅读习惯却渐行渐远。\n每次看到推荐书单都忍不住加购，安慰自己「总有一天会看的」。\n囤书癖，确诊。'
  },
  
  // 成就
  achieve: {
    champion: '校乒乓球比赛团体第一',
    'champion.desc': '和队友一起拿下的团体冠军。\n赛场上的汗水、呐喊、紧握的球拍——\n是青春里闪着光的一页。',
    volunteer: '义教冬令营',
    'volunteer.desc': '在某个冬天，去到了一个陌生的地方。\n遇见了一群孩子，站上了人生第一次讲台。\n教的或许不多，但收获的远比想象的多。'
  },
  
  // 任务
  quest: {
    robot: '探索机器人运动算法',
    health: '探索如何健康地过活',
    fandom: '探索如何平衡同人女生活和学习',
    hardware: '探索硬件相关知识',
    college: '探索不一样的大学生活'
  },
  
  // 装备详情弹窗标题
  modal: {
    equipmentTitle: '物品说明',
    achievementTitle: '成就详情',
    close: '关闭'
  },
  
  // 状态条标签
  stat: {
    hp: 'HP',
    mp: 'MP',
    exp: 'EXP'
  },
  
  // Footer
  footer: {
    madeWith: '用 ❤️ 制作',
    copyright: '© 2026 Auria'
  }
};
```

```javascript
// src/data/en.js — 同上结构，内容为英文翻译
```

```javascript
// src/i18n.js — 国际化引擎
// - 维护当前语言状态 ('zh' | 'en')
// - 提供 t(key) 函数：t('equip.paddle') → '乒乓球拍'
// - 支持订阅模式：onChange(callback)
// - 切换语言时通知所有订阅者
```

## 4. 像素精灵数据结构

### 4.1 角色精灵帧

```javascript
// src/pixel-art/characterSprite.js
// 每个帧定义为 2D 数组，值为调色板索引
const FRAMES = {
  idle: [
    // 48×64 的二维数组，每格是 palette 的颜色索引
    // 0 = 透明, 1 = 黑色, 2 = 肤色等
  ],
  breathe: [ /* 身体微升 1px 的变体 */ ],
  blink: [ /* 闭眼帧 */ ],
  shift: [ /* 重心转移 */ ]
};

// 帧时序配置
const FRAME_SEQUENCE = [
  { frame: 'idle', duration: 1500 },
  { frame: 'breathe', duration: 1500 },
  // 循环
];
```

### 4.2 装备图标

```javascript
// src/pixel-art/iconSprites.js
// 每个图标 16×16 像素，值为调色板索引
const ICONS = {
  pingpong: [ /* 16×16 拍子 */ ],
  potato: [ /* 16×16 土豆 */ ],
  sneakers: [ /* 16×16 鞋 */ ],
  book: [ /* 16×16 书 */ ]
};
```

### 4.3 调色板

```javascript
// src/pixel-art/palette.js
const PALETTE = [
  '#000000', // 0: 透明/黑
  '#ffffff', // 1: 白
  '#2d2d2d', // 2: 深灰
  '#8b8b8b', // 3: 中灰
  '#c8c8c8', // 4: 浅灰
  '#f4c8a0', // 5: 肤色
  '#d4a080', // 6: 肤色阴影
  '#1a1a2e', // 7: 黑发
  '#2a3a5c', // 8: 深蓝/工装
  '#4a6a9c', // 9: 中蓝
  '#8ab4f0', // 10: 亮蓝
  '#c9a959', // 11: 金色
  '#f0d060', // 12: 亮金
  '#8b5e3c', // 13: 棕色
  '#4ade80', // 14: 绿
  '#ef4444'  // 15: 红
];
```
