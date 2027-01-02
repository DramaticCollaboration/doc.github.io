---
title: SyncAX REST API · 10대 MCP 도구 및 DB 스키마 명세
description: SyncAX Canonical REST API(/api/v1/ax/**), 10대 표준 A2A MCP 도구 및 최소 권한 RBAC, PostgreSQL 18.6 17개 도메인 테이블(ax_*) 규격을 정리합니다.
sidebarTitle: REST API · MCP · DB 스키마
sort: 4
---

# REST API · A2A MCP 도구 & DB 스키마 명세

## 1. Canonical REST API (`/api/v1/ax/**`)

| 영역 | Base Path | 핵심 엔드포인트 | 주요 인가 역할 |
| :--- | :--- | :--- | :--- |
| **인증·권한** | `/api/v1/ax/sys` | `POST /login`, `POST /logout`, `GET /user/getUserInfo`, `GET /permission/getUserPermissionByToken` | Public / Authenticated |
| **AI 사번 원장** | `/api/v1/ax/ai-employees` | `GET /list`, `GET /{id}/lifecycle`, `POST /provision`, `PUT /{id}`, `POST /{id}/transition`, **`POST /{id}/kill-switch`** | 발급: `ADMIN,HR_AX,TEAM_LEAD` · 킬스위치: **`ADMIN,SECURITY_DPO`** |
| **스킬·SPOF·암묵지** | `/api/v1/ax/skills` | `GET /list`, `POST /save`, `POST /scan-spof`, `POST /{id}/decide`, `POST /{id}/execute`, `GET /tacit/list`, `POST /tacit/{id}/respond`, `GET /credits/list` | 실행/작성: 전 임직원 · 승격: `SKILL_CHAMPION,TEAM_LEAD,FDE,SECURITY_DPO,ADMIN` |
| **AI 동료 채팅** | `/api/v1/ax/chat` | `GET /history`, `POST /send` | Authenticated (사찰 방화벽 자동 검사) |
| **AX ROI · SELF** | `/api/v1/ax/dashboard` | `GET /overview`, `GET /my-ax`, `GET /departs` | Overview: 관리 6역할 · `my-ax`: 본인(`SELF`) 전용 |
| **FDE 병목 진단** | `/api/v1/ax/fde` | `GET /cases`, `POST /cases/save` | 조회: 5역할 · 쓰기: `ADMIN,FDE,TEAM_LEAD` |
| **협업툴 ACL RAG** | `/api/v1/ax/connectors` | `GET /list`, `GET /sync-runs`, `POST /save`, `POST /{id}/sync`, `GET /rag/search` | 커넥터: `ADMIN,FDE,SECURITY_DPO` · 검색: 전 임직원(ACL 적용) |
| **프라이버시 감사** | `/api/v1/ax/privacy` | `GET /logs`, `POST /consent`, `POST /objections/{id}/resolve`, `POST /guard-check` | 제출: 전 임직원 · 처리/테스트: `ADMIN,SECURITY_DPO` |
| **SPOF·차단 규칙** | `/api/v1/ax/spof-rules` | `GET /list`, `POST /save` | 쓰기: `ADMIN,SECURITY_DPO,FDE` (정규식 문법 검증) |

---

## 2. 10대 표준 A2A MCP 도구 (`/api/v1/ax/mcp`)

> **엣지 보안 정책**: 외부 인터넷에서 `/api/v1/ax/mcp/*` 직접 호출은 Caddy 엣지에서 **HTTP 403 Forbidden**으로 차단되며, 내부 브릿지 네트워크의 `ROLE_A2A_SERVICE` 및 인가 관리자만 호출할 수 있습니다.

| # | 도구명 (`tool`) | 도구별 최소 허용 역할 | 기능 요약 |
| :-: | :--- | :--- | :--- |
| 1 | `ax_provision_ai_employee` | `ADMIN`, `HR_AX`, `TEAM_LEAD`, `A2A_SERVICE` | AI 사번 자동 채번 및 부서 배치 |
| 2 | `ax_revoke_ai_employee` | **`ADMIN`, `SECURITY_DPO`, `A2A_SERVICE`** | AI 사번 긴급 동결(킬스위치) 및 토큰 회수 |
| 3 | `ax_execute_skill` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | 업무 스킬 실행 및 자율 완결성·절감시간 실측 |
| 4 | `ax_scan_skill_spof` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | 스킬 본문 SPOF·보안 정적 검사 |
| 5 | `ax_propose_tacit_patch` | `ADMIN`, `FDE`, `TEAM_LEAD`, `A2A_SERVICE` | 대기 암묵지 조회 또는 패치 승인 적용 |
| 6 | `ax_search_enterprise_rag` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | 원천 ACL 적용 사내 협업툴 RAG 검색 |
| 7 | `ax_diagnose_team_ax_bottleneck` | `ADMIN`, `FDE`, `TEAM_LEAD`, `HR_AX`, `A2A_SERVICE` | 부서별 FDE 병목 진단 케이스 조회 |
| 8 | `ax_get_team_ax_roi` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | `k-anonymity` 준수 익명 AX ROI 요약 조회 |
| 9 | `ax_sync_saas_connector` | `ADMIN`, `FDE`, `SECURITY_DPO`, `A2A_SERVICE` | 협업툴 커넥터 증분 수집·PII 마스킹 실행 |
| 10 | `delegate_intent` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | 사찰 방화벽 검사 후 자연어 AX 업무 위임 |

---

## 3. PostgreSQL 18.6 도메인 테이블 17종 (`02_schema_domain.sql`)

| 도메인 영역 | 테이블 목록 | 핵심 특성 |
| :--- | :--- | :--- |
| **AI 디지털 직원** | `ax_ai_employee`, **`ax_ai_employee_lifecycle_log`** | 사번 `UK`, 생애주기 원장 **Append-Only** |
| **업무 스킬 & SPOF** | `ax_spof_rule`, `ax_skill_catalog`, `ax_skill_version`, `ax_skill_spof_finding`, `ax_skill_run_log` | DB 동적 정규식 규칙, 실행·절감시간·Soft Fallback 실측 |
| **암묵지 & 기여 보상** | `ax_tacit_interview_candidate`, `ax_credit_ledger` | 에스컬레이션 연계 멱등 패치 및 영구 크레딧 귀속 |
| **협업툴 ACL RAG** | `ax_connector_source`, `ax_connector_sync_run`, `ax_rag_document`, `ax_rag_acl_mapping`, `ax_chat_message` | 화이트/블랙리스트, PII 마스킹, 원천 ACL 미러링 |
| **FDE & Trust 거버넌스** | `ax_fde_bottleneck_case`, `ax_team_kpi_snapshot`, **`ax_privacy_consent_log`** | 리드타임 추적, `k-anonymity` 집계, 프라이버시 원장 **Append-Only** |
