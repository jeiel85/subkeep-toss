# QA Checklist: 구독료 정리함

검증 방법: `npm test`(Vitest 단위 테스트) + 로컬 개발 서버에서 Playwright(Chromium)로 320/360/375/430px 모바일 폭과 1280px 데스크톱 폭을 확인했습니다. (2026-12-03)
토스 앱 WebView 안에서의 동작은 아직 확인하지 않았습니다. 아래 "토스 앱에서만 확인 가능" 항목을 참고합니다.

## Input Validation

- [x] Empty name is rejected
- [x] Empty price is rejected
- [x] Price 0 is rejected
- [x] Negative price is rejected (입력칸에서 `-`가 제거되고, 로직 검증에서도 거부)
- [x] Billing day below 1 is rejected
- [x] Billing day above 31 is rejected
- [x] Category selection works

## Summary

- [x] Monthly total is correct
- [x] Yearly total is monthly total times 12
- [x] Subscription count is correct
- [x] Upcoming billing count is correct
- [x] Long names do not break layout

## Free Limit

- [x] Free user can add up to 5 subscriptions
- [x] Free user cannot add 6th subscription
- [x] Premium placeholder appears at limit
- [x] Delete after 5 items allows adding again

## Persistence

- [x] List persists after refresh
- [x] Deletion persists after refresh
- [x] Broken LocalStorage does not crash app

## UI

- [x] Works on narrow mobile screen
- [x] Empty state is clear
- [x] Ad placement does not block input
- [x] Premium card is understandable

## 추가 확인 항목

- [x] Whitespace-only name, name over 40 characters, price over 10,000,000 KRW are rejected
- [x] Billing day 29–31 is shown and counted as the last day in shorter months (Feb 28 / leap Feb 29 / 30-day months)
- [x] "Today" follows the KST calendar date even when the device time zone differs
- [x] List shows upcoming items first with "오늘 결제" / "N일 후 결제" badges
- [x] Corrupted items are dropped individually and the original data is backed up to `subscription-manager:v1:backup`
- [x] If the backup fails, the original data is not overwritten and a notice is shown
- [x] LocalStorage blocked / quota exceeded does not crash app (notice is shown when saving fails)
- [x] Validation errors are linked to fields (`aria-invalid`, `aria-describedby`) and the first invalid field gets focus
- [x] Inputs and buttons (including delete) are at least 44px tall; delete buttons have item-specific labels
- [x] Remove-ads placeholder (2,200원) is shown and disabled

## 토스 앱에서만 확인 가능

- [ ] Apps in Toss WebView에서 LocalStorage 유지(앱 재시작, 미니앱 재진입)
- [ ] 숫자 키패드(`inputMode="numeric"`)와 카테고리 선택 UI(네이티브 select) 표시
- [ ] 미니앱을 백그라운드에 둔 채 날짜가 바뀐 뒤 복귀 시 남은 결제 재계산(`visibilitychange`)
