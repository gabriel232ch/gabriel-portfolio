export const PORTFOLIO_ORIGIN = 'https://gabrielchen.me';

const englishPages = [
  {
    slug: 'home',
    title: 'Gabriel Chen — AI Product Portfolio',
    summary:
      'AI product portfolio combining buyer-facing AI products, deterministic guardrails, ChatGPT MCP architecture, and multi-agent workflows grounded in commercial & GTM analysis.',
    path: '/',
  },
  {
    slug: 'ai-price-check',
    title: 'AI search diagnostics & deterministic guardrails',
    summary: 'Anonymized B2B AI product case: zero-LLM free diagnostics, buyer-intent evaluation, conflict-arbitration gates, and adversarial cross-agent QA.',
    path: '/work/ai-price-check/',
  },
  {
    slug: 'yuye',
    title: 'YUYE — AI ledger with MCP safety & gallery redesign',
    summary: 'Full-stack personal finance app on Cloudflare Pages + D1 with WebAuthn Passkey, ChatGPT MCP preview-before-write safety, and a Dec 2026 Italian coastal gallery redesign.',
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
    summary: '陈文涛的 AI 产品经理作品集：匿名脱敏的出海 B2B AI 搜索诊断产品、余页 YUYE 全栈 AI 账本（MCP + 意式画廊改版），以及多 Agent 协作与商业分析实践。',
  },
  'ai-price-check': {
    title: '海外 B2B AI 搜索诊断与确定性防幻觉（脱敏）',
    summary: '拒绝黑盒 0–100 虚荣分：零 LLM 免费诊断、按买方意图评测、官方冲突人工裁定门禁，以及跨 Agent 对抗质检。',
  },
  yuye: {
    title: '余页 YUYE｜MCP 安全写入与意式画廊改版',
    summary: '部署于 Cloudflare Pages + D1 的多币种个人账本：WebAuthn Passkey、ChatGPT MCP 先预览后入账，以及 2026 年 12 月意式画廊与明信片体验重构。',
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
