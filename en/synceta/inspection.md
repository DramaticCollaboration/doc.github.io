---
title: "Finding broken links and design defects"
description: "How to create a page inspection scenario that opens pages, follows links, and checks how the page is displayed, plus the inspection items, how verdicts are made, and how bug tickets are filed."
head:
  - - meta
    - name: keywords
      content: SyncETA, page inspection, broken links, design defects, link inspection, display inspection, your own checks, ticket exclusions, Bug Kanban
  - - meta
    - property: og:title
      content: "Finding broken links and design defects | SyncETA"
  - - meta
    - property: og:description
      content: "Guide to page inspection scenarios that check links and display state in one pass and send defects to the Bug Kanban."
sort: 420
---

# Finding broken links and design defects

**Find broken links and design defects** is a scenario that inspects links and display state as soon as the specified page opens. Use it when you want to inspect just the page itself, without the steps to get there (login, menu navigation, and so on).

This scenario isn't built by AI generating steps. Just choose the URL list and inspection items, and a scenario made up of "open page + inspection steps" is saved right away. Runs, schedules, and bug tickets work the same as for any other scenario, and each run inspects the page as it is at that moment, from the beginning.

## How to create one

1. On the **Scenario** screen, click **[Create Scenario]**.
2. Under "What would you like to do?", choose **Find broken links and design defects** (①) in the **Defect Detection** group.
3. Enter the **URLs to inspect** (②), one per line. You can add more with **[Add URL]** or **[Import Excel]**. The first URL becomes the starting URL, and the rest go into the target URLs. There is one scenario, and each run repeats the same inspection for every URL.
4. Check the **Scenario Save Folder** (③) (the folder you were viewing or the last one you used is pre-filled).
5. Expand **Advanced settings** and, under **Inspection items**, turn on whichever of Link inspection, Display inspection, and Your own checks you need (see the [Inspection items](#inspection-items) image). Turning on a group selects all of its sub-items, so just turn off the ones you don't need. If needed, also set the title, description, priority, and whether to **Create Test Review After Run** here.
6. Click **[Save only]** (⑤) or **[Save and start inspection]** (⑥).

![Create Scenario — Find broken links and design defects](../../ko/synceta/image/screens/create-card-inspection.png)

| No. | Description |
| :-: | :--- |
| 1 | **Find broken links and design defects** — the page inspection card in the **Defect Detection** group. |
| 2 | **URLs to inspect** — enter one per line. Add more with **[Add URL]** or **[Import Excel]**. |
| 3 | **Scenario Save Folder** — the folder the scenario is saved to. |
| 5 | **[Save only]** — saves the scenario only. |
| 6 | **[Save and start inspection]** — saves and starts the inspection right away. |

Clicking **[Start inspection]** on a saved inspection scenario lets you confirm the page URL to inspect and the inspection browser language (for example, `en-US`, `ja-JP`) before starting. A URL you change here applies only to this inspection; the URL saved in the scenario doesn't change. Inspection runs in the background without a browser window, so you can use other screens in the meantime.

## Inspection items

Inspection items are inside **Advanced settings** in the create dialog. Turning on a group's switch selects all of its sub-items.

![Inspection items in Advanced settings](../../ko/synceta/image/screens/create-inspection-items.png)

| No. | Description |
| :-: | :--- |
| 1 | **Link inspection** — whether every link on the page opens properly. See the table below for its 4 sub-items. |
| 2 | **Display inspection** — visible defects such as overlap, broken images, and duplicated text. See the table below for its 7 sub-items. |
| 3 | **Your own checks** — AI checks the page exactly as you wrote it. |

### Link inspection sub-items

| Sub-item | What it finds |
| --- | --- |
| In-page anchors (#id) | Whether in-page links starting with `#` actually go to that location. |
| External & download links | Whether links to other sites and file download links open. |
| Landing page matches what was clicked | AI checks whether clicking a link or button opens the expected page or content. |
| Video playback | Whether YouTube and other videos embedded in the content actually play. Catches private or deleted videos. |

Link defects are reported in two kinds: links that don't open, such as 404, 403, 410, server errors, and timeouts, and links that go to an unexpected page.

### Display inspection sub-items (7)

| Sub-item | What it finds |
| --- | --- |
| Overlap | Text hidden behind other text, images, or buttons, or unreadable because its color is too close to the background |
| Broken Image | Images that don't load, small originals stretched large and blurry, videos drawn smaller than their box |
| Blank Area | Image, video, or background areas left as solid white or black only |
| Overflow | Text or elements spilling out of their box, or exceeding the screen width and causing horizontal scrolling |
| Duplicate Content | The same item appearing twice or more in one list, or the same section drawn twice |
| Raw Value Shown | Program values shown as literal text, such as `undefined`, variable names wrapped in curly braces, or fragments of HTML tags |
| Unresponsive Carousel Button | Carousel buttons that can't advance even though there are more slides |

Display inspection treats only things "so broken the user can't make them out" as defects. Things common in normal designs, such as ellipsis truncation or brand color contrast, aren't reported as defects.

### Your own checks

Write what must hold on the page, one sentence at a time (for example, "Each item in the list must show a title"). You can also bring in existing AI validation items with **Import from validation scripts**.

- When you add a sentence, AI attaches a check method in the form "where / what / passes when". You can preview it with **See how it will be checked**.
- If a sentence reads like a description of the site rather than something to check, it isn't added, and you're asked to rewrite it.
- Results come out as **Passed / Needs review / Could not check**. If the evidence text AI cites can't be found in the text on screen, the item is treated as "Could not check".
- Items where a violation comes only from AI judgment stay as **Needs review** and aren't filed as bugs. If it really is a defect, a person must click **[Promote to bug ticket]** for it to become a ticket.

## Inspection step structure

The records of an inspection scenario consist of page navigation followed by the chosen inspections as steps. In run details they appear as **Inspect all page links**, **Inspect page layout**, and **Check your own items**, and because all three steps call an AI model when they run, they get the **AI call** badge. The cards on the inspection result screen are split into **Link inspection**, **Design inspection**, and **Your own checks**.

Expanding each card shows progress for each sub-step. If the page doesn't have the relevant elements, some sub-steps are skipped.

| Inspection | Example sub-steps |
| --- | --- |
| Link inspection | Open the page → Collect links → Check menu labels and disabled buttons → Check links within the page → Check that links open → Check links to other sites → Check document files → Check redirects for unexpected destinations → Try controls with no link destination → Try dropdown entries and options → Capture where issues appear and where they lead |
| Design inspection | Open the page and take a full screenshot → Check for overlaps, overflow, and empty areas → Review the screen with AI → Check text readability over images → Check carousel controls, images, and indicators → Check for stretched images → Check for repeated sections → Try dropdowns and expandable controls → Capture findings and excluded items → Save screenshots |

![Link inspection sub-steps](../../ko/synceta/image/screens/inspection-links.png)

| No. | Description |
| :-: | :--- |
| 1 | Inspection step title and type (**Inspect all page links**), with the **AI call** badge |
| 2 | Sub-step progress — from opening the page to capturing where issues appear and where they lead |
| 3 | **Collect links** result — number of links collected |
| 4 | **Try dropdown entries and options** result — groups, attempts, completed, excluded, incomplete/needs review, and issues |

![Design inspection sub-steps](../../ko/synceta/image/screens/inspection-steps.png)

| No. | Description |
| :-: | :--- |
| 1 | Inspection step title and type (**Inspect page layout**), with the **AI call** badge |
| 2 | Sub-step progress — after inspecting at the run browser size, it repeats for each added screen size (for example, 360×800). |
| 3 | Full screenshot size |
| 4 | **Try dropdowns and expandable controls** result — candidates, number clicked, opened, and issues |

Step status is shown as **Waiting / In progress / Completed / Findings / Check incomplete / Partly checked / Needs review / Skipped**. **Check incomplete** doesn't mean there's a problem with the site. Problems already found stay in the results, and each step also shows "what to do next".

### Inspecting by opening accordions and dropdowns

Inspecting only what's visible on first load misses defects in areas that appear only when expanded. So design inspection's **Try dropdowns and expandable controls** step clicks open expandable elements such as accordions and dropdowns, then looks for defects again on the opened screen. The progress log records "N candidates · N click attempts · N opened · N issues found". Link inspection also tries dropdown entries and options one by one and checks whether the selected value is reflected in the link.

### Inspecting at multiple screen sizes

Design inspection runs once at the run browser size, then once more for each size added in **Inspect design at other screen sizes** in project settings. Use it to find overlaps that only occur at phone widths.

- You can add up to 3 sizes, each side 240–3840px. The settings screen suggests 360×800, 390×844, and 768×1024.
- Sub-steps for each size are shown with the size appended, like "Check for overlaps, overflow, and empty areas (360×800)".
- Each added size increases inspection time by that much.

### Areas to skip

In **Areas to skip** in project settings, you can exclude the header, footer, Menu (GNB), sidebar, cookie consent banner, chat widget, external iframes, and logout and delete links from inspection. You can also specify URL patterns (for example, `/admin/*`, `*logout*`) and CSS selectors, and elements with the `data-synceta-ignore` attribute in the site HTML are always excluded.

## Reading the results

The inspection result screen shows **Pages completed / Findings / Incomplete pages** for each page. Each finding comes with the following information.

| Information | Contents |
| --- | --- |
| Severity | A **High / Medium / Low** badge. Sorted from highest. No badge is drawn for defects without a set severity. |
| Kind | Broken link, Link goes to the wrong page, Layout issue, Found during verification, Accessibility, Your check |
| Reason | Explains what went wrong in plain language. |
| How to find it | The way to that spot on the site, such as "footer at the very bottom of the page" or "below the ○○ heading". If the element is only visible after opening a menu, that's noted too. |
| Photos | For link defects, ① where it was clicked and ② the screen it landed on; for display defects, ① the location on screen and ② a close-up. Click to enlarge. |
| Developer details | The original reason, target URL, and values used to find it again (selectors and so on) |

If **Create Test Review After Run** is on, the **Test review** in the run history details also shows AI's verdict and the verified items. For details, see [Test review](./scenario-run#test-review).

![Test review](../../ko/synceta/image/screens/test-review.png)

| No. | Description |
| :-: | :--- |
| 1 | **Include Generation Log** and **[Re-analyze]** — choose whether to include the generation log and analyze the review again. |
| 2 | Verdict (Success / Partial success / Failure) and test purpose |
| 3 | Summary (records run and what was checked) and the verification bar |
| 4 | **Follow-up Actions** — what to do next. |
| 5 | **Verified** items list — expand an item to see its rationale. |

## How verdicts are made

For automated inspection, flagging something wrongly costs more than missing it, so SyncETA uses different safeguards for confirming a defect and for dismissing one.

- **Measurement finds candidates; AI only picks.** Overlap, overflow, and broken images become candidates by directly measuring the position and size of on-screen elements. AI looks at a screen with numbered candidates and picks only the numbers that are real defects. AI doesn't make up coordinates.
- **Dismissing a defect requires a majority vote.** When a verdict dismisses a defect, such as "this is the intended design" or "this is the intended navigation", other AI models are asked again. It's dismissed only when at least 2 of 3 different models, including the first verdict, agree. A model that fails to respond counts as a vote against.
- **AI can't erase defects.** Items dismissed by majority vote also remain in the results under **Excluded**, with **Excluded because**. If you see it differently, you can bring it back with **[Promote to bug ticket]**.
- **When in doubt, it doesn't pass.** Items where AI verdicts split or no response was received, and items where it's unclear whether a link is fine, aren't treated as passing and are kept with a reason. The step shows **Needs review** or **Check incomplete**.

## Web accessibility check

Web accessibility isn't a sub-item of inspection scenarios but a separate run option. Turn on **Web Accessibility Check** in the regular run options or in the scheduler, and accessibility is checked with axe rules every time the URL changes, with results saved to run history. Results are split into violations, needs manual review, passed rules, and not applicable, and violations carry a Critical, Serious, Moderate, or Minor severity.

## The flow to the Bug Kanban

```mermaid
graph LR
    A[Run inspection] --> B{Newly found defect?}
    B -- Ticket already exists --> C[Update found pages and photos only]
    B -- New defect --> D{Matches ticket exclusions?}
    D -- Matches --> E[Not filed · reason kept in results]
    D -- No --> F[Bug Kanban Backlog]
```

1. When a run finishes, newly found defects pile up as tickets in the **Bug Kanban Backlog** without anyone clicking anything. For defects that already have a ticket, no new ticket is created; only the list of found pages and the photos are updated.
2. "Needs review" results from your own checks and excluded items aren't filed automatically. If needed, click **[Promote to bug ticket]**.
3. In the Backlog, classify them by choosing **[It is a real bug]** or **[Not a bug]**. For what happens after that, see [Bug Kanban](./bug-board).

### Ticket exclusions (accepted behavior)

Clicking **[Not a bug]** on a design inspection or link inspection defect opens the **Add accepted behavior** window. You can also open the same window with **[Add rule]** in **Project Settings → Ticket exclusions**.

![Add accepted behavior](../../ko/synceta/image/screens/exclusion-add.png)

| No. | Description |
| :-: | :--- |
| 1 | **Inspection** — Design inspection / Link inspection |
| 2 | **Scope** — This page / Entire project. In a window opened from a specific defect, **Same element on this page** is also available. |
| 3 | **Page URL** — applies only to the chosen page; issues on other pages are still watched. |
| 4 | **What behavior should be accepted?** — optional. If filled in, it applies to the same kind of issue on the same element of the same page; if left blank, it applies only to exactly the same issue as now. |
| 5 | **Apply to future inspections** — when off, the item is only kept and isn't applied to ticket filing. |
| 6 | **[Add rule]** — registers the rule. |

Registered rules are managed in **Project Settings → Ticket exclusions**.

![Ticket exclusions settings](../../ko/synceta/image/screens/settings-exclusions.png)

| No. | Description |
| :-: | :--- |
| 1 | **[Add rule]** — opens the Add accepted behavior window. |
| 2 | Filter by inspection — All / Design inspection / Link inspection |
| 3 | Registered items — inspection, scope, sentence, page URL, and time registered |
| 4 | **Active** / **Inactive** — turns the rule off or back on. |
| 5 | **Excluded findings** — the 100 most recent exclusion records |

Registered items (③) can be disabled, enabled again (④), edited, or deleted. For rules with a reason, AI compares them with new defects and excludes a defect only when there is on-screen evidence for every condition. If the rule can't be confirmed, the defect isn't excluded automatically and a ticket is filed. Excluded defects also remain in the inspection results as "Excluded by user policy".
