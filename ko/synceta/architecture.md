---
title: "SyncETA 아키텍처"
description: "SyncETA를 이루는 Electron 데스크톱 앱(Quasar·Vue 렌더러와 메인 프로세스), 로컬 Playwright 브라우저 실행, AI 생성용·외부 에이전트용 로컬 MCP 서버, NestJS 백엔드와 워커, PostgreSQL·Redis·파일 저장소, AI 모델 중계 구조를 설명합니다."
head:
  - - meta
    - name: keywords
      content: SyncETA 아키텍처, Electron, Quasar, Vue, NestJS, PostgreSQL, Redis, BullMQ, Playwright, Playwright MCP, MCP 서버, Socket.IO, tus, LLM 게이트웨이, Docker, Kubernetes
  - - meta
    - property: og:title
      content: "SyncETA 아키텍처 | 엠파시(Empasy)"
  - - meta
    - property: og:description
      content: "데스크톱 앱, 로컬 브라우저 실행, 로컬 MCP 서버, 백엔드·워커, 데이터 저장소, AI 모델 중계로 이어지는 SyncETA의 실제 구성입니다."
sort: 20
---

# SyncETA 아키텍처

SyncETA는 **사용자 PC에서 도는 데스크톱 앱**과 **팀이 함께 쓰는 서버**로 나뉩니다. 브라우저를 띄워 녹화·AI 생성·실행·페이지 검사를 하는 일은 PC에서 하고, 프로젝트·시나리오·실행 이력·버그 티켓 같은 공유 데이터와 정기 실행(스케줄러), AI 모델 중계는 서버가 맡습니다.

## 전체 구성

```mermaid
flowchart LR
    subgraph PC["사용자 PC — SyncETA 데스크톱 앱 (Electron)"]
        UI["화면<br/>Quasar · Vue 3"]
        MAIN["메인 프로세스<br/>녹화 · 실행 · 검사"]
        PMCP["Playwright MCP 서버<br/>127.0.0.1 · AI 생성용"]
        AQA["외부 에이전트 MCP 서버<br/>127.0.0.1:19473/mcp"]
        BR["Playwright 브라우저<br/>Chromium · Chrome · Edge · Firefox · WebKit"]
        UI <-->|IPC| MAIN
        MAIN --> PMCP --> BR
        MAIN --> BR
        AQA --> MAIN
    end
    AGENT["코딩 에이전트<br/>같은 PC"] -->|"Bearer 연결 키"| AQA
    BR --> SITE["테스트 대상 웹사이트"]

    subgraph SRV["SyncETA 서버"]
        API["백엔드 API<br/>NestJS"]
        WK["워커<br/>스케줄 실행 · headless"]
        DB[("PostgreSQL")]
        RD[("Redis<br/>큐 · 캐시 · 알림")]
        FS[("파일 저장소<br/>스크린샷 · 영상")]
    end
    MAIN -->|"HTTPS API · tus 업로드"| API
    UI <-->|"Socket.IO 알림"| API
    API --> DB
    API --> RD
    API --> FS
    WK --> RD
    WK --> DB
    API -->|"모델 중계"| LLM["AI 모델<br/>공용 · 프로젝트 전용"]
```

## 데스크톱 앱 (Electron)

| 구성 요소 | 역할 |
| :--- | :--- |
| 렌더러 (Quasar · Vue 3) | 모든 화면. 한국어·영어·일본어·중국어 UI. 챗봇과 실행 화면 보기는 별도 창으로 분리할 수 있습니다. |
| 메인 프로세스 | 직접 녹화, 시나리오·콜렉션·스토리 실행, 실행 결과 업로드, 앱 내 업데이트(electron-updater)를 처리합니다. |
| 페이지 검사 워커 | 깨진 링크·디자인 결함 검사를 별도 유틸리티 프로세스에서 돌려 화면 작업이 느려지지 않게 합니다. |
| Playwright MCP 서버 | 앱에 함께 들어 있는 로컬 서버(`@playwright/mcp` 기반)입니다. AI 시나리오 생성 중 AI 모델이 MCP 도구로 브라우저를 조작할 때 씁니다. `127.0.0.1`에서만 열립니다. |
| 외부 에이전트 MCP 서버 | **프로젝트 설정 > 외부 에이전트 연결**에서 켜는 로컬 서버입니다. `http://127.0.0.1:19473/mcp`에서 Bearer 연결 키가 있는 같은 PC의 요청만 받습니다. |
| 실행 런타임 | Node.js와 Playwright 브라우저. Windows 설치 파일에 포함되어 있고, macOS는 첫 실행 때 내려받습니다. |

브라우저 실행은 Playwright로 합니다. 실행 브라우저는 Chromium·Chrome·Edge·Firefox·Safari(WebKit) 중에서 고릅니다. 녹화·실행·검사가 모두 사용자 PC의 브라우저에서 이루어지므로, PC에서 열리는 사내망·VPN·개발 서버 주소도 테스트할 수 있습니다. 단, AI 생성 중의 브라우저는 시작 URL 외의 사설망 주소 요청을 막습니다([보안·온프레미스](./enterprise-security#사이트-접근-범위) 참고).

## 서버

| 구성 요소 | 역할 |
| :--- | :--- |
| 백엔드 API (NestJS) | 로그인·토큰, 프로젝트·멤버·역할 권한, 시나리오·레코드·버전, 실행 이력, 버그 티켓·댓글·알림, 챗봇, AI 모델 중계, 메일 발송을 처리합니다. |
| 워커 | 같은 코드베이스를 워커 역할로 실행한 프로세스입니다. Redis 큐(BullMQ)에서 스케줄 작업을 받아 브라우저를 headless로 띄워 실행합니다. |
| PostgreSQL | 프로젝트, 시나리오, 실행 이력, 티켓 등 모든 업무 데이터를 저장합니다 (TypeORM). |
| Redis | 스케줄 작업 큐, 캐시, 로그인 실패 횟수·리프레시 토큰, 워커 → API 알림 전달(pub/sub)에 씁니다. |
| 파일 저장소 | 스크린샷·실행 영상·첨부 파일을 서버의 업로드 폴더에 보관합니다. 데스크톱 앱은 이어 올리기(tus) 방식으로 올립니다. |
| HTML 검사 서버 | 실행 옵션의 **HTML 표준/유효성 검사**에 쓰는 검사 서버(nu-validator)입니다. 웹 접근성 검사는 axe-core를 페이지에 넣어 수행합니다. |

화면의 실시간 알림(멘션, 스케줄 결과 등)은 Socket.IO로 전달됩니다. 워커에서 생긴 알림은 Redis를 거쳐 API 서버가 해당 사용자에게 보냅니다.

## 작업별 실행 위치

| 작업 | 실행 위치 | 흐름 |
| :--- | :--- | :--- |
| AI 시나리오 생성 (문장·문서·추천) | 사용자 PC | AI 모델(서버 중계) → 로컬 Playwright MCP 서버 → 브라우저. 실행한 동작이 레코드로 저장됩니다. |
| 직접 녹화 | 사용자 PC | 사용자가 브라우저에서 누른 순서를 레코드로 저장합니다. |
| 시나리오·콜렉션·스토리 실행 | 사용자 PC | 저장된 레코드를 Playwright로 재생합니다. 요소를 못 찾을 때만 자가 치유가 동작합니다. |
| 페이지 검사 | 사용자 PC | 검사 워커 프로세스에서 링크·표시 상태를 검사합니다. |
| 스케줄러 정기 실행 | 서버 워커 | headless 브라우저로 실행하고 결과를 실행 이력과 알림(이메일·Slack 웹훅)으로 남깁니다. |
| 외부 에이전트 요청 | 사용자 PC | 코딩 에이전트 → 외부 에이전트 MCP 서버 → 앱의 생성·실행 흐름. 결과는 시나리오와 실행 이력으로 남습니다. |
| 결과 저장 | 서버 | 실행 이력은 API로, 스크린샷·영상은 tus 업로드로 저장합니다. |

::: info 스케줄러의 접근 범위
스케줄러는 서버 워커에서 실행되므로 **서버에서 접근할 수 있는 주소**만 예약 실행할 수 있습니다. 사내망에서만 열리는 사이트는 PC에서 수동 실행하거나, 서버를 사내에 두는 설치형 구성을 검토하세요.
:::

## AI 모델 연결

- 모델은 **프로젝트 단위**로 고릅니다. **프로젝트 설정 > 테스트 설정 > AI 설정**의 모델·창의성은 그 프로젝트의 생성·검증·리뷰에 쓰이며 멤버 모두에게 같게 적용됩니다.
- **공용 모델**은 시스템 관리자가 서버에 등록한 모델로, 프로젝트에서는 선택만 할 수 있습니다.
- **프로젝트 LLM 연결**은 프로젝트 소유자가 `Endpoint`·`Model name`·`API key`로 등록하는 OpenAI 호환 모델입니다. 사내 모델 서버나 `localhost` 주소도 등록할 수 있고, 그 프로젝트에서만 보입니다.
- 데스크톱 앱은 모델 공급자를 직접 부르지 않고 **서버의 모델 중계**를 거칩니다. 서버가 저장된 키를 복호화해 공급자에 요청하며, 사용자의 로그인 토큰은 공급자로 전달하지 않습니다.
- 데이터셋을 연결해 생성할 때는 데이터셋의 실제 값이 모델 요청에서 변수 이름으로 바뀌어 전달됩니다.

자세한 보안 사항은 [보안·온프레미스](./enterprise-security)를 참고하세요.

## 배포 형태

| 구분 | 내용 |
| :--- | :--- |
| 데스크톱 앱 | Windows NSIS 설치 파일(x64·ARM64), macOS DMG(Apple Silicon·Intel, Apple 공증). 새 버전은 앱 안에서 업데이트합니다. |
| 서버 | 백엔드·워커를 컨테이너 이미지로 빌드해 Docker Compose 또는 Kubernetes에서 운영합니다. 백엔드와 워커는 따로 늘릴 수 있고, 업로드 폴더는 공유 볼륨에 둡니다. |
| 서버 주소 | 데스크톱 앱이 접속할 서버 주소는 앱 빌드에 포함됩니다. |

같은 구성 요소(백엔드·워커·PostgreSQL·Redis·파일 저장소)를 사내 인프라에 두는 설치형 구성은 도입 협의를 통해 정합니다. 사내망 운영 시 고려 사항은 [보안·온프레미스](./enterprise-security)에 정리되어 있습니다.

## 관련 문서

- [빠른 시작](./quickstart) — 설치와 첫 실행
- [자가 치유](./self-healing-and-vision) — 실행 중 요소를 다시 찾는 방식
- [MCP 연동](./mcp-and-cicd) — 외부 에이전트 MCP 서버의 도구와 설정
- [스케줄러](./scheduler) — 정기 실행 설정
