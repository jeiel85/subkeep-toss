import { describe, expect, it } from 'vitest';
import { formatKRW } from './format';

describe('formatKRW', () => {
  it('천 단위 쉼표와 원 단위로 표시한다', () => {
    expect(formatKRW(0)).toBe('0원');
    expect(formatKRW(2_200)).toBe('2,200원');
    expect(formatKRW(120_849_600)).toBe('120,849,600원');
  });

  it('음수는 부호를 붙이고 원 단위 미만은 버린다', () => {
    expect(formatKRW(-1_000)).toBe('-1,000원');
    expect(formatKRW(1_234.9)).toBe('1,234원');
  });

  it('유한하지 않은 값은 0원', () => {
    expect(formatKRW(Number.NaN)).toBe('0원');
    expect(formatKRW(Number.POSITIVE_INFINITY)).toBe('0원');
  });
});
