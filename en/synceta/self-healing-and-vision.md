---
title: "Self-healing and verdict reliability"
description: "Explains how saved scenarios are replayed as they are, how self-healing re-locates an element by scoring candidates when it can't be found, and the principle of reporting a pass or a bug only when there is solid evidence."
head:
  - - meta
    - name: keywords
      content: SyncETA, self-healing, Self-Healing, selector recovery, template cases, verdict reliability, needs confirmation, comparison samples, variation points, false positive prevention
  - - meta
    - property: og:title
      content: "Self-healing and verdict reliability | SyncETA"
  - - meta
    - property: og:description
      content: "A guide to how element re-location (self-healing) works and to the SyncETA verdict principles that reduce false positives."
sort: 900
---

# Self-healing and verdict reliability

Automated tests are trustworthy only if two things hold. The same scenario has to run the same way every time, and when a result says "pass" or "bug," the evidence for it has to be solid. This page explains how SyncETA keeps both.

## Saved steps are replayed as they are

When a scenario is created, the output is a list of records (steps). At run time, the AI doesn't look at the screen and decide again what to do each time. The saved records are replayed in order by the browser automation engine (Playwright), so the same scenario repeats the same actions.

Each record stores several clues for finding its element (CSS selector, role- and name-based locator, id, text, and so on). During replay, the saved clues are tried in turn. Selectors verified on the original page or a comparison sample at generation time, and selectors found by healing that passed validation, accumulate as **template cases**, and replay tries the promoted template cases first, in order of their success history.

A loose clue that "found" something isn't trusted right away. For example, if a step looking for a link lands on a hidden paragraph that only matches the text, the role and name don't match the recording, so it doesn't count as found.

## When an element can't be found: self-healing

Self-healing runs only when the site has changed and every saved clue fails. Healing doesn't hand the whole screen to the AI. It narrows the real elements on the current page down to candidates and picks only from among them.

```mermaid
graph TD
    A[All saved clues and template cases fail] --> B[Scan the page, collect and score candidates]
    B --> C{Is there a clear leading candidate?}
    C -- Yes --> E[Adopt the candidate, record as pending review]
    C -- No --> D[AI picks from the top candidates]
    D -- Picks one --> F{Visible on screen, with role and name matching the recording?}
    D -- Picks none --> X[Treat as the original failure]
    F -- Yes --> E
    F -- No --> X
    E --> G{Did the following validation pass?}
    G -- Yes --> H[Promote, use first from the next run]
    G -- No --> I[Use for this run only]
```

1. **Collect candidates**: The page is scrolled through once, then returned to its original position, so elements in areas that haven't rendered yet are included as candidates. Each candidate is then scored by comparing its tag, role, accessible name and text, link address, id, `data-testid`, rendered size, and whether it's inside the area the original selector pointed to against the recording.
2. **Adopt a clear leader automatically**: The top candidate is adopted without AI only when it has an identity signal such as a matching id, text, or anchor hash, its score is above the threshold, and it's well ahead of the second candidate. If several candidates have similar scores, none is adopted.
3. **AI selection**: If scores can't decide, the top candidates (up to 8) and the record's intent are sent to the AI to pick one. The AI can't pick an element outside the candidate list and is instructed not to pick if it isn't sure. Each selection takes at most 30 seconds.
4. **Cross-check the selection**: The element the AI picked is checked again to confirm it's actually visible on screen and that its role and name match the recording. If they don't, it's discarded.
5. **Failure handling**: If the element still isn't found at this point, the step fails as it originally would have. Leaving it as a failure is better than clicking the wrong element and having the test verify something else.

While healing runs, the run screen shows progress messages such as "Stored locator broken — re-locating the element," "Shortlisted N candidates," and "AI is picking the matching element among candidates (up to 30s)."

::: info AI healing limits per run
AI selection is used for at most 2 minutes in total per run. If AI calls fail twice in a row (connection error or timeout), AI selection is turned off for that run and only score-based adoption is used. Run paths without a connected AI model also use only score-based adoption.
:::

### Healing results are saved only after passing validation

A selector found by healing isn't applied to the scenario right away.

- It's first recorded as **Pending review** and used only for the current run.
- Only when a validation step that follows the element passes does it become **Promoted**, and from the next run it's tried first.
- A validation step with no paired validation promotes itself only when that validation actually confirmed the target's identity (text or attribute conditions, or expected image size). A pass that only checked whether the element is visible isn't grounds for promotion.

You can see the healing history in the **Template Cases** tab of the record details and the **Templates** tab of the run result. Each case shows its origin (At generation (original page) / At generation (verified on sample) / Auto-adopted (dominant candidate) / AI pick (among candidates)), its status (Original, Promoted, or Pending review), its success count, and whether it was a **Hit this run**.

## Steps where AI is involved

Steps marked with the **AI call** badge in the record list and run results call the AI model every time they run. They take longer than other steps and incur usage costs.

| Step | What the AI does |
| --- | --- |
| AI validation | Turns the validation intent saved in natural language into screen-checking code at run time, and uses a Vision model to help check image items. |
| Inspect all page links | Judges things like whether the place a link leads to matches what was clicked. |
| Inspect page layout | Picks the real defects among the screen defect candidates found by measurement. |
| Check your own items | Checks the page according to the sentences the user wrote. |

Regular steps such as clicks, input, page navigation, and element or text validation are replayed as saved and don't call the AI. AI selection in self-healing is the one exception, and it runs only when an element can't be found.

In run details, you can check the status and duration of each replayed step (⑤).

![Step list in run details](../../ko/synceta/image/screens/run-history-detail.png)

| No. | Description |
| :-: | :--- |
| 1 | Scenario name, run time, run type, browser, priority, and starting URL |
| 2 | **[Generate Report]**, **[Rerun]**, and more |
| 3 | Result summary and next actions (**[Generate Review]**, **[Schedule regular runs]**, **[Apply to other URLs]**) and the run result image |
| 4 | **Run result** — passed count and start–end time |
| 5 | Step rows — number, status, tab, step name, and duration |
| 6 | **[Result Filter]** |

## Verdict principles

### Only what was checked counts as a pass

- Anything that wasn't checked isn't counted as a pass. For example, if some of the expected results couldn't be checked, the run isn't treated as a pass even if every other step succeeded.
- The same applies to rechecking bug tickets. A ticket is "fixed" only when the check step actually passes. If the check was skipped or cut off partway and couldn't confirm anything, the ticket status doesn't change.
- Conversely, a check that couldn't run to the end (check incomplete) isn't reported as a site defect either.

### Without grounds to be sure, it's "needs confirmation"

If a validation fails during generation but there isn't enough evidence to call it a site bug, it isn't added to the bug list and is classified as a **finding awaiting confirmation** instead. The generation result card also shows why it wasn't called a bug.

- The expected value didn't come straight from the test case text
- The result came from measuring positions, so a person needs to look at whether the layout is right
- The flow landed on a page other than the expected one, but there's no evidence the right target was clicked
- The rule includes a condition that can't be checked on screen
- Results for the comparison products are split, so it can't tell a site convention from a bug

On the card, the user chooses **[Confirm as bug]**, **[This is normal]**, or adopting the suggested rule. Ambiguous conditions are asked about during generation first, and if there's no answer, the verdict is held. In run results, these validations are also shown as "Needs confirmation," and a validation confirmed as normal isn't reported as a bug even if it fails later.

### Criteria that weren't requested don't become confirmed bugs

- Validations the user didn't ask for aren't added to the scenario; they're suggested separately as **more checks worth adding**.
- If a problem was caught by a criterion that wasn't in the request and several different AI models all judge it isn't a bug, it's moved to **Excluded**. It isn't deleted, so you can bring it back with **[Move to needs review]**.
- If the request contains a condition that can't be checked just by looking at the screen, that step is marked **Request needs clarification**, with guidance on how to change the request. This isn't a system error or a screen bug.

### Comparison samples tell site conventions apart from bugs

If you register other pages in the same format as the start URL (for example, other product pages) as samples under **Support URLs (verification samples)** in the generation dialog, the same steps and validations are run on those samples ahead of time during generation.

| Sample result | Judgment |
| --- | --- |
| All samples display it the same way | Treated as a site-wide convention and not reported as a bug. |
| Other samples are normal and only this screen differs | Recorded as a bug candidate. |
| Results differ across samples | Left as needs confirmation. |
| The step fails on every sample | Treated as a problem with the scenario itself, not the site. |
| The element doesn't exist on a sample | That sample is excluded from the verdict. |

### Variation points are rechecked on the target screen every run

Conditions that can differ from product to product or page to page (whether an element exists, how many there are, and so on) are saved separately as **variation points**. Every time the scenario runs, these conditions are rechecked on the target screen before step 1, and the actions taken during this check aren't recorded in the scenario.

Variation points are checked by running **check code**, not by asking the AI "is it there or not." Asking the AI every time could give a different answer on each run. Only when the saved code doesn't work on a new target page does the AI find new code, and only the value produced by running that code again in the replay browser is used. You can see the default check code and per-URL check code in **View how this is checked** for each variation point.

### Other safeguards against false positives

- **Quarantined validations**: A validation that repeatedly failed the quality check during generation and was saved with a quarantine mark isn't used for site bug verdicts even if it fails.
- **Runs excluded from verdicts**: Runs where the browser couldn't open, and runs on a different URL that broke only because of an element that existed only on the original page, aren't used to judge or file bug tickets.
- **Majority vote to downgrade defects**: To downgrade a defect in a page inspection to "intended design," at least 2 of 3 different AI models must agree, and downgraded items are kept, not deleted. For details, see [Find broken links and design defects](./inspection#how-verdicts-are-made).
- **Human-defined criteria apply only with evidence**: Ticket exclusion criteria are applied only when the AI compares them with a new defect and confirms every condition with on-screen evidence. If it can't confirm them, a ticket is filed.
