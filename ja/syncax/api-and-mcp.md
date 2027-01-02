---
title: "SyncAX REST API・10大 MCP ツールおよび DB スキーマ仕様"
description: "SyncAX 標準 REST API (/api/v1/ax/**)、ツール別 RBAC を強制する 10大 A2A MCP ツール、PostgreSQL 18.6 17ドメインテーブル (ax_*) の仕様書です。"
sidebarTitle: REST API・MCP・DBスキーマ
sort: 4
---

# REST API・A2A MCP ツール＆DB スキーマ仕様

## 1. 標準 REST API (`/api/v1/ax/**`)

| 領域 | Base Path | 主要エンドポイント | 許可役割 |
| :--- | :--- | :--- | :--- |
| **認証・動的メニュー** | `/api/v1/ax/sys` | `POST /login`, `POST /logout`, `GET /user/getUserInfo`, `GET /permission/getUserPermissionByToken` | Public / Authenticated |
| **AI 社員番号台帳** | `/api/v1/ax/ai-employees` | `GET /list`, `GET /{id}/lifecycle`, `POST /provision`, `PUT /{id}`, `POST /{id}/transition`, **`POST /{id}/kill-switch`** | 発行: `ADMIN,HR_AX,TEAM_LEAD` ・ 停止: **`ADMIN,SECURITY_DPO`** |
| **スキル・SPOF・暗黙知** | `/api/v1/ax/skills` | `GET /list`, `POST /save`, `POST /scan-spof`, `POST /{id}/decide`, `POST /{id}/execute`, `GET /tacit/list`, `POST /tacit/{id}/respond`, `GET /credits/list` | 実行/作成: 全員 ・ 決裁: `SKILL_CHAMPION,TEAM_LEAD,FDE,SECURITY_DPO,ADMIN` |
| **AI 同僚チャット** | `/api/v1/ax/chat` | `GET /history`, `POST /send` | Authenticated（監視遮断自動検査） |
| **AX ROI・マイAX** | `/api/v1/ax/dashboard` | `GET /overview`, `GET /my-ax`, `GET /departs` | Overview: 統制 6 役割 ・ `my-ax`: 本人 (`SELF`) 専用 |
| **FDE ボトルネック診断** | `/api/v1/ax/fde` | `GET /cases`, `POST /cases/save` | 閲覧: 5 役割 ・ 登録/編集: `ADMIN,FDE,TEAM_LEAD` |
| **協業ツール ACL RAG** | `/api/v1/ax/connectors` | `GET /list`, `GET /sync-runs`, `POST /save`, `POST /{id}/sync`, `GET /rag/search` | 同期: `ADMIN,FDE,SECURITY_DPO` ・ 検索: 全員 (ACL 適用) |
| **プライバシー監査** | `/api/v1/ax/privacy` | `GET /logs`, `POST /consent`, `POST /objections/{id}/resolve`, `POST /guard-check` | 提出: 全員 ・ 処理/試験: `ADMIN,SECURITY_DPO` |
| **SPOF・遮断ルール** | `/api/v1/ax/spof-rules` | `GET /list`, `POST /save` | 編集: `ADMIN,SECURITY_DPO,FDE`（正規表現構文検証） |

---

## 2. 10大標準 A2A MCP ツール (`/api/v1/ax/mcp`)

> **エッジ防御ポリシー**: 外部インターネットからの `/api/v1/ax/mcp/*` 直接呼出は Caddy エッジで **HTTP 403 Forbidden** により遮断され、内部ネットワークの `ROLE_A2A_SERVICE` および認可管理者のみツール別最小権限 RBAC の下で実行可能です。

| # | ツール名 | ツール別最小許可役割 | 概要 |
| :-: | :--- | :--- | :--- |
| 1 | `ax_provision_ai_employee` | `ADMIN`, `HR_AX`, `TEAM_LEAD`, `A2A_SERVICE` | AI 社員番号自動採番・部署配置 |
| 2 | `ax_revoke_ai_employee` | **`ADMIN`, `SECURITY_DPO`, `A2A_SERVICE`** | 緊急キルスイッチ発動・トークン回収 |
| 3 | `ax_execute_skill` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | 業務スキル実行および短縮時間・フォールバック計測 |
| 4 | `ax_scan_skill_spof` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | スキル本文の SPOF・セキュリティ静的スキャン |
| 5 | `ax_propose_tacit_patch` | `ADMIN`, `FDE`, `TEAM_LEAD`, `A2A_SERVICE` | 待機中暗黙知の照会または承認パッチ適用 |
| 6 | `ax_search_enterprise_rag` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | 呼出元 ACL 適用の社内協業ツール RAG 検索 |
| 7 | `ax_diagnose_team_ax_bottleneck` | `ADMIN`, `FDE`, `TEAM_LEAD`, `HR_AX`, `A2A_SERVICE` | 部署別 FDE ボトルネック診断ケース照会 |
| 8 | `ax_get_team_ax_roi` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | `k-anonymity` 準拠 匿名 AX ROI サマリ取得 |
| 9 | `ax_sync_saas_connector` | `ADMIN`, `FDE`, `SECURITY_DPO`, `A2A_SERVICE` | 協業ツール増分収集・PII マスク実行 |
| 10 | `delegate_intent` | `ADMIN`, `HR_AX`, `FDE`, `TEAM_LEAD`, `SECURITY_DPO`, `A2A_SERVICE` | 監視遮断検査後の自然言語 A2A 業務委任 |

---

## 3. PostgreSQL 18.6 ドメインテーブル 17種 (`02_schema_domain.sql`)

| 領域 | テーブル一覧 | 特徴 |
| :--- | :--- | :--- |
| **AI デジタル社員** | `ax_ai_employee`, **`ax_ai_employee_lifecycle_log`** | 社員番号 `UK`、ライフサイクル台帳 **Append-Only** |
| **スキル＆SPOF** | `ax_spof_rule`, `ax_skill_catalog`, `ax_skill_version`, `ax_skill_spof_finding`, `ax_skill_run_log` | DB 動的正規表現、実測短縮時間・Soft Fallback 記録 |
| **暗黙知＆報酬** | `ax_tacit_interview_candidate`, `ax_credit_ledger` | 冪等パッチ適用および永続貢献クレジット |
| **協業ツール ACL RAG** | `ax_connector_source`, `ax_connector_sync_run`, `ax_rag_document`, `ax_rag_acl_mapping`, `ax_chat_message` | 許可/除外チャネル、PII マスク集計、ACL ミラーリング |
| **FDE＆信頼監査** | `ax_fde_bottleneck_case`, `ax_team_kpi_snapshot`, **`ax_privacy_consent_log`** | リードタイム追跡、`k-anonymity` 集計、プライバシー台帳 **Append-Only** |
