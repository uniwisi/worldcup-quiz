export const questions = [
  {
    id: 1,
    text: '看比赛时，你通常是什么状态？',
    options: [
      { text: '全程尖叫，情绪跟着比分过山车', scores: { samba: 3, latin: 2 } },
      { text: '冷静分析战术，像教练一样点评', scores: { tank: 3, nordic: 2 } },
      { text: '默默祈祷，手心出汗不敢看', scores: { lion: 2, samurai: 2 } },
      { text: '享受氛围，啤酒零食比比分重要', scores: { latin: 3, samba: 1 } },
    ],
  },
  {
    id: 2,
    text: '你更欣赏哪种足球风格？',
    options: [
      { text: '华丽过人、创意无限的进攻艺术', scores: { samba: 3, matador: 2 } },
      { text: '精密配合、滴水不漏的团队足球', scores: { tank: 2, matador: 3 } },
      { text: '球星一己之力改变比赛', scores: { swordsman: 3, rooster: 2 } },
      { text: '顽强防守、反击致命的黑马打法', scores: { samurai: 3, african: 2 } },
    ],
  },
  {
    id: 3,
    text: '如果你的球队落后，你会？',
    options: [
      { text: '坚信奇迹会发生，永不放弃', scores: { lion: 3, samba: 2 } },
      { text: '开始计算净胜球和出线形势', scores: { tank: 3, nordic: 2 } },
      { text: '怪裁判、怪运气、怪教练', scores: { swordsman: 2, rooster: 1 } },
      { text: '关掉电视，等集锦出来再看', scores: { nordic: 2, samurai: 1 } },
    ],
  },
  {
    id: 4,
    text: '世界杯对你意味着什么？',
    options: [
      { text: '四年一次的全民狂欢派对', scores: { latin: 3, samba: 2 } },
      { text: '检验足球哲学与实力的终极舞台', scores: { tank: 2, matador: 2 } },
      { text: '追逐偶像、见证传奇的时刻', scores: { swordsman: 3, rooster: 2 } },
      { text: '支持主队、为国呐喊的荣誉之战', scores: { samurai: 3, lion: 2 } },
    ],
  },
  {
    id: 5,
    text: '你理想中的周末是？',
    options: [
      { text: '和朋友们在酒吧看球呐喊', scores: { latin: 2, samba: 2, lion: 1 } },
      { text: '独自研究比赛录像和数据', scores: { tank: 3, nordic: 2 } },
      { text: '去球场踢球，模仿偶像动作', scores: { swordsman: 2, samba: 2 } },
      { text: '睡到自然醒，有球赛就看没有就刷手机', scores: { nordic: 2, samurai: 1 } },
    ],
  },
  {
    id: 6,
    text: '你觉得自己身上最突出的特质是？',
    options: [
      { text: '热情奔放，感染力十足', scores: { samba: 3, latin: 2 } },
      { text: '理性冷静，做事有条理', scores: { tank: 3, nordic: 2 } },
      { text: '浪漫细腻，追求美感', scores: { rooster: 3, matador: 2 } },
      { text: '坚韧执着，闷声干大事', scores: { samurai: 3, african: 2 } },
    ],
  },
  {
    id: 7,
    text: '点球大战时，你的心脏能承受吗？',
    options: [
      { text: '不能！这种折磨太残忍了', scores: { lion: 3, swordsman: 2 } },
      { text: '可以，点球就是心理战的极致', scores: { tank: 2, nordic: 3 } },
      { text: '无所谓，反正我支持的队从来不进点球', scores: { lion: 2, nordic: 1 } },
      { text: '点球？我早就换台了', scores: { nordic: 2, samurai: 1 } },
    ],
  },
]

export const personalities = {
  samba: {
    id: 'samba',
    name: '桑巴艺术家',
    team: '巴西',
    emoji: '🇧🇷',
    color: '#00C853',
    colorLight: '#FFDF00',
    mbti: 'ENFP',
    gradient: 'linear-gradient(135deg, #009C3B 0%, #FFDF00 50%, #002776 100%)',
    tagline: '足球是跳舞，球场是舞台',
    description: '你天生热爱美丽足球，信奉"快乐足球"哲学。在你眼里，一场精彩的比赛胜过一场沉闷的胜利。你欣赏内马尔的灵动、罗纳尔迪尼奥的笑容，认为足球首先应该是艺术。',
    traits: ['创造力爆棚', '乐观热情', '追求华丽', '享受过程'],
    matchTeams: ['巴西', '法国', '荷兰'],
    shareText: '我的球迷DNA是「桑巴艺术家」🇧🇷 足球是跳舞，球场是舞台！',
  },
  tank: {
    id: 'tank',
    name: '铁血战车',
    team: '德国',
    emoji: '🇩🇪',
    color: '#DD0000',
    colorLight: '#FFCE00',
    mbti: 'ISTJ',
    gradient: 'linear-gradient(135deg, #000000 0%, #DD0000 50%, #FFCE00 100%)',
    tagline: '纪律铸就冠军，效率就是美学',
    description: '你是典型的理性派球迷，欣赏战术纪律和团队执行力。你相信"足球是圆的，但战术是科学的"。德国队的稳健、比利时的黄金一代，都是你的精神图腾。',
    traits: ['逻辑缜密', '重视团队', '稳中求胜', '战术控'],
    matchTeams: ['德国', '比利时', '瑞士'],
    shareText: '我的球迷DNA是「铁血战车」🇩🇪 纪律铸就冠军，效率就是美学！',
  },
  swordsman: {
    id: 'swordsman',
    name: '蓝白剑客',
    team: '阿根廷',
    emoji: '🇦🇷',
    color: '#74ACDF',
    colorLight: '#FFFFFF',
    mbti: 'INFP',
    gradient: 'linear-gradient(135deg, #74ACDF 0%, #FFFFFF 50%, #74ACDF 100%)',
    tagline: '一人一剑，改写命运',
    description: '你深信巨星可以改变一切。梅西的魔法、马拉多纳的传奇，在你心中永存。你享受足球的戏剧性——绝杀、逆转、泪水，这些瞬间才是世界杯的灵魂。',
    traits: ['浪漫主义', '崇拜偶像', '情感丰富', '相信奇迹'],
    matchTeams: ['阿根廷', '葡萄牙', '克罗地亚'],
    shareText: '我的球迷DNA是「蓝白剑客」🇦🇷 一人一剑，改写命运！',
  },
  matador: {
    id: 'matador',
    name: '斗牛士之魂',
    team: '西班牙',
    emoji: '🇪🇸',
    color: '#C60B1E',
    colorLight: '#FFC400',
    mbti: 'INFJ',
    gradient: 'linear-gradient(135deg, #C60B1E 0%, #FFC400 100%)',
    tagline: '控球即控球，传球即艺术',
    description: '你是传控足球的信徒，欣赏"tiki-taka"的韵律美。在你看来，把球控在脚下就是一种统治力。西班牙的黄金一代、曼城的传控哲学，都让你心驰神往。',
    traits: ['追求完美', '耐心细腻', '技术流', '优雅控场'],
    matchTeams: ['西班牙', '意大利', '英格兰'],
    shareText: '我的球迷DNA是「斗牛士之魂」🇪🇸 控球即艺术，传球即美学！',
  },
  rooster: {
    id: 'rooster',
    name: '高卢雄鸡',
    team: '法国',
    emoji: '🇫🇷',
    color: '#3D5AFE',
    colorLight: '#ED2939',
    mbti: 'ENTJ',
    gradient: 'linear-gradient(135deg, #002395 0%, #FFFFFF 50%, #ED2939 100%)',
    tagline: '天赋与多元，碰撞出最强火花',
    description: '你欣赏多元文化融合的力量，相信天赋可以战胜一切。法国队的群星闪耀、非洲移民后裔的崛起，在你看来正是现代足球最美的缩影。',
    traits: ['崇尚天赋', '开放包容', '星味十足', '潮流先锋'],
    matchTeams: ['法国', '巴西', '葡萄牙'],
    shareText: '我的球迷DNA是「高卢雄鸡」🇫🇷 天赋与多元，碰撞最强火花！',
  },
  samurai: {
    id: 'samurai',
    name: '东亚武士',
    team: '日本',
    emoji: '🇯🇵',
    color: '#BC002D',
    colorLight: '#F5F5F5',
    mbti: 'ISTP',
    gradient: 'linear-gradient(135deg, #FFFFFF 0%, #BC002D 100%)',
    tagline: '以弱胜强，精密执行创造奇迹',
    description: '你相信努力和战术可以弥补天赋差距。日本队的团队跑位、韩国队的顽强斗志，是你心中的榜样。你欣赏"匠人精神"在足球上的体现。',
    traits: ['勤奋刻苦', '团队至上', '善于学习', '逆境爆发'],
    matchTeams: ['日本', '韩国', '摩洛哥'],
    shareText: '我的球迷DNA是「东亚武士」🇯🇵 以弱胜强，精密执行创造奇迹！',
  },
  lion: {
    id: 'lion',
    name: '三狮之心',
    team: '英格兰',
    emoji: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    color: '#CF081F',
    colorLight: '#FFFFFF',
    mbti: 'ESFJ',
    gradient: 'linear-gradient(135deg, #FFFFFF 0%, #CF081F 100%)',
    tagline: '足球回家，每次都是新的希望',
    description: '你是典型的"情怀型"球迷，容易被故事打动。"It\'s coming home"不只是口号，而是一种信仰。你经历过太多期待与失落，但明年世界杯，你依然会相信。',
    traits: ['情怀深厚', '乐观坚韧', '幽默自嘲', '永不言弃'],
    matchTeams: ['英格兰', '威尔士', '美国'],
    shareText: '我的球迷DNA是「三狮之心」🏴󠁧󠁢󠁥󠁮󠁧󠁿 足球回家，每次都是新的希望！',
  },
  african: {
    id: 'african',
    name: '非洲雄狮',
    team: '塞内加尔',
    emoji: '🇸🇳',
    color: '#00853F',
    colorLight: '#FDEF42',
    mbti: 'ESTP',
    gradient: 'linear-gradient(135deg, #00853F 0%, #FDEF42 50%, #E31B23 100%)',
    tagline: '力量与节奏，原始的生命力',
    description: '你被非洲足球的原始力量所吸引——速度、力量、即兴的创造力。你喜欢看冷门球队掀翻豪门，相信足球场上没有绝对的强者。',
    traits: ['充满力量', '热爱冷门', '节奏感强', '自由奔放'],
    matchTeams: ['塞内加尔', '尼日利亚', '摩洛哥'],
    shareText: '我的球迷DNA是「非洲雄狮」🇸🇳 力量与节奏，原始的生命力！',
  },
  latin: {
    id: 'latin',
    name: '拉丁派对王',
    team: '墨西哥',
    emoji: '🇲🇽',
    color: '#006847',
    colorLight: '#CE1126',
    mbti: 'ESFP',
    gradient: 'linear-gradient(135deg, #006847 0%, #FFFFFF 50%, #CE1126 100%)',
    tagline: '足球就是节日，不嗨不算数',
    description: '对你而言，世界杯首先是全球最大的派对。你热爱球场内的歌声、墨西哥波浪、各种搞怪庆祝动作。比分重要，但快乐更重要！',
    traits: ['派对达人', '乐观开朗', '社交高手', '享受当下'],
    matchTeams: ['墨西哥', '哥伦比亚', '乌拉圭'],
    shareText: '我的球迷DNA是「拉丁派对王」🇲🇽 足球就是节日，不嗨不算数！',
  },
  nordic: {
    id: 'nordic',
    name: '北欧冰人',
    team: '丹麦',
    emoji: '🇩🇰',
    color: '#C8102E',
    colorLight: '#E8E8E8',
    mbti: 'INTJ',
    gradient: 'linear-gradient(135deg, #C8102E 0%, #FFFFFF 100%)',
    tagline: '冷静观赛，理性追星',
    description: '你是佛系球迷的代表，不会因为一场失利而崩溃。你更关注足球的整体发展、数据分析，而不是某一场比赛的输赢。丹麦的"北欧童话"，偶尔也能打动你。',
    traits: ['淡定从容', '理性客观', '低调内敛', '数据敏感'],
    matchTeams: ['丹麦', '瑞典', '瑞士'],
    shareText: '我的球迷DNA是「北欧冰人」🇩🇰 冷静观赛，理性追星！',
  },
}

export function calculateResult(answers) {
  const scores = {}
  answers.forEach((optionIndex, questionIndex) => {
    const question = questions[questionIndex]
    const option = question.options[optionIndex]
    Object.entries(option.scores).forEach(([key, value]) => {
      scores[key] = (scores[key] || 0) + value
    })
  })

  let maxScore = -1
  let resultId = 'samba'
  Object.entries(scores).forEach(([key, value]) => {
    if (value > maxScore) {
      maxScore = value
      resultId = key
    }
  })

  return personalities[resultId]
}
