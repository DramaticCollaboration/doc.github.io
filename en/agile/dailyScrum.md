---
title: Daily Scrum
description: Standard operating procedures and role-based update templates for running an effective 15-minute Daily Scrum, including core principles, agenda timeboxes, and facilitation checklists.
head:
  - - meta
    - name: keywords
      content: Daily Scrum, scrum meeting, agile, agile methodology, Scrum Master, team collaboration, daily standup, how to run a scrum, resolving team blockers
  - - meta
    - property: og:title
      content: Daily Scrum
  - - meta
    - property: og:description
      content: Standard operating procedures and role-based update templates for running an effective 15-minute Daily Scrum, including core principles, agenda timeboxes, and facilitation checklists.
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/en/agile/dailyScrum
sort: 3000
---

# Daily Scrum Operations Guide

The Daily Scrum is a 15-minute timeboxed meeting held each day so the development team can synchronize work status and surface blockers early.

## 1. Core Operating Principles

1. **Fixed Time and Place**
   - Start at the same time every day (e.g., 10:00 AM).
   - Meet in the same room or dedicated online video channel.
2. **Participants**
   - Required: All development team members (Backend, Frontend, UI/UX, QA) and the Scrum Master (facilitator).
   - Optional: The Product Owner (PO) may attend as an observer.
3. **Format (15-Minute Timebox)**
   - Strictly limit the session to **15 minutes or less**.
   - Each member delivers a concise update (1–2 sentences) addressing **3 core items**:
     1. **Completed Yesterday**: Key issues finished or progressed on the previous workday.
     2. **Planned Today**: Issues targeted for execution or completion today.
     3. **Blockers**: Impediments causing delays or requiring cross-role alignment.
4. **Key Rules**
   - Focus on **status synchronization** rather than deep technical discussions.
   - Defer root-cause analysis and problem solving to separate follow-up sessions immediately after the Scrum with only the relevant owners.
   - Treat the session as **peer-to-peer team alignment**, not a managerial status report.

---

## 2. Standard 15-Minute Timebox Procedure

| Stage | Duration | Owner | Key Activities |
| :--- | :---: | :--- | :--- |
| **1. Opening & Board Review** | 2 min | Scrum Master | Share the sprint or Kanban board and review overall progress against the sprint goal. |
| **2. Role-Based Updates** | 10 min | Development Team | Backend, Frontend, UI/UX, and QA concisely share completed work, daily goals, and blockers. |
| **3. Blocker Capture & Assignment** | 2 min | Scrum Master | Log reported blockers separately and assign follow-up owners for post-Scrum resolution. |
| **4. Wrap-Up & Follow-Up Handoff** | 1 min | Scrum Master | Close the meeting on time; only members required for follow-up discussions remain. |

---

## 3. Role-Based Update Template and Log Example

### 3.1 Individual Update Template

```text
[Role / Area]
- Completed Yesterday: (Issue key and summary)
- Planned Today: (Issue key and daily objective)
- Blockers: (None, or specific impediment and required collaborator)
```

### 3.2 Role-Based Scrum Board Log Example

| Role | Completed Yesterday | Planned Today | Blockers | Scrum Master Follow-Up |
| :--- | :--- | :--- | :--- | :--- |
| **Backend** | Completed user auth API and unit tests | Implement user profile query API and optimize indexes | Elevated CPU utilization observed on staging DB server | Coordinate infrastructure inspection after standup |
| **Frontend** | Completed dashboard base layout and state store | Integrate chart components and connect REST APIs | Updated OpenAPI specification not yet published | Sync API contract with Backend immediately after standup |
| **UI/UX** | Finalized checkout UI specs and completed handoff | Draft admin settings wireframes | Responsive breakpoint rules require alignment | Schedule 15-minute alignment with Frontend |
| **QA** | Executed authentication regression test cases | Start payment workflow integration testing | Expected edge-case behaviors require clarification | Connect QA with Backend and PO after standup |

---

## 4. Operational Checklists

### 4.1 Facilitator (Scrum Master) Checklist

- [ ] Start on time every day at the fixed schedule and channel.
- [ ] Keep pacing within the 15-minute timebox.
- [ ] Guide every participant to focus strictly on **Completed Yesterday / Planned Today / Blockers**.
- [ ] Record all reported **blocking issues** on the board with assigned owners and follow-up schedules.
- [ ] Convene only the necessary participants for post-Scrum technical resolution.

### 4.2 Team Member Checklist

- [ ] Update issue statuses on the board prior to the meeting.
- [ ] Clarify top-priority tasks and target outcomes for the day.
- [ ] Identify any external dependencies or technical impediments in advance.

> **Sharing Guideline**: Keep individual updates concise (**1–2 sentences**). Hold problem-solving discussions separately after the Daily Scrum with only the relevant owners.
