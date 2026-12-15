---
title: 릴리스 노트 및 변경 이력 (Changelog)
description: 엠파시 SyncVerse 제품군 플랫폼의 버전별 주요 기능 개선, 보안 업데이트 및 아키텍처 결정 기록(ADR)
sort: 70
---

# 엔터프라이즈 릴리스 노트 & 변경 이력

SyncVerse 제품군의 버전별 주요 업데이트, 보안 패치, 성능 개선 및 아키텍처 변경 기록(Architecture Decision Records)을 투명하게 안내합니다.

---

## [v2.6.0] - 2026-09-24

### 주요 신규 기능 및 거버넌스 개편
* **SyncVerse 작업 승인(Governance) 콘솔 전면 개편**:
  * 신규 대분류 `작업 승인`(`/governance`) 신설: 승인 대기(HITL 결재), 요구 명세(스펙 스튜디오), 코드 검토(브랜치/PR), 스키마 관리(DB 거버넌스), 코드 점검(품질 감사) 5대 전용 뷰 완비.
  * 12개 에이전트 메뉴를 인프라 중심 6개로 압축 슬림화하고 2~5자 단축 실무 용어 통일.
* **Admin/MCP 서버 역할 분리 및 비동기 등록 기반 기동 블로킹 제거**:
  * Admin 서버의 불필요한 SyncVerse 자동 등록을 차단(`self-registration.enabled: false`)하여 UI 기동 독립성 확보.
  * MCP 서버 전용 `AgentSelfRegistrationClient`의 비동기(`runAsync`) 및 3초 타임아웃을 적용하여 중앙 오케스트레이터 오프라인 시에도 기동 블로킹을 제거.
* **Zero-Mock 및 4-Cycle 품질 검증 프로토콜 전사 정립**:
  * 전사 코어 에이전트 및 공통 모듈 전역에서 Mock/Stub 데이터 전면 제거 (`verify-zero-mock.ps1` 전수 통과).
  * 오류 은폐(허위 정상 응답)를 금지하고 RFC 7807 Problem Details 표준 에러 체계로 일원화.
* **SyncCMS 저작도구 및 웹 컴포넌트 고도화**:
  * Tiptap 섀도우 에디터 다중 디바이스(Desktop, Tablet, Mobile) 반응형 프리뷰 탑재.
  * 실시간 인라인 SEO 분석 패널(`SeoAnalysisPanel.vue`) 및 커맨드 팔레트(`CommandPaletteModal.vue`) 지원.

---

## [v2.5.0] - 2026-06-15

### 주요 신규 기능
* **SyncShop 이커머스 자율 운영 솔루션 공식 출시**:
  * Headless eCommerce 분리 아키텍처(PMS, OMS, SMS, UMS) 및 모바일 앱 런칭.
  * 실시간 DB 연동 다이내믹 프라이싱 및 무손실 스냅샷 롤백(`shop_batch_price_update`) 엔진.
  * 3단계 커머스 협업 파이프라인(Pricing Optimizer, Margin Safeguard, Executor) 탑재.
* **전사 6대 핵심 공통 모듈(`sync-core`, `sync-module-*`), 확장 유틸리티 및 SyncSDK 구축**:
  * `sync-core`: Java 25 가상 스레드(Virtual Threads) 환경 Carrier Pinning 방지(`ReentrantLock`).
  * `sync-module-ai`: `AgentScope Java` (`io.agentscope:agentscope-harness`) 전사 표준 AI 프레임워크 일원화.
  * `sync-module-deploy`: Jenkins, GitHub Actions, ArgoCD 파이프라인 연동 및 K8s Pod 관제.
  * `sync-module-issue`: 유니버설 이슈 트래커(GitHub, GitLab, Jira, Linear, Redmine) 및 포트폴리오 칸반 보드.
  * `sync-module-rag`: Tri-Hybrid RAG 지식 검색 허브(Dense+Sparse+Reranker) 및 인시던트 런북.
  * `sync-module-notification`, `sync-module-nl2sql`, `sync-module-audit` 통합 패키징.
  * `SyncSDK`: 15종 코딩 엔진 표준 SPI 연동 및 실환경 연동 검증 적용.

---

## [v2.4.0] - 2026-03-01

### 주요 신규 기능
* **SyncVerse 중앙 오케스트레이터 고도화**:
  * 멀티 에이전트 협업 MsgHub 기반 A2A(Agent-to-Agent) 이벤트 라우팅 엔진 탑재.
  * Server-Sent Events (SSE) 기반 실시간 원격 관제 스트리밍 지원.
* **3단계 HITL(Human-In-The-Loop) 안전 거버넌스 승인 파이프라인 정식 출시**:
  * `LOW`, `MEDIUM`, `HIGH` 등급별 자동 실행 및 관리자 승인 게이트웨이 구현.
* **RFC 7807 Problem Details 표준 에러 프로토콜 전사 적용**:
  * 오류 은폐(허위 정상 응답)를 사전 차단하고 구조화된 진단 정보를 전파.

### 보안 및 컴플라이언스
* 푸터 필수 사업자 공시 정보 완비 및 B2B 엔터프라이즈 서비스 이용약관(`terms.html`) 신설.
* Zero Data Retention (데이터 미학습 보증) 정책 및 보안 백서 통합.
* 시스템 가동률 99.9% SLA 인디케이터 배지 연동.

---

## [v2.3.0] - 2026-02-15

### 주요 개선 사항
* **SyncLLM FinOps 시맨틱 캐시 & PII 마스킹 게이트웨이**:
  * 코사인 유사도 0.95 이상 유사 질의에 대한 Redis 기반 저지연(5~15ms 수준) 시맨틱 캐싱.
  * 초당 2,500 RPS 처리 가능한 인라인 개인정보(PII) 실시간 난독화 필터 탑재.
* **지능형 가용성 자동 페일오버(Circuit Breaker)**:
  * 원격 LLM 제공사(OpenAI, Anthropic, Bedrock) 연속 3회 장애 감지 시 50ms 이내 보조 백엔드로 무단절 전환.

---

## [v2.2.0] - 2026-01-20

### 주요 개선 사항
* **SyncEta Vision-LLM 4.0 셀렉터 자가 치유(Self-Healing) 엔진**:
  * DOM 변경 감지 시 시각적 바운딩 박스와 텍스트 앵커를 결합한 자가 치유(Self-Healing) 엔진을 고도화하여 반복 회귀 테스트의 복구 안정성을 대폭 개선.
  * 글로벌 전자·커머스 7,000+ URL 다국어 자동 진단 및 국내 대표 에듀테크 정기 E2E QA 자동화 실증.
* **Playwright 분산 클러스터 멀티 워커 노드 연동**:
  * K8s 환경에서 수백 대의 브라우저 컨테이너를 동시 오케스트레이션하여 병렬 테스트 수행.

---

## [v2.1.0] - 2025-11-10

### 주요 개선 사항
* **SyncBoot Spring Boot 4.0 / Java 25 기반 MSA 프레임워크**:
  * 분산 트랜잭션 일관성을 위한 Orchestrated Saga 패턴 및 보상 트랜잭션 자동 생성.
  * Virtual Threads(Loom) 적용으로 동시 I/O 처리량 300% 향상.
  * AgentScope Java (`io.agentscope:agentscope-harness`) 전사 표준 AI 프레임워크 연동.

---

## [v2.0.0] - 2025-09-01

### 플래그십 상용 릴리스
* **SyncVerse 제품군 전사 3-Layer 아키텍처 상용 릴리스**:
  * Layer 1: 거버넌스 및 자율 협업 계층 (SyncVerse, SyncInsight)
  * Layer 2: 도메인 특화 자율 에이전트 계층 (SyncEta, SyncBoot, SyncCMS, SyncCrawl, SyncLLM)
  * Layer 3: 플랫폼 공통 인프라 계층 (6-File SQL (db/00_extensions.sql ~ 05_sample_dev.sql) 구조, MCP JSON-RPC 버스)
* **엔터프라이즈 온프레미스(Air-Gapped) 폐쇄망 배포 팩 최초 출하**.
