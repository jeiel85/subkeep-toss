# Implementation Tasks: 구독료 정리함

## Step 1: Project Setup

- [x] Create or open the Apps in Toss mini app project
- [x] Confirm React + TypeScript setup
- [x] Add this spec bundle to the repository
- [x] Confirm build command

## Step 2: Domain Model

- [x] Create `features/subscription/model.ts`
- [x] Define subscription category
- [x] Define item/state/summary types
- [x] Define default state

## Step 3: Storage

- [x] Create `features/subscription/storage.ts`
- [x] Implement LocalStorage load
- [x] Implement LocalStorage save
- [x] Handle broken JSON safely

## Step 4: Calculation Logic

- [x] Create `features/subscription/logic.ts`
- [x] Implement monthly total
- [x] Implement yearly total
- [x] Implement upcoming billing list
- [x] Implement free limit logic

## Step 5: UI

- [x] Create `SubscriptionApp.tsx`
- [x] Create `SubscriptionSummaryCard.tsx`
- [x] Create `SubscriptionForm.tsx`
- [x] Create `SubscriptionList.tsx`
- [x] Create `SubscriptionPremiumCard.tsx`
- [x] Create common `AdPlaceholder`

## Step 6: Interactions

- [x] Add subscription
- [x] Delete subscription
- [x] Show empty state
- [x] Enforce free 5-item limit
- [x] Persist after every change

## Step 7: Monetization Placeholder

- [x] Show ad on dashboard/list area
- [x] Show premium card at free limit
- [x] Add remove ads placeholder
- [x] Do not integrate real payment yet

## Step 8: Verification

- [x] Run type check
- [x] Run build
- [x] Manually test edge cases (Playwright, 2026-12-03)
- [x] Summarize changed files (HISTORY.md)

## Step 9: MVP QA 마무리 (2026-12-03)

- [x] Calculate upcoming billing with the KST date regardless of device time zone
- [x] Validate stored items one by one, keep valid ones, back up the original when something is dropped
- [x] Handle blocked storage and quota errors without crashing
- [x] Field-level validation with focus and ARIA attributes; required-field messages for empty price/day
- [x] Price cap (10,000,000 KRW) and name length cap (40)
- [x] Sort list by billing schedule and show upcoming badges / clamped day
- [x] Format amounts as "1,234원"
- [x] Add Vitest unit tests and a GitHub Actions CI workflow (typecheck, test, build)

## 후속 작업

- [ ] Verify inside the Apps in Toss WebView (see QA_CHECKLIST "토스 앱에서만 확인 가능")
- [ ] Consider undo for accidental deletion (현재는 확인 없이 바로 삭제)
- [ ] Replace the "Apps in Toss MVP" eyebrow and ad/premium placeholders when real integrations are approved
