---
title: Git Flow 브랜치 운영 전략
description: 팀 협업을 위한 Git Flow 브랜치 운영 가이드입니다. 브랜치 구조, 커밋 메시지 규칙, 릴리스 및 핫픽스 관리 절차를 단계별로 안내합니다.
head:
  - - meta
    - name: keywords
      content: git flow, git flow 가이드, git 브랜치 전략, feature branch, develop branch, release branch, hotfix branch, git commit 메시지, git 협업, git workflow
  - - meta
    - property: og:title
      content: Git Flow 브랜치 운영 전략
  - - meta
    - property: og:description
      content: 팀 협업을 위한 Git Flow 브랜치 운영 가이드입니다. 브랜치 구조, 커밋 메시지 규칙, 릴리스 및 핫픽스 관리 절차를 단계별로 안내합니다.
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/agile/gitFlow
sort: 4000
---

# Git Flow 가이드

## 1. Git Flow란?

- **협업을 위한 Git 브랜치 전략**입니다.
- 기능 개발, 버그 수정, 배포를 구조적으로 관리할 수 있습니다.
- 주요 이점:
  - 역할별 브랜치 분리로 작업 간 혼동 최소화
  - 예측 가능하고 안정적인 배포 프로세스 확보
  - 팀 단위 병렬 협업에 적합한 구조

---

## 2. 브랜치 종류

Git Flow는 크게 5가지 주요 브랜치를 사용합니다.

1. **main (master)**
   - 프로덕션(실서비스)에 배포되는 안정적인 코드를 유지합니다.
   - 항상 배포 가능한 상태를 유지합니다.

2. **develop**
   - 다음 버전 개발을 위한 통합 브랜치입니다.
   - 모든 기능(`feature`)과 버그 수정이 병합(merge)되는 중심 브랜치입니다.

3. **feature/**
   - 새로운 기능 개발용 브랜치입니다.
   - `develop`에서 분기하여 개발 완료 후 다시 `develop`으로 병합합니다.
   - 네이밍 예시:
     - `feature/login-api`
     - `feature/ui-redesign`

4. **release/**
   - 배포 준비용 브랜치입니다.
   - `develop`에서 분기하여 QA/테스트 및 결함 수정 후 `main`과 `develop` 모두에 병합합니다.
   - 네이밍 예시:
     - `release/1.2.0`

5. **hotfix/**
   - 프로덕션 환경의 긴급 버그 수정용 브랜치입니다.
   - `main`에서 분기하여 수정 완료 후 `main`과 `develop`에 병합합니다.
   - 네이밍 예시:
     - `hotfix/1.2.1`

---

## 3. Git Flow 브랜치 흐름

```text
main -----------●------------------●------------------->
                ↑                  ↑
                │                  │
       release/1.2.0        hotfix/1.2.1
                ↑
develop ----●---●---●---●---●---●---●----------------->
             ↑   ↑
             │   │
feature/login   feature/payment
```

---

## 4. Git Flow 작업 순서

### (1) 새로운 기능 개발

```bash
git checkout develop
git checkout -b feature/기능명
# 코드 작업 후
git add .
git commit -m "feat: 기능 설명"
git checkout develop
git merge --no-ff feature/기능명
git branch -d feature/기능명
```

### (2) 배포 준비

```bash
git checkout develop
git checkout -b release/1.2.0
# QA / 버그 수정
git commit -m "fix: release QA 버그 수정"
git checkout main
git merge --no-ff release/1.2.0
git tag -a 1.2.0 -m "Release 1.2.0"
git checkout develop
git merge --no-ff release/1.2.0
git branch -d release/1.2.0
```

### (3) 긴급 버그 수정

```bash
git checkout main
git checkout -b hotfix/1.2.1
# 버그 수정
git commit -m "fix: 긴급 버그 수정"
git checkout main
git merge --no-ff hotfix/1.2.1
git tag -a 1.2.1 -m "Hotfix 1.2.1"
git checkout develop
git merge --no-ff hotfix/1.2.1
git branch -d hotfix/1.2.1
```

---

## 5. 커밋 메시지 컨벤션 (권장: Angular 스타일)

- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 스타일 변경 (세미콜론, 포맷 등)
- `refactor`: 리팩토링 (기능 변화 없음)
- `test`: 테스트 코드 관련
- `chore`: 빌드/도구 설정 변경

예시:

```text
feat(auth): 로그인 API 구현
fix(ui): 모바일 화면에서 버튼 깨짐 수정
```

---

## 6. Git Flow 협업 체크리스트

- [ ] 모든 기능 개발은 `feature/` 브랜치에서 시작합니다.
- [ ] `develop` 브랜치에는 직접 커밋하지 않고 병합(merge)만 수행합니다.
- [ ] 운영 배포는 반드시 `release/` 브랜치를 통해 진행합니다.
- [ ] 프로덕션 긴급 수정은 `hotfix/` 브랜치로 처리하고 `main`·`develop`에 모두 반영합니다.
- [ ] 병합 시 `--no-ff` 옵션을 사용하여 브랜치 이력을 보존합니다.
- [ ] 모든 커밋 메시지는 팀 표준 컨벤션을 준수합니다.
