---
title: SyncAX System Architecture & SPOF Engine
description: Technical architecture of SyncAX including 4-Tier topology, SPOF static quality gate and tacit knowledge loop, SyncLLM Soft Fallback, and PostgreSQL 18.6 Append-Only security.
sidebarTitle: Architecture & SPOF Engine
sort: 2
---

# SyncAX System Architecture & SPOF Engine

## 1. 4-Tier Enterprise Topology

```mermaid
flowchart TB
    subgraph Edge ["1. Edge & API Security"]
        DNS["Route 53\nax.empasy.io / ax-admin.empasy.io"]
        Caddy["Caddy TLS\nExternal /api/v1/ax/mcp/* -> HTTP 403"]
        APIM["SyncAPIM Gateway\n1:1 /api/v1/ax/** Routing"]
    end
    subgraph UI ["2. Dual Frontend"]
        Web["Employee Portal (Vue 3 · :3126)\nAI Home / Launcher / Studio / Tacit / My AX"]
        Admin["Governance Console (Vben BACK · :3127)\nDashboard / AI IDs / SPOF / FDE / Connectors / Privacy"]
    end
    subgraph Server ["3. SyncAX Server (Java 25 · Spring Boot 4.0.9 · :18101)"]
        Svc["5 Domain Services\nAiEmployee / SkillWorkforce / SpofScanner / WorkspaceFde / PurposeGuard"]
        Mcp["AxMcpController (10 MCP Tools + Per-Tool RBAC)"]
    end
    subgraph Data ["4. Data & SyncVerse Suite A2A"]
        PG["PostgreSQL 18.6 (sync_ax)\nsync_ax_app Least-Privilege + 2 Append-Only Audit Tables"]
        Suite["SyncLLM (Soft Fallback) · SyncVerse · SyncInsight · SyncOps"]
    end

    DNS --> Caddy --> APIM --> Svc
    Caddy --> Web
    Caddy --> Admin
    Svc --> PG
    Mcp <--> Suite
```

---

## 2. SPOF Static Gate & Tacit Knowledge Capture Loop

```mermaid
sequenceDiagram
    actor Emp as Employee
    participant Portal as Studio / Launcher
    participant Spof as AxSpofScannerService
    participant Skill as AxSkillWorkforceService
    participant DB as PostgreSQL (sync_ax)

    Emp->>Portal: Author SKILL.md & trigger Live SPOF Scan
    Portal->>Spof: POST /api/v1/ax/skills/scan-spof
    Spof->>DB: Evaluate active ax_spof_rule regex rules
    Spof-->>Portal: Score + Grade (CLEAN / WARNING_SPOF / BLOCKED_UNSAFE)

    Emp->>Portal: Run skill containing unresolved SPOF
    Portal->>Skill: POST /api/v1/ax/skills/{id}/execute
    Skill->>DB: Log HUMAN_ESCALATED + create pending tacit interview
    Skill-->>Portal: Safe escalation receipt + direct interview link

    Emp->>Portal: Submit operational criteria & approve Opt-in
    Portal->>Skill: POST /api/v1/ax/skills/tacit/{id}/respond (approve=true)
    Skill->>DB: Idempotency check -> patch skill + bump version + rescan + award +150P
    Skill-->>Portal: Skill promoted to CLEAN + credit persisted
```

---

## 3. `SyncLLM` Soft Fallback Continuity

- Whenever an AI Digital Employee's monthly token utilization reaches **95%+** and `sync.ax.llm.soft-fallback-enabled=true`, SyncAX avoids blocking active employees with HTTP 403/429 and automatically downgrades execution to `fallback_model_tier` (`tier-3-economy`).
- Fallback usage is recorded transparently in `ax_skill_run_log.degraded_model_used` and `ax_chat_message.degraded_fallback` and surfaced in both Portal receipts and AI employee quota bars.

---

## 4. Least-Privilege & Append-Only Database Enforcement

SyncAX initializes cleanly from its 6-File DB SSOT (`00_extensions.sql` ~ `05_sample_dev.sql`, pure `INSERT`s with zero `ON CONFLICT`). At the database engine level, the application account `sync_ax_app` is stripped of mutation privileges on immutable audit ledgers:

```sql
REVOKE UPDATE, DELETE, TRUNCATE ON TABLE public.ax_ai_employee_lifecycle_log FROM "sync_ax_app";
GRANT INSERT, SELECT ON TABLE public.ax_ai_employee_lifecycle_log TO "sync_ax_app";

REVOKE UPDATE, DELETE, TRUNCATE ON TABLE public.ax_privacy_consent_log FROM "sync_ax_app";
GRANT INSERT, SELECT ON TABLE public.ax_privacy_consent_log TO "sync_ax_app";
```
