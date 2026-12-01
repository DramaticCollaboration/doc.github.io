---
title: "Creating scenarios"
description: "Describes the SyncETA scenario screen, the inputs for each method in the creation dialog, the AI generation process (live preview, AI questions, comparison samples, variation points, Needs review), recording yourself, and editing records."
head:
  - - meta
    - name: keywords
      content: SyncETA, scenario generation, Describe the test you want, Get test recommendations, test case document, recording, comparison samples, variation points, Needs review, record editing
  - - meta
    - property: og:title
      content: "Creating scenarios | SyncETA"
  - - meta
    - property: og:description
      content: "How to create scenarios from sentences, site URLs, test case documents, or your own recordings, and refine their records."
sort: 300
---

# Creating scenarios

A scenario is a test unit that checks one business flow from start to finish. Each step in a scenario (click, input, navigation, verification, and so on) is called a **record**. In SyncETA, you can create a scenario by describing it in a sentence, getting recommendations from a site URL, uploading a test case document, or clicking through the browser yourself.

## Scenario screen layout

Go to **Test Design & Run > Scenario** in the left menu.

![Scenario screen](../../ko/synceta/image/screens/scenario-list.png)

| Area | Contents |
| :--- | :--- |
| Left tree | Under the [Web] tab, choose the **Folder / URL / Document** view. The folder view has **My Favorites** and the folder tree, and you can drag scenarios into other folders. The URL view shows **Scenarios from URLs** and the document view shows **Scenarios from documents**, grouped by the batch they were created in. |
| Folder menu | Run All, Regenerate (Regenerate Missing Only / Regenerate All), Add Subfolder, Rename, Delete Folder |
| Middle list | Search by title, starting URL, creator, updated by, period, creation type, and priority. Select several to [Run], [Move to folder], or [Delete Selected]. Deleted scenarios move to the recycle bin and can be restored. |
| Scenario details | Selecting a scenario shows its creation type badge, favorite star, version chip, run results, run history, and bug tracking information on one screen. Scenarios created by a coding agent also show an agent badge, a **TC ID** badge, and [Verification sources]. |

A scenario's **More Options** menu includes View Records, Open Scenario, Edit Info, Version history, Copy, Run History, Generate user guide, and Generation Log.

## Choosing a creation method

1. Click **[Create Scenario]** at the top right of the scenario screen.
2. In the **What would you like to do?** dialog, choose a card, and its input fields open right below it.
3. Check the key inputs and the **Scenario Save Folder**, then click **[Start Creation]**.

![Create Scenario dialog](../../ko/synceta/image/screens/create-dialog.png)

| Group | Card (badge) | What it does | Key input |
| :--- | :--- | :--- | :--- |
| Regression Test | **Describe the test you want** (Created via Chat) | Write the test as a sentence, and AI tries it in the browser and turns it into a scenario. | Test you want to run (what you write is sent straight away as the first message) |
| Regression Test | **Get test recommendations** (Created via URL) | Enter a site URL, and AI explores it and recommends what to test. | Starting URL (multiple allowed; one exploration screen per URL) |
| Regression Test | **Create from a test case document** (Created from Existing Document) | Turns test cases organized in Excel or a QA sheet into scenarios. | Test case file (.xlsx, .xls, .csv, etc.) |
| Regression Test | **Build it by clicking yourself** (Created Directly) | Opens a browser, and the order in which you click and type becomes the scenario as is. | Starting URL |
| Defect Detection | **Find broken links and design defects** (Page Inspection) | Opens pages and follows links to find broken links and broken layouts. The scenario is created immediately without AI. | URLs to inspect (one per line) |

The inspection items and how to read results for page inspection scenarios are explained in [Page inspection](./inspection). In fields that accept multiple URLs, **[Import Excel]** finds URLs across every sheet of an Excel file and adds them at once.

::: tip The save folder is pre-filled
It's filled in from the folder you were viewing in the list, then the last folder you used, then the first folder. For the test recommendation and document methods, choose the folder in **Select Save Location** after selecting scenarios.
:::

### Advanced settings

**Advanced settings** is collapsed; if you don't open it, generation uses the defaults. The items shown depend on the method.

| Section | Item | Description |
| :--- | :--- | :--- |
| Basic Information | Scenario title and description (optional), Priority | If left blank, AI writes a title and description based on the request (chat) or the recording (Created Directly). If you don't choose a priority, it's created as Medium (P2). |
| Basic Information | Starting URL | Optional for the chat and document methods. If left blank in chat, it works from the URL written in the message. |
| Basic Information | Support URLs (verification samples) | URLs of other pages using the same template (up to 10). See comparison samples under "Judgment during generation" below. **[Find on page]** suggests neighboring URLs with similar paths among the links on the starting URL page. Samples for different screens, such as login or admin pages, are registered separately under **Samples for other pages > [Add another page]**. |
| Basic Information | Dataset | Choose the [dataset](./dataset) to use for generation in the chat method. |
| Generation prep | Prerequisite Scenario (Optional) | Choose a scenario that handles common preparation such as login, and its records are replayed in the browser before generation. The prerequisite records aren't included in the new scenario, so after completion you need to run them together as a [story](./story). |
| Recording settings | Recording Browser, Resolution | Choose from Chromium, Edge, Firefox, Safari, Chrome. The default resolution is 1280×720; if there's a project default or a last-used setting, that value is filled in. |
| Custom Prompt | [Select] | Shown only when the project has custom prompts. The selected prompt is passed to the generation AI as additional site-specific information. |
| After generation | Smoke Test After Generation / Run Immediately After Creation | AI generation methods automatically run the created scenario once to check it. Created Directly runs it right after record creation finishes, using the default browser settings. |
| After generation | Create Test Review After Run | When the run above is on, analyzes the generation and run logs and writes an AI test review. |

## How each method proceeds

### Describe the test you want

When generation starts, the scenario is saved and you move to the generation screen. Records pile up on the left, and the chat on the right shows AI's progress (request analysis → step composition → browser control, in the form `STEP 2/5`). Created steps are saved automatically.


- **Generation screen**: Shows the browser AI is operating in real time. You can detach it as a **Floating Preview** that sits on top of other screens.
- **Stop Generation**: Stops the generation in progress. Saved steps remain.
- If you send more messages in the chat after generation finishes, all requests so far are combined and the scenario is rebuilt from scratch.
- After generation finishes, the info bar at the top of the screen shows the model used for the last generation and the token count.

### Get test recommendations

A **URL Recommendation Exploration** screen is created for each starting URL. In the **Site Knowledge Graph**, which draws the site as nodes, select or right-click a node to run actions.

- **Generate Recommended Scenario**: Recommends what to test on that page. Write something like "focus on login failures and password rules" in **Test focus (optional)** to narrow the recommendations to that scope.
- Expand the graph with **Explore Sub-links** (with a depth), **Design inspection**, **Fetch Site Structure** (collects the sitemap and GNB), and **Add URL**.
- Select the scenarios to create from the recommendation list, click **[Save & Start Generation]**, then choose a folder in **Select Save Location**, and they enter the generation queue.

### Create from a test case document

After the document is analyzed, the **Select Scenario from Document** screen opens. For each row (case) of the converted spreadsheet, you set the following.

- Select the rows to turn into scenarios. Each document row becomes one scenario.
- Starting URL per row: **[Apply Starting URL]**, **[Clear URLs]**
- Generation dataset: **[Apply dataset]** / **[Clear dataset]**. The dataset uses its first data row, and the number of scenarios doesn't increase.
- Prerequisite scenario, **Generation prompt preview** (actual data values aren't shown)

Proceed in the order **[Generate & Save as N Scenarios]** → Select Save Location → **[Save & Generate]**.

### Generating several scenarios side by side

When you request several scenarios at once, they enter the generation queue and several are built at the same time on one PC. Set how many run at once in **Profile Settings > Preferences > Max Concurrent Generation & Runs**, from 1 to 5 (default 5). In the header's **Generation Progress** panel, you can see items being generated and waiting and their queue order, reorder them, or use **Cancel Waiting / Abort All Waiting**.

If generation stopped due to a timeout or interruption and there are steps left to run, **[Continue]** appears in the scenario details and continues building from the step after the last saved one. If no steps remain, **[Regenerate]** rebuilds the same request from scratch.

## Judgment during generation: comparison samples, variation points, Needs review

AI generation goes through the following safeguards so it doesn't jump to calling something a bug.

| Safeguard | What it does |
| :--- | :--- |
| **Variation point probing** | Before step 1, checks the run conditions on the target screen (items that may differ from page to page). Actions taken in this process aren't recorded in the scenario. The **variation points** found are checked again on the target screen when the scenario runs. |
| **Comparison samples** | Before judging something a bug, runs the same check on the support URLs. If the other samples are fine and only this screen differs, it's recorded as a bug; if all the samples behave the same way, it's treated as a site-wide convention and not filed as a bug. When you test a different site, samples aren't used automatically. |
| **AI question card** | When information needed for a judgment is missing, a **Confirmation Request / Input required** card appears in the chat. Answer within the time limit and click **[Send answer]**, or click **[Skip]**. If you need more time, click **[Extend]**. If there's no answer, it's marked "No response · held, continued" and generation proceeds with the judgment on hold. |
| **Request target check** | If the target of the requested action doesn't seem to be on the page, you're asked before starting to choose between "Stop and report" and "This is wrong — continue as requested". If there's no answer within the time limit, it stops and leaves a report. |

When generation finishes, a **Generation Result** report is left in the chat.

- **Bugs found**: Where / What's wrong / How to fix it / Bug screenshot. Filed tickets are managed on the Bug Kanban ([View bug board]).
- **Findings awaiting confirmation**: Items whose verification failed but without enough evidence to call them site bugs. Review the evidence and choose **[Confirm as bug]**, **[This is normal]**, or **[Adopt rule: …]**.
- **Excluded**: Items based on criteria that weren't in the request, which several different AIs all judged not to be bugs. You can bring them back with **[Move to needs review]**.
- **Steps that can be built once the request is rephrased**, **More checks worth adding** (verifications not included because they weren't requested), **Sample replay results**, and **Accessibility issues** are shown as well.

## Build it by clicking yourself (recording)

1. Enter the starting URL on the card and click [Start Creation], and the scenario is saved and its details screen opens.
2. Click **[Start Recording]**, and the recording browser opens at the starting URL while the app shrinks into a small **recording mini panel**. Recent records accumulate in the mini panel, and you can delete a mistakenly recorded record right away.
3. Clicks, input, and navigation in the browser become records as is. Uploading a file in a file picker creates a **File upload** record; instead of the file itself, it saves how to create a file with the same name and format, and recreates and uploads it on replay.
4. **Right-click** an element to open the verification and wait menu. Only items that fit the element type are shown.
   - Verify: Assert visible, Assert hidden, Assert text (Exact match available), Assert value, Assert enabled/Assert disabled, Assert checked/Assert unchecked
   - Wait: Wait until visible, Wait until hidden, Wait for text
   - Other: Hover, Right-click, Capture variable (save an on-screen value to a variable)
5. Finish with **[End Recording]** in the mini panel. If you left the title blank, AI fills in a title and description based on the recording.

For a scenario that already has records, the top button changes to **[Continue Recording]**. It opens the starting URL again to record, and newly recorded actions are appended after the existing steps.

## Record types

| Category | Shown as (eventType examples) |
| :--- | :--- |
| Action | Click (`click`), Input (`input`), Right-click (`contextmenu`), Keydown (`keydown`), Mouseover (`mouseover`), Mouseout, Window Scroll, DOM Scroll, Navigate (`navigate`), Go to (`goto`), New Tab (`newTab`), Go Back, Go Forward, Refresh, Resize Browser, File upload (`fileUpload`), Run Code (`runCode`) |
| Wait | Wait by Time (`waitingByTime`), Wait for DOM Visible (`waitingByDomVisible`), Wait for DOM Value (`waitingByDomValue`), Wait for condition, Wait for network idle |
| Validation | DOM Visibility Validation (`validateByDomVisible`), DOM Value Validation (`validateByDomValue`), Script Validation (`validateByScript`), AI Validation, API Response Validation, Page Metadata Validation, Image Pixel Validation |
| Checks AI creates | Element state, count, order, and overlap checks; attribute value and CSS property checks; network check; console error check; file download check; verifying every list link and image; verifying every tab/accordion panel; and more |
| Variables | Save Runtime Variable (`captureRuntimeVariable`), Variable value input, Compare variable value check |
| Page inspection | Inspect all page links, Inspect page layout, Check your own items |

Records that call an AI model on every run get an **AI call** badge. They take longer than other records and incur usage costs.

## Viewing and editing records

- **View Records** (More Options menu): Filter the record list by All/Action/Validation, select a record, click **[Edit this record]**, then **[Save]**.
- **Open Scenario**: Expand records on the details screen and edit them **By Field / Raw JSON / Selector**. You can change the run state (active/inactive), event type, priority, input value and variable name, target element, whether each selector is used for replay, the recovery script, and more. Drag to reorder.
- **[Add Record]**: Enter the event type, locator, and verification information yourself to insert a record at the position you want.
- **Save Copy**: Creates a new scenario based on the current records and chat. The existing scenario stays as is.

![View Records](../../ko/synceta/image/screens/records-dialog.png)

Edited steps are recorded in the version history as "Edited by hand". A scenario that is being generated can be edited after generation finishes.

## Using validation scripts and custom prompts

- **Custom Prompt**: Register site-specific terms or caveats, then select them in the creation dialog's advanced settings to pass them to the generation AI.
- **Validation Script**: In page inspection's "Your own checks", **[Import from validation scripts]** lets you bring in AI validation scripts as items. When the source script changes, you're notified, and **[Update all]** applies the changes.
