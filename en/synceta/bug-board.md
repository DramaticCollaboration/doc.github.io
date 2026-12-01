---
title: "Bug Kanban"
description: "How to collect bugs found during inspection, generation, and runs as tickets, manage them in four columns (Backlog, Still present, Resolved, Closed), and rerun scenarios to confirm they're fixed."
head:
  - - meta
    - name: keywords
      content: SyncETA, Bug Kanban, tracking ticket, backlog, Check now, bug recheck, assignee, priority, Excel download
  - - meta
    - property: og:title
      content: "Bug Kanban | SyncETA"
  - - meta
    - property: og:description
      content: "Guide to the Bug Kanban: track found bugs as tickets and confirm fixes by rerunning scenarios."
sort: 440
---

# Bug Kanban

The **Bug Kanban** is a screen that gathers the bugs being watched across all of a project's scenarios onto a single board. Open it from **Monitoring → Bug Kanban** in the left menu. Some screens call the same board the "Bug board".

Each bug is managed as one **tracking ticket**. A ticket isn't a separate scenario; it's a record linked to the **source scenario** that found the defect. Whether a bug is fixed is confirmed by running the source scenario again.

![Bug Kanban by status](../../ko/synceta/image/screens/bug-board.png)

| No. | Description |
| :-: | :--- |
| 1 | Total watched bugs (N) and the count in each column |
| 2 | View switch — By status / By assignee / By priority / By bug type / By URL / By scenario |
| 3 | Filter chips — Assigned to me / Unassigned / Overdue / Not rechecked / P0·P1 |
| 4 | Search — ticket number, title, URL, scenario |
| 5 | **[Download]** (Excel) and **[Refresh]** |
| 6 | The four columns — Backlog / Still present / Resolved / Closed |
| 7 | Ticket card |
| 8 | Sort — **Board order** by default |

## How tickets are created

| Route | When | Starting column |
| --- | --- | --- |
| Auto-filed during generation | A bug on the target site is found while a scenario is being created | Backlog |
| Auto-filed during a run | A new defect is found in a scenario run (for example, a [Find broken links and design defects](./inspection) inspection) | Backlog |
| Added manually | **[Watch this bug]**, **[Watch all N bugs]**, or **[Promote to bug ticket]** is clicked on a result screen | Still present |

Auto-filed tickets are what a machine saw, so they gather in the Backlog until a person classifies them. The first line of the ticket's activity log also differs by route, such as "Found while running the scenario and filed to the backlog" or "OOO started watching".

Even if the same bug comes up many times, there is only one ticket.

- When the same defect is found again, no new ticket is created; only the existing ticket's photos are replaced with the latest capture.
- For defects that appear on many pages, such as headers and footers, the list of found pages accumulates on one ticket. The card shows "+N more pages".
- Tickets marked with **[Not a bug]** are kept rather than deleted, so later runs don't file the same defect again.

## The four columns

| Column | Meaning |
| --- | --- |
| Backlog | Just found — needs confirmation that it's a real bug. |
| Still present | Confirmed as a real bug |
| Resolved | Confirmed fixed or marked as resolved |
| Closed | Not a bug, or no longer being watched |

Which column a ticket lands in is decided by the following rules. The bug status on the dashboard and the ticket count badges in the folder tree use the same rules.

1. **A person's verdict takes precedence over run results.** Marked as resolved goes to Resolved; closed or closed as unresolved goes to Closed; moved back to Still present goes to Still present; moved back to Backlog goes to Backlog.
2. Without a person's verdict, run results decide. If the last check run confirms the fix, the ticket goes to Resolved.
3. Auto-filed tickets stay in the Backlog until a person classifies them. Clicking **[It is a real bug]**, dragging the ticket to another column, or setting an assignee, priority, date, or status counts as classified and moves it out of the Backlog.
4. All other tickets go to Still present.

There are also set cases where a verdict mark is cleared. A "Still present" mark set by a person is replaced by the result once the next check run reaches a verdict. A move back to Backlog is cleared only when the fix is confirmed, moving the ticket to Resolved; if the bug is still there, it stays in the Backlog.

::: tip Still present limit
When the Still present column exceeds 10 tickets, its count is highlighted in red. This doesn't block moves; it's a signal to start by narrowing down the bugs to look at first.
:::

## Ticket information

Click a card to open the ticket details. On the left are **When it was found** (②, reason, photos, how to find it), **Why it is not a bug**, the **Activity log** (③), and **Comments** (⑧); on the right are what to do now (④) and **Ticket details** (⑤⑥⑦).

![Ticket details](../../ko/synceta/image/screens/bug-ticket-detail.png)

| No. | Description |
| :-: | :--- |
| 1 | Status banner — current verdict (for example, not fixed yet), last checked, created time, and check count |
| 2 | **When it was found** — severity, bug type, description, how to find it, photos of where it was clicked and the screen it landed on, and the found URL |
| 3 | **Activity log** |
| 4 | Check whether it's fixed with **[Check now]** · Is it a real bug? **[Real bug]** / **[Not a bug]** |
| 5 | Status — Backlog / Still present / Resolved / Closed |
| 6 | Assignee, priority, due date, start date, completion date |
| 7 | Run history (check count) and source scenario |
| 8 | **Comments** — mention members with `@`. |

| Item | Description |
| --- | --- |
| Ticket number | In the form `project key-number` (for example, `PROJ-101`). The key is set in the project settings' Basic Information and is 2–10 uppercase English letters. Numbers are assigned when a ticket is filed and are never reused. If you change the key, the displayed number changes with it. |
| Status | Backlog / Still present / Resolved / Closed |
| Assignee | One project member. If empty, it's "Unassigned". |
| Priority | The same P0–P4 scale as scenarios. If empty, it's "Not set". |
| Due date · Start date · Completion date | Only dates are stored. The card shows the days left until the due date (D-N, Due today) or "Nd overdue". |

Cards also show the bug type, found page, last checked time, check count ("Checked Nx"), and days since filing ("Day N").

![Ticket card](../../ko/synceta/image/screens/bug-card.png)

| No. | Description |
| :-: | :--- |
| 1 | Ticket number and priority |
| 2 | Title, bug type chip, and due date mark |
| 3 | Source scenario, found URL, and assignee |
| 4 | Status message, days since filing ("Day N"), and last checked time |
| 5 | **[Check now]** — reruns the source scenario to check. |
| 6 | **[Not a bug]** / **[It is a real bug]** on Backlog cards |

## Views, sorting, filters, and search

Changing the **Board grouping** lets you split the same tickets into columns by a different criterion.

| View | Columns | Dragging a card to another column |
| --- | --- | --- |
| By status | Backlog · Still present · Resolved · Closed | Changes its status |
| By assignee | Per member · Unassigned | Changes its assignee |
| By priority | P0 to P4 · No priority | Changes its priority |
| By bug type | Broken link · Link goes to the wrong page · Layout issue · Found during verification · Accessibility · Your check · Other bugs | Only reorders within the column |
| By URL | Per found page | Only reorders within the column |
| By scenario | Per source scenario | Only reorders within the column |

![By assignee view](../../ko/synceta/image/screens/bug-board-assignee.png)

| No. | Description |
| :-: | :--- |
| 1 | **By assignee** view |
| 2 | A column for each assignee, including an **Unassigned** column |

- **Sort**: Board order · Due soonest · Priority · Least recently checked · Newest. When not sorted by board order, you can't drag to reorder within a column.
- **Filter chips**: Assigned to me · Unassigned · Overdue · Not rechecked · P0·P1. Turning on several leaves only tickets that match all of them. "Not rechecked" means tickets in Still present that have never had a check run.
- **Search**: Find by ticket number, title, URL, or scenario name.

## Classifying the Backlog

Backlog cards have only two buttons (card image ⑥), because the job in this column is judgment, not fixing.

- **[It is a real bug]**: Moves the ticket to Still present and starts tracking. This only changes the classification, not the verdict, so later run results are still applied automatically.
- **[Not a bug]**: Moves the ticket to Closed, and the same issue isn't filed again. For link and design defects, a window opens where you write the behavior to accept as normal and the scope, and what you save is registered in the project settings' **Ticket exclusions**. For details, see [Ticket exclusions](./inspection#ticket-exclusions-accepted-behavior).

To change your judgment, click **[Undo not-a-bug mark]** or **[Real bug]** (ticket details image ④) in the ticket details. From a card's ⋮ menu, you can choose **Mark as resolved**, **Close as unresolved**, **Watch again** (follows run result verdicts again), or **Stop watching** (deletes the ticket). To judge an already classified ticket again, drag it back to the Backlog column.

## Rechecking with [Check now]

**[Check now]** (card image ⑤, ticket details image ④) reruns the source scenario against the ticket's URL to check whether the bug is still there.

1. The source scenario runs against the page where the ticket was found. For tickets with a separately saved verification step from the run screen (Found during verification), that check step is appended to the end of the run and replayed.
2. Once the run is saved, other tickets of the same scenario that can be judged from that result are updated as well.
3. The card shows "Just checked — confirmed fixed" or "Just checked — the bug is still present", and the activity log records the check run and a **View run result** link.

A verdict is reached only with clear evidence.

- If the same defect is found again, it's "Still present".
- It's "fixed" only when that inspection checked the ticket's page all the way through and found no defect. Runs that checked only other pages don't produce a verdict.
- If the check step was skipped or cut off midway and couldn't confirm anything, the ticket status doesn't change. Runs stopped by the user aren't used as evidence either.
- If a person's verdict and the run result differ, the card says so. Check the site again or click [Check now] to reconcile them.

Even without clicking [Check now], when you run the source scenario or run it on a schedule with the scheduler, tickets are judged the same way when the run is saved, and new defects are filed to the Backlog.

## Activity log and comments

The **Activity log** records every change to the ticket in chronological order.

- Filing route (found during generation / found during a run / started watching)
- Confirmed as a real bug, marked as not a bug and withdrawn
- Marked as resolved, moved back to Still present or Backlog, closed
- Check run results (fixed / still present) and a link to that run
- Assignee, priority, and date changes (in the form "OOO changed the priority — P2 → P0")

In **Comments**, you can mention project members with `@`. Mentioned members are notified in the header's notification center and by email.

## Downloading as Excel

Click **[Download]** (board image ⑤) at the top to open the **Download tickets as Excel** window.

| Option | Description |
| --- | --- |
| View (column split) | Splits sheets by the criterion you choose: by status, by assignee, by priority, by bug type, or by URL. |
| Columns to include | Puts only tickets from the chosen columns (Backlog, Still present, and so on) in the file. |
| Filter · Sort | Applies the same filter chips and sorting as the board. |

The file includes columns for ticket number, title, column, check status, bug type, priority, assignee, due, start, and completion dates, source scenario, found page, problem link, detection reason, element location (selector), created time, last checked, check count, and screenshot. Screenshots are placed inside cells, combining "① where it was clicked → ② the screen it landed on" or "① location on screen → ② close-up" into one image with a red border drawn around the problem spot.

## Viewing from scenario details

Scenario details include a **Bugs watched in this scenario (N)** board. It's the same board as the Bug Kanban opened with only that scenario's tickets, so dragging, verdicts, [Check now], and ticket details work exactly the same. Ticket count badges appear in the folder tree and on scenario cards, and in the Bug Kanban's ticket details you can open the scenario with **Go to source scenario**.

![Bug board in scenario details](../../ko/synceta/image/screens/scenario-bugs.png)

| No. | Description |
| :-: | :--- |
| 1 | **Bugs watched in this scenario (N)** — the count in each column. Click to expand. |
| 2 | The bug board inside the scenario — view switch, filters, and cards |
