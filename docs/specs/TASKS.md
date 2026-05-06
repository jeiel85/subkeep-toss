# Implementation Tasks: 구독료 정리함

## Step 1: Project Setup

- [ ] Create or open the Apps in Toss mini app project
- [ ] Confirm React + TypeScript setup
- [ ] Add this spec bundle to the repository
- [ ] Confirm build command

## Step 2: Domain Model

- [ ] Create `features/subscription/model.ts`
- [ ] Define subscription category
- [ ] Define item/state/summary types
- [ ] Define default state

## Step 3: Storage

- [ ] Create `features/subscription/storage.ts`
- [ ] Implement LocalStorage load
- [ ] Implement LocalStorage save
- [ ] Handle broken JSON safely

## Step 4: Calculation Logic

- [ ] Create `features/subscription/logic.ts`
- [ ] Implement monthly total
- [ ] Implement yearly total
- [ ] Implement upcoming billing list
- [ ] Implement free limit logic

## Step 5: UI

- [ ] Create `SubscriptionApp.tsx`
- [ ] Create `SubscriptionSummaryCard.tsx`
- [ ] Create `SubscriptionForm.tsx`
- [ ] Create `SubscriptionList.tsx`
- [ ] Create `SubscriptionPremiumCard.tsx`
- [ ] Create common `AdPlaceholder`

## Step 6: Interactions

- [ ] Add subscription
- [ ] Delete subscription
- [ ] Show empty state
- [ ] Enforce free 5-item limit
- [ ] Persist after every change

## Step 7: Monetization Placeholder

- [ ] Show ad on dashboard/list area
- [ ] Show premium card at free limit
- [ ] Add remove ads placeholder
- [ ] Do not integrate real payment yet

## Step 8: Verification

- [ ] Run type check
- [ ] Run build
- [ ] Manually test edge cases
- [ ] Summarize changed files
