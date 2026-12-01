---
title: "Chatbot"
description: "Covers how to open the SyncETA project chatbot, the detached window, its lookup, analysis, creation, run, and screen-control tools, role permission checks, confirmation cards and auto-run, today's briefing, and example questions."
head:
  - - meta
    - name: keywords
      content: SyncETA, chatbot, AI assistant, failure diagnosis, period comparison, bug summary, scenario generation, schedule creation, auto-run, today's briefing
  - - meta
    - property: og:title
      content: "Chatbot | SyncETA"
  - - meta
    - property: og:description
      content: "How to use the SyncETA chatbot, which looks up project data to answer questions and, after your confirmation, creates and runs scenarios, sets up schedules, and works on bug tickets for you."
sort: 850
---

# Chatbot

The **Chatbot** is a dedicated bot that each project has. Ask it a question and it looks up the project data to answer; after you confirm, it also does work for you, such as creating and running scenarios, registering schedules, and organizing bug tickets. You set the bot's face and name in **AI Tester Bot** under [Project Settings > Basic Information](./project#basic-information), and its answers use the model and creativity set in **Test settings > AI settings** on the same screen.

## How to open it

![Chatbot panel](../../ko/synceta/image/screens/assistant.png)

| No. | Description |
| :-: | :--- |
| 1 | **Bot button** — The bot face button (the bot's name) in the header. Click it to open the chatbot. |
| 2 | **Panel header** — Chat title, back (list of past chats), [New chat], [Settings], and close |
| 3 | **Answer** — Shows below it which tools were used and what was checked. |
| 4 | **Confirmation card** — Previews what will change. [Apply] to proceed, or [Cancel] to skip it. |
| 5 | **Question input** — The **Ask anything** box |
| 6 | **[Auto-run]** — When on, create, edit, and run actions proceed right away without asking. Deletion always asks for confirmation. |

1. With a project open, click the bot face button (①, the bot's name) on the right side of the header. The button appears only if your role has the **Chatbot > Use** permission.
2. Type a question in the **Ask anything** box (⑤) at the bottom of the panel and click [Send]. At first, **Suggested prompts** for the current screen appear.
3. While the bot is writing an answer, you can stop it with [Stop]. Each answer has [Copy answer].

### Detach it into a separate window

Drag the bot button in the header down onto the screen to detach the chatbot into a separate window. This is handy when you want to keep it open next to the app while you work. If you ask the detached window to go to a screen, the main app window moves to that screen. Click [Dock back to header] to return it to the header. Double-click the panel header to maximize or restore it.

### Manage chats

- Start a new chat with [New chat] in the panel header (②), and reopen earlier ones from [Past chats]. Each chat has [Rename chat] and [Delete].
- Only you can see your chats. Other members of the same project can't see them.
- The **External tests** tab in the past chats list shows tests requested by external coding agents (see [Coding agent integration](./mcp-and-cicd)).

## What it can do

The chatbot picks the right tools for your question. The panel shows which tools it used and what it checked (③ in the image above).

| Category | What it can do |
| :--- | :--- |
| **Status and lookup** | Project overview (item counts, runs and success rate for the last 7 days, scenarios failing right now, open bugs); list search and details for scenarios, bugs, schedules, datasets, and more; run history and run results; comments; your notifications and mentions; recycle bin items; project settings |
| **Analysis** | Run statistics rankings (most failures, lowest success rate, failing right now, flaky scenarios that switch between pass and fail, scenarios not run for a long time); period comparison (this week vs. last week, etc.); failure diagnosis (split into site / scenario / environment / unclear, with evidence); bug status totals (by status, priority, and assignee, plus overdue); scheduler queue and SSL certificate status; AI token usage (by model and generation type); cleanup candidates (duplicate steps, no steps, unused for a long time, always failing, empty folders, etc.) |
| **Create and edit** | Create scenarios from a request described in words; create broken link and design defect checks (page inspections); edit a scenario's title, description, start URL, priority, browser, and folder; copy scenarios and add them to favorites; save folders, collections, and stories; save schedules and turn several on or off at once; create datasets and add rows; save custom prompts; sync copies of validation scripts; register bug tickets and change their status, assignee, priority, and due date; write comments (including member mentions); delete items and restore them from the recycle bin |
| **Run** | Run scenarios or folders on this PC (several at once in serial or parallel, with a dataset or target URL); run collections and stories; [Check now] on bug tickets; regenerate failed or stopped scenarios; stop runs and generation; generate AI test reviews; run a schedule now (on the server) |
| **Screen guidance and control** | Go to screens; select scenario folders and views and apply filters; open the scenario creation dialog; search the bug kanban and export it to Excel; switch run history and recycle bin tabs; read screen descriptions and start the page guide tour; check run and generation progress on this PC; change the theme and mark all notifications as read; search product feature descriptions; create a period report PDF |

::: info What the chatbot doesn't do
- It doesn't edit scenario steps. Edit them directly on the scenario screen.
- For datasets, it reads only column names, not values. Password and personal data columns are encrypted and hidden, and the chatbot never asks for actual passwords.
- API keys for project LLM connections don't appear in lookup results.
:::

## Permission checks

The chatbot works only within your role's permissions. It uses the same permission definitions as the menu and action permissions in [Role Management](./account#role-management).

- The server filters the tools you can use based on your role. The chatbot can't look up information from menus you can't see, and it isn't given tools for actions you aren't allowed to take (for example, a delete request when you don't have permission to delete scenarios).
- Suggested prompts also cover only menus you have permission for.
- If you ask about a screen you don't have permission for, it explains only the concept and suggests asking the project administrator for role permissions.
- Project owners and system administrators can use every tool.

## Confirmation cards and auto-run

Any action other than a lookup (create, edit, run, delete) isn't carried out right away; a **confirmation card** (④ in the image above) appears first. The card shows the target and the values that will change. Click the matching button ([Create] / [Apply] / [Run] / [Delete]) to proceed, or [Cancel] to skip it. If a request can't go ahead, such as running a scenario that has no steps, no card appears and the chatbot tells you why.

Turn on **[Auto-run]** (⑥) below the input box to have create, edit, and run actions proceed right away without asking.

::: warning
Even with [Auto-run] on, **deletes always ask for confirmation**. Auto-run is off by default and is saved only for your account on this PC. You can also turn it on or off in the panel's [Settings].
:::

## Tell me first and today's briefing

When **Tell me first** is on in the panel's [Settings] (default: on), the chatbot starts the conversation.

- **Today's briefing**: Once a day (based on 6 a.m.), when you open the project and there's news since the last briefing, a speech bubble appears on the bot button. It lists schedule failures, newly failing scenarios, newly found bugs, your assigned bugs that are due or overdue, scenarios passing again, and schedules that all passed, bad news first. Opening the bubble starts a briefing chat with a link on each item so you can open it right away, and suggests follow-up questions such as "Sort the failures by cause."
- **Schedule failure alerts**: If a scheduled run fails while you're using the app, a speech bubble tells you and suggests the question "Tell me why the schedule '{schedule title}' failed."

The briefing isn't made up by AI. It only gathers facts counted by the server.

## Call the bot from comments

Type `@` in the comment box on screens such as bug tickets or run history details, and the bot appears in the list along with members. Mention the bot with a question, and it reads the content of that item and answers in a reply.

## Example questions

These examples assume a project that tests the empasy.io site.

| What you want to do | Example question |
| :--- | :--- |
| Get an overview | Summarize this week's project status |
| Analyze failures | Sort the failures by cause |
| Compare periods | Compare this week's runs with last week |
| Create a scenario | Create a scenario that checks that a confirmation message appears after entering a name, email, and message in the empasy.io contact form and submitting it |
| Inspect a page | Create and run a check for broken links or design defects on the empasy.io solution pages |
| Schedule | Create a schedule that runs the "Contact form submission" scenario at 9 a.m. on weekdays |
| Rerun | Rerun the failed scenarios |
| Bugs | List my assigned bugs by urgency |
| Operations | Check scheduler queue and expiring SSL certs |
| Cost | Show recent AI token usage by model |
| Cleanup | Find scenarios to tidy up |
| Report | Make last month's period report as a PDF |
| How-to | How do collections and stories differ? |
