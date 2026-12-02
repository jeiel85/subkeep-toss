/** 원 단위 금액을 "29,000원" 형식으로 표시한다. */
export function formatKRW(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '0원';
  }

  const truncated = Math.trunc(amount);
  const sign = truncated < 0 ? '-' : '';
  return `${sign}${Math.abs(truncated).toLocaleString('ko-KR')}원`;
}
