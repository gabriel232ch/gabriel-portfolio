export const PORTFOLIO_ORIGIN = 'https://gabrielchen.me';

const englishPages = [
  {
    slug: 'home',
    title: 'Gabriel Chen — AI Product Portfolio',
    summary:
      'Independent AI products, evaluation rules, ChatGPT MCP workflows, and commercial analysis from Samsung, Avia Games, Olist, and Chanel.',
    path: '/',
  },
  {
    slug: 'ai-price-check',
    title: 'AI search check & factual guardrails',
    summary: 'Anonymized B2B AI product: zero-LLM free checks, buyer-intent evaluation, conflict-hold rules, and cross-model QA.',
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
    summary: '陈文涛的 AI 产品作品集：脱敏出海 B2B AI 搜索查错产品、余页 YUYE 个人账本（意式明信片与 ChatGPT MCP），以及可复用的多模型协作方法。',
  },
  'ai-price-check': {
    title: 'AI 报错价，该改哪一页？（脱敏）',
    summary: '脱敏出海 B2B 产品：免费查错零模型成本，按买家问法溯源，官网打架时交人确认，并用独立模型交叉审计。',
  },
  yuye: {
    title: '余页 YUYE｜先看草稿再入账的个人账本',
    summary: '跑在 Cloudflare Pages 和 D1 上的多币种账本，带 Passkey 登录、ChatGPT MCP 确认写入，以及 12 月重做的意式明信片。',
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
