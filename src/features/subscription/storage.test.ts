import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultSubscriptionState, type SubscriptionState } from './model';
import { BACKUP_STORAGE_KEY, loadSubscriptionState, saveSubscriptionState } from './storage';

const STORAGE_KEY = 'subscription-manager:v1';

class MemoryStorage {
  private items = new Map<string, string>();
  getItem(key: string) {
    return this.items.has(key) ? (this.items.get(key) as string) : null;
  }
  setItem(key: string, value: string) {
    this.items.set(key, String(value));
  }
  removeItem(key: string) {
    this.items.delete(key);
  }
}

let storage: MemoryStorage;

beforeEach(() => {
  storage = new MemoryStorage();
  vi.stubGlobal('localStorage', storage);
  vi.spyOn(console, 'warn').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const validItem = {
  id: 'a',
  name: '넷플릭스',
  monthlyPrice: 17_000,
  billingDay: 5,
  category: 'video',
  createdAt: '2026-12-01T00:00:00.000Z',
} as const;

const savedState: SubscriptionState = {
  items: [{ ...validItem }],
  entitlement: { removeAds: false, premium: false },
};

describe('loadSubscriptionState', () => {
  it('저장값이 없으면 빈 기본 상태', () => {
    expect(loadSubscriptionState()).toEqual(defaultSubscriptionState);
    expect(storage.getItem(BACKUP_STORAGE_KEY)).toBeNull();
  });

  it('저장한 값을 그대로 다시 읽고 백업을 만들지 않는다', () => {
    expect(saveSubscriptionState(savedState)).toBe(true);
    expect(loadSubscriptionState()).toEqual(savedState);
    expect(storage.getItem(BACKUP_STORAGE_KEY)).toBeNull();
  });

  it('기본 상태 객체를 공유하지 않는다', () => {
    const loaded = loadSubscriptionState();
    loaded.items.push({ ...validItem });
    expect(defaultSubscriptionState.items).toHaveLength(0);
  });

  it('깨진 JSON이면 원본을 백업하고 빈 상태로 시작한다', () => {
    storage.setItem(STORAGE_KEY, '{oops');
    expect(loadSubscriptionState()).toEqual(defaultSubscriptionState);
    expect(storage.getItem(BACKUP_STORAGE_KEY)).toBe('{oops');
  });

  it('객체가 아니거나 items가 배열이 아니면 백업 후 빈 상태', () => {
    for (const raw of ['null', '[]', '"text"', JSON.stringify({ items: 'x' })]) {
      storage.setItem(STORAGE_KEY, raw);
      expect(loadSubscriptionState()).toEqual(defaultSubscriptionState);
      expect(storage.getItem(BACKUP_STORAGE_KEY)).toBe(raw);
    }
  });

  it('복구할 수 없는 항목만 빼고 나머지는 살리며 원본을 백업한다', () => {
    const raw = JSON.stringify({
      items: [
        null,
        { ...validItem },
        { ...validItem, id: 'b', name: '   ' },
        { ...validItem, id: 'c', monthlyPrice: '17000' },
        { ...validItem, id: 'd', monthlyPrice: 0 },
        { ...validItem, id: 'e', billingDay: 32 },
        { ...validItem, id: 'f', name: '  카테고리 오류  ', category: 'zzz', createdAt: 1 },
      ],
      entitlement: { removeAds: 'yes', premium: 1 },
    });
    storage.setItem(STORAGE_KEY, raw);

    const loaded = loadSubscriptionState();
    expect(loaded.items).toEqual([
      { ...validItem },
      { ...validItem, id: 'f', name: '카테고리 오류', category: 'etc', createdAt: new Date(0).toISOString() },
    ]);
    expect(loaded.entitlement).toEqual({ removeAds: false, premium: false });
    expect(storage.getItem(BACKUP_STORAGE_KEY)).toBe(raw);
  });

  it('중복되거나 없는 ID는 새로 만든다', () => {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify({ items: [{ ...validItem }, { ...validItem }, { ...validItem, id: '' }], entitlement: {} }),
    );
    const ids = loadSubscriptionState().items.map((item) => item.id);
    expect(ids).toHaveLength(3);
    expect(ids[0]).toBe('a');
    expect(new Set(ids).size).toBe(3);
  });

  it('이전 버전에서 저장된 상한 초과 금액은 지우지 않는다', () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ items: [{ ...validItem, monthlyPrice: 50_000_000 }], entitlement: {} }));
    expect(loadSubscriptionState().items[0].monthlyPrice).toBe(50_000_000);
  });

  it('entitlement가 없어도 기본값으로 채운다', () => {
    storage.setItem(STORAGE_KEY, JSON.stringify({ items: [{ ...validItem }] }));
    expect(loadSubscriptionState()).toEqual(savedState);
  });

  it('저장소 접근이 막혀 있어도 빈 상태로 시작한다', () => {
    vi.spyOn(storage, 'getItem').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError');
    });
    expect(loadSubscriptionState()).toEqual(defaultSubscriptionState);
  });
});

describe('saveSubscriptionState', () => {
  it('용량 초과 등으로 저장에 실패하면 false를 반환하고 예외를 던지지 않는다', () => {
    vi.spyOn(storage, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    expect(saveSubscriptionState(savedState)).toBe(false);
  });
});
