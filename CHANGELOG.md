# CHANGELOG.md

## v0.1.0 - 2026-05-06

### Added

- `subkeep-toss` 앱인토스 미니앱 MVP 프로젝트 초기 구성
- 구독 서비스 추가, 목록 표시, 삭제 기능 추가
- 월 구독료 총액 및 연 환산 금액 계산 기능 추가
- 이번 달 남은 결제 예정 항목 계산 기능 추가
- LocalStorage 기반 데이터 저장 기능 추가
- 무료 5개 구독 제한 기능 추가
- 광고 placeholder 및 프리미엄 placeholder 추가
- 앱 전용 `AGENTS.md`, `PROJECT_BRIEF.md`, `NEXT_PROMPT.md`, `HISTORY.md`, `CHANGELOG.md` 문서 추가
- 기존 범용 에이전트 템플릿을 `docs/agent-template/`에 보관

### Documentation

- 구독료 정리함 설계서 묶음을 `docs/specs/`에 통합
- 에이전트 작업 규칙, 검증 절차, 문서 갱신 규칙 정리
- GitHub 저장소 초기화 절차 작성

### Verification

- 파일 생성 및 ZIP 패키징 확인
- `npm install` 실행
- `npm run typecheck` 실행 통과
- `npm run build` 실행 통과
