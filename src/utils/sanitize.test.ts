import { sanitizeName } from './sanitize';

describe('sanitizeName', () => {
  it('removes angle brackets', () => {
    expect(sanitizeName('Jane <Doe>')).toBe('Jane Doe');
  });
});
