---
title: "SyncETA: AI 테스트 자동화 및 자가 치유(Self-Healing) 웹 QA 플랫폼"
description: "SyncETA는 Vision-LLM 셀렉터 자가 치유(Self-Healing)와 Playwright 기반 AI 테스트 자동화 플랫폼으로, 브라우저 동작 녹화, 엑셀·한 줄 문장 테스트 변환, 멀티 계정 동시 테스트, 링크·화면 결함 전수 검사 및 버그 칸반 즉시 재검증을 제공합니다."
head:
  - - meta
    - name: keywords
      content: AI 테스트 자동화, 테스트 자동화, 노코드 테스트 자동화, 웹 화면 테스트 자동화, 사이트 결함 검출, SyncETA, 씽크이티에이, 버그 칸반, QA 테스트 자동화, 자가 치유 테스트 자동화, 회귀 테스트, Playwright, MCP, Model Context Protocol, Visual Regression, Self-Healing, CI/CD, 엔터프라이즈 QA, 엠파시, Empasy
  - - meta
    - property: og:title
      content: "SyncETA: AI 테스트 자동화 및 자가 치유(Self-Healing) 웹 QA 플랫폼"
  - - meta
    - property: og:description
      content: "Vision-LLM 자가 치유와 Playwright 기반 AI 테스트 자동화. 브라우저 동작 녹화, 엑셀·한 줄 문장 변환, 링크·화면 결함 전수 검사 및 버그 칸반 즉시 재검증을 지원합니다."
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/synceta/
sort: 10
---

# SyncETA: AI 테스트 자동화 · 자가 치유(Self-Healing) 웹 QA 플랫폼

> **비개발자 · 도입 검토 안내**: 쉬운 제품 소개는 [SyncETA 공식 제품 페이지(empasy.io)](https://empasy.io/ko/solutions/sync-eta.html){target="_blank" rel="noopener"} 및 [SyncETA 독립 홈페이지(eta.empasy.io)](https://eta.empasy.io/){target="_blank" rel="noopener"}에서, 데스크톱 설치 및 체험은 [통합 데모 포털](https://demo.empasy.io/products/sync-eta/#demo){target="_blank" rel="noopener"}에서 이용하실 수 있으며, 도구 비교는 [2026 AI 테스트 자동화 도구 비교 가이드](https://empasy.io/ko/blog/ai-test-automation-tools-comparison-2026.html){target="_blank" rel="noopener"} 및 최신 소개서(15p) PDF는 [제안서 자료실](/proposals/)에서 확인하실 수 있습니다.

**SyncETA**는 **브라우저 동작 녹화, 엑셀·한 줄 문장 테스트 변환, 멀티 계정 동시 테스트, 시나리오 없는 하위 링크·화면 디자인 결함(글자 겹침·빈 영역) 전수 검사, 버그 칸반 보드 및 `[지금 확인]` 즉시 재검증**까지 웹 화면 품질 점검의 전 과정을 자동화하는 국산 엔터프라이즈 AI 테스트 자동화 플랫폼입니다. 또한 Playwright MCP 분산 실행, 화면 변경 시 대체 요소 자동 탐색(Self-Healing), 금융 보안 가상 키패드·글로벌 쿠키 배너 자동 처리 및 민감 개인정보 마스킹을 지원합니다.

::: tip 데스크톱 애플리케이션 즉시 실행 안내
SyncETA는 별도의 서버 인프라 구축 없이 로컬 및 스테이징 웹사이트를 즉시 테스트할 수 있는 데스크톱 애플리케이션(v0.0.66)을 제공합니다.  
Windows(x64, arm64) 및 macOS(Apple Silicon, Intel) 설치 파일은 **[엠파시 공식 다운로드 페이지(empasy.io)](https://empasy.io/ko/download_eta.html)**에서 무료로 내려받아 별도 서버 구성 없이 바로 첫 테스트를 실행할 수 있습니다.
:::

---

## 주요 AI 테스트 자동화 방식 비교 (코드 생성 vs 자율 E2E 에이전트)

| 구분 | 기존 스크립트 자동화 (Selenium · 단독 Playwright) | 코드 생성 보조 AI (Claude Code · GitHub Copilot) | 자율 E2E QA 에이전트 (**엠파시 SyncETA**) |
| :--- | :--- | :--- | :--- |
| **시나리오 작성** | 개발자가 CSS/XPath 셀렉터 코드를 수동 작성 | 프롬프트로 단위·통합 테스트 코드 초안 생성 | **브라우저 동작 노코드 녹화 및 자연어·엑셀(Excel) 시나리오 자동 생성·직접 실행** |
| **UI 변경 시 자가 치유 (Self-Healing)** | 불가 (클래스·DOM 변경 시 즉시 테스트 실패) | 수동 재프롬프트 및 개발자 코드 재수정 필요 | **Vision-LLM 및 DOM 문맥 추론으로 깨진 셀렉터 실시간 자가 치유 (내부 1,200회 평가 기준 93.0%)** |
| **시각적 화면 검증 (Visual Regression)** | 단순 픽셀 비교 (배너·폰트 미세 변경에도 오탐) | 코드 레벨 검증 위주 (렌더링 레이아웃 검증 한계) | **배포 전후 화면 레이아웃 붕괴·요소 가림 현상 Vision AI 자동 검출** |
| **주요 활용 대상 및 비용** | 자동화 전담 개발자 필요 · 유지보수 공수 과다 | 개발자 유닛/통합 테스트 보조 · 호출마다 토큰 과금 | **기획자·QA·개발자 공용 노코드 E2E 회귀 테스트 · 반복 회귀 실행 시 추가 LLM 토큰 과금 없음** |

---

## 4대 핵심 기능 영역

```mermaid
graph LR
    A[SyncETA 4대 핵심 영역] --> B[1. 사용자 행동 녹화 및 정규화]
    A --> C[2. Playwright MCP 분산 실행]
    A --> D[3. Vision AI 시각적 회귀 검증]
    A --> E[4. 자가 치유 및 오케스트레이션]

    B -.-> B1["Selenium 기반 이벤트/DOM 추출 및 YAML/JSON 변환"]
    C -.-> C1[Chrome, Firefox, Edge 멀티 브라우저 병렬 구동]
    D -.-> D1[레이아웃 붕괴, 요소 가림 현상 인지 검출]
    E -.-> E1[Broken Selector 탐지 및 SyncVerse 승인 연동]
```

1. **사용자 행동 녹화 및 시나리오 정규화 (Recording & Normalization)**:
   - 실제 브라우저 조작(클릭, 입력, 페이지 이동, 탭 전환)을 실시간으로 수집합니다.
   - 수집된 이벤트는 XPath, CSS Selector, DOM 계층 구조와 함께 표준 JSON/YAML 포맷으로 정규화됩니다.

2. **Playwright MCP 기반 분산 테스트 실행 (Test Execution)**:
   - Model Context Protocol(MCP) 표준 도구를 통해 멀티 브라우저(Chromium, Firefox, WebKit) 환경에서 테스트를 병렬 실행합니다.
   - 테스트 실행 중 오류 발생 시 실패 시점의 DOM 스냅샷, 콘솔 로그, 비디오 녹화본을 수집합니다.

3. **Vision AI 기반 시각적 회귀 검증 (Visual Regression AI)**:
   - 단순 픽셀 비교의 한계를 넘어, 비전 모델을 통해 컴포넌트 겹침 현상, 텍스트 잘림, 레이아웃 깨짐을 검출합니다.
   - 동적 렌더링 영역에 대한 마스킹(Ignored Regions) 설정을 지원합니다.

4. **선택자 자가 치유 및 오케스트레이터 연동 (Self-Healing & Governance)**:
   - UI 변경으로 인해 기존 식별자가 깨질 경우, 화면 구조를 분석하여 최적의 대체 선택자를 산출합니다.
   - 임의로 코드를 변경하지 않고, SyncVerse 중앙 오케스트레이터 및 QA 엔지니어의 승인(Human-in-the-Loop)을 거쳐 테스트 자산을 갱신합니다.

---

## 5단계 엔드투엔드 테스트 파이프라인

```mermaid
sequenceDiagram
    autonumber
    actor QA as QA 엔지니어 / 테스터
    participant REC as SyncETA Recorder
    participant MCP as Playwright MCP Server
    participant VIS as Vision AI Engine
    participant CTL as 중앙 오케스트레이터 (SyncVerse / CI/CD)

    QA->>REC: 웹 조작 녹화 (클릭/입력)
    REC->>CTL: 정규화된 시나리오(JSON/YAML) 등록
    CTL->>MCP: run_playwright (테스트 병렬 실행)
    MCP-->>VIS: 실행 스크린샷 및 DOM 전달
    alt 정상 통과
        VIS-->>CTL: 시각 검증 통과 (Pass)
    else UI 변경 / 선택자 오류 감지
        VIS-->>CTL: 결함 리포트 + 대체 선택자 제안
        CTL->>QA: 변경 승인 요청 (Human-in-the-Loop)
    end
```

---

## 도입 시 기대 효과

- **테스트 스크립트 유지보수 공수 절감**: UI 변경 시 발생하는 스크립트 깨짐 현상을 자가 치유 파이프라인을 통해 신속하게 보정합니다.
- **크로스 브라우징 검증 시간 단축**: Playwright MCP 기반 병렬 실행을 통해 회귀 테스트 전체 소요 시간을 단축합니다.
- **정밀한 시각적 무결성 확보**: 픽셀 노이즈에 영향을 받지 않는 Vision AI 검증으로 릴리즈 전 레이아웃 오류를 사전에 차단합니다.
- **표준 프로토콜 호환**: HTTP SSE 기반 MCP 인터페이스를 제공하여 사내 CI/CD(Jenkins, GitHub Actions) 및 AI 오케스트레이터와 유기적으로 연동됩니다.

---

## 실제 구동 화면 및 핵심 워크플로우

### 1. 프로젝트 대시보드 및 실행 현황 분석
전체 프로젝트의 테스트 횟수, 성공률 추이, 실패 원인 비율, 활성 스케줄 및 운영 사이트 SSL 인증서 만료 현황을 한눈에 모니터링하고 종합 리포트를 즉시 생성합니다.

![SyncETA 프로젝트 대시보드 및 실행 현황 분석](/images/screenshots/sync-eta/screen_01.png)

### 2. 브라우저 동작 레코더 및 실시간 DOM 검증
클릭·입력·스크롤 동작을 실시간 기록해 재사용 동작 블록으로 저장하며, 금융 보안 가상 키패드 자동 인식, 글로벌 쿠키 동의 배너 자동 닫기, 민감 개인정보 자동 마스킹을 지원합니다.

![SyncETA 브라우저 동작 레코더 및 실시간 DOM 검증](/images/screenshots/sync-eta/screen_02.png)

### 3. 엑셀 시험표 및 한 줄 문장 테스트 변환
기존 엑셀·CSV 테스트 문서를 일괄 업로드해 행별로 선택 변환하고, 대표·표본 주소(URL) 설정 및 표본 주소 사전 실행으로 여러 국가·상품 페이지에 공통 적용합니다.

![SyncETA 엑셀 시험표 및 한 줄 문장 테스트 변환](/images/screenshots/sync-eta/screen_03.png)

### 4. 멀티 계정 동시 테스트 및 녹화 영상 비교
문의자(탭 0)와 관리자(탭 1)처럼 서로 다른 계정을 독립 로그인 세션으로 동시 실행해 역할 간 상호작용과 단계별 녹화 영상·오류 로그를 분리 추적합니다.

![SyncETA 멀티 계정 동시 테스트 실행 히스토리](/images/screenshots/sync-eta/screen_04.png)

### 5. 사이트 지식그래프 기반 링크 전수 검사 및 디자인 결함 진단
시나리오 없이도 페이지 내 모든 하위 링크(404·의미 불일치)와 글자 겹침·빈 영역·미디어 재생 오류를 자동 검출하고, 판단이 모호한 항목은 결함 스크린샷과 함께 `[확인 필요]` 상태로 명시적 보류 분류합니다.

![SyncETA 사이트 지식그래프 및 디자인 결함 자동 감지](/images/screenshots/sync-eta/screen_05.png)

### 6. 버그 칸반 보드 및 `[지금 확인]` 즉시 재검증
결함 스크린샷이 첨부된 티켓을 백로그→미해결→해결됨→종료 단계로 관리하며, 중복 티켓 차단·`[버그가 아닙니다]` 판정 이력 유지·`[지금 확인]` 즉시 재검증을 제공합니다.

![SyncETA 버그 칸반 보드 및 즉시 재검증](/images/screenshots/sync-eta/screen_06.png)

---

## 문서 목차

### 1. 개요 및 시스템 아키텍처
- [시스템 아키텍처 및 파이프라인](./architecture) - 4계층 아키텍처 및 컴포넌트 통신 구조
- [빠른 시작 가이드](./quickstart) - 로컬 환경 구동 및 첫 테스트 실행

### 2. 실무 사용자 가이드
- [계정 및 워크스페이스 관리](./account) - 회원가입, 프로필 설정 및 환경 관리
- [프로젝트 관리](./project) - 프로젝트 생성, 역할/권한(RBAC) 및 멤버 초대
- [시나리오 녹화 및 에디터](./scenario-create) - 브라우저 녹화, 대기 조건, 검증 조건, 복구 스크립트
- [시나리오 실행 옵션](./scenario-run) - 크로스 브라우저, 멀티 해상도, 백그라운드 병렬 실행 및 스케줄러
- [컬렉션 관리](./collection) - 복수 시나리오 일괄 순차/병렬 실행 구성
- [스토리 워크플로우](./story) - 플로우차트 기반 시나리오 조건부 분기 및 동적 Chaining
- [데이터셋 관리](./dataset) - Excel 연동, 입력값 치환(Data-Driven Testing), 경계값 데이터 세트
- [대시보드 및 결과 분석](./dashboard) - 실행 통계, 콘솔 에러 수집, 실패 시점 DOM 스냅샷 및 녹화 영상 분석

### 3. 모바일 테스트 엔지니어링
- [모바일 E2E 시스템 아키텍처](./mobile-testing-architecture) - Android & iOS 실기기 캡처 및 회귀 테스트 전체 아키텍처
- [듀얼 자동화 엔진 명세](./mobile-dual-engine) - Playwright Android 및 Appium 3.7+ 듀얼 엔진 구조
- [초저지연 미러링 & 캡처](./mobile-live-mirroring) - Direct MJPEG 60 FPS 화면 스트리밍 및 비동기 듀얼-트랙 캡처
- [디바이스 팜 스케줄러](./device-farm-scheduler) - Redis 분산 락 기반 무인 야간 배치 및 시각적 회귀 검증

### 4. 고급 연동 및 엔터프라이즈
- [시각적 회귀 및 자가 치유](./self-healing-and-vision) - Vision AI 레이아웃 검증 및 선택자 보정 절차
- [MCP 프로토콜 및 CI/CD 연동](./mcp-and-cicd) - HTTP SSE 표준 Tool Schema 및 파이프라인 연동 규격
- [엔터프라이즈 보안 및 온프레미스](./enterprise-security) - 로컬 LLM 연동, 사내 망분리 지원, 데이터 마스킹
- [기술 용어 사전](./glossary) - Record, Scenario, Collection, Story, MCP 등 용어 정의

### 5. 핵심 원천 특허
- [대한민국 등록 특허 제10-2025-0125736호](../patents/registered-web-action-recording) - 웹 브라우저 동작 레코딩 기반 AI 자연어 테스트케이스 자동화
- [출원 준비 특허 제21호](../patents/21-mobile-gesture-nlp) - 모바일 제스처 분석 및 자연어 테스트 자동화 시스템
