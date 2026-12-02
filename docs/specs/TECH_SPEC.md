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

"Today" is the calendar date in KST (Asia/Seoul, UTC+9, no DST), regardless of the device time zone.
The list is ordered by billing schedule: upcoming items this month first (by day), then items already billed this month (by day).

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
saveSubscriptionState(state: SubscriptionState): boolean
```

## Validation

- name must not be empty (trimmed), max 40 characters
- monthlyPrice must be an integer greater than 0, max 10,000,000
- empty price / billing day show "입력해주세요" messages
- billingDay must be 1~31
- category must be one of defined categories
- duplicate names are allowed in MVP but should not crash UI

## Storage Robustness

- Load: blocked storage → empty state. Broken JSON / non-object / `items` not an array → back up the raw value to `subscription-manager:v1:backup`, start empty.
- Each stored item is checked: missing name, non-positive or non-integer price, billing day outside 1~31 → the item is dropped and the raw value is backed up. Unknown category → `etc`. Missing/duplicate id → new id.
- If that backup itself fails (e.g. quota), the app shows a notice and does not save to `subscription-manager:v1` during this session, so the original is never overwritten without a backup.
- Prices saved by earlier versions above the new input cap are kept (cap applies to new input only).
- Save failures (quota, blocked storage) return `false` and show a notice; the app keeps working in memory.
- The stored data format (`subscription-manager:v1`) is unchanged.
