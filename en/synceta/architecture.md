---
title: "SyncETA architecture"
description: "Describes how SyncETA is built: the Electron desktop app (Quasar/Vue renderer and main process), local Playwright browser runs, local MCP servers for AI generation and external agents, the NestJS backend and worker, PostgreSQL, Redis, and file storage, and the AI model relay."
head:
  - - meta
    - name: keywords
      content: SyncETA architecture, Electron, Quasar, Vue, NestJS, PostgreSQL, Redis, BullMQ, Playwright, Playwright MCP, MCP server, Socket.IO, tus, LLM gateway, Docker, Kubernetes
  - - meta
    - property: og:title
      content: "SyncETA architecture | Empasy"
  - - meta
    - property: og:description
      content: "The actual makeup of SyncETA: desktop app, local browser runs, local MCP servers, backend and worker, data stores, and AI model relay."
sort: 20
---

# SyncETA architecture

SyncETA is split into a **desktop app that runs on the user's PC** and a **server the team shares**. Work that launches a browser to record, generate with AI, run, or inspect pages happens on the PC, while the server handles shared data such as projects, scenarios, run history, and bug tickets, as well as scheduled runs (the scheduler) and the AI model relay.

## Overall structure

```mermaid
flowchart LR
    subgraph PC["User PC — SyncETA desktop app (Electron)"]
        UI["UI<br/>Quasar · Vue 3"]
        MAIN["Main process<br/>Recording · Runs · Inspection"]
        PMCP["Playwright MCP server<br/>127.0.0.1 · for AI generation"]
        AQA["External agent MCP server<br/>127.0.0.1:19473/mcp"]
        BR["Playwright browsers<br/>Chromium · Chrome · Edge · Firefox · WebKit"]
        UI <-->|IPC| MAIN
        MAIN --> PMCP --> BR
        MAIN --> BR
        AQA --> MAIN
    end
    AGENT["Coding agent<br/>same PC"] -->|"Bearer connection key"| AQA
    BR --> SITE["Website under test"]

    subgraph SRV["SyncETA server"]
        API["Backend API<br/>NestJS"]
        WK["Worker<br/>Scheduled runs · headless"]
        DB[("PostgreSQL")]
        RD[("Redis<br/>Queue · Cache · Notifications")]
        FS[("File storage<br/>Screenshots · Video")]
    end
    MAIN -->|"HTTPS API · tus upload"| API
    UI <-->|"Socket.IO notifications"| API
    API --> DB
    API --> RD
    API --> FS
    WK --> RD
    WK --> DB
    API -->|"Model relay"| LLM["AI models<br/>Shared · Project-only"]
```

## Desktop app (Electron)

| Component | Role |
| :--- | :--- |
| Renderer (Quasar · Vue 3) | All screens. UI in Korean, English, Japanese, and Chinese. The chatbot and the live run view can be split into separate windows. |
| Main process | Handles recording, scenario/collection/story runs, uploading run results, and in-app updates (electron-updater). |
| Page inspection worker | Runs broken link and design defect inspection in a separate utility process so UI work doesn't slow down. |
| Playwright MCP server | A local server bundled with the app (based on `@playwright/mcp`). Used when the AI model operates the browser through MCP tools during AI scenario generation. Listens only on `127.0.0.1`. |
| External agent MCP server | A local server you turn on in **Project Settings > External agents**. At `http://127.0.0.1:19473/mcp`, it accepts only requests from the same PC that carry a Bearer connection key. |
| Runtime | Node.js and Playwright browsers. Included in the Windows installer; downloaded on first launch on macOS. |

Browsers are driven by Playwright. You choose the run browser from Chromium, Chrome, Edge, Firefox, and Safari (WebKit). Because recording, runs, and inspection all happen in the browser on the user's PC, you can also test intranet, VPN, and development server addresses that open from that PC. However, during AI generation the browser blocks requests to private network addresses other than the starting URL (see [Security and on-premises](./enterprise-security#site-access-scope)).

## Server

| Component | Role |
| :--- | :--- |
| Backend API (NestJS) | Handles login and tokens, projects, members, and role permissions, scenarios, records, and versions, run history, bug tickets, comments, and notifications, the chatbot, the AI model relay, and sending email. |
| Worker | A process running the same codebase in the worker role. It takes scheduled jobs from the Redis queue (BullMQ) and runs them in a headless browser. |
| PostgreSQL | Stores all business data, including projects, scenarios, run history, and tickets (TypeORM). |
| Redis | Used for the scheduled job queue, caching, failed login counts and refresh tokens, and relaying notifications from worker to API (pub/sub). |
| File storage | Keeps screenshots, run videos, and attachments in the server's upload folder. The desktop app uploads using resumable uploads (tus). |
| HTML validation server | The validation server (nu-validator) used by the **HTML Standard/Validation Check** run option. Web accessibility checks are performed by injecting axe-core into the page. |

Real-time notifications in the UI (mentions, schedule results, and so on) are delivered over Socket.IO. Notifications raised in the worker go through Redis, and the API server sends them to the relevant user.

## Where each task runs

| Task | Runs on | Flow |
| :--- | :--- | :--- |
| AI scenario generation (sentence, document, recommendation) | User PC | AI model (via server relay) → local Playwright MCP server → browser. Performed actions are saved as records. |
| Recording yourself | User PC | Saves the order of what the user clicked in the browser as records. |
| Scenario, collection, and story runs | User PC | Replays saved records with Playwright. Self-healing kicks in only when an element can't be found. |
| Page inspection | User PC | Inspects links and display state in the inspection worker process. |
| Scheduled runs | Server worker | Runs in a headless browser and records results in run history and notifications (email, Slack webhook). |
| External agent requests | User PC | Coding agent → external agent MCP server → the app's generation and run flow. Results are kept as scenarios and run history. |
| Storing results | Server | Run history is saved through the API; screenshots and video through tus upload. |

::: info Scheduler reach
Because the scheduler runs on the server worker, it can only run scheduled tests against **addresses the server can reach**. For sites that only open on the intranet, run them manually from a PC, or consider an installed deployment that puts the server inside your network.
:::

## AI model connections

- Models are chosen **per project**. The model and creativity under **Project Settings > Test settings > AI settings** are used for that project's generation, verification, and review, and apply the same way to every member.
- **Shared models** are models a system administrator has registered on the server; projects can only select them.
- **Project LLM connections** are OpenAI-compatible models the project owner registers with an `Endpoint`, `Model name`, and `API key`. You can register an in-house model server or a `localhost` address, and it is visible only in that project.
- The desktop app doesn't call model providers directly; it goes through the **server's model relay**. The server decrypts the stored key and sends the request to the provider, and the user's login token is never passed to the provider.
- When generating with a dataset attached, actual dataset values are replaced with variable names in model requests.

For security details, see [Security and on-premises](./enterprise-security).

## Deployment

| Item | Details |
| :--- | :--- |
| Desktop app | Windows NSIS installer (x64, ARM64), macOS DMG (Apple Silicon, Intel, Apple-notarized). New versions are updated from inside the app. |
| Server | The backend and worker are built as container images and run on Docker Compose or Kubernetes. The backend and worker can be scaled separately, and the upload folder lives on a shared volume. |
| Server address | The server address the desktop app connects to is included in the app build. |

An installed deployment that places the same components (backend, worker, PostgreSQL, Redis, file storage) on your own infrastructure is arranged during adoption discussions. Considerations for running on an internal network are covered in [Security and on-premises](./enterprise-security).

## Related documents

- [Quickstart](./quickstart) — Installation and first run
- [Self-healing](./self-healing-and-vision) — How elements are found again during a run
- [MCP integration](./mcp-and-cicd) — Tools and settings for the external agent MCP server
- [Scheduler](./scheduler) — Setting up scheduled runs
