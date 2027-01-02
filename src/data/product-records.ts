// One line per product on the homepage. Dates and results match the case
// pages (ProductCase.astro) and the public résumé.
export type ProductSlug = 'ai-price-check' | 'yuye' | 'enterprise-content-agent';

interface Line { context: string; result: string }

export const productRecords: Record<ProductSlug, { en: Line; zh: Line }> = {
  'ai-price-check': {
    en: { context: 'Solo project since November 2026.', result: 'Three company audits finished.' },
    zh: { context: '独立项目，2026 年 11 月开始。', result: '已完成 3 家公司的检测。' },
  },
  yuye: {
    en: { context: 'Solo project since October 2026. I use it every day.', result: 'Six early users have tested it.' },
    zh: { context: '独立项目，2026 年 10 月开始，我自己每天在用。', result: '6 位早期用户试用过。' },
  },
  'enterprise-content-agent': {
    en: { context: 'Internship project since August 2026.', result: 'It cut my drafting time from 2–\u20603 hours to 20–\u206030 minutes.' },
    zh: { context: '实习项目，2026 年 8 月开始。', result: '我写一篇初稿，从 2–\u20603 小时缩短到 20–\u206030 分钟。' },
  },
};
