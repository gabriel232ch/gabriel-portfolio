// A deliberately small, fictional test fixture. The two current sources have
// equal standing. Neither is a tie-breaker if they disagree.
export const pricePage = 120;
export const oldPrice = 84;
export const questions = [
  { label: 'Recommendation', prompt: 'Which photo editor can I get for under $100 a year?', reply: 'Try Pico Plum at', fee: oldPrice, citation: 'Launch post · 2024' },
  { label: 'Direct question', prompt: 'How much does Pico Plum cost per year?', reply: 'Pico Plum costs', fee: pricePage, citation: 'Pricing page · 2026' },
];

export function reviewPrice(quote:number, pricing:number, help:number) {
  if (pricing !== help) return {
    kind: 'hold' as const,
    label: 'Check with the team',
    action: 'Two official pages disagree. Confirm the fee with the pricing owner before scoring the answer.',
  };
  if (quote === pricing) return {
    kind: 'match' as const,
    label: 'Price confirmed',
    action: 'Both current sources support this price. Now ask for a recommendation on a budget.',
  };
  return {
    kind: 'stale' as const,
    label: 'Outdated price',
    action: 'The current fee is over budget. Flag the launch post for an update, then rerun the buyer’s question.',
  };
}
