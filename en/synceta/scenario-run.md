---
title: "Running scenarios and reviewing results"
description: "Covers SyncETA scenario run options, checking progress during a run, the run result summary and next actions, final image comparison, test reviews, run history, reports, Apply to other URLs, scheduling regular runs, and version history."
head:
  - - meta
    - name: keywords
      content: SyncETA, scenario run, run options, run history, test review, final image comparison, report, apply to other URLs, scheduled runs, version history
  - - meta
    - property: og:title
      content: "Running scenarios and reviewing results | SyncETA"
  - - meta
    - property: og:description
      content: "How to run a scenario, review its results, review, and history, and move on to the next action."
sort: 400
---

# Running scenarios and reviewing results

The desktop app runs your scenarios by opening a browser on your PC. When a run finishes, the result summary, the reason for any failure, and what to do next are shown on the same screen, and every run is kept in run history as it was at the time of the run.

## Starting a run

| Where | How |
| :--- | :--- |
| Scenario details | Click **[Run]**. For page inspection scenarios, it's **[Start inspection]**. |
| Scenario list | Select several scenarios, click **[Run]**, and choose serial or parallel in **Run selected scenarios**. |
| Folder menu | Click **Run All**, then choose serial or parallel in **Run Entire Folder**. |

Only scenarios whose generation is complete can be run. A scenario whose generation was stopped partway runs only up to its saved steps, and its check (verification) steps may be missing.

## Run options

Clicking **[Run]** opens the **Run Scenario** dialog.

![Run options](../../ko/synceta/image/screens/run-options.png)

| Section | Item | Description |
| :--- | :--- | :--- |
| Run Data | Dataset | When you choose a dataset, the repeat count is fixed to the number of data rows, and one row of values is entered per iteration. See [Dataset](./dataset) |
| Run Data | Repeat Count, Serial/Parallel | Runs the same scenario several times. Parallel runs at the same time, so login sessions on the same site can collide and some runs may fail. |
| Run Data | Record Run Interval | The wait time (ms) between records. The initial default is 1000ms. |
| Target URLs | URL list | If left blank, the run starts from the scenario's starting URL. Enter several URLs and they run in order, with run history saved per URL. You can use [Add URL] and [Import Excel]. When you enter URLs, you're told in advance about steps that may break on those URLs before the run. |
| Page inspection | Link inspection, Display inspection, Your own checks | Attaches inspection steps to screens the scenario navigates to by URL. In **Choose per page**, you can turn them on or off for each screen; login and intermediate pages are off by default. The settings are saved in the scenario and kept for the next run, and inspection results don't change the run's pass/fail. See [Page inspection](./inspection) |
| Browser | Run Browser, Browser Size | Choose from Chromium, Edge, Firefox, Safari, Chrome and set width × height. The browser settings used at recording time are shown for reference. |
| Run Options | Headless Browser | Runs in the background without a browser window. On by default initially. |
| Run Options | Show live screen | Shows the browser screen in real time. |
| Run Options | Save Video / Save on Failure Only | Records the run as video. With "Save on Failure Only" on, only videos of failed runs are kept. Saving video automatically turns on Close Browser After Run. |
| Run Options | Close Browser After Run | Closes the browser when the test finishes. |
| Run Options | HTML Standard/Validation Check, Web Accessibility Check | Runs W3C validation, or checks accessibility every time the URL changes, and saves the results to run history. |
| Run Options | Create Test Review After Run | AI analyzes the run log and writes a test review automatically. On by default initially, and you can choose **On success / On failure** separately. |

If you check **Save preset for this scenario** and run, this scenario opens with the saved run settings instead of the project defaults from then on. If you uncheck it and run, the saved settings are reset.

## Checking progress during a run

- The **Running Scenario** panel in the header shows running and waiting scenarios, and you can **[Stop]** them there. In scenario details, use **Force Stop**.
- In the **Run Result** area of scenario details, the pre-run checks, the position of the currently running record, and per-step results accumulate in real time.

## Run result summary and next actions

When a run finishes, a **Summary of the last run** appears at the top of the details screen. It shows the verdict, the first step that failed (expected and actual values, or the reason for failure), the duration, the run environment, and a comparison with the previous run.

| Verdict | Meaning | Recommended next action |
| :--- | :--- | :--- |
| Success | Finished with no failed steps. | **[Schedule regular runs]**, **[Apply to other URLs]** |
| Failed | Some steps didn't match expectations. | Check the step with **[Open the failed record]** |
| Run Error | Some steps couldn't be run. | **[Fix the broken record]**, **[Rerun]**, **[Regenerate]** |
| User Aborted / The run did not reach the end | The user stopped it, or it ended without running the remaining steps. | **[Rerun]** |

Regardless of the verdict, you can open the run history details with **[Run details and report]** and check the AI test review with **[Generate Review]** or **[View Review]**. [Regenerate] isn't recommended for failures that differ from expectations, because the verification may be rebuilt around the bug and bury it.

### Compare final images

When both the screen from generation time and the screen from this run's result are available, **[Compare final images]** appears. In **Side by side** view, you can zoom and pan both screens together; in **Overlay** view, adjust the transparency to find what changed.

## Test review

A test review is AI's analysis of the run log, summarizing the test purpose, the result for each verification item, and follow-up actions. If "Create Test Review After Run" is on in the run options, it's created automatically after the run finishes, and you're notified when it's done. Generating a review incurs AI usage costs.

![Test review](../../ko/synceta/image/screens/test-review.png)

- The top shows counts of **Verified / Validation Mismatch / Not Verified**, and each item comes with its verification result, rationale, and log evidence.
- From **Follow-up Actions**, you can **[Rerun]**, or use **[Regenerate]** to build a new chat scenario based on the review's analysis (the existing scenario is kept).
- In the run history details, you can choose whether to **Include Generation Log** and then **[Generate Review]** or **[Re-analyze]**.

## Run history

Search all run records in **Monitoring > Run History** in the left menu. All data reflects the time of the run and may differ from the current scenario information.

![Run history list](../../ko/synceta/image/screens/run-history-list.png)

| Item | Contents |
| :--- | :--- |
| Tabs | Scenario / Tracking (runs that checked watched bugs) / Collection / Story |
| Search filters | Query period (today, one week, one month, custom), execution type (batch, manual, smoke test), run scope (scenario runs only / include collections and stories), scenario name, target URL |
| Columns | Run result (success, failed, user aborted), scenario name, run time, target URL, execution type, environment (browser, size), version, checks and records (whether HTML validity, web accessibility, video, and test review are present) |
| Bulk actions | Download Selected Reports, Generate Reviews for Selected, Delete Selected |

A "Portability issue" badge marks a run that seems to have failed not because of a site bug but because records are tied to the product or country used at generation time. Bug tickets aren't created for these runs.

### Run history details

![Run history details](../../ko/synceta/image/screens/run-history-detail.png)

- Top: **[View Scenario Details]**, **[Download Run Video]**, **[Generate Report]**, **[Rerun]** (runs again with the same settings as this run)
- Run result: Step statuses are tallied as passed, failed, error, and not executed, and **Result Filter** shows only the steps you want. For repeated runs, flip through the iterations. The run video and **Process Log** are shown too.
- Test review, comments, run log download

Expanding a step shows the following tabs. Only tabs with content are shown.

![Expanded step](../../ko/synceta/image/screens/run-step-detail.png)

| Tab | Contents |
| :--- | :--- |
| Summary | Verification result (expected and actual), URL check (comparing the recorded URL with the current URL), capture, auto-recovery result |
| Console Error / Notifications / Network | Console errors, browser notifications, and network requests that occurred in that step |
| HTML Validity / Web Accessibility Check | Results when the run was made with those options on |
| Priority | Changes the record's priority (high, medium, low). It's also applied to the original record but not to past history. |
| Templates | Selector candidates found by self-healing and their sources (see [Self-healing](./self-healing-and-vision)) |

### Generate report

Click **[Generate Report]**, then in **Choose Report Contents** pick what to include from Run Summary, Start & End Screens, Record Results, Screenshots, Process Log, Web Standards Check, AI Test Review, and Comments, and download it as PDF. You can also select several runs in the list and get them all at once with **Download Selected Reports**.

## Apply to other URLs

Apply a successful scenario to other pages that use the same template.

1. Click **[Apply to other URLs]** in the result summary.
2. Enter URLs one per line in **URLs to inspect**.
3. Click **[Create copies]**, and a separate copy of the scenario is created for each URL. Running a copy performs the same checks again against that page.

To try another URL just once without creating copies, use **Target URLs** in the run options.

## Scheduling regular runs

Clicking **[Schedule regular runs]** on a successful run opens the schedule registration screen with this scenario selected. For a scenario that is already registered, the button is disabled and the reason is shown. For run frequency and notification settings, see [Scheduler](./scheduler). Runs from a schedule are shown as "Batch" in run history.

## Version history

Each time you regenerate a scenario or edit steps by hand, the version goes up by one. Check it from the version chip in scenario details or **Version history** in the More Options menu.

- Each version shows its reason (First generation, Edited by hand, Request changed, Regenerated, same request, Regenerated in the app, and so on) and number of steps.
- Set **Compare with** to compare added, deleted, and changed steps between two versions.
- **[Restore]** returns to a previous version's steps. A restore is also kept as a new version, so no history is lost, and the scenario ID, folder, and run history stay the same. It requires edit permission, and you can't restore while generation is in progress.
- The **Version** column in the run history list and the details screen show which version (such as `v3`) each run used, fixed at that time. Runs from before version history existed are blank.
