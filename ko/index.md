---
layout: home
title: "SyncVerse 제품군 공식 기술 문서 및 개발자 가이드"

hero:
    name: "엠파시 기술 문서"
    text: "SyncVerse 제품군 설치 · 구조 · 연동 가이드"
    tagline: "공통 기반(SyncBoot) 위 핵심 6종과 확장 5종 모듈의 아키텍처, API 규격, 운영 가이드 공식 문서입니다."
    actions:
      - text: 연동 구조 보기
        link: /ecosystem/
        theme: brand
      - text: 전사 기술 용어집
        link: /glossary/
        theme: alt
      - text: 통합 데모 포털 ↗
        link: https://demo.empasy.io/
        theme: alt

head:
  - - meta
    - name: keywords
      content: 엠파시 기술 문서, Empasy Docs, SyncVerse 제품군 매뉴얼, SyncVerse, SyncETA, SyncBoot, SyncCMS, SyncInsight, SyncLLM, SyncCrawl, SyncAPIM, SyncWatch, SyncShop, SyncOps, API 문서
  - - meta
    - property: og:title
      content: "엠파시 기술 문서 (Empasy Docs) — SyncVerse 제품군 공식 개발 및 운영 가이드"
  - - meta
    - property: og:description
      content: "엠파시 SyncVerse 제품군 핵심 솔루션 6종과 목적별 확장 모듈 5종의 설치, 아키텍처, API 연동 및 운영 가이드를 제공합니다."
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/

footer: Copyright © 2026 Empasy Inc. All rights reserved.
---

<div id="solutions"></div>

## 본 문서 포털의 역할

> 본 사이트(`doc.empasy.com`)는 **개발자와 시스템 운영자를 위한 공식 기술 매뉴얼 및 기술 용어 원천(SSOT)**입니다.
> 비개발자를 위한 쉬운 제품 소개는 [엠파시 공식 홈페이지(empasy.io)](https://empasy.io/)의 제품별 소개 페이지에서, 설치 없는 라이브 체험은 [통합 데모 포털(demo.empasy.io)](https://demo.empasy.io/)에서 이용하실 수 있으며, 생태계 전반의 표준 기술 용어는 [전사 기술 용어집(/glossary/)](/glossary/)에서 확인하실 수 있습니다.

---

## 하나의 공통 기반과 모듈 목록

SyncVerse 제품군은 서로 무관한 11개의 개별 시스템을 별도로 만든 것이 아니라, **공통 백오피스·인증·감사 기반(`SyncBoot` 및 공통 모듈) 위에서 실제 기업 프로젝트에 반복적으로 필요했던 업무 기능을 모듈 단위로 정리한 구조**입니다.

필요한 영역 하나만 먼저 도입하여 운영하다가, 추후 다른 모듈을 연결할 때도 동일한 권한 체계와 표준 연동 규격(REST / MCP)을 그대로 사용할 수 있습니다. 상단 구성도에서 각 제품 카드를 선택해 API 경로와 연동 관계를 확인하거나 아래 목록에서 문서로 이동할 수 있습니다.

### 핵심 솔루션 6종

| 솔루션 | 역할 요약 | 문서 |
| :--- | :--- | :--- |
| **SyncVerse** | 5단계 설계 스튜디오·Word/Excel 산출물 자동 최신화, 15종+ 코딩 AI 격리·교체, AI DBA 점검, 직무분리 승인 및 스냅샷 복구 | [SyncVerse 가이드 →](/syncverse/) |
| **SyncETA** | 정식 등록특허 제10-2979038호 · 7,000+ URL 실증 · 확정 회귀 추가 LLM 과금 0원 · 3개 AI 다수결 교차 판정 · 웹·실기기(Android/iOS) 비전 AI QA | [SyncETA 가이드 →](/synceta/) |
| **SyncLLM** | AI 중개수수료 0%(원가 직결), 가역 개인정보 치환·응답 원문 복원, 부서별 원화 예산 상한, CPU 보안 필터(GPU 0원) 및 2026 AI 기본법 감사 원장 | [SyncLLM 가이드 →](/syncllm/) |
| **SyncAPIM** | 코드·인증서 수정 0줄(eBPF/프록시), 보안 구역별 서버 통신 지도 시각화, 오탐 사전검증 무중단 가상 패치, CPU AI 탐지(GPU 0원) 및 개발자 포털 | [SyncAPIM 가이드 →](/syncapim/) |
| **SyncBoot** | Spring Boot 4.0 · Java 25 · PostgreSQL 18.6 기반 50여 종+ 한국형 SI 키트, 재배포 0회 권한·암호화, 행(Row) 격리 및 18종+ 경영 데이터 포털 | [SyncBoot 가이드 →](/syncboot/) |
| **SyncCMS** | 노코드 비주얼 빌더·AI 위젯, 문장별 AI 팩트체크, 자동 A/B 실험, SEO·GEO 사전 진단, 문단 비교(Diff) 승인 및 한·영·일 용어집 번역 | [SyncCMS 가이드 →](/synccms/) |

### 목적별 확장 모듈 6종

| 영역 | 솔루션 | 역할 요약 | 문서 |
| :--- | :--- | :--- | :--- |
| **데이터 · 분석** | **SyncInsight** | 원본 비복제 한글(HWPX)·PDF·대용량 CSV/Parquet·DB 교차 분석(NL2SQL), 생성 SQL·출처 투명 공개 및 부서 ACL 격리 | [SyncInsight 가이드 →](/syncinsight/) |
| **데이터 · 분석** | **SyncCrawl** | AI 1회 학습→저비용 고정 API 수집(반복 AI 과금 0원), 샘플 검증 자가 복구, 실패 브라우저 녹화, 클린 마크다운 Web-to-RAG | [SyncCrawl 가이드 →](/synccrawl/) |
| **보안 관리** | **SyncWatch** | KISA·NVD·CISA 및 오프라인 피드 수집, 사내 SBOM 정밀 대조, AI·API·코드 3방향 자동 변환, 2인 전자서명 배포·4단계 격리 | [SyncWatch 가이드 →](/syncwatch/) |
| **업무 · 서비스** | **SyncShop** | 9개 독립 마이크로서비스(MSA) 자사몰, 최소 마진 보호·스냅샷 클릭 복원, 관리자 MD AI 및 고객용 쇼핑 AI | [SyncShop 가이드 →](/syncshop/) |
| **업무 · 서비스** | **SyncOps** | 이중 단가 실시간 손익(P&L), 90일 현금흐름 예측, AI 세무(법인카드·은행/홈택스·부가세), KOSA 인력·입찰, 하도급 15일·4대 보증·연구노트 | [SyncOps 가이드 →](/syncops/) |
| **업무 · AX 전환** | **SyncAX** | AI 디지털 직원(AI 사번) 인사원장, 노코드 업무 스킬화(2시간→40초), SPOF 정적 게이트, 암묵지 인터뷰·기여 보상, ACL RAG, 사찰 차단·k-anonymity AX ROI | [SyncAX 가이드 →](/syncax/) |

---

## 개발 표준 · 프로젝트 방법론 · 자료실

| 구분 | 내용 요약 | 링크 |
| :--- | :--- | :--- |
| **전사 기술 용어집** | MCP, A2A, AgentScope Java, NL2SQL, GraphRAG, HITL, eBPF, FinOps 등 표준 기술 용어 정의 | [전사 기술 용어집 →](/glossary/) |
| **공통 모듈 및 SDK** | 공통 코어(`sync-core`), 도메인 공통 모듈(`sync-module-*`), 연동 SDK 가이드 | [개발자 센터 →](/sdk/) · [공통 모듈 →](/ecosystem/shared-modules-and-sdk) |
| **사업 전 주기 방법론** | 제안·분석·설계·구현·테스트·이관 6단계 수행 절차 및 점검 기준 | [방법론 개요 →](/methodology/) |
| **표준 산출물 양식 (125종)** | 90-8-2 전사 표준 포맷으로 통일된 단계별 오피스 125종, 동기화 마크다운 14종, 규모별 Tailoring 프리셋 | [표준 산출물 양식 →](/methodology/enterprise-document-templates) |
| **애자일 및 Git 협업** | 스크럼반(Scrumban) 운영 절차, Git 브랜치 전략, 스프린트 점검표 | [애자일 가이드 →](/agile/) |
| **소개서 · 제안서 (PDF)** | 요약 브로셔, 통합 제안서 및 제품별 개별 제안서 PDF 모음 | [제안서 자료실 →](/proposals/) |
| **SyncETA 설치 파일** | Windows · macOS 데스크톱 앱 공식 다운로드 페이지 | [SyncETA 다운로드 ↗](https://empasy.io/ko/download_eta.html) |

---

## 주요 현장 실증 및 아키텍처 수행 이력

주식회사 엠파시는 **정식 등록특허 제10-2979038호(2026.06 등록)**, **혁신성장유형 벤처기업(제20261111030084호)**, **기업부설연구소**를 기반으로 27년 경력(1999~) 수석 아키텍트와 직영 3개 연구개발팀이 SyncVerse 제품군을 발전시켜 왔습니다. 비밀유지협약(NDA)에 따라 고객사 실명과 세부 계약 수치는 비공개하며, 법인 직접 실증 영역과 아키텍트 핵심 수행 이력을 투명하게 구분해 안내합니다.

| 구분 · 산업군 | 적용 모듈 | 주요 실증 및 수행 내용 |
| :--- | :--- | :--- |
| **법인 실증 · 글로벌 전자·커머스 & 에듀테크** | **SyncETA** | 글로벌 다국어 웹 **7,000+ URL** 자동 품질 진단 실증 및 국내 대표 대규모 에듀테크 서비스 배포 전 정기 QA 자동화 구축 |
| **법인 실증 · 글로벌 K-뷰티 & 대형 제조·소재** | **SyncVerse · SyncCrawl** | 글로벌 K-뷰티 실전 기업 AI 에이전트 워크플로우 구축 및 대형 제조·소재 그룹사 대상 저비용 고정 API 웹 수집(`SyncCrawl`) 검증 |
| **27년 아키텍트 · 대기업 제조·모빌리티·IT** | **SyncBoot · SyncCMS** | 대규모 사내 경영관리·백오피스 구조 현대화, 표준 권한·전자결재 및 해외 법인 멀티사이트 통합 아키텍처 설계 경험 반영 |
| **27년 아키텍트 · 정보보안·모빌리티·공공 교육** | **SyncAPIM · SyncWatch** | 대용량 실시간 보안·차량 운행 관제 및 광역 공공 교육 데이터 플랫폼 구축 역량을 폐쇄망 보안 설계로 체계화 |
