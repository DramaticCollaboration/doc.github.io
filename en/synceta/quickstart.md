---
title: "SyncETA quickstart"
description: "Walks through installing the SyncETA desktop app on Windows or macOS, signing in, creating a project, then building your first scenario from a sentence, running it, and reviewing the results."
head:
  - - meta
    - name: keywords
      content: SyncETA quickstart, SyncETA installation, getting started with AI test automation, first scenario, Describe the test you want, scenario run, run history, test review
  - - meta
    - property: og:title
      content: "SyncETA quickstart | Empasy"
  - - meta
    - property: og:description
      content: "Follow along from install → sign-in → project → first scenario from a sentence → run → reviewing results."
sort: 30
---

# SyncETA quickstart

This guide takes a first-time SyncETA user step by step through **creating and running a first scenario and reviewing the results**. The example targets the SyncETA product page on the Empasy website (empasy.io).

## 1. Install

Download the installer for your PC from the [SyncETA download page](https://empasy.io/en/download_eta.html){target="_blank" rel="noopener"}.

| OS | Installer | How to install |
| :--- | :--- | :--- |
| Windows (x64 / ARM64) | `.exe` installer | Run it, choose an install folder, and continue. It installs for all users on the PC, so it may ask for administrator permission. |
| macOS (Apple Silicon / Intel) | `.dmg` disk image | Open it, move SyncETA to the Applications folder, and launch it. |

On first launch, SyncETA prepares the components needed to generate and run scenarios (Node.js and Playwright browsers). The Windows installer includes these components; on macOS they are downloaded on first launch, so an internet connection is required. While they're being prepared you'll see "Installing components needed for scenario generation", and any generation you request in the meantime starts automatically once installation finishes.

::: warning If component installation fails
If you see "Could not finish installing Node.js and Playwright for scenario generation", check whether antivirus software blocked the installation, then restart the app. Installation is retried automatically, and the notice shows the path to the installation log.
:::

When a new version is released, update from the version indicator at the top of the app (**Current version v… · Check for updates**). The app closes when the update starts, so wait until any generation or run in progress has finished.

## 2. Sign up and sign in

1. On the login screen, click **Sign Up** next to **Don't have an account?**.
2. Fill in **Select language** and **Email**, click **[Send Code]**, enter the code you received by email, and click **[Verify]**.
3. Enter your password, name, company name, and position/role. Enter a **tester code** only if you were given one.
4. Agree to the **Terms of Service** and **Privacy Collection & Use**, then click **[Sign Up]**.
5. **[Login]** with your email and password. If you turn on **Keep me signed in**, you won't need to enter them again the next time you launch the app.

Entering the wrong password 5 times locks login for a period of time. Resetting it with **Forgot password?** lets you sign in again right away. For details, see [Account](./account).

## 3. Create and select a project

After you sign in, the **Projects** screen (home) opens and shows the projects you belong to as cards. On first sign-in you may see a **Set up sample project** notice; click **[OK]** to be added as a member of the sample project so you can explore examples right away.

![Home — project cards and New Project](../../ko/synceta/image/screens/home-projects.png)

| No. | Description |
| :-: | :--- |
| 1 | **Greeting and overall status** — Runs (7d) and pass rate (7d) |
| 2 | **Project card** — Thumbnail, name, key, role, description. Click to enter that project. |
| 3 | **Card metrics** — Number of scenarios, runs (7d), pass rate (7d), number of schedules |
| 4 | **[New Project]** — Creates a new project. |

To create a new project, click **[New Project]** (④) and then:

![Creating a new project — Basic Information](../../ko/synceta/image/screens/project-new.png)

| No. | Description |
| :-: | :--- |
| 1 | **[Basic Information] / [Test settings]** — Switches the input tab. |
| 2 | **Project Thumbnail** — **[Shuffle]** or upload an image. If you don't add one, a pattern is shown automatically. |
| 3 | **Project Name** |
| 4 | **Project Key** — The prefix on bug ticket numbers. |
| 5 | **Project Description** |
| 6 | **[Create Project]** — Creates the project. |

1. On the **Basic Information** tab (①), enter the **Project Name** (③) and **Project Key** (④). The key is the prefix on bug ticket numbers (for example, `PROJ` → `PROJ-101`) and is 2–10 uppercase English letters. If needed, also fill in the **Project Thumbnail** (②) and **Project Description** (⑤).
2. If needed, set the **Default Starting URL** (for example, `https://empasy.io/en/`), **Default Recording Browser**, **Default Recording Resolution**, and **AI settings** (model, creativity) on the **Test settings** tab (①). You can change these later in project settings.
3. Click **[Create Project]** (⑥).

Clicking a project card makes it the current project and takes you to the **Project Dashboard**. From then on, every screen in the left menu works against the selected project. To switch to a different project, use the project selector dropdown at the top of the sidebar.

## 4. Create your first scenario (describe it in a sentence)

1. Open **Scenario** in the left menu and click **[Create Scenario]**.
2. Under **What would you like to do?**, choose **Describe the test you want** (①) in the regression testing group.
3. In **Test you want to run** (②), write what you want to check as a sentence.
   ```text
   On https://empasy.io/en/solutions/sync-eta.html, click the [SyncETA Download] button
   and check that the download page opens and shows the Windows and macOS installer links
   ```
4. You can leave the **Scenario Title** in **Advanced settings** (④) blank. If you do, AI reads the request and fills in a title and description.
5. Choose a **Scenario Save Folder** (③). To start, the **Default folder** is fine.
6. Click **[Start Creation]** (⑥).

![Create Scenario dialog — What would you like to do?](../../ko/synceta/image/screens/create-dialog.png)

| No. | Description |
| :-: | :--- |
| 1 | **Describe the test you want** — The card for creating by describing in a sentence. |
| 2 | **Test you want to run** — Write what to check as a sentence. What you write is sent straight away as the first message. |
| 3 | **Scenario Save Folder** — The folder to save the scenario in. |
| 4 | **Advanced settings** — Set the title, priority, starting URL, and more. You don't need to open it the first time. |
| 5 | **Find broken links and design defects** — The Defect Detection card. See [Page inspection](./inspection). |
| 6 | **[Start Creation]** — Starts generation. |

When generation starts, the scenario generation screen opens. The **Generation Screen** on the left shows AI operating the browser directly, while AI's progress and the actions it performs pile up on the right as **records** (steps). If AI needs information it can't determine on its own, it asks in the chat, so just type your answer. When generation finishes, the generation result appears in the chat, and the scenario and conversation are saved automatically.

::: tip If generation stopped partway
If you stopped generation yourself or it was interrupted, use **[Continue]** to keep building the rest. For sites that require login, register a test account in **Site Auth Management** first, and AI will log in with that account.
:::

## 5. Run the scenario

1. In the scenario list, hover over the scenario you just created and click **[Run]** on the right.
2. In the **Run Scenario** window, check the dataset and repeat count in **Run Data** (①), **Target URLs** (②), **Page Inspection** (③), and the browser and run options further down. For your first run, the defaults are fine.

| Option | Description |
| :--- | :--- |
| Run Browser · Browser Size | The browser to run in and its window size |
| Repeat Count | How many times to repeat the same scenario |
| Headless Browser | Run in the background without a browser window |
| Show live screen | Show the running browser's screen in real time |
| Save Video | Record the run as video (you can choose to save only on failure) |
| Create Test Review After Run | Analyze the run log and write an AI test review automatically (on by default for projects) |

3. Click **[Run]**.

![Scenario run options](../../ko/synceta/image/screens/run-options.png)

| No. | Description |
| :-: | :--- |
| 1 | **Run Data** — Dataset, repeat count with serial/parallel, record run interval |
| 2 | **Target URLs** — If left blank, the run starts from the scenario's starting URL. |
| 3 | **Page Inspection** — Turn on link inspection and display inspection. |

## 6. Review the results

When the run finishes, click the run on the **Run History > Scenario** tab in the left menu, or open its details from the run history on the scenario screen.

- **Run Summary** (①): Shows the run time, run method, browser and resolution, priority, and starting URL.
- **Run Result** (④): Check pass/fail for each step row (⑤) and expand it to see screenshots. **[Result Filter]** (⑥) shows only the steps you want; for repeated runs, switch between iterations.
- **Downloads**: Download the run log and run video, and save the results as PDF with **[Generate Report]** (②).

![Run details — step list](../../ko/synceta/image/screens/run-history-detail.png)

| No. | Description |
| :-: | :--- |
| 1 | **Scenario name and run info** — Run time, run method, browser, priority, starting URL |
| 2 | **Top buttons** — **[Generate Report]**, **[Rerun]**, and more |
| 3 | **Result summary and next actions** — **[Generate Review]**, **[Schedule regular runs]**, **[Apply to other URLs]**, and the run result image |
| 4 | **Run result** — Number passed and start–end time |
| 5 | **Step row** — Number, status, tab, step name, duration |
| 6 | **[Result Filter]** — Shows only steps with the statuses you want. |

In the **Test Review**, AI uses the run log to summarize the verdict (②) and summary (③), and points out the cause of failure and how to improve as follow-up actions (④).

![Test review](../../ko/synceta/image/screens/test-review.png)

| No. | Description |
| :-: | :--- |
| 1 | **Include Generation Log, [Re-analyze]** — Choose whether to analyze the generation log too, and rebuild the review. |
| 2 | **Verdict and test purpose** — Success / Partial Success / Failed verdict and the test purpose |
| 3 | **Summary** — Records run, what was checked, and the verification result bar |
| 4 | **Follow-up Actions** — What to do next |
| 5 | **Verified Items** — Expand one to see its evidence. |

Run results are also reflected in the test counts, pass rate trend, and failure cause breakdown on the **Project Dashboard**. Site bugs found during the run accumulate in the Backlog on the **Bug Kanban**.

## Next steps

- [Scenario creation](./scenario-create) — Test recommendations, test case documents, recording yourself, comparison samples
- [Scenario run](./scenario-run) — Target URLs, dataset runs, version history
- [Page inspection](./inspection) — Finding broken links and design defects
- [Bug Kanban](./bug-board) — Ticket management and [Check now] rechecks
- [Scheduler](./scheduler) — Scheduled runs and notifications
- [MCP integration](./mcp-and-cicd) — Requesting tests in SyncETA from a coding agent
