---
title: 커밋 메시지
description: 표준 Git 커밋 메시지 작성 가이드입니다. feat, fix, refactor 등 Conventional Commits 타입 규칙, 제목·본문 작성 기준과 실무 예시를 안내합니다.
head:
  - - meta
    - name: keywords
      content: git commit, git commit 메시지, git 커밋 규칙, git 커밋 컨벤션, commit message guide, commit convention, git 협업, git 브랜치 전략, feat, fix, refactor
  - - meta
    - property: og:title
      content: 커밋 메시지 작성 가이드
  - - meta
    - property: og:description
      content: 표준 Git 커밋 메시지 작성 가이드입니다. feat, fix, refactor 등 Conventional Commits 타입 규칙, 제목·본문 작성 기준과 실무 예시를 안내합니다.
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/agile/gitCommitLog
sort: 5000
---

# Git 커밋 메시지 작성 가이드

## 요약

- **형식**: `<type>(scope): <subject>`
- **제목(Subject)**: 명령형, **50자 이내**, 마침표 생략
- **본문(Body)**: *무엇을* + **왜** 변경했는지 기재 (필요한 경우, 줄폭 ~72자)
- **꼬리말(Footer)**: 이슈 연결 `Closes #123`, 호환성 파괴 변경은 `BREAKING CHANGE:`
- **타입(Conventional Commits)**: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `build`, `ci`
- **원칙**: 한 커밋당 한 가지 목적만 담습니다. 구현 방식은 코드가 설명하고 변경 동기는 본문이 기록합니다.

---

## 1. 메시지 구조

```text
<type>(옵션:scope): <subject>

본문(선택) — 무엇과 왜를 설명, 72자 내로 줄바꿈
필요 시 목록/항목화

꼬리말(선택) — 이슈/브레이킹 체인지/공동작업자 등
```

### 작성 예시

```text
feat(auth): 구글 소셜 로그인 추가

OAuth 2.0 기반으로 구글 계정으로 로그인/가입을 지원합니다.
기존 이메일 기반 가입 전환율이 낮아 대안 경로를 제공합니다.

Closes #52
```

---

## 2. 제목(Subject) 작성 규칙

- **명령형 동사**로 시작합니다: 영문은 `Add`, `Fix`, `Refactor`, 한국어는 `추가`, `수정`처럼 **행위**가 명확히 드러나도록 작성합니다.
- **50자 이내**로 작성하며 **마침표( . )를 생략**하고 불필요한 수식어를 배제합니다.
- **Scope**는 좁고 명확하게 지정합니다: `auth`, `api`, `signup`, `ci`, `deps` 등.

### 권장 예시

- `fix(api): 회원가입 중복 이메일 검사 추가`
- `refactor(search): 인덱스 전략 변경으로 응답 시간 개선`
- `docs: 설치 가이드에 Docker 사용법 추가`

### 지양 예시

- `update stuff`
- `fix`
- `final commit`, `temp`, `WIP`

---

## 3. 본문(Body) — 무엇과 왜

- **무엇을** 변경했는지 요약하고, **왜** 필요한지 배경·의도·대안 비교를 기록합니다.
- 세부 구현 방식(어떻게)은 과도하게 서술하지 않되, **중요한 의사결정과 트레이드오프**는 반드시 남깁니다.
- 버그 수정의 경우 **재현 조건 → 원인 → 해결 방식** 순서로 작성하는 것을 권장합니다.
- CLI 및 리뷰 가독성을 고려해 줄폭은 **약 72자**에서 줄바꿈합니다.

### 본문 예시 (버그 수정)

```text
비동기 검증 중 중복 요청이 발생하면 마지막 응답이 이전 결과로 덮이는 문제를
debounce 처리와 취소 토큰을 통해 방지했습니다.

재현: 느린 네트워크에서 입력창에 빠르게 타이핑 시 상태 불일치 발생.
원인: 이전 요청 취소 미구현.
해결: AbortController로 이전 요청 취소 + debounce(300ms) 적용.
```

---

## 4. 꼬리말(Footer)

- **이슈 연결**: `Closes #123` / `Fixes JIRA-456`
- **브레이킹 체인지**: `BREAKING CHANGE:`로 시작해 **변경되는 계약**과 **마이그레이션 방법**을 명시합니다.
- **공동 작업자**: `Co-authored-by: 이름 <email>`
- **참고**: `Refs #789`, `See also: ...`

### 브레이킹 체인지 예시

```text
BREAKING CHANGE: 회원 테이블에 unique index(email) 추가.
기존 중복 데이터는 마이그레이션 스크립트로 정리 필요.
```

---

## 5. 타입(Conventional Commits) 기준

- `feat`: 사용자에게 제공되는 **신규 기능**
- `fix`: **버그 수정**
- `docs`: 문서/가이드 변경
- `style`: 포맷/공백/세미콜론 등 **로직 무관** 변경
- `refactor`: 동작 변화 없는 코드 구조 개선
- `test`: 테스트 코드 추가/수정
- `chore`: 빌드/도구/패키지 관리 작업
- `build`: 빌드 시스템 및 외부 의존성 변경
- `ci`: CI 파이프라인 설정 및 스크립트 변경

> 팀 내에서는 **필수 타입만 제한적으로 정의**하면 일관성이 높아집니다 (예: `feat|fix|refactor|docs|test|chore`).

---

## 6. 상황별 작성 샘플

### 기능 추가

```text
feat(search): 추천 키워드 API 추가

검색 전환율 향상을 위해 서버 측 추천 키워드를 제공합니다.
AB 테스트 그룹 B에만 노출되며 2주간 수집 후 평가 예정.

Closes #410
```

### 버그 수정

```text
fix(cart): 할인 코드가 중복 적용되던 문제 수정

할인 정책 우선순위 계산 시 누락된 조건으로 인해
특정 시나리오에서 두 번 적용되었습니다.

Fixes #612
```

### 리팩토링

```text
refactor(core): 의존성 주입으로 모듈 결합도 낮춤

싱글톤 전역 접근을 제거하고 DI 컨테이너로 교체했습니다.
테스트 가능성과 확장성을 위해 인터페이스를 도입했습니다.
```

### 문서

```text
docs(readme): 로컬 개발 환경 설정 절차 보완

Node 버전 제약과 .env 샘플 파일 설명을 추가했습니다.
```

### 설정 및 의존성

```text
chore(deps): lodash 4.17.21로 보안 업데이트

GHSA-... 취약점 패치 포함.
Refs #702
```

---

## 7. 팀 운영 원칙

- **언어(한글/영문)** 와 **시제(명령형)** 기준을 팀 내에서 사전 합의합니다.
- **한 커밋 = 한 목적** 원칙을 지켜 코드 리뷰와 롤백(revert)을 용이하게 유지합니다.
- **PR 제목과 대표 커밋 제목**을 일치시키면 릴리스 노트(changelog) 품질이 향상됩니다.
- **이슈-브랜치-커밋 연결 규칙**: `feature/JIRA-123-auth-social-login` → 커밋 `feat(auth): ... (Closes JIRA-123)`

---

## 8. 지양해야 할 안티패턴

- `WIP` 커밋 남발 또는 `update`, `fix` 같은 **의미 없는 제목** 사용
- 포맷 변경·리팩토링·신규 기능 등 **서로 다른 목적을 한 커밋에 혼재**
- 커밋 메시지에 **원본 코드 덤프나 장문의 로그** 삽입
- 버그 수정 시 **본문을 생략하여** 변경 맥락 상실

---

## 9. 규칙 자동화 (선택)

- **로컬 Commit Template 설정**: `git config --global commit.template ~/.gitmessage.txt`

```txt
# <type>(scope): <subject>
#
# Body: what + why (wrap ~72)
#
# Footer: Closes #, BREAKING CHANGE:, Co-authored-by:
```

- **commitlint + husky**를 활용한 규칙 강제 (Node.js 저장소 예시):

```json
{
  "devDependencies": {
    "@commitlint/cli": "^19",
    "@commitlint/config-conventional": "^19",
    "husky": "^9"
  },
  "commitlint": { "extends": ["@commitlint/config-conventional"] },
  "scripts": {
    "prepare": "husky install"
  }
}
```

설치 및 적용:

```bash
npx husky add .husky/commit-msg 'npx --no -- commitlint --edit "$1"'
```
