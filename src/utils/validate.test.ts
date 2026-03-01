import { validateName } from './validate';

describe('validateName', () => {
  it('rejects empty values', () => {
    expect(validateName('')).toBe('Name is required');
  });

  it('rejects non-letter characters', () => {
    expect(validateName('Ada99')).toBe(
      'Name can only contain letters (no numbers or special characters)'
    );
  });

  it('rejects too short values', () => {
    expect(validateName('A')).toBe('Name is too short');
  });

  it('rejects too long values', () => {
    const longName = 'A'.repeat(51);
    expect(validateName(longName)).toBe('Name is too long');
  });

  it('accepts valid names', () => {
    expect(validateName('Ada Lovelace')).toBeNull();
  });
});
