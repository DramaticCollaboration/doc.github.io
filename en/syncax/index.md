---
title: SyncAX Overview — Enterprise AI Digital Employees, Workforce Skillization & Trust-by-Design AX Platform
description: Official technical documentation for SyncAX — AI Digital Employee IDs, no-code workforce skillization (2h→40s), SPOF quality gates, tacit knowledge interviews & credits, ACL-compliant SaaS RAG, and Trust-by-Design anti-surveillance AX ROI.
sidebarTitle: Overview
sort: 1
---

# SyncAX Overview (Enterprise AX Workforce Platform)

> **Live Environment**: Explore all 8 standard role workflows on the Employee Portal ([https://ax.empasy.io](https://ax.empasy.io){target="_blank" rel="noopener"}) and the Governance Console ([https://ax-admin.empasy.io](https://ax-admin.empasy.io){target="_blank" rel="noopener"}).

**SyncAX (`SYNC_AX`, `com.empasy.sync.ax`)** is an **Enterprise AI Digital Employee (AI Employee ID), No-Code Workforce Skillization, Tacit Knowledge Capture, and Trust-by-Design AX Platform** engineered so enterprise AI Transformation delivers verified lead-time reduction without personal surveillance or hollow "ask Manager Kim" skills.

---

## 1. Core Specifications and Endpoints

| Item | Standard Specification |
| :--- | :--- |
| **Agent Identifier Code** | `SYNC_AX` (`sync-ax`) |
| **Maven Coordinates** | `com.empasy.sync.ax:sync-ax-server` (Spring Boot 4.0.9, Java 25, AgentScope Java) |
| **Canonical API Prefix** | `/api/v1/ax/**` (Dynamic Menu API: `/api/v1/ax/sys/permission/getUserPermissionByToken`) |
| **Employee Portal (Web/Mobile)** | Local: `http://localhost:3126` / Production: `https://ax.empasy.io` (`@empasy/sync-ax-web`) |
| **Governance Console (Admin)** | Local: `http://localhost:3127` / Production: `https://ax-admin.empasy.io` (`@empasy/sync-ax-admin`, Vben `PermissionModeEnum.BACK`) |
| **Backend API & MCP Server** | Host: `18101:8080` · 10 Standard A2A MCP Tools (External `/api/v1/ax/mcp/*` blocked with HTTP 403) |
| **Database** | PostgreSQL 18.6 (`pgvector`), `sync_ax`, 6-File SSOT, 17 `ax_*` tables, least-privilege app role + 2 Append-Only audit tables |

---

## 2. Five Core Product Pillars

```mermaid
flowchart TB
    SX["SyncAX Enterprise AX Workforce Platform"]
    P1["1. AI Digital Employees (AI Employee IDs)\nAI-0117 Ledger · Append-Only Lifecycle · DPO Kill-Switch"]
    P2["2. No-Code Skill Studio & One-Click Launcher\nNon-Dev SKILL.md Authoring · 2h → 40s Verified Savings"]
    P3["3. SPOF Quality Gate & Tacit Knowledge Capture\nBlock Hollow Skills · Escalation Interviews · +150P Credits"]
    P4["4. ACL-Compliant Enterprise SaaS RAG\nSlack · Notion · Mail · Confluence · Zero DMs · PII Masking"]
    P5["5. Trust-by-Design AX ROI & FDE Workbench\nAnti-Surveillance Guard · k-Anonymity · Soft Fallback"]

    SX --> P1
    SX --> P2
    SX --> P3
    SX --> P4
    SX --> P5
```

1. **AI Digital Employee Lifecycle Governance**: Assigns formal Employee IDs (`AI-0117`), department placement, Human Sponsor, allowed RAG scopes, and token budgets, tracking every transition from Onboarding and Probation (HITL) to Active, Suspended (Kill-Switch), and Retired in an Append-Only DB ledger.
2. **No-Code Workforce Skill Studio & One-Click Launcher**: Enables non-technical teams (Planning, Marketing, HR, Finance) alongside engineering to turn recurring workflows into structured skills executed in 40 seconds via auto-generated forms or Slack.
3. **SPOF Static Quality Gate & Escalation-Driven Tacit Capture**: Scans skill content against DB regex rules to flag hollow human-dependency phrases or missing safety preconditions (such as missing Payment Lock before service restart), then turns live escalations into 1–2 question voluntary interviews that auto-patch skills and award **`+150P`** permanent credits.
4. **ACL-Compliant Enterprise SaaS RAG**: Incrementally indexes Slack, Notion, Opt-in Email, and Confluence while permanently excluding private DMs, HR confidential channels, and union channels, enforcing `ax_rag_acl_mapping` at query time.
5. **Trust-by-Design AX ROI & FDE Bottleneck Workbench**: Eliminates personal M/M surveillance via `PurposeLimitationGuard`, protects small teams (`k < 5`) from both row exposure and differencing leaks, and arms FDEs to close registration-vs-completion gaps.

---

## 3. Verified Live Interfaces

### 1. Employee Portal — AI Colleague Home & ACL RAG Chat
![SyncAX Employee Portal AI Colleague Home](/images/screenshots/sync-ax/screen_01.png)

### 2. Employee Portal — One-Click Skill Launcher
![SyncAX Enterprise Skill Launcher](/images/screenshots/sync-ax/screen_02.png)

### 3. Employee Portal — No-Code Skill Studio with Live SPOF Gate
![SyncAX No-Code Skill Studio SPOF Scan](/images/screenshots/sync-ax/screen_03.png)

### 4. Governance Console — Anonymous Team AX ROI Dashboard (`k-anonymity`)
![SyncAX Anonymous AX ROI Dashboard](/images/screenshots/sync-ax/screen_04.png)

### 5. Governance Console — AI Digital Employee ID Ledger
![SyncAX AI Employee ID Ledger](/images/screenshots/sync-ax/screen_05.png)

### 6. Governance Console — Privacy, Anti-Surveillance & Art. 37-2 Audit Center
![SyncAX Privacy and Anti-Surveillance Audit Center](/images/screenshots/sync-ax/screen_06.png)

---

## 4. Documentation Guide

* **[Architecture & SPOF Engine](./architecture)**: 4-Tier topology, SPOF & tacit capture loop, `SyncLLM` Soft Fallback, and PostgreSQL 18.6 Append-Only security.
* **[8 Roles & Trust-by-Design](./roles-and-governance)**: 8-role RBAC & privacy matrix, anti-surveillance firewall, `k-anonymity` anti-leak controls, and Art. 37-2 objections.
* **[REST API, MCP & DB Schema](./api-and-mcp)**: Canonical `/api/v1/ax/**` REST endpoints, 10 A2A MCP tools with per-tool RBAC, and 17 `ax_*` tables.
* **[User Guide & QA Benchmarks](./user-guide)**: 8-role demo accounts, practical workflows, and live 3-round E2E evaluation results (97.5/100 PASS).
