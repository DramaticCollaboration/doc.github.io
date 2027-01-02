---
title: SyncAX 개요 — 엔터프라이즈 AI 디지털 직원(AI 사번) · 업무 스킬화 · 암묵지 AX 플랫폼
description: AI 사번 인사원장, 노코드 업무 스킬화(2시간→40초), SPOF 품질 게이트, 에스컬레이션 암묵지 인터뷰·기여 보상, 협업툴 ACL RAG 및 사찰 차단·k-anonymity 신뢰 기반 AX 성과 플랫폼 SyncAX 공식 기술 문서입니다.
sidebarTitle: 개요
sort: 1
---

# SyncAX 개요 (Enterprise AX Workforce Platform)

> **라이브 운영 체험**: 임직원 포털 [https://ax.empasy.io](https://ax.empasy.io){target="_blank" rel="noopener"} 및 거버넌스 콘솔 [https://ax-admin.empasy.io](https://ax-admin.empasy.io){target="_blank" rel="noopener"}에서 8대 표준 역할 전체 시나리오를 직접 확인하실 수 있습니다.

**SyncAX (`SYNC_AX`, `com.empasy.sync.ax`)**는 기업 현장의 AI 전환(AX)이 감시형 평가나 "껍데기 스킬" 양산으로 좌초되지 않도록 설계된 **엔터프라이즈 AI 디지털 직원(AI 사번) · 전 임직원 업무 스킬화 · 암묵지 자산화 · 신뢰 기반 AX 성과 플랫폼**입니다.

---

## 1. 핵심 제원 및 접속 정보

| 항목 | 표준 명세 |
| :--- | :--- |
| **에이전트 식별 코드** | `SYNC_AX` (`sync-ax`) |
| **Maven 좌표계** | `com.empasy.sync.ax:sync-ax-server` (Spring Boot 4.0.9, Java 25, AgentScope Java) |
| **표준 API Prefix** | `/api/v1/ax/**` (동적 메뉴 API: `/api/v1/ax/sys/permission/getUserPermissionByToken`) |
| **임직원 포털 (Web/Mobile)** | 로컬: `http://localhost:3126` / 클라우드: `https://ax.empasy.io` (`@empasy/sync-ax-web`) |
| **거버넌스 콘솔 (Admin)** | 로컬: `http://localhost:3127` / 클라우드: `https://ax-admin.empasy.io` (`@empasy/sync-ax-admin`, Vben `PermissionModeEnum.BACK`) |
| **백엔드 API & MCP 서버** | 호스트: `18101:8080` · 10대 표준 A2A MCP 도구 (`/api/v1/ax/mcp/*` 외부 403 차단) |
| **데이터베이스** | PostgreSQL 18.6 (`pgvector`), `sync_ax`, 6-File SSOT, 17개 `ax_*` 도메인 테이블, 앱 계정 최소 권한 + 감사 테이블 2종 Append-Only |

---

## 2. 5대 핵심 제품 기둥

```mermaid
flowchart TB
    SX["SyncAX Enterprise AX Workforce Platform"]
    P1["1. AI 디지털 직원 (AI 사번 원장)\nAI-0117 발급 · 입사~퇴사 Append-Only · DPO 킬스위치"]
    P2["2. 노코드 업무 스킬 & 원클릭 런처\n비개발 직군 SKILL.md 작성 · 2시간 → 40초 실측 절감"]
    P3["3. SPOF 품질 게이트 & 암묵지 자산화\n'OO 과장 문의' 차단 · 에스컬레이션 인터뷰 · +150P 크레딧"]
    P4["4. 협업툴 ACL 준수 증분 RAG\nSlack·Notion·Mail·Confluence · DM 제외 · PII 마스킹"]
    P5["5. Trust-by-Design AX ROI & FDE 워크벤치\n개인 사찰 원천 차단 · k-anonymity · Soft Fallback"]

    SX --> P1
    SX --> P2
    SX --> P3
    SX --> P4
    SX --> P5
```

1. **AI 디지털 직원 (AI 사번) 인사 거버넌스**: AI 에이전트에 고유 사번(`AI-0117`)과 부서·인간 책임자(Sponsor)·허용 RAG 범위·토큰 예산을 부여하고, 입사→수습(HITL)→재직→휴직→퇴사 전 과정을 DB Append-Only 감사 원장으로 추적합니다.
2. **전 임직원 노코드 업무 스킬 스튜디오 & 원클릭 런처**: 개발자뿐 아니라 기획·마케팅·HR·재무 실무자도 반복 업무를 마크다운과 입력 폼으로 스킬화해 포털과 Slack에서 원클릭 실행합니다.
3. **SPOF 정적 품질 게이트 & 에스컬레이션 암묵지 자산화**: `"김 과장에게 문의"`, `"수동으로 처리"`, 결제 재시작 전 잠금 누락 같은 껍데기 스킬을 DB 정규식 규칙으로 차단하고, 실행 중 에스컬레이션 직후 1~2문항 인터뷰 승인 시 자동 패치와 **`+150P` 기여 크레딧**을 지급합니다.
4. **협업툴 ACL 준수 사내 RAG**: Slack·Notion·사내 메일(Opt-in)·Confluence를 증분 수집하되 비공개 DM·인사·노조 채널은 영구 제외하고 `ax_rag_acl_mapping`으로 부서·사용자 접근 권한을 100% 미러링합니다.
5. **신뢰 기반 AX ROI & FDE 병목 진단**: `PurposeLimitationGuard`로 개인 M/M·메신저 사찰을 시스템 레벨에서 차단하고, 최소 5인 `k-anonymity` 익명 ROI(소규모 팀 상단 합계 제외)와 FDE 병목 워크벤치로 실제 리드타임 단축을 증명합니다.

---

## 3. 주요 운영 화면 (라이브 실서버 검증 캡처)

### 1. 임직원 포털 — AI 동료 홈 및 ACL RAG 협업 대화
부서별 AI 디지털 동료(`AI-0117 새벽이` 등)의 토큰·Soft Fallback 상태를 확인하며 자연어로 협업하고, 인가된 사내 RAG 문서 근거 인용과 추천 스킬 원클릭 버튼을 제공합니다.

![SyncAX 임직원 포털 AI 동료 홈](/images/screenshots/sync-ax/screen_01.png)

### 2. 임직원 포털 — 사내 스킬 런처 원클릭 실행
`parameter_schema_json` 기반 입력 폼으로 반복 업무를 40초 만에 자율 완결하고 소요 시간·절감 시간·사용 모델 티어를 영수증으로 확인합니다.

![SyncAX 사내 스킬 런처 원클릭 실행](/images/screenshots/sync-ax/screen_02.png)

### 3. 임직원 포털 — 노코드 스킬 스튜디오 실시간 SPOF 품질 게이트
저장 전 DB 규칙으로 특정 담당자 문의(`SPOF_HUMAN_INQUIRY`)와 선행 잠금 누락(`SPOF_RESTART_NO_LOCK`)을 즉시 진단하고 보완 가이드를 제시합니다.

![SyncAX 노코드 스킬 스튜디오 실시간 SPOF 스캔](/images/screenshots/sync-ax/screen_03.png)

### 4. 거버넌스 콘솔 — 팀·본부 익명 AX ROI 대시보드 (`k-anonymity`)
전사 누적 절감 시간, 자율 완결률, 토큰 대비 ROI를 시각화하며, 5인 미만 소규모 TF(`신규사업TF 3명`)는 행과 전사 합계 모두에서 자동 익명 보호됩니다.

![SyncAX 익명 AX ROI 성과 대시보드](/images/screenshots/sync-ax/screen_04.png)

### 5. 거버넌스 콘솔 — AI 디지털 직원(AI 사번) 공식 인사 원장
HR/AX TF·팀장·DPO가 협업하여 AI 사번 발급, 배치, 수습→정규 승격, Append-Only 생애주기 감사 및 긴급 킬스위치를 관리합니다.

![SyncAX AI 사번 인사 원장](/images/screenshots/sync-ax/screen_05.png)

### 6. 거버넌스 콘솔 — 프라이버시·사찰 차단 감사 및 제37조의2 이의제기 센터
목적 제한 방화벽 자동 차단 이력 조회, 실시간 방화벽 테스트, 개인정보보호법 제37조의2 이의제기 Append-Only 처리를 수행합니다.

![SyncAX 프라이버시 및 사찰 차단 감사 센터](/images/screenshots/sync-ax/screen_06.png)

---

## 4. 문서 구성 안내

* **[시스템 아키텍처 & SPOF 엔진](./architecture)**: 4-Tier 토폴로지, SPOF·암묵지 자산화 시퀀스, `SyncLLM` Soft Fallback, PostgreSQL 18.6 Append-Only 보안 설계
* **[8대 역할 & Trust-by-Design](./roles-and-governance)**: 8대 표준 역할 권한 매트릭스, 목적 제한 방화벽, `k-anonymity` 역산 방지 및 법적 컴플라이언스
* **[REST API · MCP · DB 스키마](./api-and-mcp)**: `/api/v1/ax/**` Canonical API, 10대 A2A MCP 도구 및 17개 `ax_*` 테이블 명세
* **[역할별 실무 가이드 & 품질 검증](./user-guide)**: 8대 역할 체험 계정, 포털·콘솔 실무 절차 및 실서버 3라운드 E2E 품질평가(97.5/100) 결과
