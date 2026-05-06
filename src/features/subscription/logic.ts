import type { SubscriptionCategory, SubscriptionItem, SubscriptionState, SubscriptionSummary } from './model';
import { FREE_LIMIT } from './model';

export type CreateSubscriptionInput = {
  name: string;
  monthlyPrice: number;
  billingDay: number;
  category: SubscriptionCategory;
};

export type SubscriptionValidationResult = {
  valid: boolean;
  errors: Partial<Record<keyof CreateSubscriptionInput, string>>;
};

export function createSubscriptionItem(input: CreateSubscriptionInput): SubscriptionItem {
  return {
    id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    name: input.name.trim(),
    monthlyPrice: input.monthlyPrice,
    billingDay: input.billingDay,
    category: input.category,
    createdAt: new Date().toISOString(),
  };
}

export function calculateSubscriptionSummary(
  items: SubscriptionItem[],
  today: Date = new Date(),
): SubscriptionSummary {
  const monthlyTotal = items.reduce((sum, item) => sum + item.monthlyPrice, 0);
  const currentDay = today.getDate();
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

  const upcomingThisMonth = items
    .filter((item) => Math.min(item.billingDay, lastDay) >= currentDay)
    .sort((a, b) => Math.min(a.billingDay, lastDay) - Math.min(b.billingDay, lastDay));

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

  if (!input.name.trim()) {
    errors.name = '구독명을 입력해주세요.';
  }

  if (!Number.isFinite(input.monthlyPrice) || input.monthlyPrice <= 0) {
    errors.monthlyPrice = '월 결제 금액은 1원 이상이어야 해요.';
  }

  if (!Number.isInteger(input.billingDay) || input.billingDay < 1 || input.billingDay > 31) {
    errors.billingDay = '결제일은 1일부터 31일 사이로 입력해주세요.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
