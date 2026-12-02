# AGENTS.md

이 문서는 AI 코딩 에이전트가 `subkeep-toss` 저장소에서 작업할 때 따라야 하는 공통 작업 규칙입니다.

프로젝트 고유 정책은 이 파일의 **프로젝트 설정값**과 `PROJECT_BRIEF.md`, `docs/specs/` 문서를 기준으로 합니다.

---

## 1. 프로젝트 설정값

```text
Project Name: subkeep-toss
Project Code: SUBKEEP
App Name: 구독료 정리함
Repository: https://github.com/jeiel85/subkeep-toss.git
Main Branch: main
Primary Spec: PROJECT_BRIEF.md
History Document: HISTORY.md
Changelog: CHANGELOG.md
Task Document: docs/specs/TASKS.md
Decision Log: docs/DECISIONS.md
Version Files: package.json, CHANGELOG.md
Build/Test Commands: npm run typecheck, npm test, npm run build
Release Trigger: tag push
CI System: GitHub Actions
Expected Assets: ZIP, dist static web bundle
```

---

## 2. 프로젝트 핵심 정책

이 프로젝트는 앱인토스(Apps in Toss)용 미니앱 MVP입니다.

반드시 지킬 것:

- React + TypeScript 기반으로 구현합니다.
- 사용자 데이터는 MVP 단계에서 LocalStorage에만 저장합니다.
- 저장 키는 `subscription-manager:v1`을 사용합니다.
- 무료 사용자는 구독을 5개까지 등록할 수 있습니다.
- 광고와 프리미엄 결제는 placeholder만 구현합니다.
- 실제 광고 SDK, 실제 인앱 결제 SDK, 실제 토스페이 연동은 별도 작업 전까지 추가하지 않습니다.
- 로그인, 계정, 서버 저장, 외부 API, 분석 도구, 계좌/카드 내역 연동은 추가하지 않습니다.

---

## 3. Automation First Principle

이 프로젝트의 에이전트는 가능한 한 작업을 끝까지 자동으로 수행합니다.

일반적인 개발 작업에서는 사용자에게 중간 확인을 요구하지 않습니다. 명시된 작업 범위 안에서는 에이전트가 직접 분석, 구현, 문서 갱신, 검증, 커밋, 푸시, CI 확인까지 진행합니다.

사용자 확인 없이 자동 진행하는 항목:

- 최신 소스 동기화
- 작업 범위 분석
- 관련 task 확인
- 코드 수정
- 관련 문서 갱신
- `CHANGELOG.md`, `HISTORY.md`, `docs/specs/TASKS.md`, `docs/DECISIONS.md` 갱신
- 가벼운 로컬 검증
- 커밋 생성
- 원격 저장소 푸시
- GitHub Actions 상태 확인
- CI 실패 시 로그 확인 후 수정 커밋 및 재푸시
- 최종 작업 보고

단, 아래 항목은 자동 진행하지 않고 중단 후 보고합니다.

- `git reset --hard`
- `git clean -fd`
- `git push --force`
- 원격 브랜치 삭제
- 원격 태그 삭제
- 사용자 데이터 삭제 가능성이 있는 변경
- 롤백이 어려운 데이터 마이그레이션
- 시크릿, 인증서, API 키, 릴리즈 키 관련 변경
- 유료 서비스, 외부 API, 로그인, 결제, 분석 도구 추가
- 프로젝트 정책과 충돌하는 의존성 추가
- 되돌리기 어려운 배포 또는 릴리즈 조작

---

## 4. 기본 커뮤니케이션 규칙

- 사용자에게 하는 설명, 작업 요약, 커밋 메시지, 이슈 코멘트는 기본적으로 한국어로 작성합니다.
- 기술 용어는 필요하면 원어를 병기하되, 설명의 중심 언어는 한국어로 유지합니다.
- 불확실한 부분은 추측으로 단정하지 않고 근거, 제약, 확인 결과를 명시합니다.
- 사용자가 요청하지 않은 대규모 리팩터링, 디자인 전면 수정, 기능 확장은 하지 않습니다.
- 진행 상황을 보고할 때는 실제로 수행한 작업과 아직 확인하지 못한 작업을 구분합니다.

---

## 5. 작업 시작 전 필수 절차

작업을 시작하기 전에 반드시 최신 소스를 기준으로 상태를 확인합니다.

```bash
git fetch origin
git checkout main
git pull origin main
git status
```

그 다음 아래 문서를 순서대로 확인합니다.

1. `AGENTS.md`
2. `PROJECT_BRIEF.md`
3. `docs/specs/PRODUCT_SPEC.md`
4. `docs/specs/TECH_SPEC.md`
5. `docs/specs/TASKS.md`
6. `docs/specs/QA_CHECKLIST.md`
7. `HISTORY.md`
8. `docs/DECISIONS.md`
9. `CHANGELOG.md`
10. 관련 `README.md`, `docs/`, CI/CD 설정 파일

작업 전 `git status`가 깨끗하지 않다면 기존 변경 사항을 덮어쓰지 않습니다.

---

## 6. 작업 선택 원칙

- 한 번의 작업 루프에서는 가장 우선순위가 높은 작업 하나만 선택합니다.
- 작업 범위가 불명확하면 최소 변경으로 해결 가능한 방향을 선택합니다.
- 관련 없어 보이는 개선점은 즉시 구현하지 말고 `docs/specs/TASKS.md` 또는 `docs/DECISIONS.md`에 후속 작업으로 기록합니다.
- 앱인토스 실제 SDK 연동, 광고 SDK 연동, 결제 SDK 연동은 별도 명시 작업 없이는 시작하지 않습니다.

---

## 7. 구현 원칙

- 기존 아키텍처, 폴더 구조, 네이밍 규칙, 코드 스타일을 우선합니다.
- 핵심 로직은 UI와 분리하고, 재사용 가능한 단위로 작성합니다.
- 함수와 변수명은 역할이 드러나도록 명확하게 작성합니다.
- 앱 이름, 저장 키, 무료 제한 수, 상품 ID는 한 곳에서 관리합니다.
- 외부 명령, 파일 경로, URL, 사용자 입력은 검증 후 사용합니다.
- 예외 처리는 사용자에게 이해 가능한 메시지와 개발자가 추적 가능한 로그를 모두 고려합니다.
- 단순 편의를 위한 대형 라이브러리 추가나 기술 스택 변경은 피합니다.

---

## 8. Scope Control Rules

하지 말아야 할 것:

- 관련 없는 리팩터링
- 전체 포맷팅
- 디자인 전면 수정
- 사용하지 않는 파일 대량 정리
- 임의의 기능 추가
- 테스트 구조 전체 변경
- 프로젝트 설정의 대규모 재구성
- 실제 광고/결제/로그인/서버/외부 API 추가

필요해 보이는 개선 사항은 후속 작업으로 기록합니다.

---

## 9. 금지 및 사전 승인 필요 항목

아래 작업은 사용자가 명시적으로 승인하거나 프로젝트 명세에 이미 허용되어 있지 않으면 진행하지 않습니다.

- 네트워크 권한 추가
- 신규 API 연동 추가
- 로그인, 계정, 인증 기능 추가
- 분석, 광고, 추적 SDK 추가
- proprietary SDK, remote config, crash reporting SDK 추가
- 민감 정보 수집 또는 외부 전송
- 릴리즈 키, API 키, 토큰, 인증서 등 비밀정보를 저장소에 커밋
- 사용자가 요청하지 않은 대규모 기술 스택 변경

---

## 10. Destructive Command Rules

일반적인 `commit`, `push`, `tag push`는 자동으로 수행할 수 있습니다.

단, 아래 명령 또는 이에 준하는 작업은 사용자 승인 없이 실행하지 않습니다.

- `git reset --hard`
- `git clean -fd`
- `git push --force`
- 로컬/원격 태그 삭제
- 원격 브랜치 삭제
- 사용자 데이터 삭제
- 대량 파일 삭제
- 빌드 산출물 또는 릴리즈 산출물 삭제

---

## 11. Dependency Rules

새 의존성은 꼭 필요한 경우에만 추가합니다.

의존성을 추가하거나 업데이트하기 전에는 아래를 확인합니다.

- 기존 코드나 표준 라이브러리로 해결할 수 없는지
- 라이선스가 프로젝트 배포 정책과 충돌하지 않는지
- 번들 크기, 빌드 시간, 앱 크기에 미치는 영향
- 유지보수 상태와 최근 업데이트 여부
- 보안 취약점 여부
- 앱인토스 WebView 환경 호환성

의존성 변경 시 lockfile을 함께 갱신하고 변경 이유를 `HISTORY.md` 또는 `docs/DECISIONS.md`에 기록합니다.

---

## 12. Data Migration Rules

LocalStorage 데이터 구조를 변경할 때는 데이터 손실 가능성을 최우선으로 검토합니다.

현재 저장 키:

```text
subscription-manager:v1
```

저장 구조를 바꿀 경우 아래를 기록합니다.

```text
변경 전 구조:
변경 후 구조:
마이그레이션 방법:
실패 시 동작:
롤백 가능 여부:
검증 방법:
```

기존 사용자 데이터 손실 가능성이 있거나 롤백이 어려운 경우에는 구현하지 말고 중단 후 보고합니다.

---

## 13. 데이터 및 보안 원칙

- 사용자 데이터는 MVP 단계에서 LocalStorage에만 저장합니다.
- 외부 전송은 하지 않습니다.
- 로그에 개인정보, 결제 정보, 인증 정보가 남지 않도록 합니다.
- `.env`, 토큰, 인증서, API 키는 저장소에 커밋하지 않습니다.

---

## 14. UX/UI 원칙

- 초반에는 필수 기능만 노출합니다.
- 모바일 우선 UI를 유지합니다.
- 에러 메시지는 사용자가 이해할 수 있는 문장으로 표시합니다.
- 광고 placeholder는 입력 흐름을 방해하지 않는 위치에 둡니다.
- 프리미엄 placeholder는 핵심 무료 기능을 막지 않되, 무료 5개 제한에 도달했을 때 명확히 안내합니다.
- 긴 구독명, 작은 화면, 금액 표시, 결제일 표시를 안정적으로 처리합니다.

---

## 15. 테스트 및 품질 확인

변경 후 가능한 범위에서 아래 순서로 검증합니다.

1. 타입 체크
2. 단위 테스트
3. 빌드
4. 핵심 플로우 수동 확인

기본 명령:

```bash
npm install
npm run typecheck
npm test
npm run build
```

수동 확인 항목:

- 구독 추가
- 구독 삭제
- 월 총액 계산
- 연 환산 금액 계산
- 이번 달 남은 결제 예정 항목 계산
- 무료 5개 제한
- 새로고침 후 LocalStorage 유지
- 잘못된 LocalStorage 데이터 방어
- 모바일 화면 표시

---

## 16. GitHub Actions 중심 검증 원칙

최종 판단은 가능하면 GitHub Actions 결과를 우선합니다.

- 로컬에서는 빠른 타입 체크와 빌드를 우선 실행합니다.
- CI가 실패하면 실패 로그를 확인하고 원인을 수정한 뒤 다시 푸시합니다.
- 실제로 실행하지 않은 테스트나 빌드를 성공한 것처럼 기록하지 않습니다.

권장 명령:

```bash
gh run list --limit 10
gh run view <RUN_ID> --log-failed
gh run rerun <RUN_ID> --failed
```

---

## 17. Pre-Commit Review

커밋 전 에이전트는 변경 내용을 직접 확인합니다.

```bash
git status
git diff --stat
git diff
```

확인 항목:

- 요청한 작업 범위 밖의 파일이 수정되지 않았는지
- 개인 정보, API 키, 토큰, 인증서가 포함되지 않았는지
- 빌드 산출물, 캐시, 로그 파일이 포함되지 않았는지
- 포맷팅만 대량 변경된 파일이 없는지
- 문서와 실제 구현이 서로 모순되지 않는지

---

## 18. 문서화 및 이력 관리

코드가 바뀌면 관련 문서를 함께 갱신합니다.

- 주요 변경 사항: `HISTORY.md`
- 릴리즈 변경 사항: `CHANGELOG.md`
- 기능 명세 변경: `PROJECT_BRIEF.md` 또는 `docs/specs/`
- 작업 목록 변경: `docs/specs/TASKS.md`
- 중요한 기술적 판단: `docs/DECISIONS.md`

이력 문서에는 최소한 아래 내용을 남깁니다.

```text
날짜:
작업:
변경 파일:
검증:
결과:
후속 작업:
```

---

## 19. CHANGELOG 작성 규칙

`CHANGELOG.md`는 커밋 로그가 아니라 사용자가 이해할 수 있는 변경 요약으로 작성합니다.

권장 버전 형식:

```text
## vX.Y.Z - YYYY-MM-DD
```

권장 섹션:

```md
### Added
### Changed
### Fixed
### Removed
### Security
### Performance
### Documentation
### Build / CI
### Verification
```

실제로 실행하지 않은 검증은 성공으로 기록하지 않습니다.

---

## 20. 버전 관리 규칙

버전 변경 시 아래 파일을 함께 확인합니다.

```text
package.json
CHANGELOG.md
README.md
```

태그는 기본적으로 SemVer 형식의 `vX.Y.Z`를 사용합니다.

```bash
git tag vX.Y.Z
git push origin vX.Y.Z
```

---

## 21. 커밋 및 푸시 규칙

소스 코드 수정 후 검증이 끝나면 즉시 커밋합니다. 원격 저장소 권한이 있으면 커밋 후 푸시까지 수행합니다.

```bash
git status
git add <changed files>
git commit -m "<type>: <변경 요약>"
git push origin <CURRENT_BRANCH>
```

권장 커밋 형식:

```text
feat: 새 기능 추가
fix: 오류 수정
docs: 문서 수정
refactor: 구조 개선
test: 테스트 추가 또는 수정
chore: 설정, 빌드, 정리 작업
```

커밋 메시지는 한국어를 기본으로 합니다.

---

## 22. 브랜치 및 PR 규칙

이슈 기반 작업은 가능하면 별도 브랜치에서 진행합니다.

```bash
git checkout -b feat/subscription-mvp
```

PR 설명에는 아래 내용을 포함합니다.

```text
## 변경 사항
- 

## 검증
- [ ] typecheck
- [ ] build
- [ ] CI

## 주의 사항
-
```

---

## 23. 릴리즈 및 배포 확인

릴리즈 또는 주요 기능 푸시 후에는 CI/CD 상태와 산출물을 확인합니다.

예상 산출물:

- `dist/` 정적 웹 번들
- 릴리즈용 ZIP

확인 항목:

- GitHub Actions 성공 여부
- 릴리즈 생성 여부
- 산출물 유효성
- `CHANGELOG.md`와 릴리즈 노트 일치 여부

---

## 24. Generated Files Rules

커밋하지 않는 항목:

- `node_modules/`
- `dist/`
- `.vite/`
- 로그 파일
- 임시 파일
- 로컬 환경 파일

예외적으로 커밋할 수 있는 항목:

- lockfile
- 문서
- 프로젝트에서 명시적으로 추적하는 generated file

---

## 25. Environment Assumption Rules

에이전트는 로컬 환경을 절대적으로 신뢰하지 않습니다.

- 로컬 결과와 CI 결과를 구분해서 기록합니다.
- 환경 변수나 시크릿이 없어 실패한 경우 값을 추측하거나 임의 생성하지 않습니다.
- 최종 배포 판단은 가능하면 GitHub Actions와 릴리즈 산출물 기준으로 합니다.

---

## 26. 중단 조건

아래 상황에서는 임의로 계속 진행하지 말고 중단 후 보고합니다.

- 프로젝트 명세와 작업 요청이 충돌하는 경우
- 보안, 개인정보, 라이선스, 스토어 정책 위반 가능성이 있는 경우
- 필요한 권한, 시크릿, 인증서, 환경 변수가 없어 검증할 수 없는 경우
- 기존 사용자 데이터 손실 가능성이 있는 경우
- 마이그레이션이 필요하지만 롤백 계획이 없는 경우
- 외부 API 또는 과금 리소스 사용이 필요한 경우
- 파괴적 Git 명령이 필요한 경우

보고 형식:

```text
중단 사유:
확인한 근거:
영향 범위:
안전한 대안:
사용자 결정이 필요한 항목:
```

---

## 27. Final Report Format

작업 완료 후 에이전트는 아래 형식으로 요약합니다.

```text
작업 요약:
- 

변경 파일:
- 

검증:
- 로컬:
- CI:
- 생략한 검증:

커밋:
- 

푸시:
- 

후속 작업:
- 
```

검증하지 않은 항목은 성공으로 표현하지 않습니다.

---

## 28. 반복 실수 방지 기록

반복되는 문제는 해결 즉시 이 섹션 또는 `docs/DECISIONS.md`에 기록합니다.

기록 형식:

```text
문제:
원인:
해결:
다음부터 지킬 규칙:
관련 파일:
```

---

## 29. 에이전트별 진입 파일

여러 에이전트를 함께 사용하는 경우 `CLAUDE.md`, `GEMINI.md` 등은 중복 규칙을 쓰지 말고 이 파일을 참조하게 만듭니다.

```text
@AGENTS.md
```

규칙의 단일 진실 공급원은 항상 `AGENTS.md`입니다.
