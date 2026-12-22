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
    title: 'AI Price Check — Root-cause attribution & evaluation',
    summary: 'AI search price check tracing Bad Case root causes across stale sources, crawl gaps, and manual conflict review.',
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
    title: '陈文涛 Gabriel Chen｜AI 产品经理作品集',
    summary: '陈文涛的 AI 产品经理作品集：AI 报价核查、余页 YUYE 个人财务管家（自然语言与 ChatGPT MCP）、企业内容与竞品监测 Agent 平台。',
  },
  'ai-price-check': {
    title: 'AI 报价核查｜Bad Case 归因与评测设计',
    summary: '拆解 AI 搜索中的报价偏差归因，区分信源过时、抓取遗漏与官网冲突，并在边界处交由人工确认。',
  },
  yuye: {
    title: '余页 YUYE｜AI 记账，你的财务管家',
    summary: '支持自然语言一句话与截图记账（ChatGPT MCP）的多币种个人账本，自动区分消费、预付充值与内部转账。',
  },
  'enterprise-content-agent': {
    title: '企业内容 Agent 平台｜多 Agent 雇主品牌协作、Skill 写稿与出稿',
    summary: '多 Agent 协作的雇主品牌内容平台：覆盖同行与大厂动态监测 Agent、对照官方资料库的总控 Agent 建议、版本化 Skill 与措辞优化 Skill、主 Agent 初审、人工改稿及一键出 HTML。',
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
