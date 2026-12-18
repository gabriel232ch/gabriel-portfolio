export const PORTFOLIO_ORIGIN = 'https://gabrielchen.me';

const englishPages = [
  {
    slug: 'home',
    title: 'Gabriel Chen — Portfolio',
    summary:
      'Explore AI search evaluation, a ledger connected to ChatGPT via MCP, and multi-agent research. See how Gabriel tests assumptions and reaches prospective users.',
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
    summary: '陈文涛的 AI 产品作品集。体验 AI 搜索评测和余页记账，查看多 Agent 调研分工、产品决策和用户反馈。',
  },
  'ai-price-check': {
    title: 'AI 推荐产品时，为什么会报错价？',
    summary: '直接问年费，四个平台都答对了。换成请 AI 推荐产品，有两个报了旧价。我从 16 条回答中追查报价的出处。',
  },
  yuye: {
    title: '余页｜AI 帮你记账，确认后再保存',
    summary: '地铁费被错分到购物，给自己转账又该怎么算？在余页试着记两笔，看看我为什么坚持让用户先确认。',
  },
  chanel: {
    title: '香奈儿的营收回升了，利润呢？',
    summary: '我对比了香奈儿 2023 至 2025 财年的营收、利润和现金流，又用 2026 年 8 月的手袋标价比较四个品牌的定价。',
  },
  olist: {
    title: 'Olist 巴西电商研究',
    summary: '哪些地方还在频繁延误？买家打低分时收到货了吗？我按月核对配送情况，又逐单比对签收和评价时间。',
  },
  'smaller-companies': {
    title: '为什么有人愿意去小公司？',
    summary: '我访谈了 6 位员工，核查了 5 个 AI 平台的 60 条回答，把求职者关心的问题做成招聘网站的入口。',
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
