---
title: 이슈 생성 프롬프트
description: LLM 프롬프트를 활용해 JIRA 티켓 템플릿(Summary, Description, Acceptance Criteria)과 UI 테스트 시나리오를 표준화하여 자동 생성하는 실무 프롬프트 가이드입니다.
head:
  - - meta
    - name: keywords
      content: LLM 프롬프트 생성, 프롬프트 기반 이슈 작성, AI 프롬프트 가이드, 프롬프트 템플릿, AI 기반 개발 지원, 자동화 이슈 생성, 샘플 데이터 생성, UI 시나리오 작성, 테스트 자동화 툴, QA 효율화
  - - meta
    - property: og:title
      content: 이슈 생성 프롬프트 가이드
  - - meta
    - property: og:description
      content: LLM 프롬프트를 활용해 JIRA 티켓 템플릿(Summary, Description, Acceptance Criteria)과 UI 테스트 시나리오를 표준화하여 자동 생성하는 실무 프롬프트 가이드입니다.
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/agile/createIssue
sort: 7000
---

# 이슈 생성 프롬프트 가이드

## 개요

본 가이드는 LLM을 활용하여 요구사항 메모를 표준화된 **JIRA 이슈 티켓(Title, Summary, Description, Acceptance Criteria, Priority)** 및 **UI 검증 시나리오**로 변환하기 위한 표준 프롬프트 템플릿을 제공합니다.

---

## 1. 표준 이슈 생성 프롬프트 템플릿

```text
Playwright 기반 테스트 자동화 도구의 이슈 관리 시스템에서 새로운 이슈를 생성하려고 합니다.
다음 내용을 바탕으로 **JIRA 티켓 템플릿** 형태로 작성해 주십시오.

요청 사항:
1. 이슈 **제목(Title)** 생성
2. **JIRA 티켓 템플릿** 형식으로 작성
   - Summary
   - Description
   - Acceptance Criteria
   - Priority
3. 개발 시 참고할 수 있는 **UI 시나리오** 예시 포함

이슈 내용:
{{이슈 내용}}
```

---

## 2. 입력 예시

```text
Playwright 기반 테스트 자동화 도구의 이슈 관리 시스템에서 새로운 이슈를 생성하려고 합니다.
다음 내용을 바탕으로 **JIRA 티켓 템플릿** 형태로 작성해 주십시오.

요청 사항:
1. 이슈 **제목(Title)** 생성
2. **JIRA 티켓 템플릿** 형식으로 작성
   - Summary
   - Description
   - Acceptance Criteria
   - Priority
3. 개발 시 참고할 수 있는 **UI 시나리오** 예시 포함

이슈 내용:
첫 로그인 시 DBeaver와 같은 샘플 데이터 생성 기능 추가
```

---

## 3. 출력 예시 및 검토 후 이슈 등록

생성된 초안은 담당자가 범위와 수용 기준(Acceptance Criteria)을 검토·수정 후 이슈 트래커에 등록합니다.

```markdown
## JIRA 티켓 예시

**Title**
첫 로그인 시 샘플 데이터 및 샘플 프로젝트/시나리오 자동 생성 기능 추가

**Summary**
신규 사용자가 첫 로그인했을 때 프로젝트가 없으면 샘플 프로젝트와 시나리오를 생성하도록 하여, 초기 온보딩 경험을 개선하는 기능 추가

**Description**
현재 Playwright 기반 테스트 자동화 도구에서는 신규 사용자가 첫 로그인 시 프로젝트나 시나리오가 없으면 빈 화면만 표시됩니다.
이를 개선하기 위해 다음 기능을 구현합니다:

1. 첫 로그인 시 프로젝트가 존재하지 않으면 **샘플 생성 여부 확인 팝업** 제공
   * "샘플 프로젝트와 시나리오를 생성하시겠습니까?"
2. 사용자가 동의하면 **샘플 프로젝트와 샘플 시나리오 자동 생성**
3. 생성된 샘플 프로젝트와 시나리오는 UI에서 확인 가능하며 즉시 실행 가능

**Acceptance Criteria**

* [ ] 첫 로그인 시 프로젝트가 없는 경우 확인 팝업 표시
* [ ] "예" 선택 시 샘플 프로젝트 및 샘플 시나리오 자동 생성
* [ ] 샘플 프로젝트가 UI 프로젝트 목록에 정상 표시
* [ ] 샘플 시나리오 실행 및 정상 동작 확인
* [ ] "아니오" 선택 시 생성 생략
* [ ] 해당 로직은 최초 로그인 시점에만 실행

**Priority**
Medium

**Labels**
* playwright
* onboarding
* enhancement

**Expected Benefits**
* 신규 사용자에게 즉시 실행 가능한 샘플 제공
* 도구 활용 흐름의 직관적 이해 지원
* 빈 화면 대신 기본 샘플 데이터 제공으로 초기 온보딩 개선

---

## UI 시나리오 예시

**샘플 프로젝트명:** `Sample Project`

1. **샘플 시나리오 1: 웹 로그인 테스트**
   * Step 1: 브라우저 실행
   * Step 2: URL 이동 (`https://example.com/login`)
   * Step 3: 계정 ID 입력 (`qa_sample_user`)
   * Step 4: 비밀번호 입력 (`<환경변수 테스트 비밀번호>`)
   * Step 5: 로그인 버튼 클릭
   * Step 6: "로그인 성공" 메시지 표시 확인

2. **샘플 시나리오 2: API 상태 확인 테스트**
   * Step 1: `GET /api/health` 호출
   * Step 2: 응답 상태 코드 `200` 확인
   * Step 3: 응답 JSON 내 `"status": "ok"` 값 확인

3. **샘플 시나리오 3: 기본 UI 검증 테스트**
   * Step 1: 메인 페이지 이동
   * Step 2: 화면 내 로고 이미지 렌더링 여부 확인
   * Step 3: 주요 메뉴 버튼 클릭 후 페이지 전환 확인
```
