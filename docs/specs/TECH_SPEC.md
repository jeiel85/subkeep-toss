# Technical Spec: 구독료 정리함

## Stack

- React
- TypeScript
- LocalStorage
- Mobile-first CSS

## Data Model

```ts
export type SubscriptionCategory =
  | "ai"
  | "video"
  | "music"
  | "shopping"
  | "productivity"
  | "etc";

export type SubscriptionItem = {
  id: string;
  name: string;
  monthlyPrice: number;
  billingDay: number; // 1~31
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
```

## LocalStorage

Key:

```text
subscription-manager:v1
```

## Calculation Logic

### Monthly Total

```text
monthlyTotal = sum(items.monthlyPrice)
```

### Yearly Total

```text
yearlyTotal = monthlyTotal * 12
```

### Upcoming Billing This Month

```text
upcomingThisMonth = items where billingDay >= today's day of month
```

For months shorter than billingDay:

- Treat billing day as the last day of the current month for display and upcoming logic.

## Free Limit

```text
FREE_LIMIT = 5
```

If user is not premium and item count >= 5:

- Disable add action
- Show premium card

## Suggested File Structure

```text
src/
  app/
    App.tsx
  components/
    AdPlaceholder.tsx
    Button.tsx
    Card.tsx
    MoneyInput.tsx
    PaywallCard.tsx
  features/
    subscription/
      model.ts
      logic.ts
      storage.ts
      SubscriptionApp.tsx
      SubscriptionSummaryCard.tsx
      SubscriptionForm.tsx
      SubscriptionList.tsx
      SubscriptionPremiumCard.tsx
  lib/
    format.ts
    date.ts
```

## Functions

```ts
createSubscriptionItem(input): SubscriptionItem
calculateSubscriptionSummary(items: SubscriptionItem[], today?: Date): SubscriptionSummary
canAddSubscription(state: SubscriptionState): boolean
formatKRW(amount: number): string
loadSubscriptionState(): SubscriptionState
saveSubscriptionState(state: SubscriptionState): void
```

## Validation

- name must not be empty
- monthlyPrice must be greater than 0
- billingDay must be 1~31
- category must be one of defined categories
- duplicate names are allowed in MVP but should not crash UI
