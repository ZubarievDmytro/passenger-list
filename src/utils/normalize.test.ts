import { normalizeName } from './normalize';

describe('normalizeName', () => {
  it('trims and collapses extra whitespace', () => {
    expect(normalizeName('  Ada   Lovelace  ')).toBe('Ada Lovelace');
  });
});
