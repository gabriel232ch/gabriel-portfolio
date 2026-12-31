export const PORTFOLIO_ORIGIN = 'https://gabrielchen.me';

const englishPages = [
  {
    slug: 'home',
    title: 'Gabriel Chen — AI Product Portfolio',
    summary:
      'AI products I built, from AI answer audits to a personal ledger, plus commercial research.',
    path: '/',
  },
  {
    slug: 'ai-price-check',
    title: 'FactVane — AI answer audits for SaaS companies',
    summary: 'Live product that finds SaaS prices AI tools get wrong, traces the source, and says how to fix it.',
    path: '/work/ai-price-check/',
  },
  {
    slug: 'yuye',
    title: 'YUYE — Tell your AI what you spent',
    summary: 'Personal ledger that connects to any AI that supports MCP: log spending with a sentence or screenshot, then ask what’s left in your budget.',
    path: '/work/yuye/',
  },
  {
    slug: 'enterprise-content-agent',
    title: 'Enterprise Content Agent — AI drafts that follow the company’s rules',
    summary: 'Content platform for an employer-brand team: AI agents follow other employers, suggest topics, write drafts to the company’s rules, and check the facts. People choose the topics and approve every article.',
    path: '/work/enterprise-content-agent/',
  },
  {
    slug: 'chanel',
    title: 'How Chanel Stabilized Through the Luxury Slowdown',
    summary:
      'How complete Chanel’s FY2023–FY2025 recovery was, what explains the $1,695.5m profit gap, and how its handbag prices compare with three rivals.',
    path: '/work/luxury-handbag-pricing-architecture/',
  },
  {
    slug: 'olist',
    title: 'Olist Marketplace Operational Diagnosis',
    summary:
      'What 1.55M Olist records say about which markets were getting worse, how many reviews were written before delivery, and what to test next.',
    path: '/work/olist-marketplace-analysis/',
  },
  {
    slug: 'smaller-companies',
    title: 'Why Do Some People Choose Smaller Companies?',
    summary:
      'Six employee interviews, 60 AI answers, and five employers’ websites, turned into a new careers site prototype and reusable AI workflows.',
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
    title: '余页 YUYE｜花了多少，跟 AI 说一声',
    summary: '接入任何支持 MCP 的 AI，说句话、发张图就能记账，还能问它这个月花了多少、还剩多少预算。',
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
