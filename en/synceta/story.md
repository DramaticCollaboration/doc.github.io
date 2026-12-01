---
title: "Stories"
description: "Explains how to connect multiple scenarios into one flow on the SyncETA story canvas and run them while carrying over tabs and sessions. Covers connection policies (success/failure branching and URL, browser size, and session handling), undo and auto-arrange, and run results."
head:
  - - meta
    - name: keywords
      content: SyncETA, story, scenario chaining, canvas, connection policy, success/failure branching, tab alias, session persistence, prerequisite scenario
  - - meta
    - property: og:title
      content: "Stories | SyncETA"
  - - meta
    - property: og:description
      content: "How to connect scenarios into a flow and run them in sequence while keeping the login and screen state."
sort: 600
---

# Stories

A story runs multiple scenarios in sequence as one flow. When cards (scenarios) keep using the same browser tab, the login state and screen are preserved, so the next scenario can run on top of the previous scenario's result, as in "Log in → Add to cart → Pay." If you only need to group scenarios and run them independently, a [collection](./collection) is simpler.

## Story list

Go to **Test Design & Run > Story** in the left menu. Search by story title, description, creator, or last editor, and open a new canvas with **[New Story]**.

![Story list screen](../../ko/synceta/image/screens/story-list.png)

| No. | Description |
| :-: | :--- |
| 1 | **[New Story]** — Opens a new canvas. |
| 2 | **Search story title** — Searches stories. |
| 3 | **Story row** — Shows the title and description, created time, and modified time. Click it to open the story details. |

## Create a story

![Create Story screen — empty canvas and scenario panel](../../ko/synceta/image/screens/story-new-empty.png)

| No. | Description |
| :-: | :--- |
| 1 | Empty canvas — Clicking [+] in the list on the right adds cards in order. You can also drag them anywhere. |
| 2 | **Scenarios** / **Story Tabs** — Switches the right panel. |
| 3 | **Search scenarios by name** and type filter (**All types**) |
| 4 | **[+]** — Appends the scenario as a card. |
| 5 | **[Save Story]** |

1. Click **[New Story]** to open an empty canvas (①).
2. In the **Scenarios** panel on the right (②), find a scenario (③) and click **[+]** (④) to append the card after the selected card (or after the last card if none is selected). A connection with the default policy is created along with it. You can also drag the card anywhere on the canvas; in that case, connect it yourself as in the next step.

![Create Story screen — connected cards and card details](../../ko/synceta/image/screens/story-new-nodes.png)

| No. | Description |
| :-: | :--- |
| 1 | Connected scenario cards — Show the Start/End marks and the number of records. |
| 2 | Selected card — The right panel switches to the card details. |
| 3 | Canvas tools — Undo/Redo, Zoom Out/Zoom In, **Fit to screen**, **Arrange** |
| 4 | **Records to run** — Start record to end record |
| 5 | **Tab to run in** |
| 6 | **[Open Scenario]**·**[Remove from story]** |
| 7 | **[Save Story]** |

3. To continue to another card, click **[Add Connection]** on the card, pick the target in **Select Scenario to Connect**, and click **[Next]**. Then set the connection policy.
4. Select a card (②) and set **Records to run** (④, start record to end record) and **Tab to run in** (⑤).
5. Click **[Save Story]** (⑦), then set the title, description, and **Default Browser** (browser and browser size) in the **Save Story** dialog.

::: tip Create one directly from a prerequisite scenario
When you run a scenario that was created with a **prerequisite scenario** such as login, a notice says it must be run as a story together with the prerequisite scenario and shows **[Create Story]**. Clicking it creates a story that connects the prerequisite scenario to the follow-up scenario. You set the prerequisite scenario in the advanced settings described in [Create scenarios](./scenario-create).
:::

## Canvas layout

See the two screenshots in [Create a story](#create-a-story) above.

| Area | Description |
| :--- | :--- |
| Canvas | Where you place scenario cards and connection lines. Each card shows the scenario name and its tab. |
| Canvas tools | **Undo / Redo**, **Zoom Out / Zoom In**, **Fit to screen**, **Arrange** (rearranges cards in flow order, starting from the start card) |
| Right panel – Scenarios | Search scenarios by name and filter by scenario type. Scenarios already added show "Used N times in this story." |
| Right panel – Story tabs | The browser tabs used in the story. Set an alias and a color for each tab. |
| Card details | Selecting a card switches the panel to the card details, which include Records to run, Tab to run in, [Open Scenario], and [Remove from story]. |

| Shortcut | Action |
| :--- | :--- |
| `Ctrl/⌘ + Z` | Undo |
| `Ctrl/⌘ + Shift + Z` | Redo |
| `Delete` / `Backspace` | Remove the selected card or connection |
| `Esc` | Close the card details |

## Reuse tabs

- When you add a card, a tab is created automatically, and by default the cards keep using the same tab. Change this only when you want to use separate tabs.
- In **Tab to run in** in the card details, choose "Tab no. N" or "New tab." If it's the same tab as the previous scenario, the card continues there; if it's a different tab, it runs separately.
- Add tabs with **[Add Story Tab]** and give them aliases. A story needs at least one tab, and every tab must have an alias before you can run it.

## Connection policy (branches and conditions)

Click a connection line to open **Connection Policy Settings**. Here you set the condition for moving to the next scenario and how the URL, browser size, and session are handled.

![Connection Policy Settings dialog](../../ko/synceta/image/screens/story-edge.png)

| No. | Description |
| :-: | :--- |
| 1 | **Transition Condition** — **Default Condition** / **Record Outcome**. Set **Priority** right below it. |
| 2 | **Wait Between Scenarios** (ms) |
| 3 | **On URL Mismatch** — **Strict** / **Force Navigate** |
| 4 | **Browser Size** — **Force Match** / **Keep Size** |
| 5 | **Session Policy** — **Keep** / **Clear Cookies/Storage** |
| 6 | **[Disconnect]** — Removes this connection. |

| Item | Options | Description |
| :--- | :--- | :--- |
| Transition Condition | **Default Condition** / **Record Outcome** | The default condition is used when no other condition applies. With Record Outcome, the flow takes this connection based on the **Base Record** and its outcome (**On Success** / **On Failure**). |
| Priority | A number of 1 or higher | The order in which connections are evaluated when a card has several outgoing connections. |
| Wait Between Scenarios | ms | Waits before the next scenario starts. 0 moves on immediately. |
| On URL Mismatch | **Strict** (default) / **Force Navigate** | Strict verifies the URL of the next scenario's first record. Force Navigate goes to the next scenario's start URL even if the previous scenario didn't reach the intended URL. This isn't fully guaranteed on dynamic pages or SPAs. |
| Browser Size | **Force Match** (default) / **Keep Size** | Resizes to the width × height used when the next scenario was created, or keeps the current size. |
| Session Policy | **Keep** (default) / **Clear Cookies/Storage** | Carries cookies and storage over, or clears them before moving on. |

To send the flow to different scenarios on success and on failure, create several connections from the same card with different conditions. For example, if the last record of the "Log in" card succeeds, go to the "Order" card; if it fails, go to the "Find password" card. To remove a connection, click **[Disconnect]** (⑥) in Connection Policy Settings.

```mermaid
flowchart LR
  A[Log in] -- On success --> B[Add to cart]
  A -- On failure --> C[Find password]
  B -- Default condition --> D[Confirm order]
```

## Pre-run checks

Before a story runs, the following is checked.

- There must be at least one card and at least one connection between cards.
- There must be a start card with no incoming connections and an end card with no outgoing connections.
- Every tab must have an alias.

Cards that aren't connected to a previous card don't run, and the canvas counts them under **N to check**.

## Run a story

![Story details screen](../../ko/synceta/image/screens/story-detail.png)

| No. | Description |
| :-: | :--- |
| 1 | **[Back to List]**, story title, and number of scenarios |
| 2 | Canvas — The connected scenario flow |
| 3 | Story info — Title and description, browser and size |
| 4 | **Story Run Result** — Results appear here after you run the story. |
| 5 | **[Delete Story]**·**[Edit Story]** |
| 6 | **[Run Story]** — Opens the run options dialog. |

1. On the story details screen, click **[Run Story]** (⑥).

![Run Story dialog — run data and target URLs](../../ko/synceta/image/screens/story-run.png)

| No. | Description |
| :-: | :--- |
| 1 | **Run Data** — Dataset, repeat count and serial/parallel, record run interval |
| 2 | **Target URLs** — **[Add URL]**·**[Import Excel]**. If left empty, it runs from the scenario's start URL; with several URLs, it runs them in order. |

![Run Story dialog — browser and run options](../../ko/synceta/image/screens/story-run-2.png)

| No. | Description |
| :-: | :--- |
| 3 | **Browser** — Run browser, browser size |
| 4 | **Run Options** — Headless Browser, Show live screen, Save Video, Close Browser After Run, HTML Standard/Validation Check, Web Accessibility Check, test review generation |
| 5 | **[Run]** |

2. Review **Run Data** (①), **Target URLs** (②), **Browser** (③), and **Run Options** (④), then click **[Run]** (⑤). The options mean the same as in [Run scenarios and view results](./scenario-run).
3. While the story is running, you can stop it with **[Stop Story]**. Results up to that point are saved to run history.

To run it repeatedly at set times, register the story in the [Scheduler](./scheduler).

## View run results

- When the run finishes, the right panel shows the **Story Run Result**, **Story Video**, **Test Review**, and the story tabs and browser environment used.
- History builds up in the **Story** tab of **Monitoring > Run History**. Each entry shows the run result (how many of how many scenarios failed), story name, run time, execution mode, execution type (Batch/Manual), and whether a test review exists. You can search by title and description.
- Run details are a snapshot taken at run time. They show the repeat count, number of scenarios, and average success rate, and offer **[Download Run Video]**, **[Generate Review]** / **[Re-analyze]**, **[Generate Report]**, and **[Download Execution Log]**.

## Edit and delete

On the story details screen, edit the canvas with **[Edit Story]** and delete the story with **[Delete Story]**. A story that's linked to a schedule or another item can be deleted only after you remove those links.
