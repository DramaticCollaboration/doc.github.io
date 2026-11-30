---
title: "Layered Multi-Agent Federation Architecture & A2A Communication"
sidebarTitle: "System Architecture"
description: "Detailed specification of SyncVerse's 3-Layer execution model (L1 Domain Workers, L2 Central Orchestrator, L3 Enterprise Strategy) atop the 4-Tier SyncVerse Suite platform, along with standard MCP-based Agent-to-Agent (A2A) communication."
head:
  - - meta
    - name: keywords
      content: SyncVerse, Multi-Agent Architecture, 3-Layer, Orchestration, A2A, MCP, JSON-RPC, AgentScope Java, Vue Flow, Distributed Orchestration
  - - meta
    - property: og:title
      content: "SyncVerse: Layered Multi-Agent Federation Architecture & A2A Communication"
  - - meta
    - property: og:description
      content: "Specification of the L1-L2-L3 three-layer agent architecture and standard MCP protocol-based autonomous operations"
sort: 2
---

# Layered Multi-Agent Federation Architecture & A2A Communication

Built on the **4-Tier SyncVerse Suite platform** (including the Tier 4 shared foundation), SyncVerse coordinates complex enterprise workloads through a **3-Layer agent collaboration hierarchy (Layers 1–3)** and a **standard MCP (Model Context Protocol)-based Agent-to-Agent (A2A) communication network**.

---

## 1. 3-Layer Agent Collaboration Hierarchy (4-Tier Platform Execution Model)

By cleanly separating responsibilities and permissions across tiers, the architecture prevents single points of failure (SPOF) while ensuring security and execution reliability.

```mermaid
flowchart TD
    subgraph L3 ["Layer 3: Enterprise Strategy & Governance"]
        SyncInsight["SyncInsight Agent (Business Intelligence & Decision-Making)"]
    end

    subgraph L2 ["Layer 2: Central Orchestrator (SyncVerse)"]
        Router["01 Intent Router Agent<br/>(Natural Language Intent Analysis)"]
        Orchestrator["02 Multi-Agent Orchestrator<br/>(A2A Task Distribution)"]
        Dispatcher["03 Coding Dispatcher Agent<br/>(SDK Coding Control)"]
        SelfHeal["04 Self-Healing Supervisor<br/>(Log Analysis & Remediation)"]
        FinOps["05 FinOps Gateway Agent<br/>(Cost & Model Optimization)"]
    end

    subgraph L1 ["Layer 1: Domain Worker Agents"]
        SyncBoot["SyncBoot Agent<br/>(Backend Infrastructure/API)"]
        SyncCMS["SyncCMS Agent<br/>(Content/View Rendering)"]
        SyncShop["SyncShop Agent<br/>(E-Commerce/Orders & Payments)"]
        SyncETA["SyncETA Agent<br/>(Autonomous E2E QA Verification)"]
        SyncCrawl["SyncCrawl Agent<br/>(Intelligent Crawler)"]
        SyncSDK["SyncSDK Coding Agent<br/>(Antigravity SWE)"]
    end

    SyncInsight -->|Enterprise KPIs & Strategic Directives| Router
    Router --> Orchestrator
    Orchestrator --> Dispatcher
    Orchestrator --> SelfHeal
    Orchestrator --> FinOps

    Orchestrator <-->|"MCP REST/SSE"| SyncBoot
    Orchestrator <-->|"MCP REST/SSE"| SyncCMS
    Orchestrator <-->|"MCP REST/SSE"| SyncShop
    Orchestrator <-->|"MCP REST/SSE"| SyncETA
    Orchestrator <-->|"MCP REST/SSE"| SyncCrawl
    Dispatcher <-->|SWE Protocol| SyncSDK
```

### Detailed Responsibilities by Layer

1. **Layer 3: Enterprise Governance & Strategic Decision-Making (Strategic Layer)**
   - **Primary Agent**: `SyncInsight Agent`
   - **Role**: Analyzes enterprise-wide business metrics, traffic shifts, and marketing data to deliver high-level operational strategies and action plans to the Layer 2 Central Orchestrator.

2. **Layer 2: Central Orchestrator & Unified Control (Orchestration Layer - SyncVerse)**
   - **Primary Agents**: `Intent Router`, `Task Orchestrator`, `Coding Dispatcher`, `Self-Healing Supervisor`, `FinOps Gateway`
   - **Role**: Translates natural language requirements into concrete system action plans, coordinates dependencies as well as sequential/parallel execution across domain worker agents, and manages transactions and costs.

3. **Layer 1: Domain-Specific Worker Agents (Domain Worker Layer)**
   - **Primary Agents**: `SyncBoot`, `SyncCMS`, `SyncShop`, `SyncETA`, `SyncCrawl`, `SyncSDK`
   - **Role**: Directly executes core domain business logic (database CRUD, page rendering, order processing, autonomous QA testing, code modification, etc.).

---

## 2. A2A Communication Protocol (Model Context Protocol)

All inter-agent communication within SyncVerse operates on standard **REST API (`/api/v1/*`)** and **MCP (Model Context Protocol) SSE** streaming specifications.

### Communication Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor Architect as System Architect
    participant Verse as SyncVerse (L2 Orchestrator)
    participant SDK as SyncSDK (L1 Coding Agent)
    participant ETA as SyncETA (L1 QA Agent)
    participant Boot as SyncBoot (L1 Backend)

    Architect->>Verse: "Add a badge display field to product details"
    Verse->>Verse: Intent Analysis (Intent Routing: Code Fix)
    Verse->>SDK: tools/call: generate_feature_code (Working Branch)
    SDK-->>Verse: Source code modification & DDL generation complete (Git Diff)
    Verse->>ETA: tools/call: run_regression_test (Stage Environment)
    ETA-->>Verse: QA verification complete (0 Failures, All Passed)
    Verse->>Architect: HITL review request (Code Diff & DDL changes)
    Architect->>Verse: Approve
    Verse->>Boot: tools/call: apply_migration_and_deploy
    Boot-->>Verse: Zero-downtime production deployment complete
    Verse-->>Architect: "Deployment complete and service operating normally"
```

### Standard MCP Request/Response Payload Specification

#### Agent Tool Invocation Request (Request Payload)
```json
{
  "jsonrpc": "2.0",
  "id": "req-syncverse-98213",
  "method": "tools/call",
  "params": {
    "name": "syncboot_apply_migration",
    "arguments": {
      "targetService": "product-service",
      "ddlScript": "ALTER TABLE tb_product ADD COLUMN badge_type VARCHAR(20) DEFAULT 'NONE';",
      "safeMode": true,
      "timeoutSeconds": 30
    }
  }
}
```

#### Agent Execution Result Response (Response Payload)
```json
{
  "jsonrpc": "2.0",
  "id": "req-syncverse-98213",
  "result": {
    "content": [
      {
        "type": "text",
        "text": "Migration successfully applied. 0 rows affected. DDL lock released."
      }
    ],
    "isError": false,
    "metadata": {
      "executionTimeMs": 142,
      "affectedTables": ["tb_product"]
    }
  }
}
```

---

## 3. Technology Stack & Runtime Architecture

SyncVerse adopts the following technology stack to support high-volume enterprise traffic and zero-downtime operations.

| Layer | Technology Stack | Purpose |
| :--- | :--- | :--- |
| **Backend Core** | Java 25, Spring Boot 4.0 | Enterprise runtime, Virtual Threads, transaction management |
| **AI Framework** | **AgentScope Java** (`io.agentscope:agentscope-harness`) | Enterprise standard AI framework, multi-agent MsgHub collaboration, ReActAgent autonomous tool execution |
| **Frontend UI** | Vue 3, TypeScript, Vite, **Vue Flow** | Node-edge topology visualization, orchestration dashboard |
| **State & Cache** | Redis 7.x (Cluster) | Real-time agent state sharing, semantic caching, distributed locking |
| **Database** | PostgreSQL 18.6 (`pgvector`) | RDBMS data consistency, JSONB audit logs, vector embedding persistence |
| **Infrastructure** | Docker, Kubernetes, GitHub Actions | Containerized isolated execution, CI/CD deployment pipelines |

---

## 4. Role Separation Between Admin Server and MCP Server (Non-Blocking Asynchronous Startup)

Every subproject under SyncVerse Suite strictly separates the responsibilities of its Admin server (serving management UIs) and its MCP server (providing agent collaboration tools).

```mermaid
graph TD
    subgraph AdminRuntime ["Admin Server (sync-*-admin)"]
        UI["Serve Admin UI APIs"]
        Auth["Authentication/Authorization & User Management"]
        Block["self-registration.enabled: false<br/>(Block central registration attempts)"]
    end

    subgraph McpRuntime ["MCP Server (sync-*-mcp-server)"]
        ToolRegistry["Tool Registry (REST / MCP SSE)"]
        AsyncReg["Asynchronous Self-Registration Client<br/>(CompletableFuture.runAsync)"]
        Timeout["3s Connect/Read Timeout"]
    end

    subgraph CenterTower ["SyncVerse Central Orchestrator"]
        RegEndpoint["POST /api/v1/verse/agents/register"]
    end

    AsyncReg -.->|No startup blocking even when offline| RegEndpoint
```

1. **Preemptive Isolation of Admin Server from SyncVerse Dependencies**:
   * Each service's Admin server focuses exclusively on UI rendering and business REST APIs, preventing unnecessary orchestrator registration attempts via `self-registration.enabled: false`.
2. **Asynchronous MCP Server Self-Registration and Timeout**:
   * On MCP server startup, `AgentSelfRegistrationClient` performs registration asynchronously on a background thread via `CompletableFuture.runAsync`.
   * Enforcing a 3-second connect/read timeout based on `SimpleClientHttpRequestFactory` ensures the main process starts independently without blocking even if the SyncVerse Central Orchestrator is down or not yet running.
