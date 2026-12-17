import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { HOME_STATE } from '../../src/data/home';
import { LUXURY_SLOWDOWN_CHANEL, LUXURY_SLOWDOWN_PEERS } from '../../src/data/luxury';
import { olistResearch } from '../../src/data/olist-research';

it('reconciles the review timing split to each public CSV and every delay band', () => {
  for (const name of ['review_before_delivery.csv', 'review_after_delivery.csv', 'review_timing.csv'] as const) {
    const [header, ...rows] = readFileSync('public/research/olist/' + name, 'utf8').trim().split(/\r?\n/);
    const keys = header.split(',');
    const published = rows.map(line => Object.fromEntries(line.split(',').map((value, i) =>
      [keys[i], keys[i] === 'band' ? value : Number(value)])));
    expect(published).toEqual(olistResearch[name]);
  }
  for (const all of olistResearch['review_timing.csv']) {
    const before = olistResearch['review_before_delivery.csv'].find(row => row.band === all.band)!;
    const after = olistResearch['review_after_delivery.csv'].find(row => row.band === all.band)!;
    expect(before.reviewed).toBe(all.answered_before_delivery);
    expect(before.reviewed + after.reviewed).toBe(all.reviewed);
    expect(before.low + after.low).toBe(all.low);
    if (all.band === 'late8plus') {
      const share = (100 * before.reviewed / all.reviewed).toFixed(2);
      expect(HOME_STATE.projects.olist.highlight).toContain(share + '%');
    }
  }
});

it('keeps year-on-year comparable growth distinct from recovery to the FY2023 baseline', () => {
  const [base, , recent] = LUXURY_SLOWDOWN_CHANEL;
  const text = HOME_STATE.projects.chanel.results;
  expect(text).toContain(LUXURY_SLOWDOWN_PEERS[0].fy2025.slice(1) + ' comparable growth');
  for (const measure of ['revenue', 'operatingProfit', 'freeCashFlow'] as const) {
    expect(text).toContain((100 * recent[measure] / base[measure]).toFixed(1) + '%');
  }
});

it('uses answer timestamps and the selected-review denominator in every comparison', async () => {
  const { reviewBands } = await import('../../src/data/review-bands');
  expect(reviewBands.map(b => [b.answers, b.reviewed, b.percent])).toEqual([
    [91,834,'10.91'], [1028,1437,'71.54'], [1678,1723,'97.39'],
  ]);
  expect(reviewBands[2].sentence).toContain('1,678 of 1,723 selected reviews');
  expect(HOME_STATE.projects.smallerCompanies.shift).toContain('40 of 60 answers');
  expect(HOME_STATE.projects.smallerCompanies.status).toContain('I’d test whether a reader can describe the job accurately');
});
