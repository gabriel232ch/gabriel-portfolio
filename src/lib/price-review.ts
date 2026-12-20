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
    label: 'Hold for the pricing owner',
    action: 'Pricing page ($120/yr) and Help center ($84/yr) contradict each other. The check stops here instead of letting a model guess which price is real.',
  };
  if (quote === pricing) return {
    kind: 'match' as const,
    label: 'Direct query matched. Now check how buyers shortlist.',
    action: 'Both official pages match what AI said. Switch to “1. Budget query” to see what happens when a buyer does not name the brand.',
  };
  return {
    kind: 'stale' as const,
    label: 'Outdated price found, exact page pinpointed',
    action: 'At the real $120/yr fee, Pico Plum is over budget. Fix the 2024 launch post first, then run the same buyer question again.',
  };
}
