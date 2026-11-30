---
title: "SyncVerse 제품군 제품 소개서 및 도입 제안서 (PDF 다운로드)"
description: "SyncVerse 제품군 통합 브로셔·마스터 제안서 및 12개 전 제품군(SyncVerse, SyncInsight, SyncLLM, SyncWatch, SyncBoot, SyncCMS, SyncShop, SyncOps, SyncAPIM, SyncETA, SyncCrawl, SyncSDK) 개별 소개서·도입제안서 PDF 다운로드 센터"
---

# 제품 소개서 및 도입 제안서 (PDF 다운로드)

사내 도입 품의, 경영진 보고, 아키텍처 기술 심의, 차세대 SI/AX 사업 제안에 첨부하고 발표 자료로 활용할 수 있는 **SyncVerse 제품군 공식 요약 브로셔(8페이지), 전사 통합 도입 제안서(21페이지) 및 제품별 기술 소개서·도입 제안서(12~15페이지, 16:9 와이드 프레젠테이션 규격)** 모음입니다.

모든 문서는 도입 검토 담당자와 기술 의사결정자가 제품의 적용 범위, 아키텍처, 보안 통제 방식을 명확히 파악할 수 있도록 주요 운영 화면과 구조 도식으로 구성되어 있습니다.

* **제품별 제안서(12p) 표준 목차**:
  1. **제품 정의 및 4대 핵심 기능 요약** (표지)
  2. **도입 배경 및 해결 과제** (현업·개발·보안 조직의 주요 운영 병목과 해결 아키텍처)
  3. **동작 절차 및 승인 거버넌스** (4단계 처리 흐름 및 AI 자동 처리와 담당자 승인(HITL) 역할 분담)
  4. **주요 운영 화면 기반 핵심 기능 1~4** (적용 업무 맥락, 핵심 제어 기능 및 고해상도 구동 화면)
  5. **3중 안전장치 및 운영 통제** (사전 차단 가드레일 · 변경 전후 Diff 비교 승인 · 스냅샷 기반 이전 상태 복원)
  6. **기존 시스템 연동 및 모듈 간 협업 구조** (단독 도입 vs 통합 워크스페이스 연동)
  7. **도입 전·후 운영 프로세스 비교(Before vs After) 및 기대 효과**
  8. **4단계 점진적 도입 로드맵 및 권장 서버·기술 사양**

---

## 1. 통합 요약 브로셔 및 마스터 도입 제안서

| 문서명 | 대상 독자 및 주요 수록 내용 | 분량 | 다운로드 |
| :--- | :--- | :---: | :---: |
| **SyncVerse 제품군 통합 요약 브로셔**<br>(`SyncSeries_Brochure_v1.0.pdf`) | **경영진 · 현업 부서장 · 전체 구성 요약 검토용**<br>• 기존 업무 시스템 및 질의응답형 챗봇의 운영 자동화 한계 분석<br>• 4-Tier 전체 구조 및 12개 전문 모듈 역할 지도<br>• 엔터프라이즈 3대 안전장치(변경 비교 승인 · 정책 기반 차단 · 스냅샷 즉시 복원) 및 도입 프레임워크 | 8p | [PDF 다운로드](/downloads/proposals/SyncSeries_Brochure_v1.0.pdf){target="_blank" download="SyncSeries_Brochure_v1.0.pdf"} |
| **SyncVerse 제품군 전사 통합 도입 제안서**<br>(`SyncSeries_Master_Proposal.pdf`) | **CIO · CTO · PMO · 디지털 전환(AX/DX) 기획팀 기술 심의용**<br>• 현업과 개발·보안 조직의 병목 진단 및 2가지 실행 경로(운영 자동화 vs 소프트웨어 개발)<br>• 12개 모듈 상세 기능·주요 인터페이스, 상용 버티컬 서비스 사례 및 지식재산권 현황<br>• 3대 복합 모듈 협업 시나리오, 도입 전후 비교, 권장 서버 사양 및 단계별 로드맵 | 21p | [PDF 다운로드](/downloads/proposals/SyncSeries_Master_Proposal.pdf){target="_blank" download="SyncSeries_Master_Proposal.pdf"} |

---

## 2. 통합 오케스트레이션 · 데이터 분석 · AI 비용 · 보안 인텔리전스 (Tier 1 & Tier 2)

| 제품명 (요약 정의) | 주요 해결 과제 및 수록 내용 | 분량 | 다운로드 |
| :--- | :--- | :---: | :---: |
| **SyncVerse**<br>(중앙 멀티 에이전트 오케스트레이터 & 개발 스튜디오) | • **통합 오케스트레이션 워크스페이스**: 단일 작업 요청으로 분석·콘텐츠·커머스·보안 모듈을 연쇄 조율 및 배분<br>• **5단계 Spec Studio**: 요구사항을 기능·화면·DB·API 설계서와 구현 코드로 단계별 구체화<br>• **품질 감사 및 4대 산출물**: 코드·웹 보안/SEO 통합 진단, 다자간 승인(HITL), SI 표준 산출물 자동 생성 | 12p | [PDF 다운로드](/downloads/proposals/SyncVerse_Proposal.pdf){target="_blank" download="SyncVerse_Proposal.pdf"} |
| **SyncInsight**<br>(읽기 전용 자연어 DB 분석 & 심층 리서치) | • **SQL 작성 없는 대화형 DB 조회**: 개발자 추출 대기 없이 자연어 질의를 SQL·표·차트로 즉시 변환·조회<br>• **AST 기반 쓰기 원천 차단**: Apache Calcite 구문 트리(AST) 가드레일로 `SELECT` 외 수정·삭제 쿼리를 파서 레벨에서 차단<br>• **원인 분석과 후속 실행 연계**: 사내 DB와 문서 지식(`pgvector`)을 결합한 심층 리서치 및 승인 기반 액션 제안 | 12p | [PDF 다운로드](/downloads/proposals/SyncInsight_Proposal.pdf){target="_blank" download="SyncInsight_Proposal.pdf"} |
| **SyncLLM**<br>(중앙 AI 게이트웨이 & 토큰 비용 거버넌스) | • **토큰 비용 최적화(라우팅·시맨틱 캐시)**: 질의 난이도별 최적 모델 배정 및 유사 질의 캐시 재활용(워크로드 반복 비중에 따라 내부 벤치마크 기준 35~55% 절감)<br>• **장애 시 자동 페일오버**: 특정 공급자 장애 감지 시 대기 모델 또는 사내 로컬 LLM(vLLM/Ollama)으로 무중단 우회<br>• **예산 통제 및 개인정보 마스킹**: 부서별 예산 쿼터(FinOps)와 외부 AI 전송 직전 개인정보(PII) 실시간 마스킹 | 12p | [PDF 다운로드](/downloads/proposals/SyncLLM_Proposal.pdf){target="_blank" download="SyncLLM_Proposal.pdf"} |
| **SyncWatch**<br>(보안 위협 수집 · 듀얼 룰 컴파일러 허브) | • **8대 공인 보안 채널 상시 수집**: KISA·미국 CISA·NVD·GitHub 등 글로벌 신규 취약점 공지 실시간 수집<br>• **공지 텍스트의 실행 규칙 컴파일**: 개발팀용 취약 패키지·코드 점검 규칙과 운영팀용 API 차단 규칙 동시 생성<br>• **샌드박스 사전 검증 배포**: 격리 샌드박스에서 공격·정상 트래픽 샘플의 정탐·오탐 검증을 통과한 규칙만 배포 | 12p | [PDF 다운로드](/downloads/proposals/SyncWatch_Proposal.pdf){target="_blank" download="SyncWatch_Proposal.pdf"} |

---

## 3. 현업 도메인 운영 모듈 및 코딩 개발 키트 (Tier 3 & Tier 4)

| 제품명 (요약 정의) | 주요 해결 과제 및 수록 내용 | 분량 | 다운로드 |
| :--- | :--- | :---: | :---: |
| **SyncBoot**<br>(엔터프라이즈 표준 백오피스 프레임워크) | • **표준 기반 초기 구축 공수 절감**: 조직·사용자·역할권한(RBAC)·전자결재·사전코드·감사로그가 내장된 표준 백오피스<br>• **재배포 없는 DB 동적 메뉴**: 프론트엔드 코드 수정 없이 관리자 화면에서 메뉴 트리와 버튼 권한을 실시간 제어<br>• **무중단 실시간 환경설정**: AES-256 암호화 보관, 소켓 연결 사전 진단 및 멀티 서버 설정 핫스왑 | 12p | [PDF 다운로드](/downloads/proposals/SyncBoot_Proposal.pdf){target="_blank" download="SyncBoot_Proposal.pdf"} |
| **SyncCMS**<br>(AI 콘텐츠 발행 & 검색·AI 인용 진단) | • **3단계 협업 콘텐츠 파이프라인**: 콘텐츠 공백 분석 주제 추천부터 초안 작성·품질 검수·승인 발행까지 단계별 처리<br>• **SEO · AEO · GEO 정량 진단**: 검색엔진 노출 및 AI 검색 인용을 위한 JSON-LD·메타데이터·본문 구조 점검<br>• **용어집 기반 다국어 현지화**: 브랜드 고유명사를 보존하며 영·일문 아티클과 현지 검색 태그를 일관성 있게 생성 | 12p | [PDF 다운로드](/downloads/proposals/SyncCMS_Proposal.pdf){target="_blank" download="SyncCMS_Proposal.pdf"} |
| **SyncShop**<br>(8개 모듈 MSA 이커머스 & 마진 보호 가격 관리) | • **8개 독립 마이크로서비스(MSA)**: Gateway·Auth·Admin·Portal·Search 등이 분리되어 트래픽 집중 시 장애 격리<br>• **역마진(원가 미만 판매) 사전 차단**: 원가 대비 최소 마진율 기준을 자동 검증해 기준 미달 가격 등록을 차단<br>• **가격 스냅샷 즉시 복원**: 변경 전 가격표를 자동 백업하여 행사 종료나 입력 오류 시 이전 가격으로 신속 복구 | 12p | [PDF 다운로드](/downloads/proposals/SyncShop_Proposal.pdf){target="_blank" download="SyncShop_Proposal.pdf"} |
| **SyncOps**<br>(한국형 SI 손익 · 가동률 · 컴플라이언스) | • **이중 단가 실시간 영업이익률**: 발주처 계약단가와 실투입 인력 원가를 월별로 대조해 적자 리스크 조기 경보<br>• **월별 인력 M/M 히트맵 & KOSA**: 전 직원 프로젝트 투입률 히트맵 관리 및 입찰 제안서용 인력 프로필 일괄 추출<br>• **하도급법 15일 경보 & 전자연구노트**: 수금 후 15일 내 하도급 지급 추적, 4대 보증보험 만기, SHA-256 정부과제 연구노트 | 12p | [PDF 다운로드](/downloads/proposals/SyncOps_Proposal.pdf){target="_blank" download="SyncOps_Proposal.pdf"} |
| **SyncAPIM**<br>(실시간 API 보안 관리 & 정밀 가상 패치) | • **미등록 Shadow API 자동 탐지**: 실제 유입 트래픽 역공학으로 문서화되지 않은 Shadow API 및 민감 응답 필드 식별<br>• **재배포 없는 엔드포인트 단위 가상 패치**: 정상 트래픽 샘플 기반 오탐 백테스팅 검증 후 인라인 엔진에 무중단 반영<br>• **문맥 인지 개인정보 마스킹 & eBPF**: 주문번호 오탐을 배제한 주민·카드·계좌번호 마스킹 및 저부하 커널 수준 차단 | 12p | [PDF 다운로드](/downloads/proposals/SyncAPIM_Proposal.pdf){target="_blank" download="SyncAPIM_Proposal.pdf"} |
| **SyncETA**<br>(웹 화면 테스트 자동화 · 사이트 결함 검출 및 이력 관리) | • **동작 녹화 · 엑셀/문장 변환 · 멀티 계정**: 브라우저 클릭 녹화, 기존 엑셀·CSV 시험표 및 대표·표본 URL 다중 페이지 점검, 보안 키패드·쿠키 배너 자동 통과<br>• **시나리오 없는 링크·화면 전수 진단**: 사이트 지식그래프 기반 하위 링크 404·경로 불일치·글자 겹침·빈 영역 자동 감지 및 모호한 항목 `[확인 필요]` 명시적 보류 분류<br>• **버그 칸반 & `[지금 확인]` 즉시 재검증**: 결함 스크린샷 첨부 티켓 자동 발권, 중복 차단, `[버그가 아닙니다]` 판정 이력 유지, Jira·Jenkins·GitHub Actions·Slack 연동 | 15p | [PDF 다운로드](/downloads/proposals/SyncETA_Proposal.pdf){target="_blank" download="SyncETA_Proposal.pdf"} |
| **SyncCrawl**<br>(웹 데이터 자가 치유 수집 & RAG 지식화) | • **사이트 구조 변경 적응형 수집기**: 대상 웹페이지 DOM 구조가 변경되어도 시맨틱 추론으로 셀렉터를 자동 복구하여 수집 지속<br>• **노이즈 제거 마크다운 & 표 구조 보존**: 내비게이션·광고 영역을 제외하고 본문과 표 구조를 유지한 마크다운·JSON 추출<br>• **pgvector 적재 및 해시 증적**: RAG 검색용 벡터 청크로 적재하고 SHA-256 해시 체인으로 수집 출처 무결성 증명 | 12p | [PDF 다운로드](/downloads/proposals/SyncCrawl_Proposal.pdf){target="_blank" download="SyncCrawl_Proposal.pdf"} |
| **SyncSDK**<br>(15종 코딩 엔진 라우터 & 에이전트 개발 키트) | • **15종 코딩 AI 엔진 런타임 교체**: Claude Code·Copilot·Cursor·OpenHands 등 15종 코딩 엔진을 표준 SPI로 전환<br>• **3계층 사내 하네스 & 4단계 빌드 복구**: 사내 코딩 표준을 주입하고 컴파일·테스트 오류를 단계별 검증 후 Git PR 생성<br>• **기존 시스템 MCP 연동 스타터**: Spring Boot 기반 기존 업무 시스템을 표준 MCP 도구로 신속히 연동하고 핵심 산출물 자동 생성 | 12p | [PDF 다운로드](/downloads/proposals/SyncSDK_Proposal.pdf){target="_blank" download="SyncSDK_Proposal.pdf"} |

---

## 4. 도입 목적별 추천 문서 조합 가이드

조직의 우선 과제와 도입 목적에 맞춰 아래 조합으로 문서를 검토하시면 기술 심의와 의사결정 일정을 단축할 수 있습니다.

| 도입 목적 / 우선 과제 | 추천 다운로드 PDF 조합 | 핵심 검토 포인트 |
| :--- | :--- | :--- |
| **1. 경영진 초기 보고 및 전사 AI 전환(AX) 기획** | `SyncSeries_Brochure_v1.0.pdf` (8p)<br>+ `SyncSeries_Master_Proposal.pdf` (21p) | 단순 질의응답 챗봇과 업무 실행형 에이전트의 구조적 차이, 4-Tier 12개 제품 라인업, 3중 안전장치(HITL·스냅샷 롤백), 단계별 도입 로드맵 |
| **2. 사내 폐쇄망 AI 도입 · 토큰 비용 절감 · API 보안** | `SyncLLM_Proposal.pdf`<br>+ `SyncAPIM_Proposal.pdf`<br>+ `SyncWatch_Proposal.pdf`<br>+ `SyncVerse_Proposal.pdf` | 사내 로컬 LLM(vLLM/Ollama) 연동, 시맨틱 캐시 및 모델 티어링 기반 비용 최적화, 개인정보 이중 마스킹, Shadow API 식별 및 샌드박스 검증 기반 가상 패치 |
| **3. 신규 시스템·백오피스·이커머스 구축 및 SI 사업관리** | `SyncBoot_Proposal.pdf`<br>+ `SyncCMS_Proposal.pdf`<br>+ `SyncShop_Proposal.pdf`<br>+ `SyncOps_Proposal.pdf` | 표준 백오피스 기반 초기 구축 공수 단축, SEO/GEO 콘텐츠 파이프라인, 원가 미만 판매 차단 8개 모듈 MSA 커머스, 한국형 SI 실시간 손익·하도급 관리 |
| **4. 현업 데이터 셀프 분석 · 웹 데이터 수집 · QA 자동화** | `SyncInsight_Proposal.pdf`<br>+ `SyncCrawl_Proposal.pdf`<br>+ `SyncETA_Proposal.pdf`<br>+ `SyncSDK_Proposal.pdf` | 읽기 전용 AST 기반 자연어 DB 조회, UI 변경에 대응하는 자가 치유 웹 수집·테스트 자동화, 15종 코딩 엔진 라우팅 및 표준 산출물 자동화 |

---

## 5. 통합 라이브 데모 및 데스크톱 앱 체험 안내

* **통합 라이브 데모 포털**: [https://demo.empasy.io](https://demo.empasy.io) 에서 12개 전 제품의 실제 관리자·사용자 구동 화면을 확인할 수 있습니다.
* **SyncETA 데스크톱 앱 다운로드**: [https://empasy.io/ko/download_eta.html](https://empasy.io/ko/download_eta.html) 에서 Windows / macOS용 설치 파일을 내려받아 로컬 환경에서 브라우저 동작 녹화와 자동 테스트를 직접 실행할 수 있습니다.
