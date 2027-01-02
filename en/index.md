---
layout: home
title: "SyncVerse Suite Official Technical Documentation & Developer Guide"

hero:
    name: "Empasy Technical Docs"
    text: "SyncVerse Suite Installation · Architecture · Integration Guide"
    tagline: "Official architecture, API specifications, and operations guides for 6 core products and 5 domain modules built on SyncBoot."
    actions:
      - text: Integration Architecture
        link: /en/ecosystem/
        theme: brand
      - text: Technical Glossary
        link: /en/glossary/
        theme: alt
      - text: Unified Demo Portal ↗
        link: https://demo.empasy.io/en/
        theme: alt

head:
  - - meta
    - name: keywords
      content: "Empasy Technical Docs, Empasy Docs, SyncVerse Suite Manual, SyncVerse, SyncETA, SyncBoot, SyncCMS, SyncInsight, SyncLLM, SyncCrawl, SyncAPIM, SyncWatch, SyncShop, SyncOps, API Documentation"
  - - meta
    - property: og:title
      content: "Empasy Technical Docs (Empasy Docs) — Official SyncVerse Suite Development & Operations Guide"
  - - meta
    - property: og:description
      content: "Installation, architecture, API integration, and operations guides for Empasy SyncVerse Suite's six core solutions and five domain-specific extension modules."
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/en/

footer: Copyright © 2026 Empasy Inc. All rights reserved.
---

<div id="solutions"></div>

## Role of This Documentation Portal

> This site (`doc.empasy.com`) serves as the **official technical manual and Single Source of Truth (SSOT) for technical terminology for developers and system operators**.
> For non-technical product overviews, visit the product pages on the [Empasy Official Website (empasy.io)](https://empasy.io/en/pages/index.html). For zero-install interactive previews, visit the [Unified Demo Portal (demo.empasy.io)](https://demo.empasy.io/en/). Standard terminology across the ecosystem is documented in the [Enterprise Technical Glossary (/en/glossary/)](/en/glossary/).

---

## Single Shared Foundation and Module Directory

Rather than building 11 disconnected systems, SyncVerse Suite **organizes enterprise capabilities repeatedly required across real-world projects into modular components built on a unified back-office, authentication, and audit foundation (`SyncBoot` and shared modules)**.

You can start with one module and connect others later while reusing the same permission model and REST / MCP interfaces. Use the interactive architecture map above to inspect API prefixes and related modules, or jump directly to each guide below.

### 6 Core Solutions

| Solution | Role Summary | Documentation |
| :--- | :--- | :--- |
| **SyncVerse** | 5-Stage Spec Studio with auto-synced Word/Excel deliverables, 15+ sandboxed coding AIs, AI DBA checks, segregated approval, and snapshot rollback | [SyncVerse Guide →](/en/syncverse/) |
| **SyncETA** | Registered Patent No. 10-2979038 · 7,000+ URL proof · Zero extra LLM fee on confirmed regressions · 3-AI majority vote · Web & real Android/iOS Vision AI QA | [SyncETA Guide →](/en/synceta/) |
| **SyncLLM** | 0% AI broker fee (direct cost), reversible PII tokenization & restoration, department budget hard-caps, CPU security filters (zero GPU), and 2026 AI Basic Act audit ledgers | [SyncLLM Guide →](/en/syncllm/) |
| **SyncAPIM** | Zero code/cert changes (eBPF/proxy), inter-server traffic topology map, pre-verified zero-downtime virtual patching, CPU AI anomaly detection, and developer portal | [SyncAPIM Guide →](/en/syncapim/) |
| **SyncBoot** | Spring Boot 4.0 · Java 25 · PostgreSQL 18.6 with 50+ enterprise SI kits, zero-redeploy RBAC & encryption, row-level isolation, and 18+ KPI executive portal | [SyncBoot Guide →](/en/syncboot/) |
| **SyncCMS** | No-code visual builder & AI widgets, sentence-level AI fact-check, auto A/B tests, SEO & GEO pre-audit, paragraph diff approval, and KO/EN/JA glossary translation | [SyncCMS Guide →](/en/synccms/) |

### 6 Domain-Specific Extension Modules

| Domain | Solution | Role Summary | Documentation |
| :--- | :--- | :--- | :--- |
| **Data · Analytics** | **SyncInsight** | Zero-copy HWPX/PDF, large CSV/Parquet & DB cross-analysis (NL2SQL), transparent SQL/source proof, and read-only department ACL isolation | [SyncInsight Guide →](/en/syncinsight/) |
| **Data · Analytics** | **SyncCrawl** | Learn once with AI → fixed-cost API crawl (zero repeat AI fee), sample-verified self-healing, failure browser recordings, and clean Markdown Web-to-RAG | [SyncCrawl Guide →](/en/synccrawl/) |
| **Security** | **SyncWatch** | KISA/NVD/CISA & offline threat feeds, precision SBOM matching, 3-way AI/API/code defense generation, 2-person signed deploy & 4-stage isolation | [SyncWatch Guide →](/en/syncwatch/) |
| **Business · Service** | **SyncShop** | 9-module independent microservice (MSA) direct commerce, minimum-margin guards, price snapshot rollback, Admin MD AI & Customer Shopping AI | [SyncShop Guide →](/en/syncshop/) |
| **Business · Service** | **SyncOps** | Dual-rate real-time P&L, 90-day cashflow forecasting, AI tax (corp cards, bank/Hometax, VAT), KOSA staffing & bid profiles, 15-day subcontract / 4-bond alerts | [SyncOps Guide →](/en/syncops/) |
| **Workforce · AX** | **SyncAX** | AI Digital Employee ID ledger, no-code skillization (2h→40s), SPOF quality gate, tacit interviews & credits, ACL SaaS RAG, anti-surveillance & k-anonymity AX ROI | [SyncAX Guide →](/en/syncax/) |

---

## Development Standards · Project Methodology · Resources

| Category | Summary | Link |
| :--- | :--- | :--- |
| **Enterprise Technical Glossary** | Definitions of standard technical terms including MCP, A2A, AgentScope Java, NL2SQL, GraphRAG, HITL, eBPF, and FinOps | [Enterprise Technical Glossary →](/en/glossary/) |
| **Shared Modules & SDK** | Guides for the shared core (`sync-core`), domain shared modules (`sync-module-*`), and integration SDKs | [Developer Center →](/en/sdk/) · [Shared Modules →](/en/ecosystem/shared-modules-and-sdk) |
| **Full-Lifecycle Methodology** | 6-phase execution procedures and inspection criteria covering Proposal, Analysis, Design, Implementation, Testing, and Transition | [Methodology Overview →](/en/methodology/) |
| **Standard Deliverable Templates (125)** | 125 phase-based Office templates unified under the 90-8-2 enterprise standard format, 14 synchronized Markdown specs, and scale-based Tailoring presets | [Standard Deliverable Templates →](/en/methodology/enterprise-document-templates) |
| **Agile & Git Collaboration** | Scrumban operating procedures, Git branching strategies, and sprint checklists | [Agile Guide →](/en/agile/) |
| **Brochures · Proposals (PDF)** | Collection of summary brochures, integrated proposals, and individual product proposal PDFs | [Proposals Repository →](/en/proposals/) |
| **SyncETA Installer** | Official download page for Windows and macOS desktop applications | [Download SyncETA ↗](https://empasy.io/en/download_eta.html) |

---

## Verified Field Proof & Architect Heritage

Empasy Inc. builds SyncVerse Suite backed by **Registered Patent No. 10-2979038 (June 2026)**, **Innovative Growth Venture Enterprise certification (No. 20261111030084)**, our **Corporate R&D Center**, 27-year Chief Architect leadership (since 1999), and 3 in-house engineering teams. In compliance with client NDAs, company names and contract-specific metrics are withheld and grouped transparently into direct corporate proof vs. architect heritage.

| Scope · Industry | Applied Modules | Verified Implementation Highlights |
| :--- | :--- | :--- |
| **Direct Proof · Global Commerce & EdTech** | **SyncETA** | Validated automated multilingual audits across **7,000+ URLs** for global electronics commerce and recurring pre-release E2E QA for a leading Korean EdTech service |
| **Direct Proof · Global K-Beauty & Manufacturing** | **SyncVerse · SyncCrawl** | Deployed production enterprise AI agent workflows for a global K-Beauty enterprise and automated fixed-cost web harvesting (`SyncCrawl`) for a major manufacturing group |
| **27-Yr Architect · Enterprise Manufacturing & IT** | **SyncBoot · SyncCMS** | Distilled enterprise back-office modernization, standardized RBAC/e-approval, and regional multilingual portal consolidation into reusable core foundations |
| **27-Yr Architect · InfoSec, Mobility & Public Sector** | **SyncAPIM · SyncWatch** | Applied high-volume real-time security/fleet telemetry monitoring and public education data platform experience directly to air-gapped security controls |
