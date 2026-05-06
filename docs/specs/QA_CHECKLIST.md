# QA Checklist: 구독료 정리함

## Input Validation

- [ ] Empty name is rejected
- [ ] Empty price is rejected
- [ ] Price 0 is rejected
- [ ] Negative price is rejected
- [ ] Billing day below 1 is rejected
- [ ] Billing day above 31 is rejected
- [ ] Category selection works

## Summary

- [ ] Monthly total is correct
- [ ] Yearly total is monthly total times 12
- [ ] Subscription count is correct
- [ ] Upcoming billing count is correct
- [ ] Long names do not break layout

## Free Limit

- [ ] Free user can add up to 5 subscriptions
- [ ] Free user cannot add 6th subscription
- [ ] Premium placeholder appears at limit
- [ ] Delete after 5 items allows adding again

## Persistence

- [ ] List persists after refresh
- [ ] Deletion persists after refresh
- [ ] Broken LocalStorage does not crash app

## UI

- [ ] Works on narrow mobile screen
- [ ] Empty state is clear
- [ ] Ad placement does not block input
- [ ] Premium card is understandable
