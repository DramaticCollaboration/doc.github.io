---
title: "SyncETA security and on-premises"
description: "Explains SyncETA's data paths, running on the user's PC and testing on internal networks, per-project AI models and API key encryption, dataset value protection, site authentication account storage, server-side role permission checks, external agent connection keys and allowed addresses, the secure virtual keypad, cookie banner handling, and considerations for self-hosted deployments."
head:
  - - meta
    - name: keywords
      content: SyncETA security, on-premises, internal network testing, project LLM connections, API key encryption, dataset masking, site auth management, role permissions, RBAC, external agent connection key, MCP security, virtual keypad, nProtect, cookie banner
  - - meta
    - property: og:title
      content: "SyncETA security and on-premises | Empasy"
  - - meta
    - property: og:description
      content: "Where data is processed, how AI models, credentials, and permissions are protected, and what to check when installing in-house."
sort: 1100
---

# SyncETA security and on-premises

This page covers where data is processed in SyncETA and how AI models, credentials, and permissions are protected. For the overall setup, see [Architecture](./architecture) first.

## How data flows

| Data | Where it's processed and stored | Description |
| :--- | :--- | :--- |
| Access to the site under test | The browser on the user's PC | Recording, AI generation, runs, and page inspections open a browser on the PC. Only scheduler runs happen on server workers. |
| Projects, scenarios, run history, bug tickets | Server database (PostgreSQL) | Shared by project members. |
| Screenshots, run videos, attachments | Server file storage | The desktop app uploads them, authenticating with the login token. |
| AI requests | PC → server model relay → selected model | During AI generation, validation, and review, the structure and text of the page under test, and, depending on the task, screen images, are sent to the selected model. |
| External agent connection info | User's PC | Connection keys and the list of web addresses to test are stored only on that PC. |

## Running on the user's PC and internal networks

- Because the browser opens on the user's PC, you can record and run directly against internal networks, VPNs, and development servers (including `localhost`) that the PC can reach. Page inspections that run on the PC also use that PC's network as is.
- The **Scheduler** runs on server workers, so scheduled runs can target only addresses the server can reach. Inspections that run on the server don't send requests to internal network or cloud metadata addresses, even if links on the page point there.
- The Windows installer includes the execution runtime (Node.js and Playwright browsers). On macOS, the runtime is downloaded on first launch.

### Site access scope

- The **browser during AI generation** blocks requests to private network and loopback addresses other than the start URL's address (origin). Link-local and cloud metadata addresses are always blocked, even as the start URL. When generating with AI against an internal address, put that address in the **Start URL**.
- **External agent requests** are accepted only if the requested address and start URL are in the **Web addresses to test** list, and this list also determines which private addresses that job's generation browser can open. It doesn't restrict the browser that reruns the scenario after generation, so don't use it in place of a network firewall.

## AI models and API keys

![Project settings — AI settings on the Test settings tab](../../ko/synceta/image/screens/settings-test-ai.png)

| No. | Description |
| :-: | :--- |
| 1 | **AI settings** — A summary of this project's model and creativity |
| 2 | **Project LLM connections** — Model connections used only in this project |
| 3 | **[Add LLM]** — Registers a connection with `Endpoint`, `Model name`, and `API key`. Only the project owner can do this. |
| 4 | **Registered connection** — Name, Endpoint, key status, and edit and delete buttons. The key value is never shown again. |
| 5 | **Model and Creativity** — Choose from the shared models and this project's connected models. |

| Type | Registered and managed by | Scope |
| :--- | :--- | :--- |
| Shared models | Registered on the server by a system administrator | Selectable in every project. Read-only in project settings, where you can change only the default selection. |
| Project LLM connections | Registered by the project owner with `Endpoint`, `Model name`, and `API key` | Visible and usable only in that project. You can also register an in-house model server that provides an OpenAI-compatible API, or a `localhost` address. |

- A project's **AI settings** (model and creativity) are used for scenario generation, validation, and review in that project and apply the same way to every member.
- API keys are encrypted with **AES-256-GCM** and stored in the server database. The encryption key is supplied through a keyring (file or environment variable) kept separate from the database, and no API returns a key in plaintext or ciphertext.
- The desktop app doesn't call model providers directly; it goes through the server's model relay. The user's login token is never passed to the model provider.
- No connection check runs at registration, so a wrong address or key shows up only when the model is actually called.
- In **Token Usage History** (Project Settings > Basic Information > **[View usage]**), you can see tokens and estimated costs per task, and with **Cost Alerts** you get an in-app notification and an email when the amount you set is reached. Estimated costs are reference values based on public list prices.

::: warning Models used by server helper tasks
Separately from the project model, some server helper tasks (for example, the security check when a custom prompt is saved) use the model configured on the server. If your environment must eliminate all external model calls, check the server-side model settings as well as the project model.
:::

## Dataset value protection

When you generate a scenario with a dataset attached, the actual dataset values in the text, tool inputs, and tool results of requests sent to the model are replaced with `${variableName}` placeholders. While dataset values are present, images and files that would go into the request are left out as well. This applies only to model requests; records saved on the PC keep the original values.

## Site auth management

![Site auth management](../../ko/synceta/image/screens/site-auth.png)

| No. | Description |
| :-: | :--- |
| 1 | **[Add]** — Registers a new account. |
| 2 | **Account List** — Account alias, site origin, ID, and active/inactive |
| 3 | **Account Alias** |
| 4 | **Site Origin** — Add more than one with [Add Origin]. An address already used by another account can't be registered. |
| 5 | **Login ID and password** — The password is shown masked and changes only when you enter a new value. |
| 6 | **Activate** — When off, the AI doesn't use this account. |
| 7 | **[Save]** |

**Site Auth Management** stores the test accounts that the AI uses to log in during generation and runs. For each account, you set the account alias (③), site origin (④, more than one allowed), login ID and password (⑤), sort order, and whether it's active (⑥).

- Passwords are encrypted with **AES-256-GCM** and stored on the server, and only masked values are returned to the screen and the API. An existing account's password changes only when you enter a new value.
- Only the person who registered an account can view, edit, or delete it in the account list (system administrators excepted). The add, edit, and delete buttons appear only for roles with permission for that action.
- The AI only specifies the site address to log in to; the app's auto-fill routine enters the ID and password. Logins that put the ID and password on separate screens are filled in step by step.
- Register test-only accounts instead of real user accounts.

## Accounts and role permissions

![Role Management — permissions by menu](../../ko/synceta/image/screens/roles.png)

| No. | Description |
| :-: | :--- |
| 1 | **Role List** — [Add Role] and the number of members per role |
| 2 | **Role Name**, plus the number of members and permissions |
| 3 | **[Duplicate] / [Delete Role]** |
| 4 | **Show menu** — When off, that menu doesn't appear in the sidebar. |
| 5 | **Action permission chips** — For example, New Scenario, Edit Scenario, Delete Scenario, Download Scenario, Copy Scenario |
| 6 | **[All]** — Turns all permissions in the group on or off at once. |
| 7 | **[Save Role]** |

- Passwords are stored on the server only as hashes (bcrypt). After 5 wrong password attempts, login is locked for 10 minutes; resetting the password with **Forgot password?** unlocks it immediately.
- In **Role Management**, you set menu access (④) and per-menu action permissions (⑤, create, edit, delete, and so on) for each role. Only the project owner can invite members, change members' roles, and add roles.
- Server APIs that change data check **on the server** whether the requesting user is a member of the project and whether their role allows the action. Permissions aren't handled just by hiding buttons on screen. Project owners and system administrators are allowed every action.
- Tools run by the **Chatbot** also work only within the same role permissions.

## External agents

![Project settings — External agents](../../ko/synceta/image/screens/settings-agents.png)

| No. | Description |
| :-: | :--- |
| 1 | **Connection status** — Waiting for your agent, Connected, and so on |
| 2 | **Allowed addresses summary** — The addresses that can be tested |
| 3 | **[Allowed addresses] / [Setup] / [Turn off connection]** |
| 4 | **[Issue a new key]** — Issue a key with a key alias for each connection. |
| 5 | **Connection key list** — Key alias, masked key, issue time, last connection, [Copy] and [Delete] |

The MCP server for external coding agents (`http://127.0.0.1:19473/mcp`) is protected by the following rules.

| Item | Behavior |
| :--- | :--- |
| Access scope | Listens only on `127.0.0.1`. Only tools running on the same PC can connect, and remote PC connections, tunnels, and cloud relays aren't provided. |
| Browser request blocking | Requests with an `Origin` header (requests sent from a web page) and requests whose `Host` isn't `127.0.0.1:port` are rejected. |
| Connection key | Every request needs a Bearer connection key. Up to 20 keys can be issued, each with a key name per connection, and the server compares keys only by their SHA-256 hash. |
| Key storage | Keys that can be copied again are encrypted with the OS secure store. On PCs where the secure store isn't available, a key can be copied only right after it's issued. |
| Key deletion | Tools using that key are disconnected immediately, and tests in progress that were handed off with that key are stopped. Other keys are unaffected. |
| Allowed addresses | Requests are rejected if the requested address and start URL aren't in the **Web addresses to test** list. |

Edit the allowed address list with **[Allowed addresses]**.

![External agents — editing allowed addresses](../../ko/synceta/image/screens/agent-origins.png)

| No. | Description |
| :-: | :--- |
| 1 | **Allowed address list** — The addresses the agent can test |
| 2 | **Add an address** — Type an address to add it. |
| 3 | **Suggested addresses** — Click to add one right away. |
| 4 | **[Save addresses] / [Cancel]** — Saving keeps the keys as they are and doesn't stop jobs in progress. |

Connection info and job records are stored in the app data folder on that PC, and job records keep the requested test content and results as is. Don't commit connection keys to source repositories, and don't put passwords or secret keys in test requests. Even with a local connection, AI model calls and scenario and run history storage go through the server. For setup details, see [MCP integration](./mcp-and-cicd).

## Secure virtual keypad and cookie banners

- **Secure virtual keypad**: Only the nProtect Online Security virtual keypad is supported. SyncETA reads the keys on the letter and number pads directly from the page structure (DOM) and presses them, re-reading the key layout that changes on every input. The security program installation prompt that appears when you first click the field is closed automatically. Keypads from other products aren't detected and are treated as regular input, so input may fail.
- **Cookie banners**: If a cookie consent banner appears right after navigating to a page, SyncETA clicks the consent button (for example, "모두 동의" or "Accept all") to close it and continues the test. Keep in mind that cookie consent is recorded on the site under test.

## Records and recovery

- **Run history** keeps the settings at run time and the scenario version that ran, and you can download run logs, run videos, and generation logs.
- **Version history** grows with every regeneration, restore, and step edit. A restore is also kept as a new version, so earlier records aren't erased.
- The bug ticket **Activity log** records who confirmed or closed a bug and when, how the assignee, priority, and dates were changed, and what the check runs found.
- Items skipped by **Ticket exclusions** are kept, along with the sentence applied at the time, in **Excluded findings** (the most recent 100).
- Deleted scenarios, collections, stories, validation scripts, and datasets can be restored from the **Recycle Bin**.
- **Custom prompts** go through a server security check when saved, and aren't saved if they fail it.

## App updates

In-app updates download installers only from HTTPS addresses in the official distribution repository. If a server response or redirect points to a different address, that file isn't run.

## Considerations for self-hosted (on-premises) deployments

The server components (backend, workers, PostgreSQL, Redis, file storage, and, if you use HTML standards checks, the HTML check server) run as container images, so they can be hosted on your own infrastructure. The exact installation scope is agreed during adoption, and the following should be checked along with it.

1. **Server address**: The server address the desktop app connects to is built into the app, so you need an app build that points to your in-house server.
2. **AI model**: Register your in-house OpenAI-compatible model as a shared model or a project LLM connection and set it as the project's default model. Align the model settings for server helper tasks as well.
3. **Key storage**: Store and back up the keyring used to encrypt model API keys separately from the database. If you restore only the database and lose the keyring, saved API keys can't be decrypted.
4. **Bringing in the runtime**: The macOS app downloads its runtime on first launch, so in environments without internet access, decide how to provide the runtime in advance.
5. **Distributing updates**: In environments that can't reach the official distribution repository, distribute the installers yourself.
6. **Scheduler targets**: Make sure the server workers can reach the sites under test.

## Related pages

- [Architecture](./architecture) — Components and where each task runs
- [Projects](./project) — Project settings, members, and roles
- [MCP integration](./mcp-and-cicd) — External agent connection setup and tools
- [Datasets](./dataset) — Creating and running datasets
