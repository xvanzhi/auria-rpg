/* ============================================================
   角色数据 — Auria
   ============================================================ */

const character = {
  name: 'Auria',
  level: 21,
  titleKey: 'header.title',

  stats: {
    hp: { current: 100, max: 100 },
    mp: { current: 45, max: 60 },
    exp: { current: 75, max: 100 }
  },

  equipment: [
    {
      id: 'pingpong-paddle',
      iconId: 'pingpong',
      nameKey: 'equip.paddle',
      descKey: 'equip.paddle.desc',
      type: 'equipment'
    },
    {
      id: 'potato',
      iconId: 'potato',
      nameKey: 'equip.potato',
      descKey: 'equip.potato.desc',
      type: 'equipment'
    },
    {
      id: 'sneakers',
      iconId: 'sneakers',
      nameKey: 'equip.sneakers',
      descKey: 'equip.sneakers.desc',
      type: 'equipment'
    },
    {
      id: 'book',
      iconId: 'book',
      nameKey: 'equip.book',
      descKey: 'equip.book.desc',
      type: 'equipment'
    }
  ],

  achievements: [
    {
      id: 'table-tennis-champion',
      icon: '🏆',
      titleKey: 'achieve.champion',
      descKey: 'achieve.champion.desc',
      type: 'achievement'
    },
    {
      id: 'volunteer-teaching',
      icon: '❄️',
      titleKey: 'achieve.volunteer',
      descKey: 'achieve.volunteer.desc',
      type: 'achievement'
    }
  ],

  quests: [
    { id: 'robot', icon: '🤖', titleKey: 'quest.robot', status: 'in-progress' },
    { id: 'health', icon: '💚', titleKey: 'quest.health', status: 'in-progress' },
    { id: 'fandom', icon: '📖', titleKey: 'quest.fandom', status: 'in-progress' },
    { id: 'hardware', icon: '🔧', titleKey: 'quest.hardware', status: 'in-progress' },
    { id: 'college', icon: '🌟', titleKey: 'quest.college', status: 'in-progress' }
  ]
};

export default character;
