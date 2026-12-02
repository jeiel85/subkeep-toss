import { describe, expect, it } from 'vitest';
import {
  calculateSubscriptionSummary,
  canAddSubscription,
  createSubscriptionItem,
  getBillingInfo,
  getFirstErrorField,
  keepDigits,
  parseSubscriptionForm,
  sortByBillingSchedule,
  validateSubscriptionInput,
  type CreateSubscriptionInput,
} from './logic';
import { FREE_LIMIT, MAX_MONTHLY_PRICE, type SubscriptionFormInput, type SubscriptionItem } from './model';

/** KST 기준 시각. 예: kst('2026-12-10T09:00') */
const kst = (localDateTime: string) => new Date(`${localDateTime}:00+09:00`);

let seq = 0;
const item = (overrides: Partial<SubscriptionItem> = {}): SubscriptionItem => ({
  id: `id-${++seq}`,
  name: `구독 ${seq}`,
  monthlyPrice: 10_000,
  billingDay: 15,
  category: 'etc',
  createdAt: '2026-01-01T00:00:00.000Z',
  ...overrides,
});

const validInput = (overrides: Partial<CreateSubscriptionInput> = {}): CreateSubscriptionInput => ({
  name: 'ChatGPT Plus',
  monthlyPrice: 29_000,
  billingDay: 15,
  category: 'ai',
  ...overrides,
});

const form = (overrides: Partial<SubscriptionFormInput> = {}): SubscriptionFormInput => ({
  name: 'ChatGPT Plus',
  monthlyPrice: '29000',
  billingDay: '15',
  category: 'ai',
  ...overrides,
});

describe('calculateSubscriptionSummary', () => {
  const today = kst('2026-12-10T09:00');

  it('월 총액, 연 환산(×12), 개수를 계산한다', () => {
    const items = [item({ monthlyPrice: 29_000 }), item({ monthlyPrice: 17_000 }), item({ monthlyPrice: 14_900 })];
    const summary = calculateSubscriptionSummary(items, today);
    expect(summary.monthlyTotal).toBe(60_900);
    expect(summary.yearlyTotal).toBe(60_900 * 12);
    expect(summary.count).toBe(3);
  });

  it('빈 목록은 모두 0', () => {
    expect(calculateSubscriptionSummary([], today)).toEqual({
      monthlyTotal: 0,
      yearlyTotal: 0,
      count: 0,
      upcomingThisMonth: [],
    });
  });

  it('오늘 결제분을 포함해 이번 달 남은 결제를 결제일 순으로 센다', () => {
    const past = item({ billingDay: 5 });
    const todayItem = item({ billingDay: 10 });
    const later = item({ billingDay: 25 });
    const summary = calculateSubscriptionSummary([later, past, todayItem], today);
    expect(summary.upcomingThisMonth.map((i) => i.id)).toEqual([todayItem.id, later.id]);
  });

  it('상한 금액 5개도 안전한 정수로 합산한다', () => {
    const items = Array.from({ length: FREE_LIMIT }, () => item({ monthlyPrice: MAX_MONTHLY_PRICE }));
    const summary = calculateSubscriptionSummary(items, today);
    expect(summary.yearlyTotal).toBe(MAX_MONTHLY_PRICE * FREE_LIMIT * 12);
    expect(Number.isSafeInteger(summary.yearlyTotal)).toBe(true);
  });
});

describe('getBillingInfo', () => {
  it('짧은 달에는 결제일을 말일로 보정한다(30일까지 있는 달)', () => {
    expect(getBillingInfo(31, kst('2026-11-10T09:00'))).toEqual({
      dayThisMonth: 30,
      isClamped: true,
      isUpcomingThisMonth: true,
      daysUntil: 20,
    });
  });

  it('평년 2월 28일에는 29~31일 결제가 오늘 결제다', () => {
    for (const day of [28, 29, 30, 31]) {
      const info = getBillingInfo(day, kst('2027-02-28T09:00'));
      expect(info.dayThisMonth).toBe(28);
      expect(info.daysUntil).toBe(0);
    }
  });

  it('윤년 2월에는 29일까지 있다', () => {
    const info = getBillingInfo(30, kst('2028-02-10T09:00'));
    expect(info.dayThisMonth).toBe(29);
    expect(info.isClamped).toBe(true);
    expect(info.daysUntil).toBe(19);
    expect(getBillingInfo(29, kst('2028-02-10T09:00')).isClamped).toBe(false);
  });

  it('이미 지난 결제일은 이번 달 예정이 아니다', () => {
    expect(getBillingInfo(5, kst('2026-12-10T09:00'))).toMatchObject({ isUpcomingThisMonth: false, daysUntil: null });
  });

  it('기기 시간대와 상관없이 KST 날짜 경계로 판단한다', () => {
    // 2026-12-31 23:59:59 KST (UTC 14:59:59): 31일 결제는 오늘
    expect(getBillingInfo(31, new Date('2026-12-31T14:59:59Z')).daysUntil).toBe(0);
    // 2027-01-01 00:00 KST (UTC 2026-12-31 15:00): 새 달이므로 1일 결제가 오늘, 31일은 30일 후
    expect(getBillingInfo(1, new Date('2026-12-31T15:00:00Z')).daysUntil).toBe(0);
    expect(getBillingInfo(31, new Date('2026-12-31T15:00:00Z')).daysUntil).toBe(30);
  });
});

describe('sortByBillingSchedule', () => {
  it('이번 달 남은 결제를 먼저, 지난 결제를 뒤에 두고 같은 날은 입력 순서를 지킨다', () => {
    const a = item({ billingDay: 3 });
    const b = item({ billingDay: 20 });
    const c = item({ billingDay: 12 });
    const d = item({ billingDay: 12 });
    const e = item({ billingDay: 1 });
    expect(sortByBillingSchedule([a, b, c, d, e], kst('2026-12-10T09:00')).map((i) => i.id)).toEqual([
      c.id,
      d.id,
      b.id,
      e.id,
      a.id,
    ]);
  });
});

describe('canAddSubscription', () => {
  const entitlement = { removeAds: false, premium: false };

  it('무료 사용자는 5개까지 등록할 수 있다', () => {
    expect(canAddSubscription({ items: Array.from({ length: FREE_LIMIT - 1 }, () => item()), entitlement })).toBe(true);
    expect(canAddSubscription({ items: Array.from({ length: FREE_LIMIT }, () => item()), entitlement })).toBe(false);
  });

  it('프리미엄은 제한이 없다', () => {
    expect(
      canAddSubscription({
        items: Array.from({ length: FREE_LIMIT + 3 }, () => item()),
        entitlement: { ...entitlement, premium: true },
      }),
    ).toBe(true);
  });
});

describe('validateSubscriptionInput / parseSubscriptionForm', () => {
  it('올바른 입력은 통과한다', () => {
    expect(validateSubscriptionInput(validInput())).toEqual({ valid: true, errors: {} });
    const { input, validation } = parseSubscriptionForm(form({ monthlyPrice: '29,000원' }));
    expect(validation.valid).toBe(true);
    expect(input).toEqual(validInput());
  });

  it('빈 구독명과 공백만 있는 구독명은 거부한다', () => {
    expect(validateSubscriptionInput(validInput({ name: '' })).errors.name).toBe('구독명을 입력해주세요.');
    expect(validateSubscriptionInput(validInput({ name: '   ' })).errors.name).toBe('구독명을 입력해주세요.');
  });

  it('40자를 넘는 구독명은 거부한다', () => {
    expect(validateSubscriptionInput(validInput({ name: 'A'.repeat(40) })).valid).toBe(true);
    expect(validateSubscriptionInput(validInput({ name: 'A'.repeat(41) })).errors.name).toBe(
      '구독명은 40자 이하로 입력해주세요.',
    );
  });

  it('빈 금액과 빈 결제일은 입력을 요청한다', () => {
    const { validation } = parseSubscriptionForm(form({ monthlyPrice: '', billingDay: '' }));
    expect(validation.valid).toBe(false);
    expect(validation.errors.monthlyPrice).toBe('월 결제 금액을 입력해주세요.');
    expect(validation.errors.billingDay).toBe('결제일을 입력해주세요.');
  });

  it('0원과 음수 금액은 거부한다', () => {
    expect(validateSubscriptionInput(validInput({ monthlyPrice: 0 })).errors.monthlyPrice).toBe(
      '월 결제 금액은 1원 이상이어야 해요.',
    );
    expect(validateSubscriptionInput(validInput({ monthlyPrice: -1000 })).errors.monthlyPrice).toBe(
      '월 결제 금액은 1원 이상이어야 해요.',
    );
    expect(validateSubscriptionInput(validInput({ monthlyPrice: Number.NaN })).valid).toBe(false);
  });

  it('원 단위 미만과 1,000만 원 초과 금액은 거부한다', () => {
    expect(validateSubscriptionInput(validInput({ monthlyPrice: 100.5 })).errors.monthlyPrice).toBe(
      '월 결제 금액은 원 단위로 입력해주세요.',
    );
    expect(validateSubscriptionInput(validInput({ monthlyPrice: MAX_MONTHLY_PRICE })).valid).toBe(true);
    expect(validateSubscriptionInput(validInput({ monthlyPrice: MAX_MONTHLY_PRICE + 1 })).errors.monthlyPrice).toBe(
      '월 결제 금액은 1,000만 원 이하로 입력해주세요.',
    );
  });

  it('결제일은 1~31 정수만 허용한다', () => {
    for (const billingDay of [0, 32, 1.5, Number.NaN]) {
      expect(validateSubscriptionInput(validInput({ billingDay })).errors.billingDay).toBe(
        '결제일은 1일부터 31일 사이로 입력해주세요.',
      );
    }
    expect(validateSubscriptionInput(validInput({ billingDay: 1 })).valid).toBe(true);
    expect(validateSubscriptionInput(validInput({ billingDay: 31 })).valid).toBe(true);
  });

  it('정의되지 않은 카테고리는 거부한다', () => {
    const input = { ...validInput(), category: 'unknown' } as unknown as CreateSubscriptionInput;
    expect(validateSubscriptionInput(input).errors.category).toBe('카테고리를 선택해주세요.');
  });

  it('첫 번째 오류 필드는 화면 순서를 따른다', () => {
    expect(getFirstErrorField({ billingDay: 'x', monthlyPrice: 'y' })).toBe('monthlyPrice');
    expect(getFirstErrorField({})).toBeUndefined();
  });
});

describe('keepDigits / createSubscriptionItem', () => {
  it('숫자만 남긴다', () => {
    expect(keepDigits('29,000원')).toBe('29000');
    expect(keepDigits('-5000')).toBe('5000');
    expect(keepDigits('abc')).toBe('');
  });

  it('구독명 앞뒤 공백을 지우고 고유 ID를 만든다', () => {
    const now = new Date('2026-12-10T00:00:00.000Z');
    const a = createSubscriptionItem(validInput({ name: '  넷플릭스  ' }), now);
    const b = createSubscriptionItem(validInput(), now);
    expect(a.name).toBe('넷플릭스');
    expect(a.createdAt).toBe('2026-12-10T00:00:00.000Z');
    expect(a.id).not.toBe(b.id);
  });
});
