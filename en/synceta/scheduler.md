---
title: "Scheduler"
description: "Shows how to run scenarios, collections, and stories automatically on a cron schedule with the SyncETA scheduler, and how to use per-URL jobs, web accessibility checks, email and Slack notifications, run history, server load, and the timeline view."
head:
  - - meta
    - name: keywords
      content: SyncETA, scheduler, scheduled runs, cron, regression test automation, per-URL jobs, web accessibility check, Slack webhook, email notification, schedule history
  - - meta
    - property: og:title
      content: "Scheduler | SyncETA"
  - - meta
    - property: og:description
      content: "How to use the scheduler to run scenarios, collections, and stories automatically on a set schedule and get the results by email or Slack."
sort: 750
---

# Scheduler

The **Scheduler** runs scenarios, collections, and stories automatically on a set schedule (cron). Use it for recurring runs such as nightly regression tests or weekday-morning checks, and get the results by email or Slack.

::: info Scheduled runs happen on the server
Scheduled runs are handled by execution workers on the server, not by the app on your PC. They run without a browser window (headless) and keep a recorded video. Results are saved to [Run history](./scenario-run#run-history) as **Batch** runs, and on the [Project dashboard](./dashboard) you filter for them with the **Schedule** run type.
:::

## Scheduler list

Click **Monitoring > Scheduler** in the sidebar to open the **Scheduler List**.

![Scheduler list](../../ko/synceta/image/screens/scheduler-list.png)

| No. | Description |
| :-: | :--- |
| 1 | **[Server load]** — Shows the server's execution workers and queue. |
| 2 | **[Time View]** — Shows each day's booked schedules by hour. |
| 3 | **[New Scheduler]** — Opens the Create Scheduler screen. |
| 4 | **Status** — On/off switch |
| 5 | **Run Interval**·**Next Run**·**Last Run** |
| 6 | **Actions** — [Delete]·[Run History]·[Edit]·[Run] (run now) |

| Column | Description |
| :--- | :--- |
| **Title** | The scheduler name. Search by title in the search box at the top. |
| **Status** | An on/off switch. When it's off, the scheduler doesn't run, but its settings are kept. |
| **Run Interval** | Shown as a readable phrase such as "weekdays at 09:00". Hover to see the cron expression. |
| **Next Run** | The next scheduled run time |
| **Last Run** | The last result (Success / Failed / User Aborted / Skipped) and how long ago it was |
| **Type** | Scenario / Collection / Story. Filter with the **Scheduler Type** filter in the column header. |
| **Created at** | When the scheduler was created |
| **Actions** | [Run]: run now · [Edit] · [Run History] · [Delete] |

Above the list are the [Server load] (①), [Time View] (②), and [New Scheduler] (③) buttons.

## Create a scheduler

![Create Scheduler screen — basic info, run options, and run interval](../../ko/synceta/image/screens/scheduler-new-1.png)

| No. | Description |
| :-: | :--- |
| 1 | **Scheduler Basic Info** — Scheduler title and description |
| 2 | **Run Options** — **Scheduler Status**, **Web Accessibility Check** |
| 3 | **Run Interval** — Quick picks (daily at 09:00 / daily at 18:00 / daily at 00:00 / every hour at minute 0 / weekdays at 09:00), minute·hour·day·month·day-of-week chips, the CRON expression, and a run preview |

1. Click [New Scheduler]. The **Create Scheduler** screen opens.
2. Under **Scheduler Basic Info** (①), enter the **Scheduler Title** (required, up to 200 characters) and **Scheduler Description**.
3. In **Run Options** (②), set the scheduler status and web accessibility check, then set the **Run Interval** (③).
4. Under **Content Configuration**, click [Select Content] and choose what to run. See [Select content](#select-content) below.
5. Set the run options for that target and the **Run result notifications**.
6. Click [Save Scheduler].

::: tip Register straight from a run result
When a scenario run succeeds, the [Schedule regular runs] button below the run result opens the Create Scheduler screen with that scenario already selected.
:::

### Run interval

Set the schedule in the cron editor by combining minute, hour, day, month, and day of the week. Common schedules (daily at 09:00, daily at 18:00, daily at 00:00, every hour at minute 0, and weekdays at 09:00) can be added with one click, and the schedule you set is shown again as a sentence below.

- If you choose a schedule that runs more than 12 times a day, a warning appears: "With this schedule it runs n times on each run day."
- If the previous run hasn't finished yet, that occurrence is skipped and recorded as **Skipped** in the history.
- If the run target is deleted, the schedule is turned off automatically and the reason is recorded in the history.

### Select content

![Create Scheduler screen — content and run options](../../ko/synceta/image/screens/scheduler-new-2.png)

| No. | Description |
| :-: | :--- |
| 4 | **Content Configuration** — The [Select Content] button and the selected target card |
| 5 | **Target URLs** — [Add URL]·[Import Excel] |
| 6 | **Run Browser** — Browser and browser size |
| 7 | **Dataset**·**Repeat Count (Serial Run)**·**Record Run Interval** |

In **Content Configuration** (④), click [Select Content] to open the **Select Schedule Content** window. Pick one item in the **Scenario / Collection / Story** tabs (you can search by title or description) and click [Select Content]. For a collection, its **Sequential Run / Concurrent Run** mode is shown as well.

### Run options

| Item | Applies to | Description |
| :--- | :--- | :--- |
| **Scheduler Status** | All | When active, the scheduler runs automatically on the set schedule. When inactive, it doesn't run. |
| **Web Accessibility Check** | Scenario | Checks web accessibility every time the URL changes during the run and saves the results to the run history. |
| **Target URLs** (⑤) | Scenario | Registers a job for each URL and runs each one the specified number of times. If left empty, the scenario runs with its default start URL. |
| **Browser** (⑥) | Scenario, Story | Chromium / Edge / Firefox / Safari / Chrome. Initially filled in with the target's recording browser. |
| **Browser Size** (⑥) | Scenario, Story | Width and height (px). Initially filled in with the target's recording resolution. |
| **Dataset** (⑦) | Scenario, Story | The [dataset](./dataset) to use. The target runs once per row. |
| **Repeat Count (Serial Run)** (⑦) | Scenario, Story | How many times to repeat in sequence per run (1 or more) |
| **Record Run Interval** (⑦) | All | Wait time between steps (ms) |

Use **Target URLs** to run the same scenario on several pages. For example, if you list several solution pages under `https://empasy.io`, a separate job is registered for each URL, and the run history is also kept separately for each URL.

### Run result notifications

![Create Scheduler screen — run result notifications](../../ko/synceta/image/screens/scheduler-new-3.png)

| No. | Description |
| :-: | :--- |
| 8 | **Run result notifications** — **Notify by email** with **Email**, **Notify in Slack** with **Slack webhook URL** |
| 9 | **[Save Scheduler]** |

After setting notifications, click **[Save Scheduler]** (⑨).

| Item | Description |
| :--- | :--- |
| **Notify by email** | Emails the success or failure each time a run finishes. Enter recipient addresses in **Email** (separate multiple addresses with commas). |
| **Notify in Slack** | Posts the success or failure to a Slack channel each time a run finishes. **Slack webhook URL** accepts only Incoming Webhook URLs that start with `https://hooks.slack.com/`. |

Separately from these settings, scheduled run results also appear in the [notifications](./account#notifications) of project members who can view the results. If a schedule couldn't run at all, a **Scheduled run failed** notification is sent.

## Run now

Click [Run] in the list, then click [Run Now] in the **Force Start Scheduler** confirmation to run the schedule once right away instead of waiting for its next time. Unlike automatic occurrences, Run Now isn't blocked when a previous run is still in progress.

## Check run history

Click [Run History] in the list to open the **Schedule History** window.

![Schedule History window](../../ko/synceta/image/screens/scheduler-history.png)

| No. | Description |
| :-: | :--- |
| 1 | History columns — Created, Status, Type, Run Count, Target URL, Reason, Job ID, Dispatch ID, View run result |
| 2 | A failed occurrence — **Reason** shows why it failed. |

| Column | Description |
| :--- | :--- |
| **Created** | When the occurrence started |
| **Status** | Success / Failed / User Aborted / Skipped / Result unavailable |
| **Type** | Scenario / Collection / Story |
| **Run Count** | How many runs this occurrence made |
| **Target URL** | The target URL. **Default URL** if none was specified |
| **Reason** | The reason for a failure or skip (for example, "Skipped because the previous run has not finished yet.") |

Click [View run result] to open the run details for that occurrence. To see trends over time, filter the [Project dashboard](./dashboard) by the **Schedule** run type.

## Server load

[Server load] shows the execution workers and queue for the whole server (shared by all projects). Check it when schedules seem to run late.

![Server load window](../../ko/synceta/image/screens/scheduler-queue.png)

| No. | Description |
| :-: | :--- |
| 1 | Number of **Registered workers**·**Waiting tests**·**Running tests** |
| 2 | Each worker's status and number of **Active jobs** |

- The number of **Registered workers**, **Waiting tests**, and **Running tests** (①)
- Each worker's status (the job it's running) (②), **Checked at**, and [Refresh]

Completed jobs and schedule definitions aren't counted. The view reflects the queue at the moment you check it.

## Timeline view

Click [Time View] to open the **Scheduler Timeline View**.

![Scheduler Timeline View](../../ko/synceta/image/screens/scheduler-timeview.png)

| No. | Description |
| :-: | :--- |
| 1 | **Select Date** — Pick a date within the viewable range (D+30). |
| 2 | **Total Schedules**·**Active**·**Reserved Time** |
| 3 | Hourly timeline — The schedules booked for each hour |

Pick a date in the calendar on the left (①), and the schedules booked for that day appear on the right as an hourly timeline (③). Use **Reserved Hours**, **Total Schedules** (②), and **Timeline Density** to find busy times. Click an item to open **Scheduler Details** (title, description, type, status, cron expression, execution description, repeat count, and execution interval).

## Permissions

In the **Scheduler** item of [Role Management](./account#role-management), you grant menu access and the **Create / Edit / Run Now / Delete** permissions separately. Without edit permission, the list shows only the status text instead of the status switch. You can also ask the [chatbot](./assistant) something like "Create a schedule that runs at 9 a.m. on weekdays" to create schedules or turn them on and off; the same permissions apply.
