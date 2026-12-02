import { createId, isSubscriptionCategory, isValidBillingDay } from './logic';
import { defaultSubscriptionState, type SubscriptionItem, type SubscriptionState } from './model';

const STORAGE_KEY = 'subscription-manager:v1';
/** 손상되었거나 일부 항목을 복구하지 못한 원본 데이터를 덮어쓰기 전에 보관하는 키 */
export const BACKUP_STORAGE_KEY = 'subscription-manager:v1:backup';

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function createDefaultState(): SubscriptionState {
  return {
    items: [],
    entitlement: { ...defaultSubscriptionState.entitlement },
  };
}

/**
 * 저장된 구독 항목 하나를 검사한다.
 * 이름·금액·결제일이 올바르지 않으면 복구할 수 없으므로 null을 반환하고,
 * 카테고리·생성일처럼 대체할 수 있는 값은 기본값으로 채운다.
 */
function sanitizeItem(value: unknown, usedIds: Set<string>): SubscriptionItem | null {
  if (!isRecord(value)) return null;
  const name = typeof value.name === 'string' ? value.name.trim() : '';
  if (!name || !isStoredMonthlyPrice(value.monthlyPrice) || !isValidBillingDay(value.billingDay)) {
    return null;
  }

  let id = typeof value.id === 'string' && value.id ? value.id : createId();
  while (usedIds.has(id)) id = createId();
  usedIds.add(id);

  return {
    id,
    name,
    monthlyPrice: value.monthlyPrice,
    billingDay: value.billingDay,
    category: isSubscriptionCategory(value.category) ? value.category : 'etc',
    createdAt: typeof value.createdAt === 'string' ? value.createdAt : new Date(0).toISOString(),
  };
}

/**
 * 이전 버전에는 금액 상한이 없었으므로, 저장된 값은 상한 대신 안전한 정수 범위만 확인한다.
 * (새로 입력하는 금액만 MAX_MONTHLY_PRICE를 적용)
 */
function isStoredMonthlyPrice(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 1;
}

/** 백업에 성공하면 true. 실패하면(용량 부족 등) 원본을 덮어쓰면 안 된다. */
function backupRawData(raw: string): boolean {
  try {
    localStorage.setItem(BACKUP_STORAGE_KEY, raw);
    return true;
  } catch (error) {
    console.warn('[subkeep] 손상된 데이터를 백업하지 못했어요.', error);
    return false;
  }
}

export type LoadedSubscriptionState = {
  state: SubscriptionState;
  /**
   * false면 복구하지 못한 원본을 백업하지 못한 상태다.
   * 원본이 사라지지 않도록 호출자는 이번 실행에서 STORAGE_KEY에 저장하지 않아야 한다.
   */
  canOverwrite: boolean;
};

/**
 * 저장된 상태를 읽는다. 저장소 접근이 막혀 있거나 데이터가 손상되어도 앱이 멈추지 않게 한다.
 * 복구하지 못한 항목이 있으면 원본을 BACKUP_STORAGE_KEY에 보관한 뒤 나머지 항목으로 시작하고,
 * 백업에 실패하면 canOverwrite=false로 알린다.
 */
export function loadSubscriptionStorage(): LoadedSubscriptionState {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn('[subkeep] LocalStorage를 읽지 못했어요.', error);
    return { state: createDefaultState(), canOverwrite: true };
  }
  if (!raw) return { state: createDefaultState(), canOverwrite: true };

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    console.warn('[subkeep] 저장된 데이터가 손상되어 백업 후 빈 목록으로 시작해요.');
    return { state: createDefaultState(), canOverwrite: backupRawData(raw) };
  }

  if (!isRecord(parsed) || !Array.isArray(parsed.items)) {
    return { state: createDefaultState(), canOverwrite: backupRawData(raw) };
  }

  const usedIds = new Set<string>();
  const items = parsed.items
    .map((item) => sanitizeItem(item, usedIds))
    .filter((item): item is SubscriptionItem => item !== null);
  let canOverwrite = true;
  if (items.length !== parsed.items.length) {
    console.warn('[subkeep] 복구하지 못한 구독 항목이 있어 원본을 백업해요.');
    canOverwrite = backupRawData(raw);
  }

  const entitlement = isRecord(parsed.entitlement) ? parsed.entitlement : {};
  return {
    state: {
      items,
      entitlement: {
        removeAds: entitlement.removeAds === true,
        premium: entitlement.premium === true,
      },
    },
    canOverwrite,
  };
}

export function loadSubscriptionState(): SubscriptionState {
  return loadSubscriptionStorage().state;
}

/** 저장에 실패하면(용량 초과, 저장소 차단 등) false를 반환한다. */
export function saveSubscriptionState(state: SubscriptionState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn('[subkeep] LocalStorage에 저장하지 못했어요.', error);
    return false;
  }
}
