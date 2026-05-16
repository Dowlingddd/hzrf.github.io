export type PageLink = {
  label: string
  to: string
}

export type PageHeroConfig = {
  title: string
  description: string
  image: string
}

export type PageHeadingConfig = {
  eyebrow: string
  title: string
  description: string
}

export type PageFrameConfig = {
  hero: PageHeroConfig
  breadcrumbs: PageLink[]
  currentLabel: string
  subNav?: PageLink[]
}

export type FormOption = {
  label: string
  value: string
}

export type CooperationFieldConfig = {
  label: string
  placeholder: string
}

export type SimpleContentPage = PageFrameConfig & {
  sectionHeading: PageHeadingConfig
  bodyTitle?: string
  bodyParagraphs: string[]
}

export type ContactCard = {
  label: string
  value: string
  icon: string
}

export type ContactPageConfig = PageFrameConfig & {
  sectionHeading: PageHeadingConfig
  officeTitle: string
  cards: ContactCard[]
}

export type ShowcaseMetric = {
  label: string
  value: string
}

export type ShowcaseCard = {
  image: string
  title: string
  metric: ShowcaseMetric
  points: string[]
}

export type ShowcasePageConfig = PageFrameConfig & {
  sectionHeading: PageHeadingConfig
  cards: ShowcaseCard[]
}

export const productCenterPage = {
  hero: {
    title: '产品中心',
    description: '聚焦产品频道的布局、筛选、列表与详情展示，便于持续完善产品矩阵与分类内容。',
    image: '/voolga/uploadfiles/web/2025/11-24/qc65dj8uauuwwxa1.png?1722430104',
  },
  filterHeading: {
    eyebrow: 'Filter',
    title: '产品筛选',
    description: '可按产品定位、护理需求与使用场景进行筛选，快速查看不同系列的产品信息。',
  },
  collectionHeading: {
    eyebrow: 'Collection',
    title: '产品矩阵',
  },
  collectionDescription(count: number) {
    return `当前共展示 ${count} 个产品卡片，点击后可查看对应详情内容。`
  },
}

export const productDetailPage = {
  fallbackDescription: '可围绕产品规格、核心功效、适用场景与使用建议，进一步完善详情展示内容。',
  primaryActionLabel: '探索更多',
  backLabel: '返回产品中心',
  efficacyHeading: {
    eyebrow: 'Efficacy',
    fallbackTitle: '功效描述',
    description: '从护理定位、适用场景与产品亮点三个维度，帮助用户快速了解产品特性。',
  },
  detailFallbackBreadcrumbs: [{ label: '产品中心', to: '/cpzx' }],
}

export const newsSubNav: PageLink[] = [{ label: '资讯动态', to: '/zxdt' }]

export const newsListPage: PageFrameConfig & { sectionHeading: PageHeadingConfig } = {
  hero: {
    title: '资讯动态',
    description: '持续承接品牌内容、市场传播与企业动态，集中展示华泽睿孚近期资讯与重点动态。',
    image: '/voolga/uploadfiles/web/2026/05-06/hz3f4bfq5kugtymn.jpg?794157345',
  },
  breadcrumbs: [{ label: '首页', to: '/' }],
  currentLabel: '资讯动态',
  subNav: newsSubNav,
  sectionHeading: {
    eyebrow: 'Newsroom',
    title: '资讯动态',
    description: '列表、分页与详情内容已统一整理，便于持续补充新闻稿、活动回顾与品牌故事。',
  },
}

export const newsDetailPage: PageFrameConfig = {
  hero: newsListPage.hero,
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '资讯动态', to: '/zxdt' },
  ],
  currentLabel: '资讯详情',
  subNav: newsSubNav,
}

export const investorSubNav: PageLink[] = [
  { label: '荣誉奖项', to: '/ryjx' },
  { label: '公司公告', to: '/gsgg' },
  { label: '股票行情', to: '/gphq' },
]

export const honorPage: PageFrameConfig & {
  sectionHeading: PageHeadingConfig
  categories: Array<{ id: string; label: string }>
} = {
  hero: {
    title: '荣誉奖项',
    description: '集中展示企业阶段性奖项成果、资质荣誉与品牌认可信息。',
    image: '/voolga/uploadfiles/banner/ban_about.jpg?YmFuX2Fib3V0LmpwZw==',
  },
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '关于华泽睿孚', to: '/ppts' },
  ],
  currentLabel: '荣誉奖项',
  subNav: investorSubNav,
  sectionHeading: {
    eyebrow: 'Honor',
    title: '荣誉奖项',
    description: '数据已本地化，不再依赖原站接口和旧页面脚本。',
  },
  categories: [
    { id: 'all', label: '全部' },
    { id: '6863', label: '2026' },
    { id: '221', label: '2025' },
    { id: '220', label: '2024' },
    { id: '79', label: '2023及更早' },
  ],
}

export const announcementPage: PageFrameConfig & {
  sectionHeading: PageHeadingConfig
  tableHeaders: [string, string, string, string]
  actionLabels: { download: string; view: string }
} = {
  hero: {
    title: '公司公告',
    description: '',
    image: '/voolga/uploadfiles/banner/ban_tzzgx.jpg?YmFuX3R6emd4LmpwZw==',
  },
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '投资者关系', to: '/gsgg' },
  ],
  currentLabel: '公司公告',
  subNav: investorSubNav,
  sectionHeading: {
    eyebrow: 'IR',
    title: '公司公告',
    description: '',
  },
  tableHeaders: ['公告标题', '公告分类', '公告时间', '操作'],
  actionLabels: {
    download: '下载',
    view: '查看',
  },
}

export const stockPage: PageFrameConfig & {
  sectionHeading: PageHeadingConfig
  companyName: string
  stockCode: string
  quoteSymbol: string
  refreshMs: number
  metricLabels: {
    high: string
    low: string
    prevClose: string
    volume: string
    amount: string
    updatedAt: string
  }
} = {
  hero: {
    title: '股票行情',
    description: '用于展示企业资本市场信息与阶段性经营关注内容，便于后续持续更新。',
    image: '/voolga/uploadfiles/banner/ban_tzzgx.jpg?YmFuX3R6emd4LmpwZw==',
  },
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '投资者关系', to: '/gsgg' },
  ],
  currentLabel: '股票行情',
  subNav: investorSubNav,
  sectionHeading: {
    eyebrow: 'Stock',
    title: '股票行情',
    description: '华泽睿孚当前未公开披露上市代码，本页先保留结构化展示位，后续可按需要接入资本市场信息或企业经营数据。',
  },
  companyName: '华泽睿孚生物技术（广州）有限公司',
  stockCode: '未上市',
  quoteSymbol: '',
  refreshMs: 10000,
  metricLabels: {
    high: '最高价',
    low: '最低价',
    prevClose: '昨收价',
    volume: '成交量',
    amount: '成交额',
    updatedAt: '更新时间',
  },
}

export const cooperationPage: PageFrameConfig & {
  sectionHeading: PageHeadingConfig
  fields: Record<string, CooperationFieldConfig>
  sourceOptions: FormOption[]
  cooperationOptions: FormOption[]
  areaOptions: FormOption[]
  requiredMessage: string
  invalidPhoneMessage: string
  successMessage: string
} = {
  hero: {
    title: '商机合作',
    description: '欢迎提交合作意向，我们将根据渠道类型、经营区域与合作方向进行快速跟进。',
    image: '/voolga/uploadfiles/banner/ban_join.jpg?YmFuX2pvaW4uanBn',
  },
  breadcrumbs: [{ label: '首页', to: '/' }],
  currentLabel: '商机合作',
  sectionHeading: {
    eyebrow: 'Cooperation',
    title: '商机合作',
    description: '可围绕合作来源、渠道类型与经营区域，完整收集合作线索与业务需求。',
  },
  fields: {
    name: { label: '姓名', placeholder: '请输入姓名' },
    companyName: { label: '公司', placeholder: '请输入公司名称' },
    phone: { label: '手机号', placeholder: '请输入手机号' },
    source: { label: '来源', placeholder: '请选择来源' },
    email: { label: '邮箱', placeholder: '请输入邮箱' },
    address: { label: '地址', placeholder: '请输入地址' },
    brand: { label: '经营品牌', placeholder: '请输入经营品牌' },
    terminal: { label: '终端渠道', placeholder: '请输入终端渠道' },
  },
  sourceOptions: [
    { label: '官网咨询', value: '官网咨询' },
    { label: '线下活动', value: '线下活动' },
    { label: '朋友推荐', value: '朋友推荐' },
    { label: '媒体广告', value: '媒体广告' },
  ],
  cooperationOptions: [
    { label: 'CS 渠道', value: 'CS 渠道' },
    { label: '商超渠道', value: '商超渠道' },
    { label: '医美机构', value: '医美机构' },
    { label: '新零售合作', value: '新零售合作' },
  ],
  areaOptions: [
    { label: '东北区域', value: '东北区域' },
    { label: '华北区域', value: '华北区域' },
    { label: '华东区域', value: '华东区域' },
    { label: '华南区域', value: '华南区域' },
    { label: '西南区域', value: '西南区域' },
  ],
  requiredMessage: '请完整填写必填项后再提交。',
  invalidPhoneMessage: '请输入正确的手机号码。',
  successMessage: '合作信息提交成功，我们会尽快安排商务人员与您联系。',
}

export const aboutSubNav: PageLink[] = [
  { label: '品牌探索', to: '/ppts' },
  { label: '资讯动态', to: '/zxdt' },
  { label: '荣誉奖项', to: '/ryjx' },
  { label: '经销商网络', to: '/jxsw' },
]

export const aboutPage: PageFrameConfig & {
  profileHeading: PageHeadingConfig
  profileParagraphs: string[]
  profileImage: string
  timelineHeading: PageHeadingConfig
  timeline: Array<{ year: string; summary: string }>
  networkHeading: PageHeadingConfig
  networkCards: Array<{ year: string; title: string; description: string; image: string }>
} = {
  hero: {
    title: '关于我们',
    description: 'LET THE WORLD WITNESS THE BEAUTY OF CHINA',
    image: '/voolga/uploadfiles/banner/ban_about.jpg?YmFuX2Fib3V0LmpwZw==',
  },
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '关于我们', to: '/ppts' },
  ],
  currentLabel: '品牌探索',
  subNav: aboutSubNav,
  profileHeading: {
    eyebrow: 'Profile',
    title: '公司简介',
    description: '以华泽睿孚公开资料为基础，先构建可持续维护的企业介绍结构，后续可继续替换成正式品牌资料。',
  },
  profileParagraphs: [
    '华泽睿孚生物技术（广州）有限公司成立于 2022 年 10 月 25 日，是一家集产品开发、包装开发、产品生产于一体的化妆品公司。',
    '公开资料显示，公司位于广州市黄埔区中央城中巨科学创新城，项目累计投资 1000 万元，建筑面积约 5500 平方米，厂区依照化妆品生产规范标准建设。',
    '从国家知识产权局公开专利可以看到，华泽睿孚当前已布局保湿修护、填充丰盈、控油祛痘、皮肤微生态调理等多个功效护肤研发方向。',
    '广东省 2025 年第三批高新技术企业认定备案名单中，华泽睿孚生物技术（广州）有限公司已列入备案企业名单，页面后续可以继续围绕企业研发与制造能力扩充内容。',
  ],
  profileImage: '/voolga/uploadfiles/web/2025/11-20/xbjnf6gyv3gehnjx.png?MjAyNTExMjAtMTEwNzMwLnBuZw==',
  timelineHeading: {
    eyebrow: 'History',
    title: '发展脉络',
    description: '基于公开资料先整理为可配置时间轴，后续你可以继续补充更完整的企业里程碑。',
  },
  timeline: [
    { year: '2022', summary: '华泽睿孚生物技术（广州）有限公司成立。' },
    { year: '2023', summary: '在广州黄埔区搭建产品开发、包装开发与产品生产一体化平台。' },
    { year: '2024', summary: '围绕保湿修护、控油祛痘、填充丰盈及皮肤微生态方向形成持续公开的专利布局。' },
    { year: '2025', summary: '进入广东省 2025 年第三批高新技术企业认定备案名单。' },
  ],
  networkHeading: {
    eyebrow: 'Network',
    title: '企业布局',
    description: '当前先围绕华泽睿孚的园区、生产与创新能力整理展示卡片，后续可继续扩展更多组织节点。',
  },
  networkCards: [
    {
      year: '2022',
      title: '广州黄埔启航',
      description: '华泽睿孚落地广州市黄埔区中央城中巨科学创新城，面向化妆品开发与生产场景搭建企业平台。',
      image: '/voolga/uploadfiles/image/about_2.jpg?YWJvdXRfMi5qcGc=',
    },
    {
      year: '2023',
      title: '研发与生产空间',
      description: '公开资料显示，公司建筑面积约 5500 平方米，园区分设办公区、生产区和仓库区。',
      image: '/voolga/uploadfiles/image/about_3.jpg?YWJvdXRfMy5qcGc=',
    },
    {
      year: '2024',
      title: '专利成果布局',
      description: '围绕保湿修护、填充丰盈、控油祛痘和皮肤微生态调理等方向持续沉淀公开知识产权成果。',
      image: '/voolga/uploadfiles/web/2025/11-17/pmjqc2eshuczqfbg.jpg?5p2t5beeMzkuanBn',
    },
    {
      year: '2025',
      title: '高新技术企业备案',
      description: '广东省 2025 年第三批高新技术企业认定备案名单已将华泽睿孚纳入备案企业。',
      image: '/voolga/uploadfiles/web/2025/11-17/67fpfbcvvuxapjqx.jpg?aW1nX3YzXzAycGhfMTMzNmI3ZjQtYzQyYi00ZGM5LWJkNGMtNGM2MzIwZmE1ZDRnLmpwZw==',
    },
  ],
}

export const researchSubNav: PageLink[] = [
  { label: '研发平台', to: '/yfpt' },
  { label: '研发团队', to: '/yftd' },
  { label: '透明工厂', to: '/yftd74766' },
]

export const researchPage: PageFrameConfig & {
  platformHeading: PageHeadingConfig
  architectureTitle: string
  architectureImage: string
  architectureDescription: string
  tabsHeading: PageHeadingConfig
  tabs: Array<{ label: string; title: string; paragraphs: string[] }>
  contentNav: Array<{ label: string; targetId: string }>
  introSection: {
    eyebrow: string
    title: string
    description: string
    paragraphs: string[]
    notes: string[]
    image: string
  }
  technologySection: {
    eyebrow: string
    title: string
    description: string
    cards: Array<{ title: string; summary: string; points: string[] }>
  }
  patentSection: {
    eyebrow: string
    title: string
    description: string
    cards: Array<{ tag: string; title: string; description: string }>
  }
} = {
  hero: {
    title: '创新科研',
    description: 'Scientific research',
    image: '/voolga/uploadfiles/web/2025/11-21/edvkzugfayqqszdt.jpg?56eR56CU5Yib5pawLeiDjOaZr2Jhbm5lci5qcGc=',
  },
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '创新科研', to: '/yfpt' },
  ],
  currentLabel: '研发平台',
  subNav: researchSubNav,
  platformHeading: {
    eyebrow: 'Platform',
    title: '研发平台',
    description: '将华泽睿孚公开公司资料整理为配置驱动结构，便于你后续继续补充企业介绍、技术方向和成果展示。',
  },
  architectureTitle: '研发与生产一体化平台',
  architectureImage: '/voolga/uploadfiles/image/yfpt_1.png?eWZwdF8xLnBuZw==',
  architectureDescription:
    '华泽睿孚生物技术（广州）有限公司成立于 2022 年 10 月，项目累计投资 1000 万元，围绕产品开发、包装开发与产品生产搭建一体化能力平台。',
  tabsHeading: {
    eyebrow: 'Capability',
    title: '能力概览',
    description: '把当前页面内容改成可配置结构后，后续你可以直接替换华泽睿孚自己的公司介绍、技术说明和专利成果。',
  },
  tabs: [
    {
      label: '产品开发',
      title: '产品开发',
      paragraphs: [
        '华泽睿孚公开资料显示，公司围绕功效护肤方向开展产品开发，公开专利已覆盖保湿修护、控油祛痘、填充丰盈和皮肤微生态调理等方向。',
        '当前页面先按“研发平台”语境整理成结构化内容，便于后续继续补充更完整的产品线介绍。',
      ],
    },
    {
      label: '包装开发',
      title: '包装开发',
      paragraphs: [
        '公开招聘信息显示，华泽睿孚是一家集产品开发、包装开发、产品生产于一体的化妆品公司。',
        '这部分先保留为能力概述，后续你可以继续替换成具体包装工艺、剂型结构或包材方案。',
      ],
    },
    {
      label: '生产体系',
      title: '生产体系',
      paragraphs: [
        '公开资料显示，公司建筑面积约 5500 平方米，厂区依照化妆品生产规范标准建设。',
        '厂区分设办公区、生产区和仓库区，当前先作为页面里的基础生产能力说明。',
      ],
    },
    {
      label: '质量管理',
      title: '质量管理',
      paragraphs: [
        '公开招聘资料提到，公司严格按照行业规范和相关法律法规标准进行生产和经营，并持续严抓产品质量关。',
        '这部分后续可以继续替换成你们自己的质量体系、认证资质和检验流程。',
      ],
    },
    {
      label: '创新资质',
      title: '创新资质',
      paragraphs: [
        '广东省 2025 年第三批高新技术企业认定备案名单中，华泽睿孚生物技术（广州）有限公司已在备案企业名单内。',
        '这说明页面里的“研发平台”内容可以直接围绕企业创新能力和知识产权成果来组织。',
      ],
    },
    {
      label: '专利方向',
      title: '专利方向',
      paragraphs: [
        '国家知识产权局公开信息显示，华泽睿孚已有保湿修护、填充丰盈肌肤、控油祛痘、调节皮肤微生态等方向的专利公开记录。',
        '这部分后续可以继续拆成真实专利卡片、证书图和授权信息展示。',
      ],
    },
  ],
  contentNav: [
    { label: '研发中心', targetId: 'research-center' },
    { label: '核心技术', targetId: 'bfs-technology' },
    { label: '专利展示', targetId: 'patent-showcase' },
  ],
  introSection: {
    eyebrow: 'Research Center',
    title: '研发中心',
    description: '根据公开资料先整理成华泽睿孚的公司介绍版，保留当前布局方便你继续替换成正式对外文案。',
    paragraphs: [
      '华泽睿孚生物技术（广州）有限公司成立于 2022 年 10 月，项目累计投资 1000 万元，工厂位于广州市黄埔区中央城中巨科学创新城，是一家集产品开发、包装开发、产品生产于一体的化妆品公司。',
      '公开资料显示，公司建筑面积约 5500 平方米，厂区依照化妆品生产规范标准建设，分设办公区、生产区和仓库区；结合国家知识产权局公开专利，可以看出其研发方向已覆盖保湿修护、填充丰盈、控油祛痘和皮肤微生态调理等多个方向。',
    ],
    notes: [
      '成立时间：2022 年 10 月 25 日',
      '所在地：广州市黄埔区中央城中巨科学创新城',
      '公开资质：2025 年广东省高新技术企业认定备案企业',
    ],
    image: '/voolga/uploadfiles/image/yfpt_1.png?eWZwdF8xLnBuZw==',
  },
  technologySection: {
    eyebrow: 'B.F.S',
    title: 'B.F.S核心技术',
    description: '这里先按华泽睿孚公开资料整理成能力卡片，后续你可以继续改成你们自己的标准技术表达。',
    cards: [
      {
        title: '产品开发与配方研发',
        summary: '华泽睿孚当前公开研发方向主要集中在功效护肤相关组合物开发，可见于多项国家知识产权局公开专利。',
        points: [
          '保湿修护组合物及其应用',
          '填充和丰盈肌肤的组合物及其制备方法与应用',
          '控油祛痘组合物及其应用',
          '含生物发酵产物的调节皮肤微生态组合物及其应用',
        ],
      },
      {
        title: '包装开发与生产承接',
        summary: '公开招聘资料明确提到，公司能力覆盖产品开发、包装开发与产品生产，可承接化妆品相关开发与制造。',
        points: [
          '产品开发、包装开发、产品生产一体化',
          '一般液态单元与膏霜乳液单元',
          '办公区、生产区、仓库区分设',
        ],
      },
      {
        title: '规范建设与质量管理',
        summary: '当前可公开承接的介绍重点在于规范化生产建设与质量把控，这部分适合作为页面里的公司能力说明。',
        points: [
          '建筑面积约 5500 平方米',
          '按化妆品生产规范标准建设',
          '严格按行业规范与相关法规组织生产经营',
          '持续严抓产品质量关',
        ],
      },
      {
        title: '创新资质与知识产权',
        summary: '从公开资料看，华泽睿孚已可以围绕高新技术企业备案与专利成果构建独立的技术展示模块。',
        points: [
          '2025 年广东省高新技术企业认定备案企业',
          '国家知识产权局公开多项功效护肤相关专利',
          '技术方向覆盖保湿、祛痘、丰盈与微生态调理',
        ],
      },
    ],
  },
  patentSection: {
    eyebrow: 'Patent',
    title: '专利技术展示',
    description: '这一块先替换成华泽睿孚公开可查的专利方向，后续你可以继续补充授权号、申请号、证书图和原文链接。',
    cards: [
      {
        tag: '修护方向',
        title: '保湿修护组合物及其应用',
        description: '国家知识产权局公开专利显示，华泽睿孚已布局保湿修护相关组合物研发方向。',
      },
      {
        tag: '丰盈方向',
        title: '填充和丰盈肌肤的组合物及其制备方法与应用',
        description: '公开授权专利显示，公司已在填充丰盈肌肤组合物方向形成明确技术成果。',
      },
      {
        tag: '祛痘方向',
        title: '控油祛痘组合物及其应用',
        description: '公开授权专利显示，公司已在控油祛痘组合物方向完成相应技术布局。',
      },
      {
        tag: '微生态方向',
        title: '含生物发酵产物的调节皮肤微生态组合物及其应用',
        description: 'Google Patents 与国家知识产权公开信息可见，公司还布局了皮肤微生态调节相关专利方向。',
      },
    ],
  },
}

export const joinSubNav: PageLink[] = [
  { label: '加入我们', to: '/jrwm' },
  { label: '商机合作', to: '/sjhz' },
]

export const joinPage: PageFrameConfig & {
  conceptHeading: PageHeadingConfig
  conceptCards: Array<{ title: string; description: string; icon: string }>
  cultureHeading: PageHeadingConfig
  cultureTitle: string
  cultureDescription: string
  benefits: Array<{ title: string; icon: string; points: string[] }>
  videoCover: string
  videoSrc: string
  cta: { titleStrong: string; titleLight: string; actionLabel: string; actionLink: string; background: string }
} = {
  hero: {
    title: '加入我们',
    description: 'Join us',
    image: '/voolga/uploadfiles/web/2025/11-24/3dm5b6hxu3fzxlzq.jpg?MjAyNTExMjQtMTA1OTA2LmpwZw==',
  },
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '加入我们', to: '/jrwm' },
  ],
  currentLabel: '加入我们',
  subNav: joinSubNav,
  conceptHeading: {
    eyebrow: 'Talent',
    title: '人才理念',
    description: '把原站图文价值观改成可配置卡片，后续可以继续增删理念项或替换图标。',
  },
  conceptCards: [
    {
      title: '人才至上',
      description: '人才是华泽睿孚最宝贵的资产。我们尊重专业，崇尚创新，致力于为每一位成员提供实现价值的舞台。',
      icon: '/voolga/uploadfiles/image/join_icon1.png?am9pbl9pY29uMS5wbmc=',
    },
    {
      title: '包容开放',
      description: '我们营造包容、协作的环境，让每一个声音都被听见，让每一个想法都值得被尊重。',
      icon: '/voolga/uploadfiles/image/join_icon2.png?am9pbl9pY29uMi5wbmc=',
    },
    {
      title: '用户为先',
      description: '一切始于用户需求，终于用户满意。鼓励员工贴近用户，理解并创造真正价值。',
      icon: '/voolga/uploadfiles/image/join_icon3.png?am9pbl9pY29uMy5wbmc=',
    },
    {
      title: '长期主义',
      description: '关注员工的终身成长价值，投资于未来，致力于构建可持续的事业与发展平台。',
      icon: '/voolga/uploadfiles/image/join_icon4.png?am9pbl9pY29uNC5wbmc=',
    },
  ],
  cultureHeading: {
    eyebrow: 'Culture',
    title: '企业风采',
    description: '通过企业文化、成长支持与招聘引导，展示华泽睿孚的人才理念与团队氛围。',
  },
  cultureTitle: '在华泽睿孚，我们关心你的生活与成长',
  cultureDescription: '我们深知，安稳的生活与愉悦的心情，是追求梦想的基石，因此我们为你准备了更完整的工作与成长支持。',
  benefits: [
    {
      title: '稳稳的幸福 · 生活保障',
      icon: '/voolga/uploadfiles/image/join_icon5.svg?am9pbl9pY29uNS5zdmc=',
      points: [
        '具有竞争力的薪酬、年终奖、五险一金，为长期发展保驾护航。',
        '双休、全薪假期、法定节假日，保证工作与生活的平衡。',
        '免费工作午餐、交通与通讯补助、满勤奖，让日常支持更具体。',
        '节日福利和仪式感关怀，让每个重要节点都有温度。',
      ],
    },
    {
      title: '满满的快乐 · 活力氛围',
      icon: '/voolga/uploadfiles/image/join_icon6.svg?am9pbl9pY29uNi5zdmc=',
      points: [
        '团建活动、运动会、年会，在欢笑中凝聚团队。',
        '生日会、下午茶，用甜蜜犒赏忙碌的日常。',
        '辩论会等文化活动，让思辨与表达持续发生。',
      ],
    },
    {
      title: '无限的成长 · 持续投资',
      icon: '/voolga/uploadfiles/image/join_icon7.svg?am9pbl9pY29uNy5zdmc=',
      points: [
        '带薪培训覆盖从入职到进阶的发展阶段，公司为成长持续买单。',
        '在真实业务场景中承担责任，获得更快的实践反馈和职业成长。',
      ],
    },
  ],
  videoCover: '/voolga/uploadfiles/image/join_1.jpg?am9pbl8xLmpwZw==',
  videoSrc: '/voolga/uploadfiles/web/2025/11-10/vbcpupfawnuxrtqe.mp4?5pW35bCU5L2zIDA3MTHkuIrluILlrqPkvKDniYcubXA0',
  cta: {
    titleStrong: '更广阔的天地',
    titleLight: '我们一起去发现',
    actionLabel: '查看招聘岗位',
    actionLink: 'https://www.job5156.com/comp/2117784',
    background: '/voolga/uploadfiles/web/2025/11-24/v5gpvrh7kawh6yxk.jpg?5Yqg5YWl5oiR5Lus77yM5bqV5p2/5Zu&',
  },
}

export const dealerPage: SimpleContentPage = {
  hero: aboutPage.hero,
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '关于我们', to: '/ppts' },
  ],
  currentLabel: '经销商网络',
  subNav: aboutSubNav,
  sectionHeading: {
    eyebrow: 'Dealer',
    title: '经销商网络',
    description: '围绕区域网络、渠道布局与合作支持，逐步展示华泽睿孚的经销体系与服务能力。',
  },
  bodyTitle: '渠道布局持续拓展',
  bodyParagraphs: [
    '华泽睿孚正持续完善区域渠道布局，围绕重点市场推进合作网络建设与服务体系协同。',
    '目前已逐步形成以重点城市为核心、向周边区域辐射的渠道拓展思路，兼顾品牌展示、合作支持与终端落地。',
    '后续可结合区域分布、授权体系、渠道政策与联络方式，继续补充更完整的经销商网络信息。',
  ],
}

export const contactPage: ContactPageConfig = {
  hero: {
    title: '投资者关系',
    description: 'Investor Relations',
    image: '/voolga/uploadfiles/banner/ban_tzzgx.jpg?YmFuX3R6emd4LmpwZw==',
  },
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '投资者关系', to: '/gsgg' },
  ],
  currentLabel: '联系方式',
  subNav: investorSubNav,
    sectionHeading: {
      eyebrow: 'Contact',
      title: '联系方式',
      description: '当前已切换为华泽睿孚公开可整理的联系信息，后续你可以继续补充联络人、办公时间和更多渠道。',
    },
  officeTitle: '华泽睿孚商务联络',
  cards: [
    {
      label: '邮箱',
      value: 'HUAZERF@163.com',
      icon: '/voolga/uploadfiles/image/contact_1.png',
    },
    {
      label: '地址',
      value: '广州市黄埔区姬火路6号506房',
      icon: '/voolga/uploadfiles/image/contact_2.png',
    },
    {
      label: '园区',
      value: '中央城中巨科学创新城',
      icon: '/voolga/uploadfiles/image/contact_1.png',
    },
  ],
}

export const researchTeamPage: ShowcasePageConfig = {
  hero: researchPage.hero,
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '创新科研', to: '/yfpt' },
  ],
  currentLabel: '研发团队',
  subNav: researchSubNav,
  sectionHeading: {
    eyebrow: 'Team',
    title: '研发团队',
    description: '原站的图文数据已拆成结构化卡片，便于你继续扩展团队维度或补充更多科研人物与组织能力。',
  },
  cards: [
    {
      image: '/voolga/uploadfiles/web/2025/11-21/t55kpjdexn5cbz2y.jpg?56eR56CU5Yib5pawLeeglOWPkeWboumYny5qcGc=',
      title: '名校云集 · 高知团队奠基',
      metric: { label: '硕士及以上学历占比', value: '91%' },
      points: [
        '坚持研发高投入，秉承初心持续探索。',
        '汇聚多所知名高校优秀人才，以扎实专业的知识和前沿科研视野奠定研发基础。',
      ],
    },
    {
      image: '/voolga/uploadfiles/web/2025/11-21/raqgvtavejdg4j23.jpg?56eR56CU5Yib5pawLeeglOWPkeWboumYnzEuanBn',
      title: '经验领航 · 匠心传承品质',
      metric: { label: '10 年以上资深研发占比', value: '20%' },
      points: [
        '资深研发人员熟悉全流程，深谙行业趋势，是团队中的核心力量。',
        '通过传帮带模式推动年轻研发快速成长，为组织注入持续创新活力。',
      ],
    },
    {
      image: '/voolga/uploadfiles/web/2025/11-21/bjcxpajdjer71bwb.jpg?56eR56CU5Yib5pawLeeglOWPkeWboumYnzIuanBn',
      title: '专业互补 · 协同创造价值',
      metric: { label: '核心交叉领域', value: '5 大' },
      points: [
        '覆盖皮肤科学、分子生物学、临床医学、高分子与生物材料、生物发酵与合成生物学等方向。',
        '构建从皮肤靶点发现到产品产业落地的全链路协同机制，实现从实验室概念到消费级产品的转化。',
      ],
    },
  ],
}

export const transparentFactoryPage: ShowcasePageConfig = {
  hero: researchPage.hero,
  breadcrumbs: [
    { label: '首页', to: '/' },
    { label: '创新科研', to: '/yfpt' },
  ],
  currentLabel: '透明工厂',
  subNav: researchSubNav,
  sectionHeading: {
    eyebrow: 'Factory',
    title: '透明工厂',
    description: '把原站透明工厂页转换成结构化能力展示，后续可继续加入设备图集、车间实拍和工艺动画。',
  },
  cards: [
    {
      image: '/voolga/uploadfiles/web/2025/11-20/4gjp1zqtrm381k2x.jpg?N&',
      title: '产品安全 · 品质保障',
      metric: { label: '能力重点', value: '高标准原料与全自动控制' },
      points: [
        '使用国内外高品质原料和高标准工艺用水，与产品接触材质采用 316L 不锈钢，提升质量安全与稳定性。',
        '配制设备采用全自动控制系统，可对整个生产过程进行管理和监控，降低风险并提高操作效率。',
        '通过自动清洗与灭菌等环节满足 GMP 标准要求。',
      ],
    },
    {
      image: '/voolga/uploadfiles/web/2025/11-20/ebeu67w5afhdbwjg.jpg?N&',
      title: '全流程智能灌装与包装',
      metric: { label: '能力重点', value: '自动化联动产线' },
      points: [
        '灌装环节配备全自动面膜灌装机、激光打码、在线装量检测和视觉检测系统。',
        '包装与灌装组成联动产线，覆盖装盒、贴标、称重、塑封、热收缩、在线赋码、成像检测和自动装箱入库。',
        '实现每一个成品在质量体系、运输及分销流程中的可追溯管理。',
      ],
    },
    {
      image: '/voolga/uploadfiles/web/2025/11-20/b3ksg5x8acvyg8px.jpg?OOaciDI05pelKDEpLmpwZw==',
      title: '全链路质控体系',
      metric: { label: '能力重点', value: '严苛标准建立品质信赖' },
      points: [
        '质量检验流程覆盖原材料入库到成品出厂的每一个环节，确保产品质量持续稳定。',
        '通过明确的组织结构、检验职责、操作规程、取样方式和产品放行要求，为高品质产品提供坚实基础。',
      ],
    },
  ],
}

export const legalPages: Record<'/wzsm' | '/yssm', SimpleContentPage> = {
  '/wzsm': {
    hero: {
      title: '网站声明',
      description: '',
      image: '/voolga/uploadfiles/banner/ban_about.jpg?YmFuX2Fib3V0LmpwZw==',
    },
    breadcrumbs: [{ label: '首页', to: '/' }],
    currentLabel: '网站声明',
    sectionHeading: {
      eyebrow: 'Legal',
      title: '网站声明',
      description: '请在浏览与使用本网站相关内容前，仔细阅读并理解本声明所列示的使用规则与权责说明。',
    },
    bodyParagraphs: [
      '本网站所展示的文字、图片、视频及其他资料，仅用于企业形象展示、品牌传播与业务沟通参考，相关内容以实际业务披露及正式发布信息为准。',
      '未经华泽睿孚书面授权，任何单位或个人不得擅自复制、转载、修改、传播或用于其他商业用途；如需合作引用，请提前与公司取得联系。',
      '对于因网络传输、第三方链接或其他不可控因素造成的信息延迟、偏差或中断，公司将依据实际情况持续维护与更新，但不对由此产生的直接或间接损失承担额外责任。',
    ],
  },
  '/yssm': {
    hero: {
      title: '隐私声明',
      description: '',
      image: '/voolga/uploadfiles/banner/ban_about.jpg?YmFuX2Fib3V0LmpwZw==',
    },
    breadcrumbs: [{ label: '首页', to: '/' }],
    currentLabel: '隐私声明',
    sectionHeading: {
      eyebrow: 'Privacy',
      title: '隐私声明',
      description: '我们重视用户信息与隐私保护，并将依据合法、正当、必要原则处理相关数据。',
    },
    bodyParagraphs: [
      '当您通过本网站提交姓名、电话、邮箱、公司名称或其他业务咨询信息时，这些资料仅用于合作沟通、需求跟进与客户服务，不会被用于与业务无关的用途。',
      '华泽睿孚将采取合理的管理与技术措施保护信息安全，防止数据被未经授权访问、披露、篡改或丢失。',
      '如您希望查询、更正或删除已提交的信息，可通过网站公示的联系方式与我们取得联系，我们将在合理范围内尽快处理。',
    ],
  },
}
