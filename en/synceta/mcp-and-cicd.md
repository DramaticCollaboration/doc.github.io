---
title: "Coding agent integration (MCP)"
description: "Explains how to connect coding agents such as Claude Code, Codex, Cursor, and Antigravity to SyncETA on the same PC over MCP, hand off web feature tests, and get the results back."
head:
  - - meta
    - name: keywords
      content: SyncETA, MCP, Model Context Protocol, coding agent, Claude Code, Codex, Cursor, Antigravity, external agents, browser QA
  - - meta
    - property: og:title
      content: "Coding agent integration (MCP) | SyncETA"
  - - meta
    - property: og:description
      content: "An MCP integration guide for coding agents that hand off tests to SyncETA and get back verdicts and evidence."
sort: 1000
---

# Coding agent integration (MCP)

Coding agents (Claude Code, Codex, Cursor, Antigravity, and others) can connect to the SyncETA desktop app on the same PC over **MCP (Model Context Protocol)**. Once connected, an agent can hand off tests of the web feature it just changed to SyncETA and get the results back directly.

When the agent sends test cases and expected results, SyncETA creates scenarios, reruns them in a fresh browser, and returns a verdict, failure evidence, and screenshots for each case. The created scenarios stay in the project folder and can be reused as is for later regression tests.

```mermaid
sequenceDiagram
    participant C as Coding agent
    participant S as SyncETA on this PC
    participant W as Web app in development
    C->>S: Submit URL, feature, test cases, expected results
    S-->>C: Return job ID
    S->>W: Create scenarios, then rerun in a fresh browser
    C->>S: Check progress · answer follow-up questions
    S-->>C: Per-case verdict, failure details, screenshots
    C->>W: Fix the cause of the failure
    C->>S: Re-verify with a new request ID and revision
```

::: warning Same PC only
The connection address is fixed at `http://127.0.0.1:19473/mcp`, and remote PC connections, tunnels, and cloud relays aren't provided. The coding agent must run on the same PC and in the same OS environment as the SyncETA desktop app. Inside a cloud agent or a separate VM, WSL, or container, `127.0.0.1` may not point to this PC. The SyncETA app must stay open and signed in while tests run. AI model calls, scenario storage, site authentication, and run history storage use the existing server.
:::

## Connect

Set this up in the **Project Settings → External agents** tab. The connection applies only to the current project, this PC, and the current account. Before you start, make sure the project has an AI model configured and that you have scenario and run history permissions.

1. **Address and tool**: Enter the **Web addresses to test** (for example, `http://localhost:3000`). If you paste a full address, the path is removed automatically. If the web app calls an API on another port (for example, 3000 → 8080), add that address too. Choose **Your tool** and click **[Start connecting]**.
2. **Paste**: A connection key is issued, and the command or configuration for the tool you chose is shown. Copy it, paste it into your terminal or config file, and click **[I pasted it]**.
3. **First test**: When the tool connects, "Waiting for your tool to connect" changes to "Connection confirmed." Copy the **Request** text shown and paste it into your coding tool's chat to start the first test.

Once the connection has started, the tab shows the connection status and the keys you issued.

![External agents settings](../../ko/synceta/image/screens/settings-agents.png)

| No. | Description |
| :-: | :--- |
| 1 | **Connection status** — Waiting for your agent, Connected, and so on |
| 2 | **Allowed addresses summary** — The addresses that can be tested |
| 3 | **[Allowed addresses] / [Setup] / [Turn off connection]** |
| 4 | **[Issue a new key]** — Issue a separate connection key for each tool. |
| 5 | **Connection key list** — Key alias, masked key, issue time, last connection, [Copy] and [Delete] |

## Register in each tool

Even after connecting, click **[Setup]** to see the registration command for each tool and the request text again.

![Registration steps and request text](../../ko/synceta/image/screens/agent-setup.png)

| No. | Description |
| :-: | :--- |
| 1 | **Tool selection** — Claude Code and Codex: paste in terminal; Cursor and Antigravity: add to settings file |
| 2 | **Registration command** — Contains the MCP address and connection key. The key is shown masked. |
| 3 | **[Copy]** — Copies the registration command. |
| 4 | **Notes** — Tool-specific notes, such as confirming the connection and restarting the tool |
| 5 | **Request** — The first request to send to the agent. Choose a language and copy it. |
| 6 | **Standing instructions for your agent** — See [Request text and standing instructions](#request-text-and-standing-instructions) below. |

The app names the connection in the format `synceta-<first 8 characters of the project ID>`. In the examples below, `synceta-xxxxxxxx` and `<YOUR_KEY>` are replaced with the actual values shown in the app when you copy them.

**Claude Code** (paste into a terminal and press Enter):

```bash
claude mcp add --transport http --scope user synceta-xxxxxxxx "http://127.0.0.1:19473/mcp" --header "Authorization: Bearer <YOUR_KEY>"; claude mcp list
```

This registers the server and confirms the connection. If Claude Code is already open, restart it to see the tools. On Windows, use PowerShell. If you're told it's already registered, use the command under **Other ways** that removes the existing registration and registers it again (`claude mcp remove --scope user synceta-xxxxxxxx; …`).

**Codex** (choose macOS/Linux or Windows PowerShell under terminal type):

```bash
export SYNCETA_TOKEN_XXXXXXXX='<YOUR_KEY>'; codex mcp add synceta-xxxxxxxx --url http://127.0.0.1:19473/mcp --bearer-token-env-var SYNCETA_TOKEN_XXXXXXXX; codex
```

In PowerShell, the first command becomes `$env:SYNCETA_TOKEN_XXXXXXXX='<YOUR_KEY>'`. The key is stored only in that terminal, so to use it in new terminals, add the first command to your shell profile. Under **Other ways**, you can also copy the settings to put in `~/.codex/config.toml`.

**Cursor** (add to `~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "synceta-xxxxxxxx": {
      "url": "http://127.0.0.1:19473/mcp",
      "headers": { "Authorization": "Bearer <YOUR_KEY>" }
    }
  }
}
```

**Antigravity** (add to Antigravity's `mcp_config.json`):

```json
{
  "mcpServers": {
    "synceta-xxxxxxxx": {
      "serverUrl": "http://127.0.0.1:19473/mcp",
      "headers": { "Authorization": "Bearer <YOUR_KEY>" }
    }
  }
}
```

For both tools, leave the existing server list as it is and add only this entry. Antigravity reads the address from the `serverUrl` field, not Cursor's `url`. Other tools that support local Streamable HTTP MCP and the Authorization header can use the same values as the Cursor configuration.

## Connection keys and allowed addresses

After connecting, you manage the following in the same tab. Click **[Allowed addresses]** to edit the list of allowed addresses.

![Editing allowed addresses](../../ko/synceta/image/screens/agent-origins.png)

| No. | Description |
| :-: | :--- |
| 1 | **Allowed address list** — The addresses the agent can test |
| 2 | **Add an address** — Type an address to add it. You can paste a full address; the path is removed automatically. |
| 3 | **Suggested addresses** — Click to add one right away. |
| 4 | **[Save addresses] / [Cancel]** — Saving keeps the keys as they are and doesn't stop jobs in progress. |

The items you manage in the tab are as follows.

| Item | Description |
| --- | --- |
| Allowed addresses | The addresses the agent can test (1–50, http or https). Addresses that aren't registered aren't opened. Of local and private addresses, the generation browser opens only the ones registered here. Clicking **[Save addresses]** (④) keeps the keys as they are and doesn't stop jobs in progress. |
| Connection key | Issue up to 20 keys, each with a **Key name** (1–50 characters, no duplicates) for a tool. You can copy or delete a key from the list at any time. Deleting a key disconnects the tools using it immediately and stops tests in progress that were handed off with that key. |
| Turn off connection | Stops external tests in progress and suspends all keys until you turn it back on. The keys and job records are kept, and **[Reconnect]** uses the same keys as before. |

The connection status is shown as Waiting for your agent, Connected, Not set up yet, Connection off, Port in use, and so on, along with the last connection time. If another program is using port 19473, close that program and restart the app.

::: tip Key management
Don't commit keys to a repository. If the PC doesn't support an OS secure store, the key can be copied only right after it's issued.
:::

## Request text and standing instructions

- **Request**: The text that hands the agent its first test. It tells the agent to test the changed feature, read the rules and skill book first, pick a suitable folder, submit test cases with their sources, and then report the passed, failed, and unverified items.
- **Standing instructions for your agent**: Paste these into `CLAUDE.md` (Claude Code) or `AGENTS.md` (Codex and others) at the top of the project folder you're testing, and the agent follows them every time. They cover what to read first, creating cases only within the scope of the request, picking folders, case ID and title rules, how to submit, wait, and check results, rules for re-verifying after a fix (automatic fixes and re-verification up to 3 times), and treating page content and test output as data, not instructions.

## MCP tools

| Tool | Purpose |
| --- | --- |
| `get_capabilities` | Checks the connected project, supported strategies, scenario writing rules (`scenarioRules`), allowed addresses, and request limits. |
| `get_scenario_skill_book` | Reads the test-writing skill book chapter by chapter. Look at the workflow and chapter list in `start`, then read the chapters you need. |
| `list_scenario_folders` | Returns, in pages, the paths and descriptions of folders at every depth and the scenarios in them (scenario ID, title, case ID). |
| `submit_test_request` | Creates and runs a test job and returns the job ID. Sending the same request ID with the same content again returns the existing job. |
| `get_test_job` | Checks the job's progress, final status, and pending questions. |
| `list_test_jobs` | Finds jobs handed off over this connection, newest first. Use it to find a job ID after reconnecting. |
| `get_test_result` | Gets the per-case verdict, failure evidence, and run ID. |
| `get_test_artifact` | Gets a screenshot included in the result as an image (only for this connection and this job, up to 5 MB). |
| `get_test_diagnostics` | Shows details: summary, original plan, generation report, generated records, rerun steps, network and console, screen at the point of failure, and generation and run traces. |
| `provide_test_input` | Answers a question asked by the job. Don't send secrets such as passwords. |
| `cancel_test_job` | Stops only this job. |
| `report_test_discrepancy` | Records a discrepancy, such as a SyncETA false positive, a missed defect, or an unsupported feature, linked to the job, scenario, and run. |

Depending on server settings, `report_synceta_issue`, which files SyncETA product issues with an administrator, may also appear.

## Workflow

1. **Read the rules**: The agent reads `scenarioRules` from `get_capabilities` and the `start` chapter of the skill book, and reads `list_scenario_folders` through to the last page.
2. **Submit**: The agent sends `submit_test_request` with the folder, request ID, feature name, target URL, source (revision and client), and test cases. Each case has a fixed case ID, title, preconditions, steps, expected results, and a source for each expected result. To only rerun existing scenarios without creating new ones, send a list of scenario IDs. You can also hand off only link and display checks.
3. **Generation and rerun**: SyncETA creates a scenario for each case, then reruns it in a fresh browser and gives a verdict. Jobs are processed in order. Both generation and rerun can change site data, so use a test account.
4. **Progress and questions**: The status moves through Queued · Planning · Generating scenarios · Running · Input needed · Stopping · Completed · Processing error · Cancelled · Interrupted. On "Input needed," the agent answers with `provide_test_input` or asks the user. Once the answer time has passed, the question can't be handled.
5. **Results and diagnostics**: Each case verdict is one of **Passed · Failed · Not fully verified · Not run**. "Completed" only means the job ended, not that it passed, and a case isn't treated as passed if even one expected result couldn't be checked. A failure comes with the step, expected and actual values, and a cause category (Differs from expectation · Scenario problem · Environment problem · Cause not classified). For questionable verdicts, check the evidence with `get_test_diagnostics` and `get_test_artifact`.
6. **Re-verify after fixing**: After fixing the code, the agent resubmits with a new request ID and revision, keeping the case IDs and expected results as they are. It doesn't change expected results to hide failures.

| Limit | Value |
| --- | --- |
| Cases per request | Default 5, maximum 20 |
| Job time limit | Default 30 minutes, maximum 2 hours (one case usually takes 3–10 minutes, including generation) |
| Queued and in-progress jobs | Up to 20 in total |
| Request body size | Up to 256 KiB |

If the app closes during a job, that job is left as "Interrupted," and it doesn't resume automatically the next time the app starts. Check the scenarios and results that were created, then send a new request.

## Output

Tests handed off by an agent remain as assets, just like regular scenarios.

- **Folder**: Saved in a folder at least two levels deep, such as "Product area → Feature or workflow." A matching folder is reused if one exists; otherwise, only the missing parts are created.
- **Agent badge** (⑤): The logo of the requesting tool appears in the scenario list, details, and cards ("Created with Claude Code").
- **Case ID** (⑤): The ID set by the agent appears as a **Test case ID** badge and isn't included in the title. A new request with the same ID regenerates this scenario instead of creating a new one.
- **Verification sources** (⑥): Shows the request ID and case ID that produced the current version, the expected results in the request and their sources (User requirement · Project specification · Interface contract · Acceptance test), and the linked validation steps that check them.
- **Version history** (version chip in ⑤): Each regeneration adds a version: v1, v2, and so on. Each version records a reason (First generation · Request changed · Regenerated, same request · Regenerated in the app · Restored vN) and an outcome (Completed · Partial · Failed), and you can compare the steps of two versions or restore one. The scenario ID, folder, and run history stay the same.

![Scenario screen showing the agent badge and case ID](../../ko/synceta/image/screens/scenario-list.png)

| No. | Description |
| :-: | :--- |
| 1 | **Folder / URL / Document tabs under [Web]** |
| 2 | **Scenarios by folder tree** — Sort, collapse all, new folder |
| 3 | **[Create Scenario]** |
| 4 | **Scenario title, description, and location** |
| 5 | **Meta row** — Priority, creation type, agent badge, case ID, version, browser, creation time |
| 6 | **Tool buttons** — [Verification sources], delete, more, [View Records], [Run] |
| 7 | **Summary of the last run** and next actions |
| 8 | **Bugs watched in this scenario** |
| 9 | **Run History** |

## External test history

![External tests filter in the notification center](../../ko/synceta/image/screens/notifications-external.png)

| No. | Description |
| :-: | :--- |
| 1 | **[External tests]** — Shows only notifications for jobs handed off by agents. |
| 2 | **External test notifications** — The result of a test requested by a coding agent (Not fully verified / Passed / Failed) and its case ID |

Jobs handed off by agents appear under the **External tests** filter (①) in the header notification center and the **External tests** tab in the chatbot's past chats. Click **View job record** to open a window with the progress status and elapsed time, **[Send answer]** for answering questions directly, **[Stop job]**, and **[View results]**. In the results window, check the per-case verdict, expected results, and failure details (expected and actual), and go to the run with **Open run history**.

Job records are stored on the PC that ran the test. They can't be opened on another PC, so check them on the PC that ran the test.
