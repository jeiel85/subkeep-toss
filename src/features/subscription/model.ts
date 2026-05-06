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

export const defaultSubscriptionState: SubscriptionState = {
  items: [],
  entitlement: {
    removeAds: false,
    premium: false,
  },
};

export const categoryLabels: Record<SubscriptionCategory, string> = {
  ai: 'AI',
  video: '영상',
  music: '음악',
  shopping: '쇼핑',
  productivity: '생산성',
  etc: '기타',
};
