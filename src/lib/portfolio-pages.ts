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
    summary: 'Live audit tool for SaaS teams. It finds pricing errors in AI answers, traces their sources, and provides the corrections.',
    path: '/work/ai-price-check/',
  },
  {
    slug: 'yuye',
    title: 'YUYE — Natural-language ledger',
    summary: 'Natural-language ledger that connects to any AI supporting MCP. Enter a sentence or a screenshot to record spending, and query monthly totals and remaining budget.',
    path: '/work/yuye/',
  },
  {
    slug: 'enterprise-content-agent',
    title: 'Enterprise Content Agent — AI drafts that follow the company’s rules',
    summary: 'Content production tool for an employer-brand team. AI agents track other employers, propose topics, draft to the company’s editorial rules and check facts. Editors choose the topics and approve every article.',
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
    title: '陈文涛 Gabriel Chen｜AI 产品作品集',
    summary: '陈文涛的 AI 产品与商业分析作品：AI 报价核验工具 FactVane、自然语言记账工具余页 YUYE、企业内容 Agent 平台，以及商业与数据分析项目。',
  },
  'ai-price-check': {
    title: 'FactVane｜面向 SaaS 团队的 AI 回答核验工具',
    summary: '面向海外 SaaS 团队的 AI 回答核验工具：发现 AI 报价错误，定位来源，并给出修改方案。',
  },
  yuye: {
    title: '余页 YUYE｜自然语言记账工具',
    summary: '自然语言记账工具，可接入支持 MCP 的 AI：以一句话或截图录入，并可查询当月支出与剩余预算。',
  },
  'enterprise-content-agent': {
    title: '企业内容 Agent 平台｜选题、起草与事实核查',
    summary: '面向雇主品牌团队的内容生产工具：追踪竞品动态，对照官方资料库提出选题，以 Skill 起草并自动初审，经人工修订后导出 HTML。',
  },
  chanel: {
    title: '奢侈品行业放缓，香奈儿如何企稳',
    summary: '香奈儿 2023–2025 财年业绩恢复与 $1,695.5m 营业利润缺口分析：对照合并财报与四个品牌的手袋标价，并列出需要内部数据验证的问题。',
  },
  olist: {
    title: 'Olist 巴西电商研究：配送与评价分析',
    summary: '基于 Olist 155 万行历史交易数据的配送与评价分析：识别近期表现下滑的市场，检验评价与收货的先后顺序，并提出排查与实验方案。',
  },
  'smaller-companies': {
    title: '为什么有人选择小公司？',
    summary: '访谈 6 位员工，测试 5 个 AI 平台的 60 条回答，调研 5 家企业官网，据此完成小型企业的招聘网站原型，并沉淀为可复用的 AI 工作流。',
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
