import {
  PORTFOLIO_PAGES,
  getPortfolioPageUrl,
} from '../lib/portfolio-pages';

export const prerender = true;

export function GET(): Response {
  const pageList = PORTFOLIO_PAGES.map(
    (page) => `- [${page.title}](${getPortfolioPageUrl(page)}): ${page.summary}`,
  ).join('\n');

  const content = `# Gabriel Chen

> AI product management projects informed by international business. Try an AI search evaluation and a ledger prototype, or explore how I coordinate research agents.

## Product work

- AI search evaluation — I tested four types of questions on four platforms for one product. Two recommendation responses cited a previous price. I launched an English sample report and began outreach.
- YUYE — I simplified the web trial after friends found my personal setup too busy. My own ledger connects to ChatGPT via MCP and requires approval before saving.
- Agent orchestration — After three case studies, I used a shared brief and evidence requirements to run two more in parallel. See https://gabrielchen.me/#workflow for the review steps.
- Candidate research — I interviewed six employees, evaluated 60 answers and designed a nine-page recruiting prototype.

## Market experience and research

- Samsung sales operations — I investigated falling refrigerator market share in South China. Comparing sales and model specifications by price band revealed a 550–600 L gap at RMB 8,000–10,000. The HQ lead forwarded my two reports to regional general managers for business reviews.
- Channel operations — I reviewed price exceptions, tracked dealer targets and used Power Query to cut my own preparation time for four-channel weekly reports from about two hours to one per run.
- Market research — My other studies cover Olist delivery timing and Chanel pricing.

## Contact

- Email: gabrielchen060@gmail.com
- LinkedIn: https://www.linkedin.com/in/wentao-chen-476155367
- GitHub: https://github.com/gabriel232ch
- Resume PDF (EN): https://gabrielchen.me/resume/Gabriel-Chen-Resume-EN.pdf
- Resume PDF (ZH): https://gabrielchen.me/resume/Gabriel-Chen-Resume-ZH.pdf
- Timezone: UTC+8 (async-first, flexible Europe & US overlap)

## Public pages

${pageList}

## Machine-readable access

- Portfolio index: https://gabrielchen.me/api/portfolio.json
- Read-only MCP endpoint: https://gabrielchen.me/mcp
- MCP tools: list_portfolio_pages, search_portfolio, read_portfolio_page

The MCP endpoint reads only the public pages listed above. Olist source orders, identifiers, and review text are not exposed.
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
