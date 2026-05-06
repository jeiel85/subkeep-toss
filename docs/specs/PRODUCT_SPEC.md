# Product Spec: 구독료 정리함

## One-line Description

사용자가 매달 내는 구독 서비스를 등록하고 월/연 구독료 총액과 결제일을 한눈에 확인하는 앱인토스 미니앱.

## Target Users

- 구독 서비스가 여러 개인 사용자
- AI, 영상, 음악, 쇼핑, 생산성 구독을 많이 쓰는 사용자
- 매달 자동결제 총액을 알고 싶은 사용자

## Core User Question

```text
내가 구독료로 한 달에 얼마를 쓰고 있지?
```

## Core Value

사용자는 구독명, 금액, 결제일만 입력하면 월 구독료 총액, 연 환산 금액, 남은 결제 예정 항목을 바로 확인할 수 있다.

## MVP Scope

### Included

- 구독 서비스 추가
- 구독명, 월 금액, 결제일, 카테고리 입력
- 구독 리스트 표시
- 월 총액 계산
- 연 환산 금액 계산
- 이번 달 남은 결제 예정 항목 표시
- 구독 삭제
- LocalStorage 저장
- 무료 5개 제한 placeholder
- 광고 placeholder
- 프리미엄 결제 placeholder

### Excluded

- 카드 내역 자동 분석
- 계좌 연동
- 실제 구독 해지 기능
- 푸시 알림
- 캘린더 연동
- 로그인
- 서버 저장
- 실제 광고 연동
- 실제 인앱 결제 연동

## Screens

### 1. Dashboard

Elements:

- App title: 구독료 정리함
- Monthly total
- Yearly total
- Subscription count
- Upcoming billing count
- Ad placeholder

### 2. Add Subscription Form

Fields:

- Subscription name
- Monthly price
- Billing day
- Category

Categories:

- AI
- 영상
- 음악
- 쇼핑
- 생산성
- 기타

### 3. Subscription List

Each item:

- Name
- Monthly price
- Billing day
- Category
- Delete button

### 4. Premium Area

Free plan:

- Up to 5 subscriptions
- Ads shown

Premium plan:

- Unlimited subscriptions
- Annual report
- Remove ads

## Monetization Design

| Product ID | Name | Price Label | Benefits |
|---|---|---:|---|
| `subscription_remove_ads` | 광고 제거 | 2,200원 | 광고 없이 사용 |
| `subscription_premium` | 구독료 정리함 프리미엄 | 3,300원 | 구독 무제한, 연간 리포트, 광고 제거 |

## Recommended MVP Copy

```text
내 구독료가 한 달에 얼마인지 바로 정리해요.
```

Empty state:

```text
아직 등록된 구독이 없어요. 첫 구독을 추가해보세요.
```

Free limit message:

```text
무료 버전에서는 구독을 5개까지 등록할 수 있어요.
```
