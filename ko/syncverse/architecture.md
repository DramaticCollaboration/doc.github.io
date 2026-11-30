---
title: "계층형 멀티 에이전트 연합 아키텍처 및 A2A 통신"
sidebarTitle: "시스템 아키텍처"
description: "SyncVerse 제품군 4-Tier 플랫폼의 실행 모델인 SyncVerse 3-Layer(L1 도메인 워커, L2 중앙 오케스트레이터, L3 전사 의사결정) 계층 구조와 표준 MCP 기반 Agent-to-Agent(A2A) 통신 메커니즘을 설명합니다."
head:
  - - meta
    - name: keywords
      content: SyncVerse, 멀티 에이전트 아키텍처, 3-Layer, 오케스트레이션, A2A, MCP, JSON-RPC, AgentScope Java, Vue Flow, 분산 오케스트레이션
  - - meta
    - property: og:title
      content: "SyncVerse: 계층형 멀티 에이전트 연합 아키텍처 및 A2A 통신"
  - - meta
    - property: og:description
      content: "L1-L2-L3 3계층 에이전트 구조와 표준 MCP 프로토콜 기반의 자율 운영 아키텍처 명세"
sort: 2
---

# 계층형 멀티 에이전트 연합 아키텍처 및 A2A 통신

SyncVerse는 SyncVerse 제품군 **4-Tier 플랫폼 체계**(공통 기반 Tier 4 포함) 위에서 복잡한 엔터프라이즈 업무를 체계적으로 조율하기 위해 **3개 실행 계층(Layer 1~3)의 에이전트 협업 구조**와 **표준 MCP(Model Context Protocol) 기반 Agent-to-Agent(A2A) 통신망**을 채택하고 있습니다.

---

## 1. 3-Layer 에이전트 협업 계층 구조 (4-Tier 플랫폼 실행 모델)

에이전트 간의 책임과 권한을 4개 계층으로 명확히 분리하여, 단일 장애점(SPOF)을 방지하고 보안과 실행 신뢰성을 확보합니다.

```mermaid
flowchart TD
    subgraph L3 ["Layer 3: Enterprise Strategy & Governance (전사 의사결정)"]
        SyncInsight["SyncInsight Agent (비즈니스 인텔리전스 & 의사결정)"]
    end

    subgraph L2 ["Layer 2: Central Orchestrator (중앙 오케스트레이터 - SyncVerse)"]
        Router["01 Intent Router Agent<br/>(자연어 의도 분석)"]
        Orchestrator["02 Multi-Agent Orchestrator<br/>(A2A 태스크 분배)"]
        Dispatcher["03 Coding Dispatcher Agent<br/>(SDK 코딩 제어)"]
        SelfHeal["04 Self-Healing Supervisor<br/>(로그 분석 & 치유)"]
        FinOps["05 FinOps Gateway Agent<br/>(비용 & 모델 최적화)"]
    end

    subgraph L1 ["Layer 1: Domain Worker Agents (하위 도메인 워커)"]
        SyncBoot["SyncBoot Agent<br/>(백엔드 인프라/API)"]
        SyncCMS["SyncCMS Agent<br/>(콘텐츠/뷰 렌더링)"]
        SyncShop["SyncShop Agent<br/>(이커머스/주문결제)"]
        SyncETA["SyncETA Agent<br/>(무인 E2E QA 검증)"]
        SyncCrawl["SyncCrawl Agent<br/>(지능형 크롤러)"]
        SyncSDK["SyncSDK Coding Agent<br/>(Antigravity SWE)"]
    end

    SyncInsight -->|전사 KPI 및 전략적 지시| Router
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

### 계층별 세부 역할

1. **Layer 3: 전사 거버넌스 및 전략 의사결정 (Strategic Layer)**
   - **주요 에이전트**: `SyncInsight Agent`
   - **역할**: 전사 비즈니스 메트릭, 트래픽 변화, 마케팅 데이터를 분석하여 상위 레벨의 운영 전략 및 액션 플랜을 Layer 2 중앙 오케스트레이터로 전달합니다.

2. **Layer 2: 중앙 오케스트레이터 및 통합 제어 (Orchestration Layer - SyncVerse)**
   - **주요 에이전트**: `Intent Router`, `Task Orchestrator`, `Coding Dispatcher`, `Self-Healing Supervisor`, `FinOps Gateway`
   - **역할**: 자연어 요구사항을 구체적인 시스템 액션 플랜으로 변환하고, 하위 워커 에이전트 간의 의존성 및 순차/병렬 작업을 조율하며, 트랜잭션과 비용을 관리합니다.

3. **Layer 1: 도메인 특화 워커 에이전트 (Domain Worker Layer)**
   - **주요 에이전트**: `SyncBoot`, `SyncCMS`, `SyncShop`, `SyncETA`, `SyncCrawl`, `SyncSDK`
   - **역할**: 각 도메인의 핵심 비즈니스 로직(DB CRUD, 페이지 렌더링, 주문 처리, 무인 QA 테스트, 코드 수정 등)을 직접 수행합니다.

---

## 2. A2A 통신 프로토콜 (Model Context Protocol)

SyncVerse 내 모든 에이전트 간 통신은 표준 **REST API (`/api/v1/*`)** 및 **MCP (Model Context Protocol) SSE** 스트리밍 규격을 기반으로 동작합니다.

### 통신 시퀀스 다이어그램

```mermaid
sequenceDiagram
    autonumber
    actor Architect as 시스템 아키텍트
    participant Verse as SyncVerse (L2 Orchestrator)
    participant SDK as SyncSDK (L1 Coding Agent)
    participant ETA as SyncETA (L1 QA Agent)
    participant Boot as SyncBoot (L1 Backend)

    Architect->>Verse: "상품 상세에 뱃지 표시 필드 추가해줘"
    Verse->>Verse: 의도 분석 (Intent Routing: Code Fix)
    Verse->>SDK: tools/call: generate_feature_code (작업 브랜치)
    SDK-->>Verse: 소스코드 수정 및 DDL 생성 완료 (Git Diff)
    Verse->>ETA: tools/call: run_regression_test (Stage 환경)
    ETA-->>Verse: QA 검증 완료 (0 Failures, All Passed)
    Verse->>Architect: HITL 검토 요청 (코드 Diff & DDL 변경안)
    Architect->>Verse: 승인 (Approve)
    Verse->>Boot: tools/call: apply_migration_and_deploy
    Boot-->>Verse: 무중단 상용 배포 완료
    Verse-->>Architect: "배포 완료 및 서비스 정상 가동 중"
```

### 표준 MCP 요청/응답 페이로드 명세

#### 에이전트 도구 호출 요청 (Request Payload)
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

#### 에이전트 실행 결과 응답 (Response Payload)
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

## 3. 기술 스택 및 런타임 아키텍처

SyncVerse는 엔터프라이즈 환경의 대규모 트래픽과 무중단 운영을 지원하기 위해 다음 기술 스택을 채택합니다.

| 계층 | 기술 스택 | 도입 목적 |
| :--- | :--- | :--- |
| **Backend Core** | Java 25, Spring Boot 4.0 | 엔터프라이즈 런타임, 가상 스레드(Virtual Threads), 트랜잭션 관리 |
| **AI Framework** | **AgentScope Java** (`io.agentscope:agentscope-harness`) | 전사 표준 AI 프레임워크, 멀티 에이전트 협업 MsgHub, ReActAgent 자율 Tool 실행 |
| **Frontend UI** | Vue 3, TypeScript, Vite, **Vue Flow** | 노드-엣지 토폴로지 시각화, 관제 대시보드 |
| **State & Cache** | Redis 7.x (Cluster) | 에이전트 실시간 상태 공유, 시맨틱 캐싱, 분산 락 |
| **Database** | PostgreSQL 18.6 (`pgvector`) | RDBMS 데이터 정합성, JSONB 감사 로그 및 벡터 임베딩 영속화 |
| **Infrastructure** | Docker, Kubernetes, GitHub Actions | 컨테이너 기반 격리 실행, CI/CD 배포 파이프라인 |

---

## 4. Admin 서버 및 MCP 서버 역할 분리 (비동기 등록 기반 기동 블로킹 제거)

SyncVerse 제품군 산하 모든 서브프로젝트는 관리자 화면을 담당하는 Admin 서버와 에이전트 협업 도구를 제공하는 MCP 서버의 책임을 엄격히 분리하여 운영합니다.

```mermaid
graph TD
    subgraph AdminRuntime ["Admin 서버 (sync-*-admin)"]
        UI["관리자 화면 API 서빙"]
        Auth["인증/인가 및 사용자 관리"]
        Block["self-registration.enabled: false<br/>(중앙 등록 시도 차단)"]
    end

    subgraph McpRuntime ["MCP 서버 (sync-*-mcp-server)"]
        ToolRegistry["도구 레지스트리 (REST / MCP SSE)"]
        AsyncReg["비동기 자기 등록 클라이언트<br/>(CompletableFuture.runAsync)"]
        Timeout["3초 Connect/Read 타임아웃"]
    end

    subgraph CenterTower ["SyncVerse 중앙 오케스트레이터"]
        RegEndpoint["POST /api/v1/verse/agents/register"]
    end

    AsyncReg -.->|오프라인 시에도 기동 블로킹 없음| RegEndpoint
```

1. **Admin 서버의 SyncVerse 의존성 사전 차단**:
   * 각 서비스의 Admin 서버는 화면 렌더링 및 비즈니스 REST API 제공에 집중하며, `self-registration.enabled: false` 설정을 통해 불필요한 오케스트레이터 등록 시도를 차단합니다.
2. **MCP 서버의 비동기 자기 등록 및 타임아웃**:
   * MCP 서버 기동 시 `AgentSelfRegistrationClient`가 `CompletableFuture.runAsync` 백그라운드 스레드로 등록을 진행합니다.
   * `SimpleClientHttpRequestFactory` 기반 3초 연결/읽기 타임아웃을 강제하여 SyncVerse 중앙 오케스트레이터가 다운되거나 미구동 상태인 경우에도 메인 프로세스가 블로킹 없이 독립 기동됩니다.