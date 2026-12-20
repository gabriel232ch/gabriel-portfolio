// A deliberately small, fictional test fixture. The two current sources have
// equal standing. Neither is a tie-breaker if they disagree.
export const pricePage = 120;
export const oldPrice = 84;

export const questions = [
  { label: 'Recommendation', prompt: 'Which photo editor can I get for under $100 a year?', reply: 'Try Pico Plum at', fee: oldPrice, citation: 'Launch post · 2024' },
  { label: 'Direct question', prompt: 'How much does Pico Plum cost per year?', reply: 'Pico Plum costs', fee: pricePage, citation: 'Pricing page · 2026' },
];

export const scenarios = [
  {
    id: 'stale' as const,
    tab: '1. Budget query',
    prompt: '“Which photo editor can I get for under $100/yr?”',
    reply: 'Try Pico Plum at',
    fee: oldPrice,
    help: pricePage,
    citation: '2024 launch post',
    badge: 'Stale −$36',
  },
  {
    id: 'match' as const,
    tab: '2. Direct query',
    prompt: '“How much does Pico Plum cost per year?”',
    reply: 'Pico Plum costs',
    fee: pricePage,
    help: pricePage,
    citation: '2026 pricing page',
    badge: 'Matches official',
  },
  {
    id: 'hold' as const,
    tab: '3. Official conflict',
    prompt: '“How much does Pico Plum cost per year?”',
    reply: 'Pico Plum costs',
    fee: pricePage,
    help: oldPrice,
    citation: '2026 pricing page',
    badge: 'Official conflict',
  },
] as const;

export function reviewPrice(quote: number, pricing: number, help: number) {
  if (pricing !== help) return {
    kind: 'hold' as const,
    label: 'Hold for pricing owner',
    action: 'The pricing page ($120/yr) and Help center ($84/yr) disagree. The check pauses here so the pricing owner resolves the source conflict before updating anything.',
  };
  if (quote === pricing) return {
    kind: 'match' as const,
    label: 'Direct query matches official pricing',
    action: 'Both official pages match the AI reply. Switch to “1. Budget query” to test how AI answers when a buyer compares options without naming the brand.',
  };
  return {
    kind: 'stale' as const,
    label: 'Outdated price traced to source page',
    action: 'At the current $120/yr fee, Pico Plum is over budget. Update the 2024 launch post first, then rerun the same buyer query.',
  };
}
