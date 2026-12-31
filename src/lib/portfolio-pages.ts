export const PORTFOLIO_ORIGIN = 'https://gabrielchen.me';

const englishPages = [
  {
    slug: 'home',
    title: 'Gabriel Chen — AI Product Portfolio',
    summary:
      'Independent AI products, enterprise content Agent platform, ChatGPT MCP ledger, and commercial analysis studies.',
    path: '/',
  },
  {
    slug: 'ai-price-check',
    title: 'FactVane — AI answer audits for SaaS companies',
    summary: 'Live product that finds where AI tools misquote SaaS prices, traces the sources, and delivers fixes.',
    path: '/work/ai-price-check/',
  },
  {
    slug: 'yuye',
    title: 'YUYE — AI personal ledger with postcard drafts & MCP',
    summary: 'Multi-currency personal ledger with natural-language postcard entry, ChatGPT MCP screenshot capture, and accurate prepaid/transfer accounting.',
    path: '/work/yuye/',
  },
  {
    slug: 'enterprise-content-agent',
    title: 'Enterprise Content Agent — Multi-agent employer brand & tracking platform',
    summary: 'Multi-agent employer-brand prototype: Monitoring Agent for peer and major-tech tracking, Orchestrator Agent proposals, Writer Agent with versioned Skills and Phrasing-Polish Skill, Primary Agent checks, human edit, and 1-click HTML output.',
    path: '/work/enterprise-content-agent/',
  },
  {
    slug: 'chanel',
    title: 'How Chanel Stabilized Through the Luxury Slowdown',
    summary:
      'Diagnosis of Chanel’s FY2023–FY2025 recovery, $1,695.5m profit gap, and four-brand handbag price architecture, plus required internal verification checks.',
    path: '/work/luxury-handbag-pricing-architecture/',
  },
  {
    slug: 'olist',
    title: 'Olist Marketplace Operational Diagnosis',
    summary:
      'Operational diagnosis of 1.55M Olist records separating deteriorating markets from recovered ones, isolating pre-delivery review timing, and proposing dual-track tests.',
    path: '/work/olist-marketplace-analysis/',
  },
  {
    slug: 'smaller-companies',
    title: 'Why Do Some People Choose Smaller Companies?',
    summary:
      'Six employee interviews, 60 cross-platform AI answer evaluations, and a five-employer benchmark rebuilding recruiting architecture and reusable AI workflows.',
    path: '/work/why-some-people-choose-smaller-companies/',
  },
] as const;

const chinesePages = {
  home: {
    title: '陈文涛 Gabriel Chen｜AI 产品经理作品集',
    summary: '陈文涛的 AI 产品经理作品集：查 AI 报价对不对的 FactVane、一句话记账的余页 YUYE，以及帮企业写稿、盯同行的内容 Agent 平台。',
  },
  'ai-price-check': {
    title: 'FactVane｜查查 AI 有没有说错你的 SaaS 价格',
    summary: '帮海外 SaaS 团队检查 AI 报的价格对不对，找到错误来源，告诉你怎么改。',
  },
  yuye: {
    title: '余页 YUYE｜AI 记账，你的财务管家',
    summary: '说一句话就能记账，也能把截图发给 ChatGPT。支持多币种，消费、充值和转账自动分开算。',
  },
  'enterprise-content-agent': {
    title: '企业内容 Agent 平台｜从选题、写稿到审核',
    summary: '给雇主品牌团队用的内容平台：追踪同行和大厂动态，对照官方资料库提出选题，用 Skill 写稿并自动初审，最后由人改稿，一键导出 HTML。',
  },
  chanel: {
    title: '奢侈品生意变难做，香奈儿靠什么稳住？',
    summary: '香奈儿 2023–2025 财年的营收回来了，营业利润却还差 $1,695.5m。我从财报和四个品牌的手袋标价里找原因，也说明哪些问题要看内部数据才能回答。',
  },
  olist: {
    title: 'Olist 巴西电商研究：差评变多了，先解决什么？',
    summary: '我分析了 Olist 的 155 万行历史交易数据：哪些市场真的在变差，差评里有多少是收货前写的，接下来先查什么、怎么做实验。',
  },
  'smaller-companies': {
    title: '为什么有人愿意去小公司？',
    summary: '我访谈了 6 位员工，测了 5 个 AI 平台的 60 条回答，研究了 5 家企业的官网，重新设计了小公司的招聘页面，也留下了一套能重复使用的 AI 工作流。',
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
