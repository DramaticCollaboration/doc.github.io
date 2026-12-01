---
title: "Collection"
description: "How to group multiple scenarios into a SyncETA collection and run them all at once, serially or in parallel. Covers per-scenario browser, dataset, and repeat count settings and reviewing run results."
head:
  - - meta
    - name: keywords
      content: SyncETA, collection, batch run, serial run, parallel run, repeat count, test suite, regression testing
  - - meta
    - property: og:title
      content: "Collection | SyncETA"
  - - meta
    - property: og:description
      content: "How to group multiple scenarios, run them in batch serially or in parallel, and review the results."
sort: 500
---

# Collection

A collection is a unit that groups multiple scenarios so they run together in one go. Turn scenarios you often run together, such as a set to check after deployment or a nightly regression set, into a collection, then run it yourself or register it with the scheduler.

If scenarios need to carry over login state or an open screen from one to the next, use a [Story](./story) instead of a collection. A collection runs each scenario independently.

## Collection list

Go to **Test Design & Run > Collection** in the left menu. The list shows each collection's title, description, execution mode (serial/parallel), and created time, and you can search by title and description.

![Collection list screen](../../ko/synceta/image/screens/collection-list.png)

| No. | Description |
| :-: | :--- |
| 1 | **[New Collection]** — Opens the Create Collection screen. |
| 2 | **Search collection title** — Searches collections. |
| 3 | **Collection row** — Shows the title and description, execution mode, and created time. Click it to open the collection details. |

## Creating a collection

![Create Collection screen — basic info and execution mode](../../ko/synceta/image/screens/collection-new-1.png)

| No. | Description |
| :-: | :--- |
| 1 | **Collection Basic Info** — Enter the collection title and description. |
| 2 | **Execution Mode** — Choose serial or parallel. |
| 3 | **Record Run Interval** — Wait time (ms) between records. |
| 4 | **[Add Scenario]** — Opens the **Import Scenarios** dialog. |

1. Click **[New Collection]** to open the **Create Collection** screen.
2. Enter the collection title and description in **Collection Basic Info** (①).
3. Choose serial or parallel in **Execution Mode** (②).
4. Enter the wait time (ms) between records in **Record Run Interval** (③).
5. In **Scenario Composition**, click **[Add Scenario]** (④).

![Import Scenarios dialog](../../ko/synceta/image/screens/collection-pick.png)

| No. | Description |
| :-: | :--- |
| 1 | **Scenarios by folder** — Expand folders to find scenarios. |
| 2 | Scenarios to import — You can choose several at once. |
| 3 | Selected count — Shows how many scenarios you chose. |
| 4 | **[Import Scenarios]** — Adds the chosen scenarios to Scenario Composition. |

6. In the **Import Scenarios** dialog, expand folders in **Scenarios by folder** (①), choose the scenarios to add (②), check the selected count (③), and click **[Import Scenarios]** (④).

![Scenario Composition — run order and per-scenario settings](../../ko/synceta/image/screens/collection-new-2.png)

| No. | Description |
| :-: | :--- |
| 5 | **Run Order** — Drag and drop to change the order. |
| 6 | **[Move up]·[Move down]·[Move to top]·[Move to bottom]·[Exclude]** — Buttons to move a scenario or remove it from the collection. |
| 7 | **Browser Settings** — Run Browser, Screen Size (W × H), Browser Options (Headless, Close After Run) |
| 8 | **Run Options** — Dataset, Repeat Count, Execution Mode |
| 9 | **[Save Collection]** — Saves the collection. |

7. For serial runs, set the run order by dragging **Run Order** (⑤) or with the [Move up], [Move down], [Move to top], and [Move to bottom] buttons (⑥). To remove one, click **[Exclude]** (⑥).
8. Check **Browser Settings** (⑦) and **Run Options** (⑧) for each scenario, then click **[Save Collection]** (⑨).

### Per-scenario settings

Each scenario added to a collection has its own run environment.

| Section | Item | Description |
| :--- | :--- | :--- |
| Browser Settings | Run Browser | The browser this scenario runs in |
| Browser Settings | Screen Size (W × H) | Browser width and height |
| Browser Settings | Browser Options | Headless, close after run |
| Run Options | Dataset | When you choose a dataset, the repeat count is fixed to the number of data rows. See [Dataset](./dataset) |
| Run Options | Repeat Count | How many times to run this scenario. |
| Run Options | Execution Mode | Whether repeated runs happen serially or in parallel. |

## Execution mode

| Execution mode | Behavior | Best for |
| :--- | :--- | :--- |
| Serial | Scenarios in the collection run one at a time in the order you set. | Checks where order matters, or many scenarios that log in with the same account |
| Parallel | All scenarios in the collection run at the same time. | Finishing independent scenarios quickly |

::: warning Parallel runs and login sessions
Running in parallel means logging in to the same site at the same time, so on sites where sessions conflict, some scenarios may fail. In that case, run serially.
:::

## Running a collection

![Collection details screen](../../ko/synceta/image/screens/collection-detail.png)

| No. | Description |
| :-: | :--- |
| 1 | **Scenarios in Collection** — The list of scenarios in the collection. |
| 2 | Collection title and description, execution mode, number of scenarios, and record interval |
| 3 | **Scenario Composition** — Run browser, dataset, and repeat count for each scenario |
| 4 | **[Delete Collection]**·**[Edit Collection]** |
| 5 | **[Run Collection]** — Opens the run options dialog. |

1. Open a collection from the list, and the details screen shows the execution mode, number of scenarios, record interval (②), and **Scenario Composition** (③).
2. Click **[Run Collection]** (⑤).

![Run Collection dialog](../../ko/synceta/image/screens/collection-run.png)

| No. | Description |
| :-: | :--- |
| 1 | **Save Video** — Records the run as a video. |
| 2 | **[Run]** — Starts the collection run. |

3. In the run options, decide whether to **Save Video** (①) and click **[Run]** (②). Saving video automatically turns on closing the browser.
4. During the run, each scenario shows its status as waiting → running → success/failed/user aborted.

If another run is already in progress or results are being saved, run it again after that finishes. To run it repeatedly at set times, register the collection with the [Scheduler](./scheduler).

::: info If the collection contains deleted scenarios
If you delete a scenario that was added to a collection, it's shown as "Deleted scenario" and isn't run. Restore it from the recycle bin or exclude it from the collection.
:::

## Reviewing run results

Collection run history accumulates on the **Collection** tab of **Monitoring > Run History**.

| Screen | Contents |
| :--- | :--- |
| Collection Run History | Search by run result (how many of the scenarios failed), collection name, run time, execution mode, and execution type (batch/manual). Runs from a schedule are "Batch". |
| Run details | Shows the **Scenarios in Collection** list and **Scenario Run Results** (n passed of total, number failed) as a snapshot from the time of the run. Select a scenario to see its per-step results. |

![Collection run history details screen](../../ko/synceta/image/screens/collection-result.png)

| No. | Description |
| :-: | :--- |
| 1 | **Scenarios in Collection** — Choose **All (n)** or a single scenario to see its results. |
| 2 | Run summary — n/n passed, execution mode, and run time. It's a snapshot saved at the time of the run, so it may differ from the current collection settings. |
| 3 | **Scenario Run Results** — Results for each scenario. |
| 4 | **Run Result** — Per-step results and **[Result Filter]** |

How to read each scenario's results (step results, screenshots and video, test review, report) is the same as in [Running scenarios and reviewing results](./scenario-run). On the scenario run history tab, change **Run scope** to include collections and stories, and scenario runs inside collections are searched as well.

## Editing and deleting

In the collection details, change its composition with **[Edit Collection]**, and delete it with **[Delete Collection]**. A collection linked to a schedule or similar can be deleted only after those links are removed first.
