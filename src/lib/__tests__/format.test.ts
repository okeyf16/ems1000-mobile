import { describe, expect, it } from '@jest/globals';

import { formatAge, isStale, STALE_AFTER_S } from '../format';

describe('formatAge — "updated X ago"', () => {
  it.each([
    [0, 'updated 0 s ago'],
    [34, 'updated 34 s ago'],
    [212, 'updated 4 min ago'],
    [5400, 'updated 2 h ago'],
    [200_000, 'updated 2 d ago'],
  ])('%i s → %s', (age, text) => {
    expect(formatAge(age)).toBe(text);
  });

  it('never shows a negative age', () => {
    expect(formatAge(-5)).toBe('updated 0 s ago');
  });
});

describe('isStale — data greys out after 150 s (contract v0.3)', () => {
  it('uses the agreed threshold', () => {
    expect(STALE_AFTER_S).toBe(150);
  });

  it('is fresh at the threshold and stale just after it', () => {
    expect(isStale(150)).toBe(false);
    expect(isStale(151)).toBe(true);
  });
});
