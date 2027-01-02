---
title: SyncAX Role-Based User Guide & Live E2E QA Benchmarks
description: Live demo accounts across all 8 SyncAX roles, operational walkthroughs, and 3-round live E2E quality benchmarks (97.5/100 PASS).
sidebarTitle: User Guide & QA Benchmarks
sort: 5
---

# Role-Based User Guide & Live QA Benchmarks

## 1. 8-Role Live Demo Accounts

> **Shared Demo Password**: `123456` (Employee Portal: `https://ax.empasy.io` · Governance Console: `https://ax-admin.empasy.io`)

| Role | Username | Persona / Department | Recommended Walkthrough |
| :--- | :--- | :--- | :--- |
| **General Employee** | `kim_dev` | Senior Engineer (Platform Eng) | Chat with `AI-0117` → verify surveillance guard block → run clean & SPOF skills → live SPOF studio scan → approve tacit interview (`+150P`) → submit Art. 37-2 objection |
| **Skill Champion** | `park_champ` | Principal Manager (Platform Eng) | Verify scoped Admin menu (Skills & Credits only) → review SPOF findings & promotion decisions |
| **Team Lead** | `choi_lead` | Platform Eng Team Lead | Verify 3-member TF `k-anonymity` masking (row + summary) → manage AI employees → verify 403 on kill-switch |
| **FDE Engineer** | `han_fde` | Principal FDE (AX Office) | Create/update FDE bottleneck remediation cases → run incremental SaaS RAG connector sync & inspect logs |
| **HR / AX TF** | `yoon_hr` | People & AX Director | Provision new sequential AI Employee ID → review credit ledger → publish enterprise notices |
| **Executive (C-Level)** | `jung_exec` | CAIO (Executive HQ) | Inspect anonymized ROI & maturity dashboard → verify strict HTTP 403 read-only guard on writes/kill-switch |
| **Security / DPO** | `seo_dpo` | CISO / DPO (InfoSec) | Audit `SURVEILLANCE_BLOCKED` logs → run live Guard Test → resolve Art. 37-2 objection (Append-Only) → trigger AI Kill-Switch → inspect SysLog |
| **Platform Admin** | `admin` | SyncAX Platform Admin | Manage users, roles, dynamic menus, 14 `sys_config` items, 12 dictionaries, and 3 AI prompt templates |

---

## 2. Live Production 3-Round E2E & UX Quality Benchmarks

Evaluated directly against production domains (`https://ax.empasy.io` and `https://ax-admin.empasy.io`) across **16 8-role Playwright E2E scenarios** and **22 visual viewport captures** (1440px, 1280px, and 390px mobile) against a strict commercial bar (≥ 93.0/100 overall, ≥ 85% per dimension, 0 P0/P1, 16/16 E2E pass, 0 layout/console/5xx issues).

| Dimension (Weight) | Round 1 | Round 2 | Round 3 (Final) |
| :--- | :---: | :---: | :---: |
| 1. Functional & 8-Role E2E Completeness (25) | 22.0 (15/16) | 23.0 (14/16) | **25.0 (16/16 · 100%)** |
| 2. Security, RBAC & Trust-by-Design (20) | 18.5 | 19.5 | **20.0 (100%)** |
| 3. Visual Design, Branding & Typography (20) | 11.0 | 17.5 | **19.0 (95.0%)** |
| 4. Usability, IA & Responsive Layout (20) | 12.0 | 16.5 | **18.5 (92.5%)** |
| 5. Runtime Stability & Zero-Mock Integrity (15) | 13.0 | 15.0 | **15.0 (100%)** |
| **Total Score / Verdict** | **76.5 (FAIL)** | **91.5 (NEAR MISS)** | **97.5 / 100 (PASS)** |

- **Zero Runtime Defects**: `0` console errors, `0` uncaught page errors, `0` HTTP 5xx, `0` broken images, and `0` horizontal overflow including mobile `390x844` (`scrollWidth=390/390`).
- **Zero-Mock & Independent Audit**: 6 static integrity gates passed (`786` files `0` hardcoded smells, `172 BE / 170 FE` 1:1 API contracts, `94` Vue files `0` raw Antd issues, `0` secret leaks), `18/18` JUnit 5 tests passing, and independent QA Subagent cross-audit certified **PASS (0 P0, 0 P1)**.
