# HISTORY.md

## 2026-05-06

- 작업: `subkeep-toss` 앱인토스 미니앱 MVP 프로젝트 구성 및 기존 에이전트 문서 템플릿 통합
- 변경 파일:
  - `AGENTS.md`: 범용 에이전트 규칙을 `subkeep-toss` 프로젝트 전용 설정으로 치환
  - `README.md`: 프로젝트 소개, 실행 방법, 문서 구조, GitHub 초기화 절차 정리
  - `CHANGELOG.md`: v0.1.0 초기 변경 사항 기록
  - `PROJECT_BRIEF.md`: 앱 목적과 MVP 범위 정리
  - `NEXT_PROMPT.md`: 다음 에이전트 작업 프롬프트 작성
  - `docs/DECISIONS.md`: 초기 기술 결정 기록
  - `docs/specs/*`: 구독료 정리함 설계서 보관
  - `src/*`: React/TypeScript MVP 코드 구성
- 검증:
  - 파일 생성 및 ZIP 패키징 확인
  - `npm install` 실행
  - `npm run typecheck` 실행 통과
  - `npm run build` 실행 통과
- 결과: GitHub 저장소 초기 커밋용 통합 패키지 생성
- 후속 작업:
  - GitHub Actions 빌드 워크플로 추가 검토

## 2026-12-03

- 작업: MVP QA 마무리 — TASKS/QA_CHECKLIST 전 항목 검증, 저장·날짜·입력 검증·접근성 결함 수정, 단위 테스트와 CI 추가
- 변경 파일:
  - `src/lib/date.ts`(신규): KST 달력 날짜 계산
  - `src/lib/format.ts`: "₩29,000" 대신 "29,000원" 형식, 유한하지 않은 값 방어
  - `src/features/subscription/model.ts`: 상품 placeholder 정보(`PRODUCTS`), 입력 상한, 카테고리 목록, `BillingInfo`
  - `src/features/subscription/logic.ts`: KST 기준 결제일 계산(`getBillingInfo`), 결제 일정 정렬, 폼 파싱·필드별 검증, 카테고리·상한 검증
  - `src/features/subscription/storage.ts`: 항목 단위 정제, 손상 원본 백업, 저장소 차단·용량 초과 예외 처리
  - `src/features/subscription/SubscriptionApp.tsx`: 저장 실패 안내, 화면 복귀 시 재계산, 한도 도달 시 프리미엄 카드를 한도 안내 바로 아래에 표시, 광고 제거 placeholder
  - `src/features/subscription/SubscriptionForm.tsx`: label/`aria-describedby`/`aria-invalid` 연결, 첫 오류 필드 포커스, 구독명 40자 제한, 결제일 안내
  - `src/features/subscription/SubscriptionList.tsx`: 결제 예정 배지, 짧은 달 보정일 표시, 삭제 버튼 접근성 이름
  - `src/features/subscription/SubscriptionSummaryCard.tsx`: 중복 `h1` 제거
  - `src/features/subscription/SubscriptionPremiumCard.tsx`: 상품 정보 공용 상수 사용, `SubscriptionRemoveAdsCard` 추가
  - `src/styles/global.css`: 긴 이름 줄바꿈, 터치 영역 44px 이상, 오류·안내 스타일
  - `src/**/*.test.ts`(신규): Vitest 단위 테스트 39개
  - `package.json`, `package-lock.json`: `vitest` devDependency, `test` 스크립트 (lockfile 갱신 과정에서 `picomatch`, `tinyglobby`가 vitest 요구 버전으로 함께 올라감)
  - `.github/workflows/ci.yml`(신규): 타입 체크, 테스트, 빌드
  - `docs/specs/QA_CHECKLIST.md`, `docs/specs/TASKS.md`, `docs/specs/TECH_SPEC.md`, `docs/DECISIONS.md`, `README.md`, `AGENTS.md`
- 수정한 결함:
  - 저장된 `items`에 `null` 등 잘못된 항목이 있으면 렌더링 중 예외로 앱이 멈춤 → 항목 단위로 검사해 복구 불가 항목만 제외
  - 깨진 JSON을 기본값으로 덮어써 원본이 사라짐 → 덮어쓰기 전에 `subscription-manager:v1:backup`에 보관. 백업에 실패하면 이번 실행에서는 원본 키에 저장하지 않고 안내 표시(PR 리뷰 반영)
  - 저장소 용량 초과·차단 시 저장 effect에서 예외로 앱이 멈춤 → 예외 처리와 저장 실패 안내
  - 기기 시간대가 KST가 아니면 "남은 결제" 개수가 어긋남 → KST 날짜 기준 계산
  - 짧은 달에도 "매월 31일"만 보여 실제 결제일을 알기 어려움 → "(이번 달은 28일)" 표시
  - 목록 안내 문구("결제일이 남은 항목부터")와 달리 입력 순서로 정렬됨 → 이번 달 남은 결제부터 결제일 순 정렬, 배지 표시
  - 띄어쓰기 없는 긴 구독명이 카드 밖으로 넘침 → 줄바꿈 처리, 40자 제한
  - 금액 상한이 없어 합계 표시가 깨질 수 있음 → 월 1,000만 원 상한(새 입력만)
  - 삭제 버튼 높이 34px, 오류 문구가 label 안에 들어가 스크린리더가 이름과 섞어 읽음 → 44px, `aria-describedby`로 분리
  - TASKS의 "광고 제거 placeholder"가 없었음 → 2,200원 광고 제거 카드 추가(비활성)
- 검증:
  - `npm run typecheck` 성공
  - `npm test` 39개 통과 (TZ=Asia/Seoul, America/Los_Angeles, Pacific/Kiritimati)
  - `npm run build` 성공
  - Playwright(Chromium) 320/360/375/430/1280px에서 QA 시나리오 49개 + 백업 실패 시나리오 1개 통과, 가로 스크롤 없음
- 결과: 성공 (PR로 반영, CI 결과는 PR에서 확인)
- 후속 작업:
  - Apps in Toss WebView 안에서 저장 유지, 숫자 키패드, 백그라운드 복귀 재계산 확인
  - 실수로 삭제했을 때 되돌리기 검토
