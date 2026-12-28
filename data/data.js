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
    title: "电影大全",
    category: "大全",
    year: 2026,
    rating: "8.9",
    desc: "电影集合。",
    episodes: [
{ num:"少林寺1982", url: "https://vip.lz-cdn7.com/20230124/13737_03bd1d60/2000k/hls/mixed.m3u8" },
{ num:"龙在天涯1989", url: "https://svip.ryplay15.com/20250618/6004_0745cc85/index.m3u8" },
{ num:"黄飞鸿之壮志凌云1991", url: "https://play.subokk.com/play/hls/BeXvnWby/index.m3u8" },
{ num:"黄飞鸿之二男儿当自强1992", url: "https://vip.lz-cdn1.com/20220522/6414_1186676f/1200k/hls/mixed.m3u8" },
{ num:"黄飞鸿之龙行天下1992", url: "https://vip.lz-cdn1.com/20220524/6546_4f8dc463/1200k/hls/mixed.m3u8" },
{ num:"笑傲江湖 Ⅱ：东方不败1992", url: "https://vip.lz-cdn2.com/20220407/2587_751602ef/1200k/hls/mixed.m3u8" },
{ num:"黄飞鸿之三狮王争霸1993", url: "https://vip.lz-cdn2.com/20220407/2532_f215264b/1200k/hls/mixed.m3u8" },
{ num:"方世玉1993", url: "https://vip.lz-cdn2.com/20220408/2653_1a216a6b/1200k/hls/mixed.m3u8" },
{ num:"方世玉续集：谁与争锋1993", url: "https://vip.lz-cdn2.com/20220504/5456_0f78144a/1200k/hls/mixed.m3u8" },
{ num:"太极张三丰1993", url: "https://vip.lz-cdn2.com/20220525/7591_59345f29/1200k/hls/mixed.m3u8" },
{ num:"黄飞鸿之铁鸡斗蜈蚣1993", url: "https://vip.ffzy-play6.com/20221112/6386_1c2673b1/3000k/hls/mixed.m3u8" },
{ num:"倚天屠龙记之魔教教主1993", url: "https://vip.ffzy-online1.com/20230622/41615_05003dd5/2000k/hls/mixed.m3u8" },
{ num:"新少林五祖1994", url: "https://vip.lz-cdn8.com/20220816/21838_f34d9204/1000k/hls/mixed.m3u8" },
{ num:"精武英雄1994", url: "https://vip.ffzy-play6.com/20221206/10069_97170c3f/3000k/hls/mixed.m3u8" },
{ num:"中南海保镖1994", url: "https://vip.lz-cdn.com/20220812/28151_39b3f6bc/1000k/hls/mixed.m3u8" },
{ num:"给爸爸的信1995", url: "https://vip.lz-cdn2.com/20220408/2656_23a87296/1200k/hls/mixed.m3u8" },
{ num:"鼠胆龙威1995", url: "https://vip.lz-cdn2.com/20220407/2566_0a140817/1200k/hls/mixed.m3u8" },
{ num:"冒险王1996", url: "https://vip.lz-cdn2.com/20220407/2551_d6567f1b/1200k/hls/mixed.m3u8" },
{ num:"黄飞鸿之西域雄狮1997", url: "https://vip.lz-cdn2.com/20220407/2533_8885925c/1200k/hls/mixed.m3u8" },
{ num:"龙之吻2001", url: "https://vip.lz-cdn2.com/20220528/7887_818432df/1200k/hls/mixed.m3u8" },
{ num:"宇宙追缉令2001", url: "https://vip.lz-cdn7.com/20230124/13727_fe289ca0/2000k/hls/mixed.m3u8" },
{ num:"狼犬丹尼2005", url: "https://vip.lz-cdn1.com/20220529/6901_8d40c090/1200k/hls/mixed.m3u8" },
{ num:"霍元甲2006", url: "https://vip.lz-cdn2.com/20220417/3647_01492be4/1200k/hls/mixed.m3u8" },
{ num:"游侠2007", url: "https://vip.lz-cdn2.com/20220525/7651_7129595f/1200k/hls/mixed.m3u8" },
{ num:"木乃伊 3：龙帝之墓2008", url: "https://vip.lz-cdn2.com/20220330/1265_aa4caa02/1800k/hls/mixed.m3u8" },
{ num:"功夫之王2008", url: "https://vip.lz-cdn2.com/20220328/870_2e271dfb/1200k/hls/mixed.m3u8" },
{ num:"英雄2002", url: "https://vip.ffzy-play7.com/20221227/9993_9681b67b/2000k/hls/mixed.m3u8" },
{ num:"投名状2007", url: "https://vip.lz-cdn2.com/20220417/3652_d8c82e95/1200k/hls/mixed.m3u8" },
{ num:"建国大业2009", url: "https://vip.lz-cdn2.com/20220417/3654_22f55507/1200k/hls/mixed.m3u8" },
{ num:"海洋天堂2010", url: "https://vip.lz-cdn1.com/20220418/2395_2b2b1eec/1200k/hls/mixed.m3u8" },
{ num:"敢死队2010", url: "https://vip.lz-cdn1.com/20220524/6591_aef292b0/1200k/hls/mixed.m3u8" },
{ num:"白蛇传说2011", url: "https://vip.lz-cdn10.com/20220912/2453_7aa620cd/1200k/hls/mixed.m3u8" },
{ num:"龙门飞甲2011", url: "https://vip.lz-cdn1.com/20220405/1106_dd2b100a/1200k/hls/mixed.m3u8" },
{ num:"不二神探2013", url: "https://vip.lz-cdn1.com/20220420/2649_ed9f16de/1200k/hls/mixed.m3u8" }
    ]
  },
  {
  id:3,
  title: "超级飞侠",
  category:"无",
  year:3000,
  rating:"9.2",
  desc: "该动画以飞机机器人乐迪为主角，讲述其与“超级飞侠”团队环游世界运送包裹并帮助儿童解决问题的故事，通过电能升级、合体技能等模式展现团队协作与创新思维",
  episodes: [
{ num:"飞侠15季01", url: "https://api.apinangua.com/api/xigua/13395152/index.m3u8" },
{ num:"飞侠15季02", url: "https://api.apinangua.com/api/xigua/13395153/index.m3u8" },
{ num:"飞侠15季03", url: "https://api.apinangua.com/api/xigua/13395154/index.m3u8" },
{ num:"飞侠15季04", url: "https://api.apinangua.com/api/xigua/13395155/index.m3u8" },
{ num:"飞侠15季05", url: "https://api.apinangua.com/api/xigua/13395156/index.m3u8" },
{ num:"飞侠15季06", url: "https://api.apinangua.com/api/xigua/13395157/index.m3u8" },
{ num:"飞侠15季07", url: "https://api.apinangua.com/api/xigua/13395158/index.m3u8" },
{ num:"飞侠15季08", url: "https://api.apinangua.com/api/xigua/13395159/index.m3u8" },
{ num:"飞侠15季09", url: "https://api.apinangua.com/api/xigua/13395160/index.m3u8" },
{ num:"飞侠15季10", url: "https://api.apinangua.com/api/xigua/13395161/index.m3u8" },
{ num:"飞侠15季11", url: "https://api.apinangua.com/api/xigua/13395162/index.m3u8" },
{ num:"飞侠15季12", url: "https://api.apinangua.com/api/xigua/13395163/index.m3u8" },
{ num:"飞侠15季13", url: "https://api.apinangua.com/api/xigua/13395164/index.m3u8" },
{ num:"飞侠15季14", url: "https://api.apinangua.com/api/xigua/13395165/index.m3u8" },
{ num:"飞侠15季15", url: "https://api.apinangua.com/api/xigua/13395166/index.m3u8" },
{ num:"飞侠15季16", url: "https://api.apinangua.com/api/xigua/13395167/index.m3u8" },
{ num:"飞侠15季17", url: "https://api.apinangua.com/api/xigua/13395168/index.m3u8" },
{ num:"飞侠15季18", url: "https://api.apinangua.com/api/xigua/13395169/index.m3u8" },
{ num:"飞侠15季19", url: "https://api.apinangua.com/api/xigua/13395170/index.m3u8" },
{ num:"飞侠15季20", url: "https://api.apinangua.com/api/xigua/13395171/index.m3u8" },
{ num:"飞侠16季01", url: "https://api.apinangua.com/api/xigua/13395132/index.m3u8" },
{ num:"飞侠16季02", url: "https://api.apinangua.com/api/xigua/13395133/index.m3u8" },
{ num:"飞侠16季03", url: "https://api.apinangua.com/api/xigua/13395134/index.m3u8" },
{ num:"飞侠16季04", url: "https://api.apinangua.com/api/xigua/13395135/index.m3u8" },
{ num:"飞侠16季05", url: "https://api.apinangua.com/api/xigua/13395136/index.m3u8" },
{ num:"飞侠16季06", url: "https://api.apinangua.com/api/xigua/13395137/index.m3u8" },
{ num:"飞侠16季07", url: "https://api.apinangua.com/api/xigua/13395138/index.m3u8" },
{ num:"飞侠16季08", url: "https://api.apinangua.com/api/xigua/13395139/index.m3u8" },
{ num:"飞侠16季09", url: "https://api.apinangua.com/api/xigua/13395140/index.m3u8" },
{ num:"飞侠16季10", url: "https://api.apinangua.com/api/xigua/13395141/index.m3u8" },
{ num:"飞侠16季11", url: "https://api.apinangua.com/api/xigua/13395142/index.m3u8" },
{ num:"飞侠16季12", url: "https://api.apinangua.com/api/xigua/13395143/index.m3u8" },
{ num:"飞侠16季13", url: "https://api.apinangua.com/api/xigua/13395144/index.m3u8" },
{ num:"飞侠16季14", url: "https://api.apinangua.com/api/xigua/13395145/index.m3u8" },
{ num:"飞侠16季15", url: "https://api.apinangua.com/api/xigua/13395146/index.m3u8" },
{ num:"飞侠16季16", url: "https://api.apinangua.com/api/xigua/13395147/index.m3u8" },
{ num:"飞侠16季17", url: "https://api.apinangua.com/api/xigua/13395148/index.m3u8" },
{ num:"飞侠16季18", url: "https://api.apinangua.com/api/xigua/13395149/index.m3u8" },
{ num:"飞侠16季19", url: "https://api.apinangua.com/api/xigua/13395150/index.m3u8" },
{ num:"飞侠16季20", url: "https://api.apinangua.com/api/xigua/13395151/index.m3u8" }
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
  category: "古装",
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
{ num:23, url: "https://api.apinangua.com/api/xigua/4643793/index.m3u8" },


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

