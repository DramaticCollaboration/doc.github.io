---
title: Release Notes and Changelog
description: Major feature enhancements, security updates, and Architecture Decision Records (ADR) across versions of the Empasy SyncVerse Suite platform
sort: 70
---

# Enterprise Release Notes & Changelog

This page transparently documents major updates, security patches, performance improvements, and Architecture Decision Records (ADR) across versions of SyncVerse Suite.

---

## [v2.6.0] - 2026-09-24

### Major New Features and Governance Overhaul
* **Complete Overhaul of SyncVerse Task Approval (Governance) Console**:
  * Established new top-level category `Task Approval` (`/governance`): complete with 5 dedicated views—Pending Approvals (HITL sign-off), Requirements Specification (Spec Studio), Code Review (Branch/PR), Schema Management (DB Governance), and Code Inspection (Quality Audit).
  * Streamlined 12 agent menus into 6 infrastructure-focused menus and standardized concise 2–5 character operational terminology.
* **Admin/MCP Server Role Separation and Non-Blocking Asynchronous Startup**:
  * Blocked unnecessary SyncVerse auto-registration on the Admin server (`self-registration.enabled: false`) to ensure UI startup independence.
  * Enforced asynchronous execution (`runAsync`) and a 3-second timeout on `AgentSelfRegistrationClient` dedicated to MCP servers, eliminating startup blocking even when the central orchestrator is offline.
* **Enterprise-Wide Adoption of Zero-Mock and 4-Cycle Quality Verification Protocol**:
  * Removed Mock/Stub data across all core agents and shared modules (`verify-zero-mock.ps1` full pass).
  * Prohibited silent failure masking (false-success responses) and unified error handling under the RFC 7807 Problem Details standard.
* **SyncCMS Authoring Tool and Web Component Enhancements**:
  * Equipped the Tiptap shadow editor with multi-device (Desktop, Tablet, Mobile) responsive preview.
  * Added support for a real-time inline SEO analysis panel (`SeoAnalysisPanel.vue`) and command palette (`CommandPaletteModal.vue`).

---

## [v2.5.0] - 2026-06-15

### Major New Features
* **Official Launch of SyncShop Autonomous eCommerce Operations Solution**:
  * Launched decoupled Headless eCommerce architecture (PMS, OMS, SMS, UMS) and mobile applications.
  * Real-time DB-integrated dynamic pricing and lossless snapshot rollback (`shop_batch_price_update`) engine.
  * Equipped with a 3-stage commerce collaboration pipeline (Pricing Optimizer, Margin Safeguard, Executor).
* **Construction of Enterprise 6 Core Shared Modules (`sync-core`, `sync-module-*`), Extended Utilities, and SyncSDK**:
  * `sync-core`: Prevented Carrier Pinning in Java 25 Virtual Threads environments (`ReentrantLock`).
  * `sync-module-ai`: Unified under `AgentScope Java` (`io.agentscope:agentscope-harness`) as the enterprise standard AI framework.
  * `sync-module-deploy`: Integrated with Jenkins, GitHub Actions, and ArgoCD pipelines, plus K8s Pod monitoring.
  * `sync-module-issue`: Universal issue tracker (GitHub, GitLab, Jira, Linear, Redmine) and portfolio Kanban board.
  * `sync-module-rag`: Tri-Hybrid RAG knowledge search hub (Dense + Sparse + Reranker) and incident runbooks.
  * Integrated packaging for `sync-module-notification`, `sync-module-nl2sql`, and `sync-module-audit`.
  * `SyncSDK`: Multi-engine coding SPI integration with live-environment verification standards.

---

## [v2.4.0] - 2026-03-01

### Major New Features
* **SyncVerse Central Orchestrator Enhancements**:
  * Equipped with an A2A (Agent-to-Agent) event routing engine powered by multi-agent collaboration MsgHub.
  * Added Server-Sent Events (SSE)-based real-time remote control streaming support.
* **Official Release of 3-Tier HITL (Human-in-the-Loop) Safety Governance Approval Pipeline**:
  * Implemented tier-based autonomous execution and administrator approval gateway for `LOW`, `MEDIUM`, and `HIGH` risk levels.
* **Enterprise-Wide Adoption of RFC 7807 Problem Details Standard Error Protocol**:
  * Proactively blocked silent failure masking (false-success responses) and propagated structured diagnostic details.

### Security and Compliance
* Completed mandatory corporate business disclosure information in the footer and introduced B2B Enterprise Terms of Service (`terms.html`).
* Integrated Zero Data Retention (non-training guarantee) policy and security whitepaper.
* Integrated 99.9% system uptime SLA indicator badge.

---

## [v2.3.0] - 2026-02-15

### Key Improvements
* **SyncLLM FinOps Semantic Cache & PII Masking Gateway**:
  * Redis-based low-latency (5–15ms range) semantic caching for similar queries with cosine similarity >= 0.95.
  * Equipped with an inline real-time PII obfuscation filter capable of processing 2,500 RPS.
* **Intelligent High-Availability Automatic Failover (Circuit Breaker)**:
  * Seamless failover to a secondary backend within 50ms when 3 consecutive failures are detected from remote LLM providers (OpenAI, Anthropic, Bedrock).

---

## [v2.2.0] - 2026-01-20

### Key Improvements
* **SyncETA Vision-LLM 4.0 Selector Self-Healing Engine**:
  * Upgraded the Self-Healing engine combining visual bounding boxes and text anchors upon DOM change detection, significantly improving regression test recovery stability.
  * Field-validated 7,000+ multilingual URL automated audits for global electronics commerce and recurring E2E QA automation for a leading Korean EdTech service.
* **Playwright Distributed Cluster Multi-Worker Node Integration**:
  * Orchestrates hundreds of browser containers concurrently in K8s environments for parallel test execution.

---

## [v2.1.0] - 2025-11-10

### Key Improvements
* **SyncBoot Spring Boot 4.0 / Java 25-Based MSA Framework**:
  * Orchestrated Saga pattern and automatic compensating transaction generation for distributed transaction consistency.
  * 300% improvement in concurrent I/O throughput via Virtual Threads (Loom).
  * Integrated `AgentScope Java` (`io.agentscope:agentscope-harness`) as the enterprise standard AI framework.

---

## [v2.0.0] - 2025-09-01

### Flagship Commercial Release
* **Commercial Release of SyncVerse Suite Enterprise 3-Layer Architecture**:
  * Layer 1: Governance and Autonomous Collaboration Layer (SyncVerse, SyncInsight)
  * Layer 2: Domain-Specific Autonomous Agent Layer (SyncETA, SyncBoot, SyncCMS, SyncCrawl, SyncLLM)
  * Layer 3: Platform Shared Infrastructure Layer (6-File SQL (`db/00_extensions.sql` ~ `05_sample_dev.sql`) structure, MCP JSON-RPC bus)
* **First shipment of Enterprise On-Premise (Air-Gapped) closed-network deployment pack**.
