---
title: "Accounts, members, and roles"
description: "How to sign up and sign in to SyncETA, set your profile, language, and password, manage notifications, invite members by email, and manage role permissions."
head:
  - - meta
    - name: keywords
      content: SyncETA, sign up, sign in, change password, profile settings, language settings, notifications, mentions, invite members, role management, permissions
  - - meta
    - property: og:title
      content: "Accounts, members, and roles | SyncETA"
  - - meta
    - property: og:description
      content: "Guide to sign-up, profile, language, and password, notifications and mentions, inviting members by email, and managing role permissions."
sort: 100
---

# Accounts, members, and roles

This page explains how to create a SyncETA account and set up your personal environment, and how to invite members to a project and split permissions by role. For creating and configuring the project itself, see [Project management](./project).

## Sign up

1. On the login screen, click **Sign Up** next to "Don't have an account?".
2. In **Select language**, choose the UI language (한국어 / English / 日本語 / 中文).
3. Enter your **Email**, **Password**, and password confirmation (**Enter again**). Passwords are 10–16 characters and must include both letters and numbers.
4. Click [Send Code], enter the code you received by email, and click [Verify]. The code must be entered within 10 minutes, and the remaining time is shown on the button.
5. Enter **Name / Contact person**, **Company name**, and **Position / Role**. Enter a **Tester code** only if you were given one.
6. Agree to the **Terms of Service** and **Privacy Collection & Use**, then click [Sign Up].

The first time you sign in after signing up, the **Register Profile** screen opens. Enter a **Tester Name**, run [Check Availability], and click [Complete Registration]. A profile photo is optional and can be changed later.

## Sign in and password recovery

- **Sign in**: Enter your email and password. If you turn on **Keep me signed in**, you stay signed in even after reopening the app.
- **Password recovery**: Click [Forgot password?] on the login screen, then [Send Code] to the email you signed up with → enter the code you received, **New Password**, and **Confirm New Password** → [Reset password]. If you don't see the email, check your spam folder or click [Resend code].
- **Password expiry notice**: When 90 days have passed since you last changed your password, you'll be prompted to change it when you sign in. Starting 7 days before expiry, you're told how many days remain.

## Profile and preferences

Click your profile photo in the top right to see [User Settings], [Close Project], and [Logout]. Click [User Settings] to open the **Profile Settings** screen.

| Item | Description |
| :--- | :--- |
| **Profile Photo** | Change it with [Change Photo]. |
| **Tester Name** | The name other members see. When you save, it's checked for conflicts with other people. |
| **Organization** | Enter your organization. |
| **Language** | 한국어 / English / 日本語 / 中文 |
| **Theme** | System / Light / Dark |
| **Max Concurrent Generation & Runs** | How many scenario generations and page inspection runs this PC runs at once (1–5, default 5). Lower it if AI responses are slow or your PC is struggling. |
| **Allow Push Notifications** | Receive run result and mention notifications as desktop push notifications. |

Click [Save Profile] after making changes.

### Change password

Click [Change Password] in Profile Settings and enter your **Current Password**, **New Password**, and **Confirm New Password**. The new password must differ from the current one.

### Delete account

Click [Delete Account] in Profile Settings and enter the confirmation text to delete your account.

::: warning
Account deletion can't be undone, and you can't sign up again with the same email. Projects you own are left without an owner, so member and role management and project deletion can no longer be performed.
:::

## Notifications

The **Notifications** button in the header shows the number of unread notifications and the title of the most recent one. Click it to open the notification list, grouped into Today / Yesterday / Last 7 days / Earlier.

![Notification list](../../ko/synceta/image/screens/notifications.png)

- Notifications you receive: scenario generation completed or failed, questions that need your input during generation, run results such as scenario run completed, scheduled run failures, comment mentions, AI cost alerts, and results of tests requested by external agents
- Clicking a notification takes you to the related screen (run details, scenario, and so on).
- Use the filter at the top to show **All** or only **External tests**, and click [Mark all read] to mark everything as read at once.
- **Mentions**: In comments on bug tickets, run history, datasets, and validation scripts, type `@` and pick a member, and that member gets a notification like "○○ mentioned ○○ in a comment".

## Member management

In the sidebar, go to **Project Management > Member Management** to invite project members and set their roles. There are two tabs, **Members** and **Pending**, and you can search by name or email and filter by role.

![Member management](../../ko/synceta/image/screens/members.png)

### Invite by email

1. Click [Invite Member].
2. Enter the **Emails to invite**. Separate multiple addresses with commas or line breaks (up to 20 at a time).
3. Choose a **Role** and click [Invite].

- If the person is already a SyncETA user, they become a member immediately and receive a notification email.
- If not, they receive an invitation email. When they sign up with that email, the project appears in their list with the role you chose. Until they sign up, they remain on the **Pending** tab, where you can [Resend email] or [Cancel invitation]. If the email fails to send, it's shown as "Email not sent".

### Change a member's role or remove a member

On each row of the **Members** tab, change the role or click [Remove from project]. Removed members can be invited again later. The owner gets an **Owner** badge and you get a **You** badge, and neither the owner nor yourself can be removed.

::: info
Only the **project owner** can invite members, change roles, or remove members. Other members see "Only the project owner can change this.", and the server blocks such requests under the same rule.
:::

## Role management

In the sidebar, go to **Project Management > Role Management** to set which menus each role can see and which actions it can perform. On the left is the **Role List** (with the number of members per role); on the right are the **Role Name** and **Allowed Permissions** of the selected role. Each member has one role per project, and the same person can have different roles in different projects.

![Role management](../../ko/synceta/image/screens/roles.png)

1. Click [Add Role] to create a "New Role". If a similar role exists, you can start with [Duplicate].
2. Enter the **Role Name**.
3. In **Allowed Permissions**, turn on permissions for each menu group (Home / Test Design & Run / Monitoring / Test Resources / Project Management).
   - **Show menu**: When off, that menu doesn't appear in the left sidebar.
   - **Action permissions**: Click the chips for each menu to turn them on. For example, New Scenario, Edit Scenario, Delete Scenario, Copy Scenario, and Download Scenario for scenarios; Create, Edit, Run Now, and Delete for the scheduler; Use for the chatbot
   - Use a group's [All] to turn everything on or off at once, and search with **Search menus and permissions**.
4. "n unsaved change(s)" is shown at the bottom. Save with [Save Role] or cancel with [Revert].

You can't [Delete Role] for your own role or a role that members are using. When a project is created, an **Admin** role with every permission turned on is created automatically.

### How permissions are applied

- The project owner and system administrators have every permission. Other members can use only the permissions allowed by their role.
- Permissions don't stop at hiding menus and buttons in the UI. The server API checks requests against the same permission codes, so actions that aren't allowed are rejected even if requested by another route.
- The [Chatbot](./assistant) follows the same permissions. It can't look up information from menus your role doesn't have, and it won't perform actions that aren't allowed on your behalf.
- Only the **project owner** can edit roles.
