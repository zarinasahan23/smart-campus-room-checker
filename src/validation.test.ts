import { describe, it, expect } from 'vitest';
import { toMinutes, formatHHMM } from './validation';

describe('toMinutes (input validation)', () => {
  it('V01 parses a normal time', () => expect(toMinutes('12:30')).toBe(750));
  it('V02 accepts one-digit hours', () => expect(toMinutes('9:05')).toBe(545));
  it('V03 trims spaces', () => expect(toMinutes('  12:00 ')).toBe(720));
  it('V04 accepts 00:00 and 23:59', () => {
    expect(toMinutes('00:00')).toBe(0);
    expect(toMinutes('23:59')).toBe(1439);
  });
  it('V05 accepts 24:00 only as an end time', () => {
    expect(toMinutes('24:00', true)).toBe(1440);
    expect(toMinutes('24:00')).toBeNull();
  });
  it('V06 rejects hours and minutes out of range', () => {
    expect(toMinutes('24:01', true)).toBeNull();
    expect(toMinutes('25:00')).toBeNull();
    expect(toMinutes('12:60')).toBeNull();
  });
  it('V07 rejects wrong formats', () => {
    for (const bad of ['', '9.30', '12-00', '1200', '12:5', 'abc', '12:00pm']) {
      expect(toMinutes(bad)).toBeNull();
    }
  });
  it('V08 rejects HTML/script input', () => {
    expect(toMinutes('<script>alert(1)</script>')).toBeNull();
  });
});

describe('formatHHMM', () => {
  it('V09 pads hours and minutes', () => {
    expect(formatHHMM(545)).toBe('09:05');
    expect(formatHHMM(1440)).toBe('24:00');
  });
});
