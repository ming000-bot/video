// 影视数据：直接在这里增删影片和集数
// 每一集格式：
// { num: 5, url: "https://v.lfthirtyto.com/202609/mixed.m3u8" }
const MOVIES = [
  {
    id: 1,
    title: "星河回响",
    category: "科幻 / 悬疑",
    year: 2026,
    rating: "9.2",
    desc: "一段跨越星河的神秘信号，揭开了消失文明留下的最后秘密。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" },
      { num: 3, url: "https://example.com/03.m3u8" }
    ]
  },
  {
    id: 2,
    title: "云海仙途",
    category: "古装 / 仙侠",
    year: 2026,
    rating: "8.9",
    desc: "少年踏云海、入仙门，在一场场试炼中寻找自己的道。",
    episodes: [
      { num: 5, url: "https://v.lfthirtyto.com/202609/mixed.m3u8" },
      { num: 6, url: "https://v.lfthirtyto.com/202610/mixed.m3u8" }
    ]
  },
  {
    id: 3,
    title: "暗夜追光",
    category: "动作 / 犯罪",
    year: 2026,
    rating: "8.7",
    desc: "城市陷入黑暗，追光者在危险与真相之间寻找唯一出口。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  },
  {
    id: 4,
    title: "长风万里",
    category: "古装 / 权谋",
    year: 2026,
    rating: "9.0",
    desc: "长风起，棋局开。一纸密令牵动朝堂与江湖的命运。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  },
  {
    id: 5,
    title: "时空驿站",
    category: "奇幻 / 冒险",
    year: 2026,
    rating: "8.5",
    desc: "一座停留在时间缝隙中的驿站，接待来自不同年代的旅人。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  },
  {
    id: 6,
    title: "九州风云",
    category: "武侠 / 历史",
    year: 2026,
    rating: "8.8",
    desc: "九州大地风云再起，英雄人物在乱世中写下自己的传奇。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  },
  {
    id: 7,
    title: "霓虹之城",
    category: "赛博 / 剧情",
    year: 2026,
    rating: "8.6",
    desc: "霓虹照亮钢铁森林，记忆与现实的边界逐渐模糊。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  },
  {
    id: 8,
    title: "山海奇遇",
    category: "玄幻 / 动画",
    year: 2026,
    rating: "9.1",
    desc: "跨越山海的少年，在古老传说中遇见新的伙伴与强敌。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  },
  {
    id: 9,
    title: "迷雾档案",
    category: "悬疑 / 推理",
    year: 2026,
    rating: "8.9",
    desc: "每一份旧档案背后，都藏着一个被刻意掩埋的答案。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  },
  {
  id: 10,
  title: "寇老西儿",
  category: "无",
  year: 1997,
  rating: "9.2",
  desc: "该剧讲述了北宋太宗年间，杨继业率领宋军与辽军激战，因兵力不足而战败，杨继业自杀身亡。杨延昭指责潘仁美故意阻挠援兵并陷害杨家，由于案件涉及皇室和政治阴谋，审理过程充满风险和挑战。寇准因审理此案而被牵扯进高层政治斗争的故事。",
  episodes: [
{ num:1, url: "https://vip.ffzy-play1.com/20221224/40437_9023c7e1/index.m3u8" },
{ num:2, url: "https://vip.ffzy-play1.com/20221224/40436_ad53252d/index.m3u8" },
{ num:3, url: "https://vip.ffzy-play1.com/20221224/40438_e7d9228a/index.m3u8" },
{ num:4, url: "https://vip.ffzy-play1.com/20221224/40439_f01964fb/index.m3u8" },
{ num:5, url: "https://vip.ffzy-play1.com/20221224/40440_d3b96dcd/index.m3u8" },
{ num:6, url: "https://vip.ffzy-play1.com/20221224/40441_e3e05ab4/index.m3u8" },
{ num:7, url: "https://vip.ffzy-play1.com/20221224/40445_8aa5a43d/index.m3u8" },
{ num:8, url: "https://vip.ffzy-play1.com/20221224/40442_04a0a1ac/index.m3u8" },
{ num:9, url: "https://vip.ffzy-play1.com/20221224/40444_49bb313a/index.m3u8" },
{ num:10, url: "https://vip.ffzy-play1.com/20221224/40443_52c90db4/index.m3u8" },
{ num:11, url: "https://vip.ffzy-play1.com/20221224/40446_c4679e27/index.m3u8" },
{ num:12, url: "https://vip.ffzy-play1.com/20221224/40447_be22e71e/index.m3u8" },
{ num:13, url: "https://vip.ffzy-play1.com/20221224/40449_13b6b57e/index.m3u8" },
{ num:14, url: "https://vip.ffzy-play1.com/20221224/40450_cfe53f42/index.m3u8" },
{ num:15, url: "https://vip.ffzy-play1.com/20221224/40448_4473d927/index.m3u8" },
{ num:16, url: "https://vip.ffzy-play1.com/20221224/40451_6337ccac/index.m3u8" },
{ num:17, url: "https://vip.ffzy-play1.com/20221224/40452_391836d1/index.m3u8" },
{ num:18, url: "https://vip.ffzy-play1.com/20221224/40454_97f85163/index.m3u8" },
{ num:19, url: "https://vip.ffzy-play1.com/20221224/40455_3863b7b6/index.m3u8" },
{ num:20, url: "https://vip.ffzy-play1.com/20221224/40458_845c13f9/index.m3u8" }

    ]
  },
  {
    id: 11,
    title: "龙鳞秘境",
    category: "奇幻 / 探险",
    year: 2026,
    rating: "8.7",
    desc: "古老秘境再次开启，龙鳞的光芒指引着未知的旅程。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  },
  {
    id: 12,
    title: "苍穹之约",
    category: "仙侠 / 爱情",
    year: 2026,
    rating: "9.0",
    desc: "一场跨越苍穹的约定，在仙门纷争中缓缓展开。",
    episodes: [
      { num: 1, url: "https://example.com/01.m3u8" },
      { num: 2, url: "https://example.com/02.m3u8" }
    ]
  }
];

