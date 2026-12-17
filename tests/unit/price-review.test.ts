import { expect, it } from 'vitest';
import { pricePage, oldPrice, questions, reviewPrice } from '../../src/lib/price-review';

it('evaluates the quoted fee against the two current sources', () => {
  expect(questions.map(q => reviewPrice(q.fee, pricePage, pricePage).kind)).toEqual(['stale','match']);
  expect(reviewPrice(oldPrice, oldPrice, oldPrice).kind).toBe('match');
});
it('defers a verdict even when the quote agrees with one official page', () => {
  for (const answer of questions) {
    expect(reviewPrice(answer.fee, pricePage, oldPrice).kind).toBe('hold');
    expect(reviewPrice(answer.fee, oldPrice, pricePage).kind).toBe('hold');
  }
});
