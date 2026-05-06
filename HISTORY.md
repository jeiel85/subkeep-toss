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
