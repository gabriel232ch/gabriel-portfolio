export const PORTFOLIO_ORIGIN = 'https://gabrielchen.me';

const englishPages = [
  {
    slug: 'home',
    title: 'Gabriel Chen — Portfolio',
    summary:
      'Gabriel Chen builds AI products and tests what buyers see in AI search. Try two demos, explore his sales analysis at Samsung and see how he works with AI.',
    path: '/',
  },
  {
    slug: 'ai-price-check',
    title: 'Checking prices in AI recommendations',
    summary: 'An interactive price review and the release decision behind a 16-answer test across four AI platforms. See how buyer intent and conflicting sources change the verdict.',
    path: '/work/ai-price-check/',
  },
  {
    slug: 'yuye',
    title: 'YUYE, a ledger that asks first',
    summary: 'How feedback from friends changed the first entry in YUYE. Edit a draft, compare a transfer with a purchase and explore the rules behind the ledger.',
    path: '/work/yuye/',
  },
  {
    slug: 'chanel',
    title: 'How Chanel Navigated the Luxury Slowdown',
    summary:
      'Chanel’s sales, profit and cash flow from FY2023 to FY2025, with a separate August 2026 comparison of listed handbag prices.',
    path: '/work/luxury-handbag-pricing-architecture/',
  },
  {
    slug: 'olist',
    title: 'Olist Marketplace Analysis',
    summary:
      'A study of which delivery problems persisted, when customers submitted reviews and which interventions merit a test.',
    path: '/work/olist-marketplace-analysis/',
  },
  {
    slug: 'smaller-companies',
    title: 'Why Do Some People Choose Smaller Companies?',
    summary:
      'An anonymized study of candidate questions, employee interviews and gaps in 60 AI answers across five platforms.',
    path: '/work/why-some-people-choose-smaller-companies/',
  },
] as const;

const chinesePages = {
  home: {
    title: '陈文涛 Gabriel Chen｜AI 产品作品集',
    summary: '体验 AI 报价核查和余页记账，了解我在三星做过的销售运营分析，以及我与 AI 协作的方式。',
  },
  'ai-price-check': {
    title: '如何核查 AI 推荐里的报价',
    summary: '改变买家的问法和帮助中心的价格，查看判断如何变化。了解四个平台、16 条回答背后的发布决策。',
  },
  yuye: {
    title: '余页｜确认后再入账',
    summary: '试着改正地铁费的分类、区分转账和消费，看看朋友的反馈如何改变了第一次记账的流程。',
  },
  chanel: {
    title: '奢侈品行业放缓，香奈儿如何应对？',
    summary: '追踪香奈儿 2023 至 2025 财年的营收、利润与现金流，另用 2026 年 8 月的手袋标价比较品牌定位。',
  },
  olist: {
    title: 'Olist 巴西电商研究',
    summary: '哪些配送问题持续存在？买家何时打分？结合订单和评价记录确定优先验证的运营措施。',
  },
  'smaller-companies': {
    title: '为什么有人选择小公司？',
    summary: '结合候选人关心的问题、员工访谈和五个 AI 平台的 60 条回答，研究求职信息中的缺口。',
  },
} as const;

export const PORTFOLIO_PAGES = [
  ...englishPages,
  ...englishPages.map(({slug,path}) => ({
    ...chinesePages[slug], slug: `zh-${slug}` as const, path: `/zh${path}` as const,
  })),
] as const;

export type PortfolioPage = (typeof PORTFOLIO_PAGES)[number];
export type PortfolioPageSlug = PortfolioPage['slug'];

export function getPortfolioPage(slug: string): PortfolioPage | undefined {
  return PORTFOLIO_PAGES.find((page) => page.slug === slug);
}

export function getPortfolioPageByPath(path: string): PortfolioPage | undefined {
  return PORTFOLIO_PAGES.find((page) => page.path === path);
}

export function getPortfolioPageUrl(page: PortfolioPage): string {
  return new URL(page.path, PORTFOLIO_ORIGIN).toString();
}
