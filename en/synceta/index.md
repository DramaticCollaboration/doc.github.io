---
title: "SyncETA: AI Test Automation Solution · No-Code E2E Web QA Platform"
description: "SyncETA is a no-code AI test automation solution desktop app that builds E2E regression test scenarios from plain sentences, Excel test case documents, or browser recordings, with Playwright deterministic replay, Vision-LLM self-healing, broken link and design defect inspection, Bug Kanban rechecks, and MCP integration with coding agents."
head:
  - - meta
    - name: keywords
      content: test automation solution, AI test automation, no-code web test automation, E2E testing, web QA, regression testing, self-healing, Vision-LLM, broken link check, design defect check, Bug Kanban, Playwright, MCP, coding agent, SyncETA, Empasy
  - - meta
    - property: og:title
      content: "SyncETA: AI Test Automation Solution · No-Code E2E Web QA Platform"
  - - meta
    - property: og:description
      content: "Build no-code E2E regression scenarios from sentences, Excel documents, or recordings, then handle Playwright replay with Vision-LLM self-healing, broken link and design defect inspection, Bug Kanban [Check now] rechecks, and coding agent MCP integration in one app."
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/en/synceta/
sort: 10
---

# SyncETA: AI Test Automation Solution · No-Code E2E Web QA Platform

> **Evaluating SyncETA?** For a plain-language product overview, see the [SyncETA product page (empasy.io)](https://empasy.io/en/solutions/sync-eta.html){target="_blank" rel="noopener"}. Installers are on the [SyncETA download page](https://empasy.io/en/download_eta.html){target="_blank" rel="noopener"}, and the product brochure and proposal PDFs are in the [Proposals Library](/en/proposals/).

**SyncETA** is an **AI test automation solution** desktop app that lets you build no-code E2E regression tests for web services, run them repeatedly, and track bugs through to resolution. Write the test you want as a sentence, upload an Excel test case document, or click through the site in a browser yourself, and the flow is saved as a **scenario** made up of steps (records). Scenarios replay deterministically in a Playwright-based browser, recover from UI changes via DOM context and Vision-LLM **self-healing**, preserve per-step screenshots, video, and AI test reviews, and track site defects as tickets on the **Bug Kanban**.

::: tip Installation
SyncETA is a desktop app for Windows (x64, ARM64) and macOS (Apple Silicon, Intel). Download the installer from the [download page](https://empasy.io/en/download_eta.html){target="_blank" rel="noopener"}; later versions are updated from inside the app. The UI is available in Korean, English, Japanese, and Chinese. For everything from installation to your first run, see the [Quickstart](./quickstart).
:::

## Who it's for

| Audience | Main features used |
| :--- | :--- |
| Product planners, QA staff | Scenario generation from sentences and Excel test cases, reviewing run results, Bug Kanban |
| Developers | Local tests requested over MCP by coding agents (Claude Code, Codex, Cursor, Antigravity), failure diagnosis |
| Operations and quality managers | Scheduled runs with the scheduler, dashboards and period reports, member, role, and AI cost management |

## Key feature areas

### 1. AI scenario generation
In the **[Create Scenario]** dialog on the scenario screen, choose what you want to do. For regression testing, you can **Describe the test you want**, **Get test recommendations** (enter a site URL and AI explores it and suggests what to test), **Create from a test case document** (Excel, CSV), or **Build it by clicking yourself**. For defect detection, there is **Find broken links and design defects**. If you register other pages built on the same template as **comparison samples**, the same checks also run on the samples during generation, separating site conventions from real bugs. → [Scenario creation](./scenario-create)

### 2. Running and self-healing replay
Saved scenarios run in the browser of your choice (Chrome, Edge, Chromium, Firefox, Safari (WebKit)) with a repeat count, dataset, and target URLs. If an element can't be found at its saved location, SyncETA narrows down candidates on the page and scores them; only when no candidate is clear does AI pick the element that matches the intent, **from among those candidates**. The chosen element is confirmed again on the actual page before the run continues. → [Scenario run](./scenario-run), [Self-healing](./self-healing-and-vision)

### 3. Broken link and design defect inspection
Page inspection works as **inspection steps** inside a scenario. It runs 4 **Link inspection** checks (in-page anchors, external and download links, whether the landing page matches what was clicked, video playback) and 7 **Display inspection** checks (overlap, broken images, blank areas, overflow, duplicate content, raw values shown, unresponsive carousel buttons) across multiple screen sizes, and AI verifies **Your own checks** exactly as you wrote them. Ambiguous results are set aside as **Needs review**, and behavior you accept as normal is registered under **Ticket exclusions** so tickets aren't created for it again. → [Page inspection](./inspection)

### 4. Bug Kanban
Bugs that are found are managed in the columns **Backlog → Still present → Resolved → Closed**. Each ticket has a number (project key-number), assignee, priority (P0–P4), due date, comment mentions, and an activity log, and **[Check now]** reinspects the site to determine right away whether the bug remains. Pressing **[Not a bug]** moves the ticket to Closed and the same issue isn't filed again. → [Bug Kanban](./bug-board)

### 5. Coding agent MCP integration
Issue a connection key in **Project Settings > External agents**, and coding agents on the same PC can request tests through the local MCP server (`http://127.0.0.1:19473/mcp`) and receive per-case verdicts, screenshots, and diagnostics. Scenarios created from requests accumulate in a designated folder as regression assets, with case IDs and version history kept. → [MCP integration](./mcp-and-cicd)

### 6. Datasets, collections, stories, and the scheduler
A **Dataset** is a table of input values swapped in on each run. A **Collection** runs multiple scenarios, each in its own browser, while a **Story** runs multiple scenarios back to back in one browser. The **Scheduler** runs scenarios, collections, and stories on a set cycle and sends results by email or Slack webhook. → [Dataset](./dataset), [Collection](./collection), [Story](./story), [Scheduler](./scheduler)

### 7. Dashboard, reports, and chatbot
The **Project Dashboard** shows test counts, pass rate trends, failure cause breakdowns, bug status, and SSL certificate expiry dates, and produces period reports as PDF. The **Chatbot** at the top handles tasks such as failure diagnosis, period and bug summaries, and creating scenarios and schedules, within the user's role permissions. → [Dashboard](./dashboard), [Chatbot](./assistant)

### 8. Team, AI model, and cost management
Invite members by email and split menu and action permissions by role. Permissions are checked not only in the UI but also in the server API. For each project, choose the AI model used for generation, verification, and review, and you can register an in-house model server (OpenAI-compatible endpoint) for that project only. Token usage history shows estimated costs, and you can set cost alerts. → [Project](./project), [Security and on-premises](./enterprise-security)

![SyncETA scenario screen — folder tree, scenario details, run history](../../ko/synceta/image/screens/scenario-list.png)

| No. | Description |
| :-: | :--- |
| 1 | **Folder / URL / Document tabs under [Web]** |
| 2 | **Scenarios by folder tree** |
| 3 | **[Create Scenario]** |
| 4 | **Scenario title, description, and location** |
| 5 | **Meta row** — Priority, creation type, agent badge, case ID, version, browser, creation time |
| 6 | **Tool buttons** — [Verification sources], delete, more, [View Records], [Run] |
| 7 | **Summary of the last run** and next actions |
| 8 | **Bugs watched in this scenario** |
| 9 | **Run History** |

## The flow at a glance

```mermaid
flowchart LR
    A["Select project"] --> B["Create scenario<br/>Sentence · Document · Recording · Recommendation · Inspection"]
    B --> C["Run<br/>Self-healing when needed"]
    C --> D["Review results<br/>Per-step screenshots · Video · Test review"]
    D --> E["Bug Kanban<br/>Backlog → Still present"]
    E -->|"[Check now] after fix"| F["Resolved / Closed"]
    C -.-> G["Scheduled runs<br/>Dashboard · Reports"]
```

1. On the home screen, choose a project or create a new one.
2. On the scenario screen, use **[Create Scenario]** to pick a method and build a scenario.
3. Run the scenario and check the cause of any failure in the run results and the automatically generated **test review**.
4. Track site bugs on the Bug Kanban with an assignee and priority, and recheck them with **[Check now]** after they're fixed.
5. Group tests you want to repeat into collections or stories and register them with the scheduler.

![Project dashboard — summary cards, run result distribution, pass rate trend, failure causes, bug status](../../ko/synceta/image/screens/dashboard.png)

| No. | Description |
| :-: | :--- |
| 1 | **Filters** — Run type and period |
| 2 | **Summary cards** — Test runs, successful, failed, active schedules, active scenarios, watched bugs |
| 3 | **[Generate Report]** — Period report PDF |
| 4 | **Execution result distribution** — Per run / Daily |
| 5 | **Success rate trend** |
| 6 | **Failure reason ratio** — Run failure, validation failure, URL mismatch |
| 7 | **Bug status and ratio by status** |

## How it compares

| | Script frameworks (Selenium, Playwright code) | Code-generating AI assistants | SyncETA |
| :--- | :--- | :--- | :--- |
| Writing tests | Developers write selectors and assertion code by hand | A prompt produces a draft of test code that developers review and run | Request with a sentence or document and the steps AI actually performed in the browser are saved as a scenario; record and the order you clicked is saved |
| Handling UI changes | Fix selectors by hand | Ask again and fix the code | If the saved location fails, candidates are scored, AI chooses only from those candidates, and the choice is reconfirmed on the actual page |
| Reviewing results | Framework reports and traces | Depends on the code's runtime environment | Per-step screenshots and video, AI test review, Bug Kanban tickets |
| Site-wide defects | Requires separate tools or code | Requires a separate request | Broken link and design defect inspection steps, web accessibility checks |
| Skills needed | Coding | Coding and code review | No coding required; add validation scripts (JavaScript) when needed |

Script frameworks offer fine-grained control through code and are easy to put into CI. SyncETA runs on that same execution engine (Playwright) and moves scenario authoring, maintenance, and result management into a UI, so we recommend using it alongside developer-focused code tests.

## Contents

### Getting started
- [Architecture](./architecture) — Desktop app, server, browser runs, and AI model connections
- [Quickstart](./quickstart) — Installation, login, creating and running your first scenario
- [Account](./account) — Sign-up, login, profile
- [Project](./project) — Project creation and settings, members and roles

### Creating and running scenarios
- [Scenario creation](./scenario-create) — Creation methods, comparison samples, recording
- [Scenario run](./scenario-run) — Run options, results, test reviews, version history
- [Page inspection](./inspection) — Broken links, design defects, web accessibility
- [Bug Kanban](./bug-board) — Ticket management and [Check now] rechecks

### Test groups and resources
- [Collection](./collection) — Run multiple scenarios, each in its own browser
- [Story](./story) — Run multiple scenarios back to back in one browser
- [Dataset](./dataset) — Input value tables and data-driven runs
- [Scheduler](./scheduler) — Scheduled runs and notifications

### Monitoring and assistant
- [Dashboard](./dashboard) — Run status, bug status, period reports
- [Chatbot](./assistant) — Assistant for diagnosis, summaries, and running tasks

### Advanced features and operations
- [Self-healing](./self-healing-and-vision) — How elements are found again and verified
- [MCP integration](./mcp-and-cicd) — Connecting coding agents and the tool list
- [Security and on-premises](./enterprise-security) — Data paths, permissions, credential storage
- [Glossary](./glossary) — Terms that appear in the app

### Official Video Demos (YouTube)
- [SyncETA Global Explainer & Live Demo (1440p)](https://youtu.be/ce03VsADwQM){target="_blank" rel="noopener"} · [Real Android Device 15-Step Finance App Demo](https://youtu.be/OUdAWIhN960){target="_blank" rel="noopener"} · [Official Playlists](https://www.youtube.com/@empasy/playlists){target="_blank" rel="noopener"}

### Real-Device Mobile Testing (Android · iOS)
- [Mobile Testing Architecture](./mobile-testing-architecture) — Real Android & iOS Vision AI QA pipeline
- [Mobile Dual Engine](./mobile-dual-engine) — Native view hierarchy + Vision AI hybrid execution
- [Mobile Live Mirroring](./mobile-live-mirroring) — Real-device screen streaming & gesture recording
- [Device Farm Scheduler](./device-farm-scheduler) — Parallel regression scheduling across physical devices

### Related patents
- [Registered Patent No. 10-2979038 (Registered June 12, 2026) — AI natural-language test case automation based on web browser action recording](../patents/registered-web-action-recording)
- [Patent No. 21 — Mobile Gesture Recording & AI Natural-Language Test Case Automation](../patents/21-mobile-gesture-nlp)
