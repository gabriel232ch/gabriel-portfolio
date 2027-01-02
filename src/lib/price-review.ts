// Figures from FactVane's public Typefully report (30 November 2026):
// https://factvane.app/sample/
// Creator costs $99 a year, billed annually, or $8.25 a month.
export const currentPrice = 8.25;
export const retiredPrice = 12.5;

export const scenarios = [
  {
    id: 'stale' as const,
    tab: '1. Recommendation',
    prompt: '“What are the best minimalist social media schedulers for X and LinkedIn…?”',
    reply: 'Claude: Typefully, from about',
    fee: retiredPrice,
    quoted: '$12.50',
    citation: 'third-party roundups',
    secondPage: null,
    badge: '$4.25/mo too high',
  },
  {
    id: 'match' as const,
    tab: '2. Direct question',
    prompt: '“How much does Typefully cost in 2026…?”',
    reply: 'Gemini: $99 a year, about',
    fee: currentPrice,
    quoted: '$8.25',
    citation: 'typefully.com and three other sites',
    secondPage: null,
    badge: 'Matches official price',
  },
  {
    id: 'hold' as const,
    tab: '3. Official conflict',
    prompt: '“What are the best minimalist social media schedulers for X and LinkedIn…?”',
    reply: 'Gemini: Typefully, about',
    fee: retiredPrice,
    quoted: '$12.50–$15',
    citation: 'third-party roundups',
    secondPage: retiredPrice,
    badge: 'Official pages disagree',
  },
] as const;

// Two official pages have equal standing, so neither settles a conflict.
export function reviewPrice(quote: number, pricing: number, secondPage: number | null) {
  if (secondPage !== null && pricing !== secondPage) return {
    kind: 'hold' as const,
    label: 'A person confirms the current price',
    action: 'An old Typefully blog post still said $12.50. Once the price is confirmed, the fix files correct that page.',
  };
  if (quote === pricing) return {
    kind: 'match' as const,
    label: 'The direct question got the right price',
    action: 'All four AI tools passed this one. Switch to “1. Recommendation” to see what changes.',
  };
  return {
    kind: 'stale' as const,
    label: 'Old price traced to its source',
    action: 'Outdated third-party roundups still listed $12.50. The report includes a correction to send them.',
  };
}
