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

1. Clicking **[Run]** opens the **Run Scenario** dialog.
2. In **Run Data** (①), set the dataset, repeat count (serial/parallel), and record run interval.
3. To run somewhere other than the starting URL, enter it in **Target URLs** (②).
4. Turn on **Page Inspection** (③) if needed.

![Run options — Run Data, Target URLs, Page Inspection](../../ko/synceta/image/screens/run-options.png)

| No. | Description |
| :-: | :--- |
| 1 | **Run Data** — Dataset, repeat count with serial/parallel, record run interval |
| 2 | **Target URLs** — Add with **[Add URL]** or **[Import Excel]**. If left blank, the run starts from the starting URL; several URLs run in order, with history saved per URL. |
| 3 | **Page Inspection** — Turn on link inspection and display inspection. |

5. Check **Browser** (④) and **Run Options** (⑤).
6. To open with the same settings next time, check **Save preset for this scenario** (⑥), then click **[Run]** (⑦).

![Run options — Browser, Run Options, Run](../../ko/synceta/image/screens/run-options-2.png)

| No. | Description |
| :-: | :--- |
| 4 | **Browser** — Run browser and viewport size. The browser settings used at recording time are shown for reference. |
| 5 | **Run Options** — Headless browser, show live screen, save video, close browser after run, HTML standard/validation check, and more |
| 6 | **Save preset for this scenario** — Saves these run settings to the scenario. |
| 7 | **[Run]** — Starts the run. |

Each item is described below.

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

![Summary of the last run and next actions](../../ko/synceta/image/screens/run-summary.png)

| No. | Description |
| :-: | :--- |
| 1 | **Summary of the last run** — Success/failure, number passed, duration, result compared with the previous run, run environment |
| 2 | **[Run details and report]** — Opens the run history details. |
| 3 | **[Generate Review]** — Creates an AI test review. |
| 4 | **[Schedule regular runs]** — Opens the schedule registration screen. |
| 5 | **[Apply to other URLs]** — Creates copies for other pages with the same template. |
| 6 | **At generation / Run result** — Final-screen images from generation time and from this run. |
| 7 | **[Compare final images]** — Compares the two final images side by side or overlaid. |

| Verdict | Meaning | Recommended next action |
| :--- | :--- | :--- |
| Success | Finished with no failed steps. | **[Schedule regular runs]**, **[Apply to other URLs]** |
| Failed | Some steps didn't match expectations. | Check the step with **[Open the failed record]** |
| Run Error | Some steps couldn't be run. | **[Fix the broken record]**, **[Rerun]**, **[Regenerate]** |
| User Aborted / The run did not reach the end | The user stopped it, or it ended without running the remaining steps. | **[Rerun]** |

Regardless of the verdict, you can open the run history details with **[Run details and report]** (②) and check the AI test review with **[Generate Review]** (③) or **[View Review]**. [Regenerate] isn't recommended for failures that differ from expectations, because the verification may be rebuilt around the bug and bury it.

### Compare final images

When both the screen from generation time and the screen from this run's result are available, **[Compare final images]** appears. In **Side by side** view, you can zoom and pan both screens together; in **Overlay** view, adjust the transparency to find what changed.

1. Click **[Compare final images]** in the result summary.
2. In **[Side by side]** (①) view, compare the image at generation (③) with the run result image (④). With **Zoom and pan together** (②) on, both screens move together when you zoom with the wheel or drag to pan.

![Compare final images — Side by side](../../ko/synceta/image/screens/image-compare.png)

| No. | Description |
| :-: | :--- |
| 1 | **[Side by side] / [Overlay]** — Choose the comparison mode. |
| 2 | **Zoom and pan together** — When on, zooms and pans both screens together. |
| 3 | **At generation** — The final screen and time when the scenario was created. |
| 4 | **Run result** — The final screen and time of this run. |

3. In **[Overlay]** (①), move the transparency slider (②) between at generation ↔ run result to find what changed.

![Compare final images — Overlay](../../ko/synceta/image/screens/image-overlay.png)

| No. | Description |
| :-: | :--- |
| 1 | **[Overlay]** — Shows the two screens on top of each other. |
| 2 | **Transparency slider** — Adjusts the blend between at generation and run result. |

## Test review

A test review is AI's analysis of the run log, summarizing the test purpose, the result for each verification item, and follow-up actions. If "Create Test Review After Run" is on in the run options, it's created automatically after the run finishes, and you're notified when it's done. Generating a review incurs AI usage costs.

![Test review — verdict, summary, follow-up actions, verified items](../../ko/synceta/image/screens/test-review.png)

| No. | Description |
| :-: | :--- |
| 1 | **Include Generation Log, [Re-analyze]** — Choose whether to analyze the generation log too, and rebuild the review. |
| 2 | **Verdict and test purpose** — The Success / Partial Success / Failed verdict and what this test set out to check. |
| 3 | **Summary** — Summarizes the records run and what was checked, with a bar showing verification result counts. |
| 4 | **Follow-up Actions** — What to do next. If nothing is needed, it shows "No further action is needed." |
| 5 | **Verified Items** — The items verified as expected. Expand one to see its evidence. |

- The top (③) shows counts of **Verified / Validation Mismatch / Not Verified**, and each item comes with its verification result, rationale, and log evidence (⑤).
- From **Follow-up Actions** (④), you can **[Rerun]**, or use **[Regenerate]** to build a new chat scenario based on the review's analysis (the existing scenario is kept).
- In the run history details, you can choose whether to **Include Generation Log** and then **[Generate Review]** or **[Re-analyze]** (①).

## Run history

Search all run records in **Monitoring > Run History** in the left menu. All data reflects the time of the run and may differ from the current scenario information.

![Run history list](../../ko/synceta/image/screens/run-history-list.png)

| No. | Description |
| :-: | :--- |
| 1 | **Scenario / Tracking / Collection / Story** — Tabs by run type. Tracking holds runs that checked watched bugs. |
| 2 | **Query Period** — Today, 1 Week, 1 Month, Custom |
| 3 | **Execution Type** — All, Batch, Manual, Smoke Test. For run scope, choose **Scenario runs only** / **Include collections and stories**. |
| 4 | **Scenario name, target URL** — Search by name and target URL. Enter several target URLs with **[Add URL]** and **[Import Excel]**. |
| 5 | **Select all results** — Selects every run found. For selected runs you can Download Selected Reports, Generate Reviews for Selected, or Delete Selected. |
| 6 | **Selection, run result** — Checkbox and run result (success, failed, user aborted). |
| 7 | **Execution Type, Environment, Version, Checks & records** — Execution type, environment (browser, size), the version run, and checks and records (whether HTML validity, web accessibility, video, and test review are present). |

A "Portability issue" badge marks a run that seems to have failed not because of a site bug but because records are tied to the product or country used at generation time. Bug tickets aren't created for these runs.

### Run history details

![Run history details](../../ko/synceta/image/screens/run-history-detail.png)

| No. | Description |
| :-: | :--- |
| 1 | **Scenario name and run info** — Run time, run method, browser, priority, starting URL, as they were at the time of the run. |
| 2 | **Top buttons** — **[Generate Report]**, **[Rerun]**, and more |
| 3 | **Result summary and next actions** — **[Generate Review]**, **[Schedule regular runs]**, **[Apply to other URLs]**, and the run result image |
| 4 | **Run result** — Number passed and start–end time |
| 5 | **Step row** — Number, status, tab, step name, duration. Click to expand the step details. |
| 6 | **[Result Filter]** — Shows only steps with the statuses you want. |

- Top (②): **[View Scenario Details]**, **[Download Run Video]**, **[Generate Report]**, **[Rerun]** (runs again with the same settings as this run)
- Run result (④): Step statuses are tallied as passed, failed, error, and not executed, and **Result Filter** (⑥) shows only the steps you want. For repeated runs, flip through the iterations. The run video and **Process Log** are shown too.
- Test review, comments, run log download

Expanding a step row (⑤) shows the following tabs. Only tabs with content are shown.

![Expanded step — Summary tab, related logs, capture](../../ko/synceta/image/screens/run-step-detail.png)

| No. | Description |
| :-: | :--- |
| 1 | **Tabs** — Only tabs with content are shown, such as Summary, Network, Priority, and JSON. |
| 2 | **URL, tab** — The address and browser tab this step ran in. |
| 3 | **Related Logs** — Counts of console errors, notifications, and network requests |
| 4 | **Message** — The step's run message. |
| 5 | **Capture** — The step's screen. |
| 6 | **Test review** — Choose whether to **Include Generation Log** and click **[Generate Review]**. |
| 7 | **Comment** — Leave a comment and call in members with **Mention**. |

The contents of each tab:

| Tab | Contents |
| :--- | :--- |
| Summary | Verification result (expected and actual), URL check (comparing the recorded URL with the current URL), capture, auto-recovery result |
| Console Error / Notifications / Network | Console errors, browser notifications, and network requests that occurred in that step |
| HTML Validity / Web Accessibility Check | Results when the run was made with those options on |
| Priority | Changes the record's priority (high, medium, low). It's also applied to the original record but not to past history. |
| Templates | Selector candidates found by self-healing and their sources (see [Self-healing](./self-healing-and-vision)) |
| JSON | Shows this step's run record as JSON. |

### Generate report

Click **[Generate Report]**, then in **Choose Report Contents** pick what to include from Run Summary, Start & End Screens, Record Results, Screenshots, Process Log, Web Standards Check, AI Test Review, and Comments, and download it as PDF. You can also select several runs in the list and get them all at once with **Download Selected Reports**.

## Apply to other URLs

Apply a successful scenario to other pages that use the same template.

1. Click **[Apply to other URLs]** in the result summary.
2. Enter URLs one per line in **URLs to inspect** (①).
3. Click **[Create copies]** (②), and a separate copy of the scenario is created for each URL. Running a copy performs the same checks again against that page.

![Apply to other URLs](../../ko/synceta/image/screens/apply-urls.png)

| No. | Description |
| :-: | :--- |
| 1 | **URLs to inspect** — Enter URLs of other pages that use the same template, one per line. |
| 2 | **[Create copies]** — Creates a scenario copy for each URL. |

To try another URL just once without creating copies, use **Target URLs** in the run options.

## Scheduling regular runs

Clicking **[Schedule regular runs]** on a successful run opens the schedule registration screen with this scenario selected. For a scenario that is already registered, the button is disabled and the reason is shown. For run frequency and notification settings, see [Scheduler](./scheduler). Runs from a schedule are shown as "Batch" in run history.

## Version history

Each time you regenerate a scenario or edit steps by hand, the version goes up by one. Check it from the version chip in scenario details or **Version history** in the More Options menu.

![Version history — version list and per-step changes](../../ko/synceta/image/screens/version-history.png)

| No. | Description |
| :-: | :--- |
| 1 | **Version list** — Version number, reason, result, time, and number of steps. The version in use is marked **Current**. |
| 2 | **Selected version info** — Result, time, creator, Request ID |
| 3 | **Compare with** — Choose a version to compare, and the numbers of added, removed, and changed steps and the change in checks are shown. |
| 4 | **Per-step changes** — Each step is marked as added, removed, or changed. |

- Each version shows its reason (First generation, Edited by hand, Request changed, Regenerated, same request, Regenerated in the app, and so on) and number of steps (①).
- Set **Compare with** (③) to compare added, deleted, and changed steps between two versions (④).
- **[Restore]** returns to a previous version's steps. A restore is also kept as a new version, so no history is lost, and the scenario ID, folder, and run history stay the same. It requires edit permission, and you can't restore while generation is in progress.
- The **Version** column in the run history list and the details screen show which version (such as `v3`) each run used, fixed at that time. Runs from before version history existed are blank.
