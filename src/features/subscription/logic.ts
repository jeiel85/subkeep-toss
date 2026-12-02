import { getKstCalendarDate, getLastDayOfMonth } from '../../lib/date';
import type {
  BillingInfo,
  SubscriptionCategory,
  SubscriptionFormInput,
  SubscriptionItem,
  SubscriptionState,
  SubscriptionSummary,
} from './model';
import { FREE_LIMIT, MAX_MONTHLY_PRICE, MAX_NAME_LENGTH, subscriptionCategories } from './model';

export type CreateSubscriptionInput = {
  name: string;
  monthlyPrice: number;
  billingDay: number;
  category: SubscriptionCategory;
};

export type SubscriptionInputField = keyof CreateSubscriptionInput;

export type SubscriptionValidationResult = {
  valid: boolean;
  errors: Partial<Record<SubscriptionInputField, string>>;
};

/** 폼에 표시되는 필드 순서. 첫 번째 오류 필드에 포커스를 줄 때 이 순서를 쓴다. */
export const subscriptionInputFields: SubscriptionInputField[] = ['name', 'monthlyPrice', 'billingDay', 'category'];

export function createId(): string {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function createSubscriptionItem(input: CreateSubscriptionInput, now: Date = new Date()): SubscriptionItem {
  return {
    id: createId(),
    name: input.name.trim(),
    monthlyPrice: input.monthlyPrice,
    billingDay: input.billingDay,
    category: input.category,
    createdAt: now.toISOString(),
  };
}

export function isSubscriptionCategory(value: unknown): value is SubscriptionCategory {
  return typeof value === 'string' && (subscriptionCategories as string[]).includes(value);
}

export function isValidBillingDay(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 31;
}

export function isValidMonthlyPrice(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= MAX_MONTHLY_PRICE;
}

/**
 * 오늘(KST) 기준 이번 달 결제일 정보.
 * 결제일이 이번 달 말일보다 크면 말일로 보정한다. (TECH_SPEC: Upcoming Billing This Month)
 */
export function getBillingInfo(billingDay: number, today: Date = new Date()): BillingInfo {
  const { year, monthIndex, day } = getKstCalendarDate(today);
  const lastDay = getLastDayOfMonth(year, monthIndex);
  const dayThisMonth = Math.min(billingDay, lastDay);
  const isUpcomingThisMonth = dayThisMonth >= day;

  return {
    dayThisMonth,
    isClamped: dayThisMonth !== billingDay,
    isUpcomingThisMonth,
    daysUntil: isUpcomingThisMonth ? dayThisMonth - day : null,
  };
}

/** 이번 달 결제 예정 항목을 결제일 순으로 먼저, 이미 지난 항목을 결제일 순으로 뒤에 둔다. */
export function sortByBillingSchedule(items: SubscriptionItem[], today: Date = new Date()): SubscriptionItem[] {
  const rank = (item: SubscriptionItem) => {
    const info = getBillingInfo(item.billingDay, today);
    return (info.isUpcomingThisMonth ? 0 : 100) + info.dayThisMonth;
  };
  return items
    .map((item, index) => ({ item, index, rank: rank(item) }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map(({ item }) => item);
}

export function calculateSubscriptionSummary(
  items: SubscriptionItem[],
  today: Date = new Date(),
): SubscriptionSummary {
  const monthlyTotal = items.reduce((sum, item) => sum + item.monthlyPrice, 0);
  const upcomingThisMonth = sortByBillingSchedule(
    items.filter((item) => getBillingInfo(item.billingDay, today).isUpcomingThisMonth),
    today,
  );

  return {
    monthlyTotal,
    yearlyTotal: monthlyTotal * 12,
    count: items.length,
    upcomingThisMonth,
  };
}

export function canAddSubscription(state: SubscriptionState): boolean {
  return state.entitlement.premium || state.items.length < FREE_LIMIT;
}

export function validateSubscriptionInput(input: CreateSubscriptionInput): SubscriptionValidationResult {
  const errors: SubscriptionValidationResult['errors'] = {};
  const name = input.name.trim();

  if (!name) {
    errors.name = '구독명을 입력해주세요.';
  } else if (name.length > MAX_NAME_LENGTH) {
    errors.name = `구독명은 ${MAX_NAME_LENGTH}자 이하로 입력해주세요.`;
  }

  if (!Number.isFinite(input.monthlyPrice) || input.monthlyPrice <= 0) {
    errors.monthlyPrice = '월 결제 금액은 1원 이상이어야 해요.';
  } else if (!Number.isInteger(input.monthlyPrice)) {
    errors.monthlyPrice = '월 결제 금액은 원 단위로 입력해주세요.';
  } else if (input.monthlyPrice > MAX_MONTHLY_PRICE) {
    errors.monthlyPrice = '월 결제 금액은 1,000만 원 이하로 입력해주세요.';
  }

  if (!isValidBillingDay(input.billingDay)) {
    errors.billingDay = '결제일은 1일부터 31일 사이로 입력해주세요.';
  }

  if (!isSubscriptionCategory(input.category)) {
    errors.category = '카테고리를 선택해주세요.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/** 숫자 입력칸 값에서 숫자만 남긴다. (쉼표·"원"·공백 등을 붙여넣어도 숫자만 유지) */
export function keepDigits(value: string): string {
  return value.replace(/[^0-9]/g, '');
}

/** 폼 문자열 값을 검증된 입력값으로 바꾼다. 빈 금액·결제일은 입력을 요청한다. */
export function parseSubscriptionForm(form: SubscriptionFormInput): {
  input: CreateSubscriptionInput;
  validation: SubscriptionValidationResult;
} {
  const price = keepDigits(form.monthlyPrice);
  const day = keepDigits(form.billingDay);
  const input: CreateSubscriptionInput = {
    name: form.name,
    monthlyPrice: price === '' ? Number.NaN : Number(price),
    billingDay: day === '' ? Number.NaN : Number(day),
    category: form.category,
  };

  const validation = validateSubscriptionInput(input);
  if (price === '') validation.errors.monthlyPrice = '월 결제 금액을 입력해주세요.';
  if (day === '') validation.errors.billingDay = '결제일을 입력해주세요.';
  validation.valid = Object.keys(validation.errors).length === 0;

  return { input, validation };
}

export function getFirstErrorField(
  errors: SubscriptionValidationResult['errors'],
): SubscriptionInputField | undefined {
  return subscriptionInputFields.find((field) => errors[field] !== undefined);
}
