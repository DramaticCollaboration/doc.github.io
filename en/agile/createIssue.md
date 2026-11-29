---
title: Issue Creation Prompt
description: Practical LLM prompt guide for generating standardized JIRA issue tickets (Summary, Description, Acceptance Criteria) and UI test scenarios automatically.
head:
  - - meta
    - name: keywords
      content: LLM prompt generation, prompt-based issue creation, AI prompt guide, prompt template, AI-assisted development, automated issue creation, sample data generation, UI scenario authoring, test automation tool, QA efficiency
  - - meta
    - property: og:title
      content: Issue Creation Prompt Guide
  - - meta
    - property: og:description
      content: Practical LLM prompt guide for generating standardized JIRA issue tickets (Summary, Description, Acceptance Criteria) and UI test scenarios automatically.
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/en/agile/createIssue
sort: 7000
---

# Issue Creation Prompt Guide

## Overview

This guide provides a standard LLM prompt template for converting raw requirement notes into structured **JIRA issue tickets (Title, Summary, Description, Acceptance Criteria, Priority)** accompanied by **UI verification scenarios**.

---

## 1. Standard Issue Creation Prompt Template

```text
I am creating a new issue in the issue tracking system for a Playwright-based test automation tool.
Based on the details below, draft the issue using the **JIRA Ticket Template** format.

Requirements:
1. Generate an issue **Title**
2. Format using the **JIRA Ticket Template**:
   - Summary
   - Description
   - Acceptance Criteria
   - Priority
3. Include example **UI Scenarios** that developers can reference during implementation

Issue Details:
{{Issue Details}}
```

---

## 2. Sample Input

```text
I am creating a new issue in the issue tracking system for a Playwright-based test automation tool.
Based on the details below, draft the issue using the **JIRA Ticket Template** format.

Requirements:
1. Generate an issue **Title**
2. Format using the **JIRA Ticket Template**:
   - Summary
   - Description
   - Acceptance Criteria
   - Priority
3. Include example **UI Scenarios** that developers can reference during implementation

Issue Details:
Add a sample data generation feature (similar to DBeaver) upon first login
```

---

## 3. Sample Output and Review Before Registration

Review and refine the generated draft—particularly scope and Acceptance Criteria—before registering the ticket in the issue tracker.

```markdown
## JIRA Ticket Example

**Title**
Add Automatic Sample Data and Sample Project/Scenario Generation on First Login

**Summary**
Add a feature that generates a sample project and sample scenarios when a new user logs in for the first time without any existing projects, improving initial onboarding.

**Description**
Currently, in the Playwright-based test automation tool, new users see only an empty screen on first login if no projects or scenarios exist.
To improve this experience, implement the following functionality:

1. On first login, if no projects exist, display a **confirmation dialog asking whether to generate samples**:
   * "Would you like to create a sample project and sample scenarios?"
2. If the user agrees, **automatically generate a sample project and sample scenarios**.
3. The generated sample project and scenarios must be visible in the UI and immediately runnable.

**Acceptance Criteria**

* [ ] Display a confirmation dialog when no projects exist on first login
* [ ] Automatically generate a sample project and sample scenarios when the user selects "Yes"
* [ ] Display the sample project in the UI project list
* [ ] Verify that the sample scenarios are executable and run as expected
* [ ] Do not generate anything when the user selects "No"
* [ ] Trigger this logic only on the user's initial login

**Priority**
Medium

**Labels**
* playwright
* onboarding
* enhancement

**Expected Benefits**
* Provide immediately runnable samples for new users
* Enable users to understand core workflows directly
* Improve initial onboarding by replacing an empty screen with sample data

---

## UI Scenario Examples

**Sample Project Name:** `Sample Project`

1. **Sample Scenario 1: Web Login Test**
   * Step 1: Open browser
   * Step 2: Navigate to URL (`https://example.com/login`)
   * Step 3: Enter account ID (`qa_sample_user`)
   * Step 4: Enter password (`<env_test_password>`)
   * Step 5: Click Login button
   * Step 6: Verify "Login successful" message

2. **Sample Scenario 2: API Health Check Test**
   * Step 1: Call `GET /api/health`
   * Step 2: Verify response status code is `200`
   * Step 3: Verify `"status": "ok"` in the response JSON

3. **Sample Scenario 3: Basic UI Verification Test**
   * Step 1: Navigate to the main page
   * Step 2: Verify the logo image is rendered on screen
   * Step 3: Click a primary navigation button and verify page transition
```
