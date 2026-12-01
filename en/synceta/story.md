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

## Canvas layout

![Story canvas](../../ko/synceta/image/screens/story.png)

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

## Create a story

1. Click **[New Story]**.
2. Click **[+]** in the scenario list on the right to append the card after the selected card (or after the last card if none is selected). A connection with the default policy is created along with it. You can also drag the card anywhere on the canvas; in that case, connect it yourself as in the next step.
3. To continue to another card, click **[Add Connection]** on the card, pick the target in **Select Scenario to Connect**, and click **[Next]**. Then set the connection policy.
4. Select a card and set **Records to run** (start record to end record) and **Tab to run in**.
5. When you save, set the title, description, and **Default Browser** (browser and browser size) in the **Save Story** dialog.

::: tip Create one directly from a prerequisite scenario
When you run a scenario that was created with a **prerequisite scenario** such as login, a notice says it must be run as a story together with the prerequisite scenario and shows **[Create Story]**. Clicking it creates a story that connects the prerequisite scenario to the follow-up scenario. You set the prerequisite scenario in the advanced settings described in [Create scenarios](./scenario-create).
:::

## Reuse tabs

- When you add a card, a tab is created automatically, and by default the cards keep using the same tab. Change this only when you want to use separate tabs.
- In **Tab to run in** in the card details, choose "Tab no. N" or "New tab." If it's the same tab as the previous scenario, the card continues there; if it's a different tab, it runs separately.
- Add tabs with **[Add Story Tab]** and give them aliases. A story needs at least one tab, and every tab must have an alias before you can run it.

## Connection policy (branches and conditions)

Click a connection line to open **Connection Policy Settings**. Here you set the condition for moving to the next scenario and how the URL, browser size, and session are handled.

| Item | Options | Description |
| :--- | :--- | :--- |
| Transition Condition | **Default Condition** / **Record Outcome** | The default condition is used when no other condition applies. With Record Outcome, the flow takes this connection based on the **Base Record** and its outcome (**On Success** / **On Failure**). |
| Priority | A number of 1 or higher | The order in which connections are evaluated when a card has several outgoing connections. |
| Wait Between Scenarios | ms | Waits before the next scenario starts. 0 moves on immediately. |
| On URL Mismatch | **Strict** (default) / **Force Navigate** | Strict verifies the URL of the next scenario's first record. Force Navigate goes to the next scenario's start URL even if the previous scenario didn't reach the intended URL. This isn't fully guaranteed on dynamic pages or SPAs. |
| Browser Size | **Force Match** (default) / **Keep Size** | Resizes to the width × height used when the next scenario was created, or keeps the current size. |
| Session Policy | **Keep** (default) / **Clear Cookies/Storage** | Carries cookies and storage over, or clears them before moving on. |

To send the flow to different scenarios on success and on failure, create several connections from the same card with different conditions. For example, if the last record of the "Log in" card succeeds, go to the "Order" card; if it fails, go to the "Find password" card. To remove a connection, click **[Disconnect]** in Connection Policy Settings.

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

1. On the story details screen, click **[Run Story]**.
2. Review the run options (dataset, repeat count and serial/parallel, record run interval, browser, video saving, and so on) and click **[Run]**. The options mean the same as in [Run scenarios and view results](./scenario-run).
3. While the story is running, you can stop it with **[Stop Story]**. Results up to that point are saved to run history.

To run it repeatedly at set times, register the story in the [Scheduler](./scheduler).

## View run results

- When the run finishes, the right panel shows the **Story Run Result**, **Story Video**, **Test Review**, and the story tabs and browser environment used.
- History builds up in the **Story** tab of **Monitoring > Run History**. Each entry shows the run result (how many of how many scenarios failed), story name, run time, execution mode, execution type (Batch/Manual), and whether a test review exists. You can search by title and description.
- Run details are a snapshot taken at run time. They show the repeat count, number of scenarios, and average success rate, and offer **[Download Run Video]**, **[Generate Review]** / **[Re-analyze]**, **[Generate Report]**, and **[Download Execution Log]**.

## Edit and delete

On the story details screen, edit the canvas with **[Edit Story]** and delete the story with **[Delete Story]**. A story that's linked to a schedule or another item can be deleted only after you remove those links.
