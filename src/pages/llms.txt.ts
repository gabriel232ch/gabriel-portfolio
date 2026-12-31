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

> AI Product Manager portfolio: shipped AI web products, deterministic factual guardrails, MCP workflows, and commercial analysis.

## AI product work

- FactVane (https://factvane.app/) — Live English product that finds where AI tools misquote SaaS prices, traces the sources, and delivers fixes. A public Typefully audit covers 16 answers from ChatGPT, Claude, Gemini, and Perplexity. See https://gabrielchen.me/work/ai-price-check/.
- YUYE (personal ledger) — Live multi-currency finance app on Cloudflare Pages and D1 with WebAuthn Passkey login, one-sentence natural-language postcard entry, an independent MCP server (v1.3+) that works with any AI supporting MCP and offers bank-card screenshot capture with preview-and-confirm idempotency, automatic separation of spending, prepaid passes, and transfers, and daily spending charts.
- Enterprise Content & Competitor Monitoring Agent — Multi-agent employer-brand prototype coordinating a Monitoring Agent (tracking 13 peer and major-tech pages for employer branding, benefits, and trending campaign formats), an Orchestrator Agent (comparing signals against the official fact base to propose prioritized actions for human sign-off), a Writer Agent using versioned Skills, reference examples, and a Phrasing-Polish Skill under Primary Agent fact-rule checks and quality scoring, followed by human edits and 1-click HTML release with fixed brand visuals; also supports multi-model API switching (AES-256-GCM) and official fact-base Q&A. See https://gabrielchen.me/work/enterprise-content-agent/.
- Candidate information research — Six employee interviews, 60 cross-platform AI answer evaluations, and a nine-page recruiting prototype built around real career trade-offs.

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
