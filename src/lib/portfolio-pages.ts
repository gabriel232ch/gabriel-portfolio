export const PORTFOLIO_ORIGIN = 'https://gabrielchen.me';

const englishPages = [
  {
    slug: 'home',
    title: 'Gabriel Chen — AI Product Portfolio',
    summary:
      'Independent AI products, buyer-intent evaluation, ChatGPT MCP workflows, and commercial analysis studies.',
    path: '/',
  },
  {
    slug: 'ai-price-check',
    title: 'AI search check & factual guardrails',
    summary: 'Anonymized B2B AI product: tiered deterministic pre-checks, buyer-intent evaluation, source attribution, conflict holds, and cross-model QA.',
    path: '/work/ai-price-check/',
  },
  {
    slug: 'yuye',
    title: 'YUYE — Personal ledger with postcard drafts & MCP',
    summary: 'Multi-currency ledger on Cloudflare Pages and D1 with Passkey login, ChatGPT MCP approval flow, and a December 2026 Italian gallery redesign.',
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
    title: '陈文涛 Gabriel Chen｜AI 产品经理作品集',
    summary: '陈文涛的 AI 产品经理作品集：脱敏出海 B2B AI 搜索报价核查产品、余页 YUYE 个人账本（明信片草稿与 ChatGPT MCP），以及 AI 协作与研究工作流。',
  },
  'ai-price-check': {
    title: 'AI 搜索报价核查与防幻觉设计（脱敏）',
    summary: '脱敏出海 B2B 产品：确定性初筛控制推理成本，按买家选型意图评测并定位偏差来源页，官方口径冲突时交人工确认。',
  },
  yuye: {
    title: '余页 YUYE｜先预览再确认的 AI 个人账本',
    summary: '部署于 Cloudflare Pages 与 D1 的多币种个人账本，集成 Passkey 登录、ChatGPT MCP 确认写入及 2026 年 12 月意式画廊改版。',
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
