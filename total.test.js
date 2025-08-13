const maskCard = require('./total');

describe('Credit card masker (variant)', () => {

  test('produces a string for a valid case', () => {
    const out = maskCard('123456789012');
    expect(typeof out).toBe('string');
  });

  test('12-char example -> ********9012', () => {
    expect(maskCard('123456789012')).toBe('********9012');
  });

  test('16-char example preserves last 4', () => {
    expect(maskCard('AABBCCDDEEFFGGHH')).toBe('************GGHH');
  });

  test('13-char input works too', () => {
    expect(maskCard('abcdefghijklm')).toBe('*********jklm');
  });

  test('rejects 11-char input (too short)', () => {
    expect(maskCard('12345678901')).toBe('Invalid Credit Card');
  });

  test('rejects 17-char input (too long)', () => {
    expect(maskCard('12345678901234567')).toBe('Invalid Credit Card');
  });

  test('rejects empty string', () => {
    expect(maskCard('')).toBe('Invalid Credit Card');
  });

  test('throws TypeError for non-string', () => {
    expect(() => maskCard(123456789012)).toThrow(TypeError);
  });
});
