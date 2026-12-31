import { expect, it } from 'vitest';
import { currentPrice, retiredPrice, reviewPrice, scenarios } from '../../src/lib/price-review';

it('gives each published scenario its expected verdict', () => {
  for (const s of scenarios) {
    expect(reviewPrice(s.fee, currentPrice, s.secondPage).kind).toBe(s.id);
  }
});
it('defers a verdict even when the quote agrees with one official page', () => {
  for (const quote of [currentPrice, retiredPrice]) {
    expect(reviewPrice(quote, currentPrice, retiredPrice).kind).toBe('hold');
    expect(reviewPrice(quote, retiredPrice, currentPrice).kind).toBe('hold');
  }
});
