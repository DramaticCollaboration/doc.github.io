---
title: "SyncETA glossary"
description: "Defines the terms that appear on SyncETA screens: scenario, record, validation, collection, story, dataset, comparison samples, needs confirmation, Backlog/Still present/Resolved/Closed, Check now, ticket exclusions, external agents, case ID, versions, test review, self-healing, and more."
head:
  - - meta
    - name: keywords
      content: SyncETA terms, scenario, record, validation script, collection, story, dataset, comparison samples, needs confirmation, bug kanban, Check now, Not a bug, ticket exclusions, external agents, case ID, version history, test review, self-healing
  - - meta
    - property: og:title
      content: "SyncETA glossary | Empasy"
  - - meta
    - property: og:description
      content: "A glossary of SyncETA screen terms, written exactly as they appear in the app."
sort: 1200
---

# SyncETA glossary

This glossary lists the terms that appear on SyncETA screens, written exactly as they appear in the app. Button names are shown in `[ ]`.

## Test assets

| Term | Description |
| :--- | :--- |
| Project | The largest unit for organizing tests. Each project has its own scenarios, collections, stories, members, roles, and AI settings. |
| Project Key | The name placed in front of bug ticket numbers (for example, `PROJ-101`). 2–10 uppercase English letters. |
| Scenario | The unit that holds one test case. It runs in a single browser and contains multiple records. |
| Record | One step in a scenario. It records a browser action such as a click, input, scroll, or navigation, or something to check. View records from **More Options → View Records** in the scenario list. |
| Scenario Save Folder | A folder for organizing scenarios. Pick one in the **Folder** tab on the left of the scenario screen to see only the scenarios in that folder. |
| Validation | A record that checks whether a step's result matches what's expected. When a validation doesn't match in a run result, it's counted as a **Validation Failure**. |
| AI Validation | A way to write validation conditions in natural language. At run time, they're turned into code that checks the page structure (DOM). |
| Validation Script | Validation logic that you insert into scenarios like a record and reuse. Written as AI, JavaScript, DOM conditions, and so on. |
| Collection | Groups multiple scenarios and runs each scenario in **its own browser**. You can choose serial or parallel. |
| Story | A flow that runs multiple scenarios in sequence in **one browser**. Used for integration tests across features. |
| Dataset | A table of test input values. When you attach a dataset to a run, the input values are swapped in row by row. Actual values aren't sent in AI requests; they're replaced with variable names. |
| Version / Version history | Regenerating, restoring, or editing steps by hand creates a new version. Changing only the title or description keeps the same version. Run records keep the version that ran at the time, and a **Restore** is also kept as a new version, so no records are erased. |
| Case ID (Test case ID) | The test case ID set by an external agent. A new request with the same ID reuses that scenario instead of creating a new one. Shown as a badge on the scenario. |
| Recycle Bin | Where deleted scenarios, collections, stories, validation scripts, and datasets go. You can restore them from here; permanently deleted items can't be recovered. |

## Scenario generation

| Term | Description |
| :--- | :--- |
| What would you like to do? | The dialog that opens when you click **[Create Scenario]**. Choose a generation method from the **Regression Test** and **Defect Detection** groups. |
| Describe the test you want | Write the test you want in sentences, and the AI tries it out and turns it into a scenario. |
| Get test recommendations | Enter just a site address, and the AI looks around the site and recommends things to test. |
| Create from a test case document | Turns test cases organized in an Excel or QA sheet (.xlsx, .xls, .csv) into scenarios. |
| Build it by clicking yourself | Opens a browser, and the clicks and input you make become the scenario in that order. |
| Find broken links and design defects | Creates a scenario that opens a page, follows its links, and looks for broken links and broken layouts. |
| Start URL | The page where the test starts. Deep links work too. |
| Comparison samples | Other pages that use the same template, registered under **Support URLs (verification samples)**. During generation, the same checks run on the samples before anything is judged a bug, to tell site conventions apart from real bugs. Actions on the samples aren't saved as records. |
| Samples for other pages | Comparison samples registered separately for pages that differ from the start URL, such as login or admin pages. |
| Target URLs | Addresses of other pages that use the same template. Pick them from the list when running; if you enter several URLs, they run in order and history is saved per URL. Only one scenario is kept. |
| Variation points | Items rechecked on the target screen when the scenario runs. Actions taken during this check aren't recorded in the scenario. |
| Custom Prompt | Site-specific extra information (domain knowledge and exception rules) passed to the generation AI. It goes through a server security check when saved. |
| Site Auth Management | The screen where you register test login accounts for the AI to use when logging in. |
| [Continue] | Resumes a generation that stopped. |
| Smoke Test After Generation | Automatically runs the generated scenario once to check it. |

## Runs and results

| Term | Description |
| :--- | :--- |
| Run History | Past run records for scenarios, collections, and stories. The values shown are a snapshot from when the run finished, so they may differ from the current settings. |
| Priority (scenario) | A scenario's priority, from P0 to P4. The lower the number, the higher the priority. |
| Headless Browser | An option that runs the browser in the background without a window. |
| Validation Failure | The step ran, but the validation didn't match what was expected. |
| Run Failure | A step such as a click or input couldn't be performed at all. |
| URL Mismatch | The current URL doesn't match the URL at recording time. |
| Unable to Check | A step that couldn't be checked in this run because an earlier step failed or the URL didn't match. Not counted as a failure. |
| User Aborted | The user stopped the run. Not counted in the dashboard's success or failure totals. |
| Test Review | A review in which the AI summarizes failure causes and improvement directions based on the run log. Created automatically when **Create Test Review After Run** is on, which is the project default. |
| Self-healing | When an element can't be found at its saved location, SyncETA narrows down candidates on the page and finds the right element again. The AI picks from the candidates only when there's no clear candidate, and the healing result is saved only when the following validation passes. |

## Page inspection and bug kanban

| Term | Description |
| :--- | :--- |
| Page Inspection | An inspection step you insert into a scenario. It comes in three types: **Link inspection**, **Display inspection**, and **Your own checks** (the AI checks the page against the sentences you write). |
| Areas to skip | Address patterns and elements that design inspection, link inspection, and path exploration don't check. |
| Needs confirmation | A finding that hasn't been confirmed as a site bug. Confirm it as a bug or close it as normal from the result card or the ticket. |
| Bug Kanban | A board for managing found bugs as tickets. View it by status, assignee, priority, bug type, URL, or scenario. |
| Backlog | Found but not yet checked. It needs confirming whether it's a real bug. |
| Still present | Confirmed as a real bug. |
| Resolved | Confirmed as fixed, or marked as resolved. |
| Closed | Not a bug, or decided not to follow up on. |
| [It is a real bug] | Moves the ticket to Still present and starts tracking it. |
| [Not a bug] | Moves the ticket to Closed so the same problem isn't raised again. |
| [Check now] | Checks the site again to see whether the bug is still there. |
| [Watch this bug] | Adds a defect found by an inspection to the bug kanban as a ticket. |
| Priority (bug ticket) | A bug ticket's priority, from P0 to P4. |
| Activity log | A per-ticket record of who confirmed it, changed its status or fields, or ran a check, and when. |
| Ticket exclusions | A tab name in project settings. If you register **Accepted behavior**, problems found by inspections don't create new tickets, and the finding and the reason for the exclusion are kept in the result (**Excluded findings**). |

## Integration and operations

| Term | Description |
| :--- | :--- |
| External agents | The setting that lets external coding agents request tests from SyncETA on this PC and get the results back. Applies only to the current project. |
| Connection key | The Bearer key used by an external agent. Each key is issued with a key name, and deleting a key disconnects the tools using it immediately. |
| Web addresses to test | The list of web addresses (origins) that external agent requests are allowed to open. |
| External tests | The history of tests requested by external agents. Can be opened only on the PC that ran the test. |
| Verification sources | A window that shows the request ID, case ID, and expected results from an external agent's request, along with the linked validation steps. |
| MCP | Model Context Protocol. The standard way coding agents call tools; SyncETA accepts it at `127.0.0.1:19473/mcp` on this PC. |
| Chatbot | The project assistant you open from the top of the screen. It handles failure diagnosis, summaries, and tasks such as creating scenarios and schedules, within the user's role permissions. |
| Scheduler | Runs scenarios, collections, and stories automatically on a set schedule. |
| Role Management | The screen for creating project roles and granting per-menu action permissions. Permissions are also checked on the server. |
| Project owner | The person who created the project. Only the owner can invite members, change roles, and set up project LLM connections. |
| AI settings | The model and creativity used for scenario generation, validation, and review in the project. They apply the same way to every member. |
| Token Usage History | A record of tokens used and estimated costs for each AI task. With **Cost Alerts**, you're notified when the amount you set is reached. |
| Page Guide | Use the light bulb icon at the top to replay the guided tour for the current screen. |
