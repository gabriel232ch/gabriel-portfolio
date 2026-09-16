import { describe, expect, it } from 'vitest';
import { HOME_STATE, HOME_WORK_SLUGS } from '../../src/data/home';
import { LUXURY_FLAGSHIP } from '../../src/data/luxury';

describe('Home content contract', () => {
  it('locks the approved Selected Work order', () => {
    expect(HOME_WORK_SLUGS).toEqual([
      'luxury-handbag-pricing-architecture',
      'olist-marketplace-analysis',
      'competitive-positioning-against-giants',
    ]);
  });

  it('exposes one primary thread, two side threads, and two real reading paths', () => {
    expect(HOME_STATE.reading).toHaveLength(2);
    expect(HOME_STATE.now.side).toHaveLength(2);
    expect(HOME_STATE.now.primary.title).toBe('Employer Brand / GEO at [employer]');
  });

  it('offers two real starting points without invented activity dates', () => {
    expect(HOME_STATE.reading.map((item) => item.href)).toEqual(['#work', '#olist']);
    expect(HOME_STATE.reading.every((item) => !('date' in item))).toBe(true);
  });

  it('does not pretend a personal photo or archive entry exists', () => {
    expect(HOME_STATE.personalSnapshot).toBeNull();
    expect(HOME_STATE.archive).toBeNull();
  });

  it('keeps the flagship release facts source-backed and explicit', () => {
    expect(LUXURY_FLAGSHIP.release.commit).toBe('b59f90e');
    expect(LUXURY_FLAGSHIP.snapshot.acceptedObservations).toBe(41);
    expect(LUXURY_FLAGSHIP.snapshot.numericPrices).toBe(35);
    expect(LUXURY_FLAGSHIP.architecture.map((market) => market.market)).toEqual(['FR', 'US']);
    expect(LUXURY_FLAGSHIP.financial.period).toBe('Chanel consolidated / FY2020–FY2025');
  });
});
