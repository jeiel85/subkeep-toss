# SubKeep Toss

`SubKeep Toss`는 앱인토스(Apps in Toss)용 미니앱 MVP입니다.

앱 이름은 **구독료 정리함**이며, 사용자가 매달 내는 구독 서비스를 직접 등록하고 월/연 구독료 총액과 결제 예정 항목을 확인할 수 있도록 설계되었습니다.

## 프로젝트 정보

| 항목 | 값 |
|---|---|
| Project Name | subkeep-toss |
| Project Code | SUBKEEP |
| App Name | 구독료 정리함 |
| Target Platform | Apps in Toss mini app |
| Stack | React, TypeScript, Vite |
| Storage | LocalStorage |
| Storage Key | `subscription-manager:v1` |
| Main Branch | `main` |

## MVP 기능

- 구독 서비스 추가
- 구독명, 월 금액, 결제일, 카테고리 입력
- 구독 리스트 표시
- 월 구독료 총액 계산
- 연 환산 금액 계산
- 이번 달 남은 결제 예정 항목 표시
- 구독 삭제
- LocalStorage 저장
- 무료 5개 제한
- 광고 placeholder
- 프리미엄 placeholder

## MVP에서 제외하는 기능

- 카드 내역 자동 분석
- 계좌 연동
- 실제 구독 해지 기능
- 푸시 알림
- 캘린더 연동
- 로그인
- 서버 저장
- 실제 광고 SDK 연동
- 실제 인앱 결제 SDK 연동
- 실제 토스페이 연동

## 시작하기

```bash
npm install
npm run dev
```

## 검증

```bash
npm run typecheck
npm test
npm run build
```

GitHub Actions(`.github/workflows/ci.yml`)에서 PR마다 타입 체크, 단위 테스트, 빌드를 실행합니다.

## 저장 구조

LocalStorage key:

```text
subscription-manager:v1
```

기본 데이터 모델은 `docs/specs/TECH_SPEC.md`와 `src/features/subscription/model.ts`를 기준으로 합니다.

## 문서 구조

```text
AGENTS.md
PROJECT_BRIEF.md
NEXT_PROMPT.md
HISTORY.md
CHANGELOG.md
docs/
  DECISIONS.md
  agent-template/
  specs/
src/
  app/
  components/
  features/subscription/
  lib/
  styles/
```

## 에이전트 작업 시작

코딩 에이전트에는 `NEXT_PROMPT.md`를 먼저 전달하세요.

작업 전 에이전트는 아래 문서를 순서대로 읽어야 합니다.

1. `AGENTS.md`
2. `PROJECT_BRIEF.md`
3. `docs/specs/PRODUCT_SPEC.md`
4. `docs/specs/TECH_SPEC.md`
5. `docs/specs/TASKS.md`
6. `docs/specs/QA_CHECKLIST.md`
7. `HISTORY.md`
8. `CHANGELOG.md`
9. `docs/DECISIONS.md`

## GitHub 초기화 예시

```bash
git init
git add .
git commit -m "feat: 구독료 정리함 MVP 초기 구성"
git branch -M main
git remote add origin https://github.com/jeiel85/subkeep-toss.git
git push -u origin main
```

## 라이선스

초기 프로젝트 템플릿입니다. 배포 전 라이선스 정책을 확정하세요.
