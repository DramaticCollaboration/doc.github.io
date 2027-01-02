---
title: SyncAX REST API, 10 MCP Tools & DB Schema Reference
description: Canonical /api/v1/ax/** REST API reference, 10 standard A2A MCP tools with per-tool RBAC, and PostgreSQL 18.6 17-table domain schema for SyncAX.
sidebarTitle: REST API, MCP & DB Schema
sort: 4
---

# REST API, A2A MCP Tools & DB Schema Reference

## 1. Canonical REST API (`/api/v1/ax/**`)

| Domain | Base Path | Key Endpoints | Authorized Roles |
| :--- | :--- | :--- | :--- |
| **Auth & Menus** | `/api/v1/ax/sys` | `POST /login`, `POST /logout`, `GET /user/getUserInfo`, `GET /permission/getUserPermissionByToken` | Public / Authenticated |
| **AI Employee Ledger** | `/api/v1/ax/ai-employees` | `GET /list`, `GET /{id}/lifecycle`, `POST /provision`, `PUT /{id}`, `POST /{id}/transition`, **`POST /{id}/kill-switch`** | Provision: `ADMIN,HR_AX,TEAM_LEAD` · Kill-Switch: **`ADMIN,SECURITY_DPO`** |
| **Skills, SPOF & Tacit** | `/api/v1/ax/skills` | `GET /list`, `POST /save`, `POST /scan-spof`, `POST /{id}/decide`, `POST /{id}/execute`, `GET /tacit/list`, `POST /tacit/{id}/respond`, `GET /credits/list` | Author/Run: All · Decide: `SKILL_CHAMPION,TEAM_LEAD,FDE,SECURITY_DPO,ADMIN` |
| **AI Colleague Chat** | `/api/v1/ax/chat` | `GET /history`, `POST /send` | Authenticated (Purpose Guard enforced) |
| **AX ROI & Self Center** | `/api/v1/ax/dashboard` | `GET /overview`, `GET /my-ax`, `GET /departs` | Overview: 6 governance roles · `my-ax`: `SELF` only |
| **FDE Diagnostics** | `/api/v1/ax/fde` | `GET /cases`, `POST /cases/save` | Read: 5 roles · Write: `ADMIN,FDE,TEAM_LEAD` |
| **SaaS ACL RAG** | `/api/v1/ax/connectors` | `GET /list`, `GET /sync-runs`, `POST /save`, `POST /{id}/sync`, `GET /rag/search` | Admin/Sync: `ADMIN,FDE,SECURITY_DPO` · Search: Authenticated (ACL enforced) |
| **Privacy & Audit** | `/api/v1/ax/privacy` | `GET /logs`, `POST /consent`, `POST /objections/{id}/resolve`, `POST /guard-check` | Submit: All · Resolve/Test: `ADMIN,SECURITY_DPO` |
| **SPOF & Guard Rules** | `/api/v1/ax/spof-rules` | `GET /list`, `POST /save` | Write: `ADMIN,SECURITY_DPO,FDE` (Regex validated on save) |

---

## 2. 10 Standard A2A MCP Tools (`/api/v1/ax/mcp`)

> **Edge Security**: Direct external calls to `/api/v1/ax/mcp/*` are blocked at Caddy edge with **HTTP 403 Forbidden**. Only internal bridge callers (`ROLE_A2A_SERVICE`) and authorized governance roles may invoke tools, subject to per-tool least-privilege RBAC.

| # | Tool Name | Per-Tool Allowed Roles | Summary |
| :-: | :--- | :--- | :--- |
| 1 | `ax_provision_ai_employee` | `ADMIN`, `HR_AX`, `TEAM_LEAD`, `A2A_SERVICE` | Provision sequential AI Employee ID & department placement |
| 2 | `ax_revoke_ai_employee` | **`ADMIN`, `SECURITY_DPO`, `A2A_SERVICE`** | Trigger emergency kill-switch & revoke active tokens |
| 3 | `ax_execute_skill` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | Execute work skill and measure savings / soft fallback |
| 4 | `ax_scan_skill_spof` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | Static SPOF & security scan on skill markdown |
| 5 | `ax_propose_tacit_patch` | `ADMIN`, `FDE`, `TEAM_LEAD`, `A2A_SERVICE` | List pending tacit candidates or apply approved patch |
| 6 | `ax_search_enterprise_rag` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | Search SaaS RAG documents with caller ACL enforcement |
| 7 | `ax_diagnose_team_ax_bottleneck` | `ADMIN`, `FDE`, `TEAM_LEAD`, `HR_AX`, `A2A_SERVICE` | Query FDE registration-vs-completion bottleneck cases |
| 8 | `ax_get_team_ax_roi` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | Retrieve `k-anonymity` compliant AX ROI summary |
| 9 | `ax_sync_saas_connector` | `ADMIN`, `FDE`, `SECURITY_DPO`, `A2A_SERVICE` | Run incremental SaaS connector sync & PII masking audit |
| 10 | `delegate_intent` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | Purpose-guard validated A2A natural-language delegation |

---

## 3. PostgreSQL 18.6 Domain Schema (17 `ax_*` Tables)

| Domain Group | Tables | Key Properties |
| :--- | :--- | :--- |
| **AI Digital Employees** | `ax_ai_employee`, **`ax_ai_employee_lifecycle_log`** | Unique `emp_no`, **Append-Only** lifecycle audit |
| **Skills & SPOF Gate** | `ax_spof_rule`, `ax_skill_catalog`, `ax_skill_version`, `ax_skill_spof_finding`, `ax_skill_run_log` | Dynamic DB regex rules, empirical runtime & fallback metrics |
| **Tacit & Credits** | `ax_tacit_interview_candidate`, `ax_credit_ledger` | Idempotent skill patching & permanent contributor credits |
| **SaaS ACL RAG** | `ax_connector_source`, `ax_connector_sync_run`, `ax_rag_document`, `ax_rag_acl_mapping`, `ax_chat_message` | Channel allow/deny lists, PII masking counts, mirrored ACLs |
| **FDE & Trust Audit** | `ax_fde_bottleneck_case`, `ax_team_kpi_snapshot`, **`ax_privacy_consent_log`** | Lead-time tracking, `k-anonymity` KPIs, **Append-Only** privacy ledger |
