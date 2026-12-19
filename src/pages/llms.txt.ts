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

> AI Product Manager combining commercial & sales-operations analysis with full-stack AI execution. I define buyer-facing AI products, deterministic guardrails, and multi-agent workflows—and ship them to production.

## AI product work

- B2B AI search diagnostics (anonymized) — Independent overseas B2B product built around verifiable claims instead of black-box 0–100 scores. Combines a zero-LLM free entry check (protecting unit economics), four-platform buyer-intent evaluation, deterministic verbatim & first-party conflict gates, and adversarial cross-agent QA. Brand, niche, pricing figures, and exact stack are anonymized.
- YUYE (full-stack AI ledger) — Production multi-currency personal finance app on Cloudflare Pages + D1 with WebAuthn Passkey auth, an independent ChatGPT MCP server (v1.3+) enforcing preview-before-write and idempotency, prepaid-entitlement accounting rules, and a December 2026 Italian coastal gallery & natural-language postcard redesign.
- AI-native workflow & agent governance — Red-team-first product specs, adversarial cross-agent QA, reusable editorial skills with gold examples and regression checks, a multi-gate research harness validated on Canva and GitLab, and single-source Markdown/Linear/Git release governance. See https://gabrielchen.me/#workflow.
- Candidate information research — Six employee interviews, 60 cross-platform AI answer evaluations, and a nine-page decision-driven recruiting prototype.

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
