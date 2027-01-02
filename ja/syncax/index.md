---
title: "SyncAX 概要 — エンタープライズ AI デジタル社員（AI社員番号）・業務スキル化・暗黙知 AX プラットフォーム"
description: "AI社員番号人事台帳、ノーコード業務スキル化（2時間→40秒）、SPOF静的品質ゲート、エスカレーション暗黙知インタビュー・貢献クレジット、ACL準拠SaaS RAG、監視遮断・k-anonymity対応AX成果プラットフォーム SyncAX の公式技術ドキュメントです。"
sidebarTitle: 概要
sort: 1
---

# SyncAX 概要 (Enterprise AX Workforce Platform)

> **ライブ環境体験**: 従業員ポータル（[https://ax.empasy.io](https://ax.empasy.io){target="_blank" rel="noopener"}）およびガバナンス管理コンソール（[https://ax-admin.empasy.io](https://ax-admin.empasy.io){target="_blank" rel="noopener"}）にて、8大標準役割の全シナリオをご確認いただけます。

**SyncAX (`SYNC_AX`, `com.empasy.sync.ax`)** は、企業の AI トランスフォーメーション（AX）が監視型評価や「形だけのスキル（SPOF）」量産で停滞しないよう設計された、**AI デジタル社員（AI社員番号）・全従業員業務スキル化・暗黙知資産化・信頼基盤（Trust-by-Design）AX 成果プラットフォーム**です。

---

## 1. 主要諸元および接続情報

| 項目 | 標準仕様 |
| :--- | :--- |
| **エージェント識別コード** | `SYNC_AX` (`sync-ax`) |
| **Maven 座標系** | `com.empasy.sync.ax:sync-ax-server` (Spring Boot 4.0.9, Java 25, AgentScope Java) |
| **標準 API Prefix** | `/api/v1/ax/**` (動的メニュー API: `/api/v1/ax/sys/permission/getUserPermissionByToken`) |
| **従業員ポータル (Web/Mobile)** | ローカル: `http://localhost:3126` / クラウド: `https://ax.empasy.io` (`@empasy/sync-ax-web`) |
| **ガバナンスコンソール (Admin)** | ローカル: `http://localhost:3127` / クラウド: `https://ax-admin.empasy.io` (`@empasy/sync-ax-admin`, Vben `PermissionModeEnum.BACK`) |
| **バックエンド API & MCP サーバー** | ホスト: `18101:8080` · 10大標準 A2A MCP ツール（外部 `/api/v1/ax/mcp/*` は HTTP 403 遮断） |
| **データベース** | PostgreSQL 18.6 (`pgvector`), `sync_ax`, 6-File SSOT, 17 `ax_*` ドメインテーブル, 最小権限ロール + Append-Only 監査台帳 2種 |

---

## 2. 5大コア製品ピラー

```mermaid
flowchart TB
    SX["SyncAX Enterprise AX Workforce Platform"]
    P1["1. AI デジタル社員 (AI社員番号台帳)\nAI-0117 発行・入社〜退職 Append-Only・DPO キルスイッチ"]
    P2["2. ノーコードスキルスタジオ＆ランチャー\n非開発職 SKILL.md 作成・2時間 → 40秒 実測短縮"]
    P3["3. SPOF 静的品質ゲート＆暗黙知資産化\n「〇〇課長へ確認」遮断・自動インタビュー・+150P 付与"]
    P4["4. 協業ツール ACL 準拠 増分 RAG\nSlack・Notion・Mail・Confluence・DM除外・PIIマスク"]
    P5["5. Trust-by-Design AX ROI＆FDE診断\n個人監視遮断・k-anonymity・Soft Fallback 無停止切替"]

    SX --> P1
    SX --> P2
    SX --> P3
    SX --> P4
    SX --> P5
```

1. **AI デジタル社員（AI社員番号）ライフサイクル統制**: AI エージェントへ正式な社員番号（`AI-0117`）、所属部署、責任管理者（Sponsor）、RAG 許可範囲、トークン予算を付与し、入社→試用（HITL）→在籍→休職（キルスイッチ）→退職（権限一括回収）の全履歴を Append-Only 監査台帳で永続管理します。
2. **全従業員ノーコード業務スキル化＆ワンクリックランチャー**: 非開発部門（企画・マーケティング・人事・経理）も定型業務をマークダウンと入力フォームでスキル化し、ポータルや Slack から 40 秒で実行できます。
3. **SPOF 静的品質ゲート＆エスカレーション起点の暗黙知資産化**: 「〇〇課長へ確認」「手動で処理」、サービス再起動前の決済ロック漏れといった属人スキルを DB 正規表現ルールで遮断し、実行時のエスカレーション直後に 1〜2 問の自発的インタビュー承認で自動パッチ適用と **`+150P`** 貢献クレジットを付与します。
4. **協業ツール ACL 準拠の社内 RAG**: Slack・Notion・社内メール（Opt-in）・Confluence を増分収集しつつ、個人 DM・人事・労組チャネルを永久除外し、`ax_rag_acl_mapping` で部署・個人 ACL を 100% 厳守します。
5. **信頼基盤 AX ROI＆FDE ボトルネック診断**: `PurposeLimitationGuard` で個人 M/M・メッセンジャー監視を技術的に封じ、最小 5 名 `k-anonymity` 匿名集計（小規模チームを上段合計からも除外）と FDE ワークベンチで真のリードタイム短縮を立証します。

---

## 3. 主要運用画面（ライブ環境検証キャプチャ）

### 1. 従業員ポータル — AI 同僚ホーム＆ACL RAG 対話
![SyncAX 従業員ポータル AI 同僚ホーム](/images/screenshots/sync-ax/screen_01.png)

### 2. 従業員ポータル — 社内スキルランチャー ワンクリック実行
![SyncAX 社内スキルランチャー](/images/screenshots/sync-ax/screen_02.png)

### 3. 従業員ポータル — ノーコードスキルスタジオ リアルタイム SPOF 検査
![SyncAX ノーコードスキルスタジオ SPOF スキャン](/images/screenshots/sync-ax/screen_03.png)

### 4. ガバナンスコンソール — チーム・本部 匿名 AX ROI ダッシュボード (`k-anonymity`)
![SyncAX 匿名 AX ROI ダッシュボード](/images/screenshots/sync-ax/screen_04.png)

### 5. ガバナンスコンソール — AI デジタル社員（AI社員番号）人事台帳
![SyncAX AI社員番号人事台帳](/images/screenshots/sync-ax/screen_05.png)

### 6. ガバナンスコンソール — プライバシー・監視遮断監査＆異議申立センター
![SyncAX プライバシー・監視遮断監査センター](/images/screenshots/sync-ax/screen_06.png)

---

## 4. ドキュメント構成のご案内

* **[システム構成・SPOFエンジン](./architecture)**: 4-Tier トポロジ、SPOF・暗黙知資産化シーケンス、`SyncLLM` Soft Fallback、PostgreSQL 18.6 Append-Only セキュリティ設計
* **[8大役割・Trust-by-Design](./roles-and-governance)**: 8大標準役割 RBAC マトリクス、目的制限ファイアウォール、`k-anonymity` 逆算防止、自動決定への異議申立
* **[REST API・MCP・DBスキーマ](./api-and-mcp)**: `/api/v1/ax/**` 標準 REST API、10大 A2A MCP ツール（ツール別 RBAC）、17 `ax_*` テーブル仕様
* **[役割別ガイド・品質検証](./user-guide)**: 8大役割デモアカウント、実務手順および実運用サーバー 3 ラウンド E2E 品質評価（97.5/100 PASS）結果
