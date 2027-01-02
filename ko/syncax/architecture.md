---
title: SyncAX 시스템 아키텍처 및 SPOF · 암묵지 엔진
description: SyncAX의 4-Tier 시스템 토폴로지, SPOF 정적 품질 게이트와 에스컬레이션 암묵지 자산화 루프, SyncLLM Soft Fallback 및 PostgreSQL 18.6 Append-Only 보안 구조를 설명합니다.
sidebarTitle: 시스템 아키텍처 & SPOF 엔진
sort: 2
---

# SyncAX 시스템 아키텍처 & SPOF 엔진

## 1. 4-Tier 통합 시스템 토폴로지

SyncAX는 외부 TLS 엣지(Caddy + SyncAPIM) → 이원화 프론트엔드(임직원 포털 `web` + Vben 거버넌스 콘솔 `admin`) → Spring Boot 4.0.9 백엔드 및 10대 MCP 서버 → PostgreSQL 18.6 + Redis 계층으로 구성됩니다.

```mermaid
flowchart TB
    subgraph Edge ["1. Edge & API Security"]
        DNS["Route 53\nax.empasy.io / ax-admin.empasy.io"]
        Caddy["Caddy TLS\n외부 /api/v1/ax/mcp/* -> HTTP 403"]
        APIM["SyncAPIM Gateway\n/api/v1/ax/** 1:1 라우팅"]
    end
    subgraph UI ["2. Dual Frontend"]
        Web["임직원 포털 (Vue 3 · :3126)\nAI 동료 / 런처 / 스튜디오 / 암묵지 / 내 AX"]
        Admin["거버넌스 콘솔 (Vben BACK · :3127)\n대시보드 / AI 사번 / SPOF / FDE / 커넥터 / 프라이버시"]
    end
    subgraph Server ["3. SyncAX Server (Java 25 · Spring Boot 4.0.9 · :18101)"]
        Svc["5대 도메인 Service\nAiEmployee / SkillWorkforce / SpofScanner / WorkspaceFde / PurposeGuard"]
        Mcp["AxMcpController (10대 MCP 도구 + 도구별 RBAC)"]
    end
    subgraph Data ["4. Data & SyncVerse Suite A2A"]
        PG["PostgreSQL 18.6 (sync_ax)\nsync_ax_app 최소 권한 + 감사 2종 Append-Only"]
        Suite["SyncLLM (Soft Fallback) · SyncVerse · SyncInsight · SyncOps"]
    end

    DNS --> Caddy --> APIM --> Svc
    Caddy --> Web
    Caddy --> Admin
    Svc --> PG
    Mcp <--> Suite
```

---

## 2. SPOF 정적 품질 게이트 & 암묵지 자산화 루프

단순 등록 건수 중심의 껍데기 스킬을 방지하기 위해 SyncAX는 **정적 SPOF 스캔 → 안전 에스컬레이션 → 자발적 암묵지 인터뷰 → 자동 패치·크레딧 적립**의 닫힌 루프를 실행합니다.

```mermaid
sequenceDiagram
    actor Emp as 임직원
    participant Portal as 스킬 스튜디오 / 런처
    participant Spof as AxSpofScannerService
    participant Skill as AxSkillWorkforceService
    participant DB as PostgreSQL (sync_ax)

    Emp->>Portal: SKILL.md 작성 후 실시간 SPOF 스캔
    Portal->>Spof: POST /api/v1/ax/skills/scan-spof
    Spof->>DB: ax_spof_rule (enabled=true) 정규식 스캔
    Spof-->>Portal: 점수 + 등급(CLEAN / WARNING_SPOF / BLOCKED_UNSAFE)

    Emp->>Portal: SPOF 경고 스킬 실행
    Portal->>Skill: POST /api/v1/ax/skills/{id}/execute
    Skill->>DB: ax_skill_run_log (HUMAN_ESCALATED) + 암묵지 인터뷰 생성
    Skill-->>Portal: 안전 에스컬레이션 영수증 & 인터뷰 링크

    Emp->>Portal: 실무 판단 기준 입력 및 동의 승인
    Portal->>Skill: POST /api/v1/ax/skills/tacit/{id}/respond (approve=true)
    Skill->>DB: 멱등 체크 -> 본문 패치 + 버전+1 + SPOF 재스캔 + +150P 적립
    Skill-->>Portal: 자율 완결 승격 및 기여 크레딧 지급 완료
```

---

## 3. `SyncLLM` Soft Fallback 무중단 전환

- AI 디지털 직원의 월간 토큰 사용률(`used_tokens_month / monthly_token_budget`)이 **95% 이상**에 도달하고 동적 설정 `sync.ax.llm.soft-fallback-enabled=true`이면, 403/429 오류로 업무를 끊지 않고 `fallback_model_tier`(`tier-3-economy`)로 자동 다운그레이드합니다.
- 실행 원장(`ax_skill_run_log.degraded_model_used`)과 대화 이력(`ax_chat_message.degraded_fallback`)에 전환 사실을 투명하게 기록하고 UI 배지로 안내합니다.

---

## 4. DB 최소 권한 및 Append-Only 원장 보안

6-File DB SSOT(`00_extensions.sql` ~ `05_sample_dev.sql`)는 `ON CONFLICT` 없는 순수 `INSERT`로 초기화되며, 애플리케이션 계정 `sync_ax_app`에 대해 2개 핵심 감사 원장의 수정·삭제 권한을 DB 엔진 수준에서 영구 박탈합니다.

```sql
REVOKE UPDATE, DELETE, TRUNCATE ON TABLE public.ax_ai_employee_lifecycle_log FROM "sync_ax_app";
GRANT INSERT, SELECT ON TABLE public.ax_ai_employee_lifecycle_log TO "sync_ax_app";

REVOKE UPDATE, DELETE, TRUNCATE ON TABLE public.ax_privacy_consent_log FROM "sync_ax_app";
GRANT INSERT, SELECT ON TABLE public.ax_privacy_consent_log TO "sync_ax_app";
```
