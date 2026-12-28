const MOVIES = [
  {
    id: 1,
    title: "永不磨灭的番号",
    category: "战争",
    year: 2011,
    rating: "9.2",
    desc: "讲述了“李大本事”带领着被他忽悠来的战友们组成了一支没有正规建制番号的县大队，在敌占区浴血抗击日寇的悲壮的故事",
    episodes: [
{ num:1, url: "https://api.apinangua.com/api/xigua/5148876/index.m3u8" },
{ num:2, url: "https://api.apinangua.com/api/xigua/5148877/index.m3u8" },
{ num:3, url: "https://api.apinangua.com/api/xigua/5148878/index.m3u8" },
{ num:4, url: "https://api.apinangua.com/api/xigua/5148879/index.m3u8" },
{ num:5, url: "https://api.apinangua.com/api/xigua/5148880/index.m3u8" },
{ num:6, url: "https://api.apinangua.com/api/xigua/5148881/index.m3u8" },
{ num:7, url: "https://api.apinangua.com/api/xigua/5148882/index.m3u8" },
{ num:8, url: "https://api.apinangua.com/api/xigua/5148883/index.m3u8" },
{ num:9, url: "https://api.apinangua.com/api/xigua/5148884/index.m3u8" },
{ num:10, url: "https://api.apinangua.com/api/xigua/5148885/index.m3u8" },
{ num:11, url: "https://api.apinangua.com/api/xigua/5148886/index.m3u8" },
{ num:12, url: "https://api.apinangua.com/api/xigua/5148887/index.m3u8" },
{ num:13, url: "https://api.apinangua.com/api/xigua/5148888/index.m3u8" },
{ num:14, url: "https://api.apinangua.com/api/xigua/5148889/index.m3u8" },
{ num:15, url: "https://api.apinangua.com/api/xigua/5148890/index.m3u8" },
{ num:16, url: "https://api.apinangua.com/api/xigua/5148891/index.m3u8" },
{ num:17, url: "https://api.apinangua.com/api/xigua/5148892/index.m3u8" },
{ num:18, url: "https://api.apinangua.com/api/xigua/5148893/index.m3u8" },
{ num:19, url: "https://api.apinangua.com/api/xigua/5148894/index.m3u8" },
{ num:20, url: "https://api.apinangua.com/api/xigua/5148895/index.m3u8" },
{ num:21, url: "https://api.apinangua.com/api/xigua/5148896/index.m3u8" },
{ num:22, url: "https://api.apinangua.com/api/xigua/5148897/index.m3u8" },
{ num:23, url: "https://api.apinangua.com/api/xigua/5148898/index.m3u8" },
{ num:24, url: "https://api.apinangua.com/api/xigua/5148899/index.m3u8" },
{ num:25, url: "https://api.apinangua.com/api/xigua/5148900/index.m3u8" },
{ num:26, url: "https://api.apinangua.com/api/xigua/5148901/index.m3u8" },
{ num:27, url: "https://api.apinangua.com/api/xigua/5148902/index.m3u8" },
{ num:28, url: "https://api.apinangua.com/api/xigua/5148903/index.m3u8" },
{ num:29, url: "https://api.apinangua.com/api/xigua/5148904/index.m3u8" },
{ num:30, url: "https://api.apinangua.com/api/xigua/5148905/index.m3u8" },
{ num:31, url: "https://api.apinangua.com/api/xigua/5148906/index.m3u8" },
{ num:32, url: "https://api.apinangua.com/api/xigua/5148907/index.m3u8" },
{ num:33, url: "https://api.apinangua.com/api/xigua/5148908/index.m3u8" },
{ num:34, url: "https://api.apinangua.com/api/xigua/5148909/index.m3u8" }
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
    id:11,
  title: "青岛往事",
  category:"无",
  year:2015,
  rating:"9.2",
  desc: "故事始于1903年的山东潍县，王满仓、陈天佑、夏德发三名少年在青岛结为异姓兄弟，合力赢得第一桶金后合开商行“德佑聚”。三人从白手起家到因利益反目，最终重新联手抗日 ；剧情以平民视角辐射青岛印染、纺织、金融等行业，串联开埠、德占、日占与抗战等时代节点",
  episodes: [
{ num:1, url: "https://api.apinangua.com/api/xigua/5816701/index.m3u7" },
{ num:2, url: "https://api.apinangua.com/api/xigua/5816702/index.m3u8" },
{ num:3, url: "https://api.apinangua.com/api/xigua/5816703/index.m3u8" },
{ num:4, url: "https://api.apinangua.com/api/xigua/5816704/index.m3u8" },
{ num:5, url: "https://api.apinangua.com/api/xigua/5816705/index.m3u8" },
{ num:6, url: "https://api.apinangua.com/api/xigua/5816706/index.m3u8" },
{ num:7, url: "https://api.apinangua.com/api/xigua/5816707/index.m3u8" },
{ num:8, url: "https://api.apinangua.com/api/xigua/5816708/index.m3u8" },
{ num:9, url: "https://api.apinangua.com/api/xigua/5816709/index.m3u8" },
{ num:10, url: "https://api.apinangua.com/api/xigua/5816710/index.m3u8" },
{ num:11, url: "https://api.apinangua.com/api/xigua/5816711/index.m3u8" },
{ num:12, url: "https://api.apinangua.com/api/xigua/5816712/index.m3u8" },
{ num:13, url: "https://api.apinangua.com/api/xigua/5816713/index.m3u8" },
{ num:14, url: "https://api.apinangua.com/api/xigua/5816714/index.m3u8" },
{ num:15, url: "https://api.apinangua.com/api/xigua/5816715/index.m3u8" },
{ num:16, url: "https://api.apinangua.com/api/xigua/5816716/index.m3u8" },
{ num:17, url: "https://api.apinangua.com/api/xigua/5816717/index.m3u8" },
{ num:18, url: "https://api.apinangua.com/api/xigua/5816718/index.m3u8" },
{ num:19, url: "https://api.apinangua.com/api/xigua/5816719/index.m3u8" },
{ num:20, url: "https://api.apinangua.com/api/xigua/5816720/index.m3u8" },
{ num:21, url: "https://api.apinangua.com/api/xigua/5816721/index.m3u8" },
{ num:22, url: "https://api.apinangua.com/api/xigua/5816722/index.m3u8" },
{ num:23, url: "https://api.apinangua.com/api/xigua/5816723/index.m3u8" },
{ num:24, url: "https://api.apinangua.com/api/xigua/5816724/index.m3u8" },
{ num:25, url: "https://api.apinangua.com/api/xigua/5816725/index.m3u8" },
{ num:26, url: "https://api.apinangua.com/api/xigua/5816726/index.m3u8" },
{ num:27, url: "https://api.apinangua.com/api/xigua/5816727/index.m3u8" },
{ num:28, url: "https://api.apinangua.com/api/xigua/5816728/index.m3u8" },
{ num:29, url: "https://api.apinangua.com/api/xigua/5816729/index.m3u8" },
{ num:30, url: "https://api.apinangua.com/api/xigua/5816730/index.m3u8" },
{ num:31, url: "https://api.apinangua.com/api/xigua/5816731/index.m3u8" },
{ num:32, url: "https://api.apinangua.com/api/xigua/5816732/index.m3u8" },
{ num:33, url: "https://api.apinangua.com/api/xigua/5816733/index.m3u8" },
{ num:34, url: "https://api.apinangua.com/api/xigua/5816734/index.m3u8" },
{ num:35, url: "https://api.apinangua.com/api/xigua/5816735/index.m3u8" },
{ num:36, url: "https://api.apinangua.com/api/xigua/5816736/index.m3u8" },
{ num:37, url: "https://api.apinangua.com/api/xigua/5816737/index.m3u8" },
{ num:38, url: "https://api.apinangua.com/api/xigua/5816738/index.m3u8" },
{ num:39, url: "https://api.apinangua.com/api/xigua/5816739/index.m3u8" },
{ num:40, url: "https://api.apinangua.com/api/xigua/5816740/index.m3u8" }
    ]
  },
  {
  id:12,
  title: "岁月",
  category:"无",
  year:2007,
  rating:"9.2",
  desc: "该剧讲述了刚踏出校门的研究生梁致远在遭遇了工作与生活上一系列的困境和挣扎后，从一个有棱有角的知识分子蜕变成鹅卵石男人的故事",
  episodes: [
{ num:1, url: "https://api.apinangua.com/api/xigua/4643771/index.m3u8" },
{ num:2, url: "https://api.apinangua.com/api/xigua/4643772/index.m3u8" },
{ num:3, url: "https://api.apinangua.com/api/xigua/4643773/index.m3u8" },
{ num:4, url: "https://api.apinangua.com/api/xigua/4643774/index.m3u8" },
{ num:5, url: "https://api.apinangua.com/api/xigua/4643775/index.m3u8" },
{ num:6, url: "https://api.apinangua.com/api/xigua/4643776/index.m3u8" },
{ num:7, url: "https://api.apinangua.com/api/xigua/4643777/index.m3u8" },
{ num:8, url: "https://api.apinangua.com/api/xigua/4643778/index.m3u8" },
{ num:9, url: "https://api.apinangua.com/api/xigua/4643779/index.m3u8" },
{ num:10, url: "https://api.apinangua.com/api/xigua/4643780/index.m3u8" },
{ num:11, url: "https://api.apinangua.com/api/xigua/4643781/index.m3u8" },
{ num:12, url: "https://api.apinangua.com/api/xigua/4643782/index.m3u8" },
{ num:13, url: "https://api.apinangua.com/api/xigua/4643783/index.m3u8" },
{ num:14, url: "https://api.apinangua.com/api/xigua/4643784/index.m3u8" },
{ num:15, url: "https://api.apinangua.com/api/xigua/4643785/index.m3u8" },
{ num:16, url: "https://api.apinangua.com/api/xigua/4643786/index.m3u8" },
{ num:17, url: "https://api.apinangua.com/api/xigua/4643787/index.m3u8" },
{ num:18, url: "https://api.apinangua.com/api/xigua/4643788/index.m3u8" },
{ num:19, url: "https://api.apinangua.com/api/xigua/4643789/index.m3u8" },
{ num:20, url: "https://api.apinangua.com/api/xigua/4643790/index.m3u8" },
{ num:21, url: "https://api.apinangua.com/api/xigua/4643791/index.m3u8" },
{ num:22, url: "https://api.apinangua.com/api/xigua/4643792/index.m3u8" },
{ num:23, url: "https://api.apinangua.com/api/xigua/4643793/index.m3u8" }


    ]
  },


















































  {
    id: 1000,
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

