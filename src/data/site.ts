export type NavLink = {
  label: string
  to: string
}

export type HeroSlide = {
  id: string
  kind: 'video' | 'image'
  eyebrow: string
  title: string
  titleStrong?: string
  subtitle: string
  media: string
  poster?: string
  textTone?: 'light' | 'dark'
  delayMs?: number
}

export type FeatureProduct = {
  id: string
  title: string
  subtitle: string
  description?: string
  image: string
  to: string
  category: string
  tags: string[]
  detailTitle?: string
  detailSections?: Array<{ title: string; description: string }>
}

export type NewsItem = {
  id: string
  title: string
  date: string
  image: string
  to: string
  excerpt: string
}

export type NewsArticle = NewsItem & {
  paragraphs: string[]
}

export type SpotlightCard = {
  title: string
  description: string
  image: string
  to: string
}

export type ContactItem = {
  label: string
  value: string
  icon?: string
}

export type ProductCategory = {
  id: string
  label: string
}

export type ProductGroup = {
  id: string
  label: string
  categories: ProductCategory[]
}

export const siteName = '华泽睿孚'

export const headerLogo = '/voolga/uploadfiles/image/20251111/3032d0293e3546c9896da0a6fe0a2516.png'
export const footerLogo = '/voolga/uploadfiles/image/20251112/2fe3144b4ef444498eb6d7c8a7f4d466.png'

export const footerDescription =
  '华泽睿孚聚焦产品开发、包装开发与生产协同，围绕品质护肤需求持续沉淀稳定、专业且具有延展性的产品服务能力。'

export const navLinks: NavLink[] = [
  { label: '首页', to: '/' },
  { label: '关于华泽睿孚', to: '/ppts' },
  { label: '产品中心', to: '/cpzx' },
  { label: '资讯动态', to: '/zxdt' },
  { label: '创新科研', to: '/yfpt' },
  { label: '投资者关系', to: '/gsgg' },
  { label: '加入我们', to: '/jrwm' },
]

export const homeHero: HeroSlide[] = [
  {
    id: 'hero-video-1',
    kind: 'video',
    eyebrow: '研发 · 生产 · 包装一体化',
    title: '走进',
    titleStrong: '华泽睿孚',
    subtitle: '以更开放的姿态，欢迎你了解华泽睿孚的企业实力与品牌故事。',
    media: '/voolga/uploadfiles/web/video/video(18).mp4',
    textTone: 'light',
    delayMs: 3500,
  },
  {
    id: 'hero-video-2',
    kind: 'video',
    eyebrow: '功效护肤开发与制造',
    title: '更聚焦产品落地的',
    titleStrong: '企业平台',
    subtitle: '以更开放的姿态，欢迎你了解华泽睿孚的企业实力与品牌故事。',
    media: '/voolga/uploadfiles/web/video/video(18).mp4',
    textTone: 'light',
    delayMs: 3500,
  },
]

export const aboutIntro = {
  title: '企业介绍',
  subtitle: 'Company Introduction',
  since: '2022',
  tagline: '产品开发 · 包装开发 · 产品生产',
  description:
    '华泽睿孚生物技术（广州）有限公司成立于 2022 年 10 月，是一家集产品开发、包装开发、产品生产于一体的化妆品公司。公开资料显示，公司位于广州市黄埔区中央城中巨科学创新城，建筑面积约 5500 平方米，并已进入广东省 2025 年第三批高新技术企业认定备案名单。',
  image: '/voolga/uploadfiles/web/2025/11-10/jnqv72hpxjhgtjcs.jpg?6aaW6aG15LyB5Lia5LuL57uNMTQ0MC01NzAuanBn',
  to: '/ppts',
}

export const featuredProducts: FeatureProduct[] = [
  {
    id: '6533',
    title: '华泽睿孚医用修护系列',
    subtitle: '品牌核心修护产品线',
    description: '围绕修护场景整理的展示型产品卡片，当前已统一切换为华泽睿孚品牌语境。',
    image: '/voolga/uploadfiles/web/2025/11-26/kutwqzar2w3dw7fc.jpg?309237445',
    to: '/cpzx/info/6533',
    category: 'repair',
    tags: ['医用敷料', '修护'],
    detailTitle: '修护方案',
    detailSections: [
      { title: '核心定位', description: '面向修护护理场景，强调肌肤屏障支持与稳定护理体验。' },
      { title: '适用场景', description: '可用于日常维稳、术后护理延展展示与重点修护模块说明。' },
      { title: '产品亮点', description: '以图文卡片形式承接后续成分、规格、渠道和使用方式等扩展信息。' },
    ],
  },
  {
    id: '6536',
    title: '华泽睿孚清痘次抛 2.0',
    subtitle: '净肤修护次抛精华',
    description: '2025 中国好配方“年度祛痘产品”大奖，超分子苦参碱水杨酸盐，高效控油祛痘。',
    image: '/voolga/uploadfiles/web/2025/11-18/qkjk24wtdyqatpg9.jpg?761435874',
    to: '/cpzx/info/6536',
    category: 'essence',
    tags: ['精华/次抛', '清痘'],
    detailTitle: '净肤修护',
    detailSections: [
      { title: '核心定位', description: '围绕控油净肤与肌肤状态改善场景，构建次抛精华型展示内容。' },
      { title: '适用场景', description: '适合用于局部护理、油痘肌展示与阶段性护理方案说明。' },
      { title: '产品亮点', description: '可围绕核心成分、护理步骤与阶段性修护表现，补充更完整的产品亮点说明。' },
    ],
  },
  {
    id: '6503',
    title: '华泽睿孚酵能湿敷膜系列',
    subtitle: '密集补水修护面膜',
    description: '围绕屏障护理与密集保湿场景，形成适合多种肤况的周期护理选择。',
    image: '/voolga/uploadfiles/web/2025/11-18/n1jv2uyucaqu5wes.jpg?343631023',
    to: '/cpzx/info/6503',
    category: 'mask',
    tags: ['面膜', '保湿'],
    detailTitle: '面膜护理',
    detailSections: [
      { title: '核心定位', description: '主打密集补水与舒缓修护，适合作为面膜品类详情页展示模板。' },
      { title: '适用场景', description: '围绕干燥缺水、周期护理和屏障支持等方向组织产品表达。' },
      { title: '产品亮点', description: '可从膜布材质、精华触感与使用体验等维度，进一步完善产品展示内容。' },
    ],
  },
  {
    id: '6514',
    title: '华泽睿孚葡萄籽柔光弹润水油面膜',
    subtitle: '平衡水油，改善暗沉',
    description: '通过更贴近日常护理场景的产品设计，提升轻功效护肤的体验完整度。',
    image: '/voolga/uploadfiles/web/2025/11-18/wun4equznkcqxdzx.jpg?729432342',
    to: '/cpzx/info/6514',
    category: 'mask',
    tags: ['面膜', '柔润'],
    detailTitle: '柔润护理',
    detailSections: [
      { title: '核心定位', description: '聚焦水油平衡与柔润肤感，适合承接轻功效护肤产品介绍。' },
      { title: '适用场景', description: '可用于暗沉改善、日常养护和周期性保湿护理内容表达。' },
      { title: '产品亮点', description: '后续可继续补充成分来源、膜布特点与使用节奏等信息。' },
    ],
  },
  {
    id: '6506',
    title: '华泽睿孚酵能深润油敷膜',
    subtitle: '屏障深润护理',
    description: '围绕干敏场景做更深层的滋润与修护支持。',
    image: '/voolga/uploadfiles/web/2025/11-18/vlfpj33qz26htpqb.jpg?231258621',
    to: '/cpzx/info/6506',
    category: 'mask',
    tags: ['油敷膜', '修护'],
    detailTitle: '深润修护',
    detailSections: [
      { title: '核心定位', description: '偏向滋润修护和油敷护理表达，适合承接深度养护场景。' },
      { title: '适用场景', description: '可围绕干敏肌护理、屏障支持与换季养护展开内容布局。' },
      { title: '产品亮点', description: '适合补充修护节奏、搭配建议与日常护理方式，形成更完整的消费沟通内容。' },
    ],
  },
  {
    id: '31',
    title: '华泽睿孚清洁护理系列',
    subtitle: '温和洁面与基础护理',
    image: '/voolga/uploadfiles/web/2025/11-21/vsm4s6mzxyescj1t.jpg?230768109',
    to: '/cpzx/info/31',
    category: 'cleanse',
    tags: ['洁面', '基础护理'],
    detailSections: [
      { title: '核心定位', description: '面向温和清洁与基础护理场景，适合做系列化产品承接。' },
      { title: '适用场景', description: '可覆盖日常洁面、基础清洁与后续护理前置步骤说明。' },
      { title: '产品亮点', description: '后续可以继续按单品拆分洁面乳、慕斯或卸妆等子项内容。' },
    ],
  },
  {
    id: '30',
    title: '华泽睿孚舒缓护理系列',
    subtitle: '针对敏感泛红场景',
    image: '/voolga/uploadfiles/web/2025/11-21/wjaubpjw9nbrhqbn.jpg?526521318',
    to: '/cpzx/info/30',
    category: 'repair',
    tags: ['舒缓', '敏感肌'],
    detailSections: [
      { title: '核心定位', description: '聚焦泛红、敏感与舒缓护理方向，适合作为系列型产品展示。' },
      { title: '适用场景', description: '可用于屏障脆弱、换季不适与舒缓维稳类内容说明。' },
      { title: '产品亮点', description: '可继续扩展为喷雾、精华、乳霜等多形态产品详情页。' },
    ],
  },
  {
    id: '29',
    title: '华泽睿孚焕亮护理系列',
    subtitle: '围绕肤色提亮与质感改善',
    image: '/voolga/uploadfiles/web/2025/11-27/jwpvxvzelyrj7ufv.jpg?961496842',
    to: '/cpzx/info/29',
    category: 'essence',
    tags: ['焕亮', '功效护理'],
    detailSections: [
      { title: '核心定位', description: '偏向焕亮和肤感质感改善方向，适合功效护理内容表达。' },
      { title: '适用场景', description: '可围绕暗沉、肤色不匀和周期护理展开产品详情展示。' },
      { title: '产品亮点', description: '可后续继续补充成分机制、护理节奏和搭配建议。' },
    ],
  },
  {
    id: '28',
    title: '华泽睿孚精简护肤系列',
    subtitle: '满足轻量化日常护理需求',
    image: '/voolga/uploadfiles/web/2025/11-27/gfuwd3xd5dry4as1.jpg?960982458',
    to: '/cpzx/info/28',
    category: 'daily',
    tags: ['日常护理', '简护'],
    detailSections: [
      { title: '核心定位', description: '强调简护思路与日常维持型护理体验。' },
      { title: '适用场景', description: '适用于轻量化护肤、通勤护理和基础保养方向。' },
      { title: '产品亮点', description: '当前可作为轻护系列详情页模板，后续再补充子系列信息。' },
    ],
  },
  {
    id: '27',
    title: '华泽睿孚舒缓喷雾系列',
    subtitle: '外出场景随时补护',
    image: '/voolga/uploadfiles/web/2025/11-27/qck5jh9qtckygmvg.jpg?146054985',
    to: '/cpzx/info/27',
    category: 'daily',
    tags: ['喷雾', '便携'],
    detailSections: [
      { title: '核心定位', description: '突出便携、舒缓和即时补护的产品体验。' },
      { title: '适用场景', description: '可覆盖办公、出行、运动后等即时护理场景说明。' },
      { title: '产品亮点', description: '后续可以继续扩展喷雾容量、喷头形式和使用建议等细节。' },
    ],
  },
  {
    id: '26',
    title: '华泽睿孚面部护理套组',
    subtitle: '组合式周期护理方案',
    image: '/voolga/uploadfiles/web/2025/11-27/t2pvsjyfmcwg8nqg.jpg?686832911',
    to: '/cpzx/info/26',
    category: 'solution',
    tags: ['套组', '周期护理'],
    detailSections: [
      { title: '核心定位', description: '围绕周期护理和组合方案做整套产品介绍与内容承接。' },
      { title: '适用场景', description: '适合用于节奏化护肤、阶段性维护和礼盒组合方案展示。' },
      { title: '产品亮点', description: '后续可按单套组拆分步骤、搭配逻辑和产品组成。' },
    ],
  },
]

export const newsArticles: NewsArticle[] = [
  {
    id: '7022',
    title: '晒后修复就用华泽睿孚 | 华泽睿孚进清华',
    date: '2026-04-11',
    image: '/voolga/uploadfiles/web/2026/05-06/hz3f4bfq5kugtymn.jpg?794157345',
    to: '/zxdt/info/7022',
    excerpt: '以校园场景传播专业修护理念，强化品牌与用户之间的高频沟通。',
    paragraphs: [
      '华泽睿孚围绕校园场景与年轻用户沟通，持续输出品牌内容与修护理念展示。',
      '该资讯页适合持续补充企业新闻稿、品牌活动报道与阶段性传播成果，形成统一的资讯展示口径。',
      '这一版先保留资讯列表、详情、前后篇导航等基础能力，方便后续继续扩展。',
    ],
  },
  {
    id: '7021',
    title: '天生⌈骏⌋俏，此刻清爽登场',
    date: '2026-05-05',
    image: '/voolga/uploadfiles/web/2026/05-06/nxyaypjtdsn3dxyf.jpg?447353195',
    to: '/zxdt/info/7021',
    excerpt: '围绕新品上市与品牌联动，延展内容营销与产品种草能力。',
    paragraphs: [
      '本条资讯用于展示新品上线与传播联动类内容，可以作为品牌活动新闻模板长期复用。',
      '页面结构已完成整理，便于后续持续更新新品传播内容、活动回顾与品牌动态信息。',
    ],
  },
  {
    id: '7020',
    title: '华泽睿孚官宣面膜品牌大使王天辰',
    date: '2026-04-24',
    image: '/voolga/uploadfiles/web/2026/05-06/valhucayjry17bch.jpg?518350320',
    to: '/zxdt/info/7020',
    excerpt: '通过品牌代言与内容矩阵协同，提升品牌声量。',
    paragraphs: [
      '品牌合作类资讯适合承接代言、联名、跨界活动和内容矩阵发布等信息。',
      '页面当前已具备标题、日期、正文与前后篇跳转等完整阅读结构，适合持续沉淀品牌内容。',
    ],
  },
  {
    id: '7019',
    title: '清风拂拂到岗乌',
    date: '2026-04-23',
    image: '/voolga/uploadfiles/web/2026/05-06/ylend8esyqva1jhk.png?641153630',
    to: '/zxdt/info/7019',
    excerpt: '以主题活动打造品牌触点，增强社交传播效果。',
    paragraphs: [
      '主题活动类资讯适合统一归档到资讯动态板块，形成稳定的品牌内容输出节奏。',
      '后续你可以继续为每条资讯补充更多段落、配图或外链素材。',
    ],
  },
  {
    id: '6990',
    title: '华泽睿孚荣获 2026 年 3·15 质量诚信荣誉',
    date: '2026-03-27',
    image: '/voolga/uploadfiles/web/2026/03-27/ypxxntv6mh9a9nen.png?658644912',
    to: '/zxdt/info/6990',
    excerpt: '以质量体系与品牌信誉建设支撑长期增长。',
    paragraphs: [
      '质量荣誉类资讯适合集中用于企业公信力与品牌背书展示。',
      '资讯模块当前以统一数据方式维护，便于后续集中更新品牌荣誉、活动资讯与企业公告。',
    ],
  },
]

export const homeLeadNews: NewsItem[] = newsArticles.slice(0, 2)

export const homeSideNews: NewsItem[] = newsArticles.slice(2)

export const spotlightCards: SpotlightCard[] = [
  {
    title: '资讯动态',
    description: '品牌资讯，即刻了解。',
    image: '/voolga/uploadfiles/web/2025/11-11/zzc1cxd8tcjkxdda.jpg?6aaW6aG15p2/5Z2XNDAwLTIyMC5qcGc=',
    to: '/zxdt',
  },
  {
    title: '创新科研',
    description: '科研实力，一起探秘。',
    image: '/voolga/uploadfiles/web/2025/11-11/yyvxj8bmur4czyy6.jpg?6aaW6aG15p2/5Z2XNDAwLTI2MC5qcGc=',
    to: '/yfpt',
  },
  {
    title: '产品中心',
    description: '星品矩阵，专业呵护肌肤健康。',
    image: '/voolga/uploadfiles/index/Hother_3.jpg?SG90aGVyXzMuanBn',
    to: '/cpzx',
  },
  {
    title: '荣誉奖项',
    description: '荣耀时刻，共同见证。',
    image: '/voolga/uploadfiles/web/2025/11-18/xksyfcy8xjen6mbx.jpg?MjAyNTExMTgtMTM1MTQ5LmpwZw==',
    to: '/ryjx',
  },
  {
    title: '加入我们',
    description: '我们期待，与你同行。',
    image: '/voolga/uploadfiles/web/2025/11-11/x45kusy8mny47r78.jpg?6aaW6aG15p2/5Z2XNDAwLTIyMDEuanBn',
    to: '/jrwm',
  },
]

export const contactItems: ContactItem[] = [
  {
    label: '联系电话',
    value: '400-111-0007',
    icon: '/voolga/uploadfiles/index/icon_1.png?aWNvbl8xLnBuZw==',
  },
  {
    label: '联系邮箱',
    value: 'HUAZERF@163.com',
    icon: '/voolga/uploadfiles/index/icon_2.png?aWNvbl8yLnBuZw==',
  },
  {
    label: '企业地址',
    value: '广州市黄埔区姬火路6号506房',
    icon: '/voolga/uploadfiles/index/icon_3.png?aWNvbl8zLnBuZw==',
  },
  {
    label: '企业名称',
    value: '华泽睿孚生物技术（广州）有限公司',
    icon: '/voolga/uploadfiles/index/icon_4.png?aWNvbl80LnBuZw==',
  },
]

export const homeContactMap = '/voolga/uploadfiles/index/map.png?bWFwLnBuZw=='

export const productGroups: ProductGroup[] = [
  {
    id: 'function',
    label: '产品类型',
    categories: [
      { id: 'all', label: '全部产品' },
      { id: 'mask', label: '面膜 / 眼膜' },
      { id: 'daily', label: '水乳 / 其它' },
      { id: 'essence', label: '精华 / 次抛' },
      { id: 'repair', label: '修护舒缓' },
      { id: 'cleanse', label: '洁面护理' },
      { id: 'solution', label: '套组方案' },
    ],
  },
  {
    id: 'scene',
    label: '解决方案',
    categories: [
      { id: 'all', label: '全部场景' },
      { id: 'repair', label: '修护维稳 · 舒缓泛红' },
      { id: 'essence', label: '科学分阶 · 精准净痘' },
      { id: 'mask', label: '靶向抑黑 · 匀净透亮' },
      { id: 'daily', label: '日常维稳 · 轻护保养' },
      { id: 'solution', label: '周期护理 · 组合方案' },
    ],
  },
]
