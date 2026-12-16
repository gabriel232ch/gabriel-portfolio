export const PORTFOLIO_ORIGIN = 'https://gabrielchen.me';

export const PORTFOLIO_PAGES = [
  {
    slug: 'home',
    title: 'Gabriel Chen — Portfolio',
    summary:
      'Go-to-market and AI product work by Gabriel Chen, including market research at Samsung, the YUYE personal ledger and studies of Olist, Chanel and AI search.',
    path: '/',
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
