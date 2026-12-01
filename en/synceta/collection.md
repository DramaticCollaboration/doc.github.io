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

## Creating a collection

![Collection edit screen](../../ko/synceta/image/screens/collection.png)

1. Click **[New Collection]** to open the **Create Collection** screen.
2. Enter the collection title and description in **Collection Basic Info**.
3. Choose serial or parallel in **Execution Mode**.
4. Enter the wait time (ms) between records in **Record Run Interval**.
5. In **Scenario Composition**, click **[Add Scenario]**, then expand folders in **Import Scenarios** and choose the scenarios to add.
6. For serial runs, set the run order by drag and drop or with the [Move up], [Move down], [Move to top], and [Move to bottom] buttons. To remove one, click **[Exclude]**.
7. Check the settings below for each scenario, then click **[Save Collection]**.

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

1. Open a collection from the list, and the details screen shows the execution mode, number of scenarios, record interval, and **Scenario Composition**.
2. Click **[Run Collection]**.
3. In the run options, decide whether to **Save Video** and click **[Run]**. Saving video automatically turns on closing the browser.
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

How to read each scenario's results (step results, screenshots and video, test review, report) is the same as in [Running scenarios and reviewing results](./scenario-run). On the scenario run history tab, change **Run scope** to include collections and stories, and scenario runs inside collections are searched as well.

## Editing and deleting

In the collection details, change its composition with **[Edit Collection]**, and delete it with **[Delete Collection]**. A collection linked to a schedule or similar can be deleted only after those links are removed first.
