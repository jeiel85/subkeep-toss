import { defaultSubscriptionState, type SubscriptionState } from './model';

const STORAGE_KEY = 'subscription-manager:v1';

export function loadSubscriptionState(): SubscriptionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSubscriptionState;

    const parsed = JSON.parse(raw) as SubscriptionState;
    if (!Array.isArray(parsed.items) || !parsed.entitlement) {
      return defaultSubscriptionState;
    }

    return parsed;
  } catch {
    return defaultSubscriptionState;
  }
}

export function saveSubscriptionState(state: SubscriptionState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
