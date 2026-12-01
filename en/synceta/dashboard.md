---
title: "Project dashboard"
description: "Covers the SyncETA project dashboard: filters, summary cards, the execution result distribution, success rate trend, failure reason ratio, and bug status charts, the test results table, SSL certificate status, and PDF report generation."
head:
  - - meta
    - name: keywords
      content: SyncETA, project dashboard, test success rate, failure reasons, bug status, test results, unable to check, SSL certificate, PDF report
  - - meta
    - property: og:title
      content: "Project dashboard | SyncETA"
  - - meta
    - property: og:description
      content: "See run status, success rate trends, failure reasons, bug status, and SSL certificate status on one screen, and create a period report as a PDF."
sort: 800
---

# Project dashboard

The **Project Dashboard** is the first screen you see when you open a project (at the top of the sidebar). It shows test run status, the success rate trend, failure reasons, bug status, and SSL certificate status on one screen, and you can turn the same content into a period report PDF.

![Project dashboard](../../ko/synceta/image/screens/dashboard.png)

| No. | Description |
| :-: | :--- |
| 1 | **Filters** — summary chips for run type and period, and **[Expand]** |
| 2 | Summary cards — Test Runs, Successful Tests, Failed Tests, Active Schedules, Active Scenarios, Watched Bugs |
| 3 | **Generate Report** — creates a period report PDF. |
| 4 | **Execution result distribution** — **Per Run** / **Daily**, success, failure, and user abort |
| 5 | **Success Rate Trend** — daily success rate and the period average |
| 6 | **Failure Reason Ratio** — Run Failure, Validation Failure, URL Mismatch |
| 7 | **Bug Status · By status** — Backlog, Still present, Resolved, Closed |

The top right of the screen shows **Members**, **Last updated** (when the project information was last changed), and your **Role**.

## Filters

**Filters** start collapsed, with the current conditions shown as summary chips. Click [Expand] to change the conditions.

| Item | Options | Default |
| :--- | :--- | :--- |
| **Run Type** | All / Schedule / Manual / Smoke Test (Schedule means "Batch" runs in run history) | All |
| **Query Period** | Today / 1 Week / 1 Month / Custom (start date to end date) | 1 Month |

![Expanded filters](../../ko/synceta/image/screens/dashboard-filter.png)

| No. | Description |
| :-: | :--- |
| 1 | Expanded **Filters** — **Run Type** (All / Schedule / Manual / Smoke Test) and **Query Period** (Today / 1 Week / 1 Month / Custom). Click **[Collapse]** to fold them again. |

The filters apply to the test count, successes, and failures in the summary cards, the execution result distribution, the success rate trend, the failure reason ratio, the test results table, and the report. Bug status and **Bugs to look at first** are based on the tickets open right now, regardless of the period.

## Summary cards

| Card | What it shows | Click to open |
| :--- | :--- | :--- |
| **Test Runs** | Total number of test runs in the period | Run history |
| **Successful Tests** | Number of successes and the success rate | Run history (successes only) |
| **Failed Tests** | Number of failures and the failure rate | Run history (failures only) |
| **Active Schedules** | Number of schedules that are turned on | [Scheduler](./scheduler) |
| **Active Scenarios** | Number of registered scenarios | Scenarios |
| **Watched Bugs** | Number of tickets collected on the bug kanban, plus the resolved and closed counts | [Bug Kanban](./bug-board) |
| **Generate Report** | — | Creates a period report PDF ([below](#generate-report-pdf)) |

::: info How the success rate is calculated
The success rate is successes ÷ (successes + failures). Runs stopped by a user are neither successes nor failures, so they're left out.
:::

## Execution result distribution

Shows the recent run status and success rate for the whole project as a grid of cells. Choose the view at the top right.

- **Per Run**: Each cell is one run. Success, failure, and user abort are shown in different colors. When there are many runs, the label reads "latest n runs."
- **Daily**: Each cell is one day. Days with both successes and failures are shown as **Mixed**.

Click a cell to open the details of that run.

## Analysis charts

- **Success Rate Trend**: A line showing the daily success rate in the period, with the period **Average** shown next to the title.
- **Failure Reason Ratio**: A donut chart that splits the steps that failed in the period into **Run Failure** (failures of action steps such as clicks and input), **Validation Failure** (failures of validation steps), and **URL Mismatch**. The center shows the total **Failures**. Steps that couldn't be checked are usually the result of an earlier failure, so they aren't counted as a reason.
- **Bug Status · By status**: A donut chart that splits the bug kanban tickets into **Backlog / Still present / Resolved / Closed**. If no bugs have been collected, a notice appears instead.

## Test results table

![Test results table](../../ko/synceta/image/screens/dashboard-results.png)

| No. | Description |
| :-: | :--- |
| 1 | **Test results** and the total count |
| 2 | Scenario row — Total Runs, Validation Failures, Run Failures, Unable to Check, Step pass rate |
| 3 | Expanded run list — result, run time, run type, browser, and URL. Click a run to go to its run details. |

Results for each scenario run in the period.

| Column | Description |
| :--- | :--- |
| **Scenario Title** | If any run failed, an "n failed" label is added. |
| **Total Runs** | Number of runs in the period |
| **Validation Failures** | Number of validation steps that failed |
| **Run Failures** | Number of action steps (clicks, input, and so on) that failed |
| **Unable to Check** | Number of steps that couldn't be checked in this run because an earlier step failed or the URL didn't match. These aren't counted as failures. |
| **Step pass rate** | The share of judged steps that passed (skipped steps excluded, decimals truncated). A single failure keeps it below 100%. |
| **Details** | Expands to list the runs (success / failure / user abort per run, plus the number of steps that couldn't be checked). Click a run to go to its run details. |

## Bugs to look at first

Shows up to 8 open bug tickets to look at first, sorted by **overdue → priority → longest since last checked**.

- The header summarizes **Overdue n**, **Not rechecked n**, and **Unassigned n**.
- Each row shows the ticket number, priority, and due date, with **Unassigned** and **Not rechecked** labels where they apply.
- Click a row to open the ticket details over the dashboard. Click **[Open bug kanban]** (②) to go to the full board.

![Bugs to look at first and certificate status](../../ko/synceta/image/screens/dashboard-bugs-ssl.png)

| No. | Description |
| :-: | :--- |
| 1 | **Bugs to look at first** — overdue → priority → longest since last checked, up to 8 |
| 2 | **[Open bug kanban]** |
| 3 | **Certificate Status** — domain, issuer, expiry date, and days remaining |

## SSL certificate status

**Certificate Status** (③) shows the certificate state of `https` domains among the project scenarios' start URLs, visited addresses, and target URLs. The server checks them once a day. Certificates with problems are listed first, followed by those closest to expiring.

- Each row shows the domain, issuer and key algorithm, **Expiry Date**, and **Remaining** time (n days).
- The color changes to caution at 50 days or less and to danger at 30 days or less.
- Problem states are shown as **Expired**, **Name mismatch**, **Untrusted**, or **Unreachable** instead of the remaining days.

## Generate report (PDF)

Click **Generate Report** in the summary cards to create a period report as a PDF based on the current filters (query period and run type). You're asked where to save it.

| Section | Contents |
| :--- | :--- |
| Summary | Runs, success rate, failed runs, scenarios run, new bugs, and resolved bugs, compared with the previous period of the same length. |
| Run Trend | How runs went over the period |
| Results by Scenario | Status, number of runs, success rate, and last run for each scenario |
| Failure Analysis | Failed scenarios, the steps that failed, and why |
| Bugs | Newly registered bugs, resolved bugs, and bugs still open |
| Schedules | Runs and failures per schedule |
| SSL Certificates | Certificate status per domain |
| Scenarios Not Run | Scenarios that weren't run even once in the period |
| Appendix. Run History | List of runs |

Sections with no content are left out. Bugs and certificates don't use the run type filter and reflect the time the report was created. You can also ask the [chatbot](./assistant) for the same report, for example "Make last month's report."

::: tip Today's briefing
The summary you get the first time you open the project each day (schedule failures, newly failing scenarios, new bugs, and so on) comes from the chatbot, not the dashboard. See [Chatbot - Tell me first](./assistant#tell-me-first-and-today-s-briefing).
:::
