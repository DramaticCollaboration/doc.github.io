---
title: SyncAX 8-Role RBAC & Trust-by-Design Governance
description: Comprehensive RBAC matrix across SyncAX's 8 enterprise roles and the four technical Trust-by-Design safeguards preventing personal surveillance.
sidebarTitle: 8 Roles & Trust-by-Design
sort: 3
---

# 8-Role RBAC & Trust-by-Design Governance

## 1. 8 Standard Enterprise Roles & Privacy Boundaries

SyncAX enforces **4-layer security governance**: (1) DB-driven dynamic menus (`sys_permission`), (2) method-level `@PreAuthorize` RBAC, (3) scoped data isolation (`SELF`/`TEAM`/`DEPT_TREE`/`ALL`), and (4) PostgreSQL Append-Only audit immutability.

| Role Code | Role Name | Primary App | Data Scope | Core Responsibilities | Personal M/M / DM Access |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `role_employee` | General Employee | Portal (`web`) | `SELF` + Public | AI colleague chat, skill authoring/execution, tacit interviews, Opt-in & Art. 37-2 | **Self Only** |
| `role_skill_champion` | Skill Champion | `web` + scoped `admin` | `TEAM` | Team SPOF quality review, skill promotion triage, tacit capture | **System Blocked** |
| `role_team_lead` | Team / Dept Lead | `admin` + `web` | `DEPT_TREE` | AI employee requests/promotions, anonymous team ROI, FDE support tickets | **System Blocked** |
| `role_fde` | FDE Engineer | `admin` + `web` | `ASSIGNED_DEPT` | Registration-vs-completion gap diagnostics, RAG connectors, SPOF rule tuning | **System Blocked** |
| `role_hr_ax` | HR / AX TF | `admin` + `web` | `ALL` (Aggregate) | Official AI Employee ID ledger, credit rewards, enterprise announcements | **System Blocked** |
| `role_exec` | Executive (C-Level) | `admin` (Read-Only) | `ALL` (Anonymous) | Enterprise AX ROI, maturity heatmap, AI ID portfolio (writes/kill-switch 403) | **System Blocked** |
| `role_security_dpo` | Security / DPO | `admin` | `ALL` (Audit) | Guard tests, Art. 37-2 objection resolution, **AI Kill-Switch**, audit logs | Block logs only |
| `role_admin` | Platform Admin | `admin` + `web` | `ALL` (System) | SSO, RBAC, dynamic menus, `sys_config`, AI prompts, A2A integration | **System Blocked** |

---

## 2. Four Trust-by-Design Safeguards

1. **Purpose-Limitation Anti-Surveillance Firewall (`AxPurposeLimitationGuardService`)**: Intercepts personal M/M scoring and personal DM/meeting-talk-time queries across Portal Chat, MCP `delegate_intent`, and DPO guard tests using DB rules (`PURPOSE_LIMITATION`), returning HTTP 403 and persisting `SURVEILLANCE_BLOCKED` audit entries.
2. **`k-Anonymity` Small-Team Protection & Anti-Differencing**: Any team below `sync.ax.kpi.min-group-size` (default `k = 5`) has all performance metrics masked (`null`) at the row level **and is excluded from top-level summary totals** so callers cannot infer small-team scores by subtracting other departments.
3. **Immutable PIPA Art. 37-2 Automated Decision Objections**: Employees submit Opt-in, Opt-out, and Art. 37-2 explanation/objection requests directly to `ax_privacy_consent_log`. DPO resolution appends an `OBJECTION_RESOLVED` follow-up entry rather than mutating the original record, preserving legal chain of custody.
4. **Contributor-Aligned Incentive Ledger (`ax_credit_ledger`)**: Permanent credits (`+150P` for tacit interview approval, `+15P` per colleague autonomous reuse) align knowledge sharing with personal recognition rather than replacement risk.
