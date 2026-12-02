export type SubscriptionCategory =
  | 'ai'
  | 'video'
  | 'music'
  | 'shopping'
  | 'productivity'
  | 'etc';

export type SubscriptionItem = {
  id: string;
  name: string;
  monthlyPrice: number;
  billingDay: number;
  category: SubscriptionCategory;
  createdAt: string;
};

export type Entitlement = {
  removeAds: boolean;
  premium: boolean;
};

export type SubscriptionState = {
  items: SubscriptionItem[];
  entitlement: Entitlement;
};

export type SubscriptionSummary = {
  monthlyTotal: number;
  yearlyTotal: number;
  count: number;
  upcomingThisMonth: SubscriptionItem[];
};

export type SubscriptionFormInput = {
  name: string;
  monthlyPrice: string;
  billingDay: string;
  category: SubscriptionCategory;
};

export const FREE_LIMIT = 5;

/** 결제 상품 placeholder 정보. 실제 결제 연동 전까지 화면 표시용으로만 쓴다. (PRODUCT_SPEC: Monetization Design) */
export const PRODUCTS = {
  removeAds: { id: 'subscription_remove_ads', name: '광고 제거', priceLabel: '2,200원' },
  premium: { id: 'subscription_premium', name: '구독료 정리함 프리미엄', priceLabel: '3,300원' },
} as const;

/** 구독명 최대 길이 */
export const MAX_NAME_LENGTH = 40;

/** 월 결제 금액 상한(1,000만 원). 숫자 정밀도와 표시 영역을 지키기 위한 값이다. */
export const MAX_MONTHLY_PRICE = 10_000_000;

/** 이번 달(KST) 기준 결제일 정보 */
export type BillingInfo = {
  /** 이번 달 실제 결제일. 짧은 달에는 말일로 보정된다. */
  dayThisMonth: number;
  /** 결제일이 이번 달 말일보다 커서 보정되었는지 */
  isClamped: boolean;
  /** 오늘 또는 이번 달 남은 기간에 결제 예정인지 */
  isUpcomingThisMonth: boolean;
  /** 이번 달 결제일까지 남은 일수(오늘이면 0). 이미 지났으면 null */
  daysUntil: number | null;
};

export const defaultSubscriptionState: SubscriptionState = {
  items: [],
  entitlement: {
    removeAds: false,
    premium: false,
  },
};

export const subscriptionCategories: SubscriptionCategory[] = ['ai', 'video', 'music', 'shopping', 'productivity', 'etc'];

export const categoryLabels: Record<SubscriptionCategory, string> = {
  ai: 'AI',
  video: '영상',
  music: '음악',
  shopping: '쇼핑',
  productivity: '생산성',
  etc: '기타',
};
