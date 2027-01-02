---
title: SyncAX 8대 표준 역할 체계 및 Trust-by-Design 거버넌스
description: SyncAX의 8대 표준 역할 RBAC 매트릭스, 목적 제한 사찰 차단 방화벽, k-anonymity 역산 방지 및 개인정보보호법 제37조의2 이의제기 구조를 안내합니다.
sidebarTitle: 8대 역할 & Trust-by-Design
sort: 3
---

# 8대 표준 역할 체계 & Trust-by-Design 거버넌스

## 1. 8대 표준 역할 권한 · 프라이버시 경계 매트릭스

SyncAX는 DB 동적 메뉴(`sys_permission`), 메서드 레벨 `@PreAuthorize`, 데이터 범위(`SELF`/`TEAM`/`DEPT_TREE`/`ALL`), DB Append-Only 격리의 **4계층 보안 거버넌스**를 강제합니다.

| 역할 코드 | 역할명 | 주 접속 앱 | 데이터 범위 | 핵심 책임 | 개인 M/M·메신저 사찰 |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `role_employee` | 일반 임직원 | 임직원 포털 (`web`) | `SELF` + 공개 | AI 동료 협업, 스킬 제작/실행, 암묵지 승인, Opt-in·제37조의2 | 본인만 열람 |
| `role_skill_champion` | 부서 스킬 리더 | `web` + `admin` 일부 | `TEAM` | 팀 스킬 SPOF 품질 심사, 승격 결재, 암묵지 촉진 | **시스템 차단** |
| `role_team_lead` | 팀장 / 부서장 | `admin` + `web` | `DEPT_TREE` | 부서 AI 사번 신청/승격, 팀 익명 AX 관제, FDE 지원 요청 | **시스템 차단** |
| `role_fde` | FDE 전환 엔지니어 | `admin` + `web` | `ASSIGNED_DEPT` | 등록 vs 완결 갭 진단, 리드타임 개선, RAG 커넥터·SPOF 규칙 튜닝 | **시스템 차단** |
| `role_hr_ax` | HR / AX 추진 TF | `admin` + `web` | `ALL` (메타/집계) | AI 사번 공식 입사·퇴사 인사원장, 기여 크레딧 포상, 전사 공지 | **시스템 차단** |
| `role_exec` | 경영진 (C-Level) | `admin` (읽기 전용) | `ALL` (익명 집계) | 전사 AX ROI·성숙도 히트맵·AI 사번 포트폴리오 (쓰기·킬스위치 403) | **시스템 차단** |
| `role_security_dpo` | 정보보안 / DPO | `admin` | `ALL` (보안/감사) | 사찰 방화벽 테스트, 제37조의2 이의제기 처리, **AI 사번 킬스위치**, 작업 로그 | 차단 로그만 |
| `role_admin` | 플랫폼 관리자 | `admin` + `web` | `ALL` (시스템) | 계정·역할·조직도·동적 메뉴·`sys_config`·AI 프롬프트·A2A 운영 | **시스템 차단** |

---

## 2. Trust-by-Design 4대 기술 안전장치

### ① 목적 제한 사찰 차단 방화벽 (`AxPurposeLimitationGuardService`)
- AI 동료 채팅(`/api/v1/ax/chat/send`), MCP `delegate_intent`, DPO 방화벽 테스트에서 DB 규칙(`rule_category='PURPOSE_LIMITATION'`)을 실시간 검사합니다.
- `GUARD_PERSONAL_MM`(개인별 M/M·실근무량 채점), `GUARD_DM_INSPECTION`(개인 DM·회의 발화량 순위·자리 비움 사찰) 매칭 시 즉시 HTTP 403으로 차단하고 `ax_privacy_consent_log`에 `SURVEILLANCE_BLOCKED`로 영구 기록합니다.

### ② 소규모 팀 `k-anonymity` 보호 및 합계 역산(Differencing Leak) 차단
- `ax_team_kpi_snapshot` 조회 시 `member_count < sync.ax.kpi.min-group-size`(기본 5명)인 소규모 팀은 개별 행의 자율 완결률·절감시간·SPOF 지수·ROI를 모두 `null`로 마스킹합니다.
- 단순 행 숨김만으로는 `전사 합계 - 타 부서 합`으로 소규모 팀 수치를 역산할 수 있으므로, **상단 전사 요약 KPI(`summary`) 산출 대상에서도 `k < 5` 팀을 원천 제외**합니다.

### ③ 개인정보보호법 제37조의2 이의제기 Append-Only 원장
- 임직원은 포털 **`내 AX·프라이버시`**에서 수집 동의(`CONSENT_OPT_IN`), 철회(`CONSENT_OPT_OUT`), 자동화 결정 설명 요구·이의제기(`OBJECTION_ART37_2`)를 제출할 수 있습니다.
- DPO가 이의제기를 처리할 때 기존 원본 행을 수정하지 않고 `OBJECTION_RESOLVED` 후속 행을 삽입하여 법적 증적 무결성을 보장하며, 미처리 건수(`openObjectionCount`)는 후속 처리 여부를 대조해 정확히 산출합니다.

### ④ 기여자 보호 인센티브 정렬 (`ax_credit_ledger`)
- 암묵지 인터뷰 승인 시 `+150P`, 타 임직원의 스킬 자율 완결 재사용 시 1회당 `+15P`가 원작성자에게 영구 귀속되어 지식 공유가 곧 본인 보상으로 이어지도록 설계했습니다.
