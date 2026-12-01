---
title: "Project management"
description: "How to choose and create projects from the SyncETA home screen, the four project settings tabs, per-project AI models and LLM connections, token usage history and cost alerts, and the recycle bin."
head:
  - - meta
    - name: keywords
      content: SyncETA, project management, project settings, project key, inspection exclusion areas, ticket exclusions, LLM connection, token usage, cost alerts, recycle bin
  - - meta
    - property: og:title
      content: "Project management | SyncETA"
  - - meta
    - property: og:description
      content: "How to create and configure projects, connect AI models and LLMs, use token usage history and cost alerts, and use the recycle bin."
sort: 200
---

# Project management

In SyncETA, a **project** is the unit that groups scenarios, collections, stories, datasets, run history, bug tickets, and schedules. Members and roles, the AI model, and generation defaults are also set separately for each project. Member invitations and role permissions are covered in [Accounts, members, and roles](./account).

## Choosing a project on the home screen

If no project is open after you sign in, the home screen opens. At the top are **Runs (7d)** and **Pass rate (7d)** across all your projects; below are the project cards.

![Project cards on the home screen](../../ko/synceta/image/screens/home-projects.png)

- Each card shows the project name and description, the number of **Scenarios**, **Runs (7d)**, **Pass rate (7d)**, the number of **Schedules**, members, and the last run time. The 7-day pass rate counts only runs that went to the end and excludes runs stopped by a user.
- Click a card to open that project's [Project Dashboard](./dashboard).
- With 6 or more projects, a **Search projects** box and a [New Project] button appear at the top. With fewer, the dashed card at the end of the list is the [New Project] button.
- If there are no projects you can access, you'll see "No accessible projects" and a [New Project] button. If the **Set up sample project** window appears, click [OK] to be added as a member of the "Sample" project.

Once a project is open, you can switch to another project with the project selector at the very top of the left sidebar. Click [Close Project] in the profile menu at the top right to return to the home screen.

## Creating a new project

1. Click [New Project] on the home screen or in the sidebar project selector. The **Create Project** screen opens.
2. Fill in the items below on the **Basic Information** tab.
3. If needed, set generation defaults and AI settings on the **Test settings** tab. You can change these later.
4. Save.

![Create new project screen](../../ko/synceta/image/screens/project-new.png)

| Item | Description |
| :--- | :--- |
| **Project Thumbnail** | Optional. Drag and drop or click to upload a PNG, JPG, or WEBP image. If you don't add one, a pattern is shown automatically, which you can change with [Shuffle]. |
| **Project Name** | Required. |
| **Project Key** | Required. 2–10 uppercase English letters (no spaces or numbers). It's prefixed to bug ticket numbers (for example, `PROJ-101`). As you type, the **Next bug ticket number** is previewed. |
| **Project Description** | Optional. |

The person who creates the project becomes the **owner**. At the same time, an **Admin** role with every permission is created and assigned to the owner. The **Ticket exclusions** and **External agents** tabs, and adding project LLM connections, are available in project settings after the project is saved.

## Project settings

Open it from **Project Management > Project Settings** in the sidebar. There are four tabs: **Basic Information / Test settings / Ticket exclusions / External agents**.

| Tab | How changes are saved |
| :--- | :--- |
| Basic Information, Test settings | Changes take effect only after you click [Save changes]. |
| Ticket exclusions | Adding or editing an item, or changing its active state, saves immediately. |
| External agents | Applies only to this PC and the current account. |

### Basic Information

![Project settings - Basic Information](../../ko/synceta/image/screens/settings-basic.png)

- **Project thumbnail, name, key, description**: Same as on the creation screen.
- **AI Tester Bot**: The face and name used in the [Chatbot](./assistant) and scenario chat. Everyone in the project sees the same one. The name can be up to 20 characters.
- **Project management**
  - **Token Usage History**: Click [View usage] to open this project's AI usage screen (see [Token usage history and cost alerts](#token-usage-history-and-cost-alerts) below).
  - **Delete Project**: Visible only to the project owner. You must type `<project name> Delete` in the confirmation window to proceed, and all related information is permanently removed.

### Test settings

![Project settings - Test settings](../../ko/synceta/image/screens/settings-test.png)

**Creation Defaults** are the values pre-filled in the generation form when you create a scenario. You can change them each time.

| Item | Description | Initial value |
| :--- | :--- | :--- |
| **Default Starting URL** | The address of the site to test. The starting URL in the generation form opens at this address. | None |
| **Default Recording Browser** | Choose from Chromium, Edge, Firefox, Safari, Chrome | Chromium |
| **Default Recording Resolution** | The window size used when recording (320–7680px). Preset buttons such as 1280×720, 1920×1080, and 1440×900 are provided | 1280×720 |
| **Auto-create test review after run (default)** | The default state of the "Create Test Review After Run" toggle in scenario run options | On |

The other items are as follows.

- **Inspect design at other screen sizes**: Design inspection runs once at the run browser size, then once more at each size you add here. Use this to find overlaps that only occur on phone screens. You can add up to 3 sizes (240–3840px per side), and there are buttons to add 360×800, 390×844, and 768×1024 directly. Each size adds that much more inspection time.
- **Priority Labels**: Choose how priority is displayed in the scenario list, Bug Kanban, and dashboard: `P0 · P1 · P2 · P3 · P4`, `Highest · High · Medium · Low · Lowest`, or `Critical · High · Medium · Low · Lowest`. The stored priority values don't change.
- **Areas to skip**: Areas that design inspection, link inspection, and path exploration don't check. They're applied by default when you create a new scenario, and you can change them at that point.
  - Predefined areas: Common areas (header, footer, Menu (GNB), sidebar), Distractions (cookie consent banner, chat widget, external iframes), Risky actions (logout and delete links). Initially, everything except Menu (GNB) and sidebar is turned on.
  - **URL patterns to exclude**: For example, `/admin`, `/admin/*`, `*logout*`. Without `*`, every address starting with that path is excluded.
  - **Elements to exclude**: Specify with CSS selectors (for example, `.event-banner`, `#popup`). `data-` attributes or ids are recommended over class names. Elements with the `data-synceta-ignore` attribute in the site HTML are always excluded without listing them here.
- **AI settings**: The **Model** and **Creativity** (0–1, Accurate ↔ Creative) used when generating, verifying, and reviewing scenarios in this project. They apply equally to every project member, and the [Chatbot](./assistant) uses these settings too.

#### Project LLM connections

In **Project LLM connections** within AI settings, you can register an LLM server you built yourself as a model for this project only. Registered connections also appear in the **Model** list.

1. Click [Add LLM].
2. Enter the **Endpoint** (API base URL), **Model name**, and **API key**. For local servers without authentication, you can leave the API key blank.
3. Click [Save]. The list shows `Key registered` or `No API key`.

::: info
- Only the **project owner** can add, edit, or delete project LLM connections, or switch the model to a connected model.
- API keys are stored only on the server and are never shown again in the UI. Leaving the key blank when editing keeps the existing key; if you change the Endpoint, you must enter a new key or choose [Remove saved key].
:::

### Ticket exclusions

![Project settings - Ticket exclusions](../../ko/synceta/image/screens/settings-exclusions.png)

Manage **Accepted behavior**. Even if [Page inspection](./inspection) (design inspection, link inspection) finds an issue, no new bug ticket is created when it matches an item registered here. The finding and the reason for exclusion stay in the results.

1. Click [Add rule].
2. Choose the **Inspection** (Design inspection / Link inspection) and **Scope** (This page / Entire project). If you choose This page, enter the **Page URL**.
3. Write a sentence under **What behavior should be accepted?**. For example: "It's normal for card titles to show only two lines and truncate the rest with an ellipsis."
4. Leave **Apply to future inspections** on and click [Save]. If you turn it off, the item is only kept and isn't applied to ticket filing.

Clicking [Not a bug] in inspection results or on a bug ticket also adds an item. Items created from a specific defect this way can use the **Same element on this page** scope. Each item can be edited, disabled / enabled again, or deleted, and **Excluded findings** below shows the 100 most recent exclusion records (decided by a person / registered rule applied automatically).

### External agents

This tab connects coding agents such as Claude Code so they can request tests from SyncETA on this PC. For setup, see [Coding agent integration (MCP)](./mcp-and-cicd).

## Token usage history and cost alerts

Open it with [View usage] under **Project Settings > Basic Information > Project management**. Check the tokens used on the LLM and the estimated cost for scenario generation, document parsing, and test reviews.

![Token usage history](../../ko/synceta/image/screens/token-usage.png)

- **Period**: This month / Last 7 days / Last 30 days / All / Custom
- **Currency**: USD, KRW, JPY, CNY. If exchange rates can't be fetched automatically, you can use **Enter exchange rate**, and the value is stored on this PC.
- **Period Totals**: Shows the estimated cost, total tokens (input and output), cache hit rate, average per request, and totals by generation type and by model.
- **List**: Scenario name, generation type (Created via Chat, Created via URL, Created from Existing Document, Document parsing, Test Review, and so on), LLM model, estimated cost, input, output, and total tokens, snapshot slim savings, LLM call count, finish reason, and created time. You can filter by scenario name, generation type, and model.

::: warning Costs are for reference only
Estimated costs are calculated from public list prices. Discounts, taxes, and some failed calls aren't reflected, so they may differ from your actual bill. Models with unknown pricing are left out of the cost, and their model names are shown separately.
:::

### Setting up cost alerts

You're notified once when the estimated cost reaches the amount you set.

1. Click [Manage alerts], then click [Add alert] in the **Cost Alerts** window.
2. Enter the **Period** (Monthly / All time), **Currency**, and **Alert amount**.
3. Choose the **Recipients** (project members). Email goes to each member's account email address.
4. Turn on an **Alert by** method. **App alert & push** notifies through the notification inbox, on-screen alerts, and desktop push; **Email** sends the app notification and then an email.
5. Click [Save]. If the amount has already been exceeded when you save, no alert is sent.

You can turn each alert on or off with **Alert on**, and the current amount and percentage are shown with it. To view or change cost alerts, your role needs the **Project Settings** menu permission.

## Recycle bin

Find and restore deleted items in **Project Management > Recycle Bin** in the sidebar. The tabs are **Scenario / Collection / Story / Dataset / Validation Script**, and deleted items are kept until you empty them yourself.

- **Restore**: Click [Restore] on an item to return it to its original list. On the Scenario tab, you can search by title, URL, period, author, and creation type, and restore all scenarios shown on the current page at once with [Restore {n} on this page].
- **Empty Recycle Bin**: Choose the categories to empty and enter the confirmation text to delete permanently. This can't be undone, so restore anything you need first.
