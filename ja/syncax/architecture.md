---
title: "SyncAX システム構成および SPOF・暗黙知エンジン"
description: "SyncAX の 4-Tier トポロジ、SPOF 静的品質ゲートと暗黙知資産化ループ、SyncLLM Soft Fallback および PostgreSQL 18.6 Append-Only セキュリティ構造を解説します。"
sidebarTitle: システム構成・SPOFエンジン
sort: 2
---

# SyncAX システム構成・SPOF エンジン

## 1. 4-Tier 統合トポロジ

```mermaid
flowchart TB
    subgraph Edge ["1. Edge & API Security"]
        DNS["Route 53\nax.empasy.io / ax-admin.empasy.io"]
        Caddy["Caddy TLS\n外部 /api/v1/ax/mcp/* -> HTTP 403"]
        APIM["SyncAPIM Gateway\n/api/v1/ax/** 1:1 ルーティング"]
    end
    subgraph UI ["2. Dual Frontend"]
        Web["従業員ポータル (Vue 3 · :3126)\nAI同僚 / ランチャー / スタジオ / 暗黙知 / マイAX"]
        Admin["ガバナンスコンソール (Vben BACK · :3127)\nダッシュボード / AI社員番号 / SPOF / FDE / コネクタ / プライバシー"]
    end
    subgraph Server ["3. SyncAX Server (Java 25 · Spring Boot 4.0.9 · :18101)"]
        Svc["5大ドメイン Service\nAiEmployee / SkillWorkforce / SpofScanner / WorkspaceFde / PurposeGuard"]
        Mcp["AxMcpController (10大 MCP ツール + ツール別 RBAC)"]
    end
    subgraph Data ["4. Data & SyncVerse 製品群 A2A"]
        PG["PostgreSQL 18.6 (sync_ax)\nsync_ax_app 最小権限 + 監査2種 Append-Only"]
        Suite["SyncLLM (Soft Fallback) · SyncVerse · SyncInsight · SyncOps"]
    end

    DNS --> Caddy --> APIM --> Svc
    Caddy --> Web
    Caddy --> Admin
    Svc --> PG
    Mcp <--> Suite
```

---

## 2. SPOF 静的品質ゲート＆暗黙知資産化ループ

```mermaid
sequenceDiagram
    actor Emp as 従業員
    participant Portal as スタジオ / ランチャー
    participant Spof as AxSpofScannerService
    participant Skill as AxSkillWorkforceService
    participant DB as PostgreSQL (sync_ax)

    Emp->>Portal: SKILL.md 作成後にリアルタイム SPOF スキャン
    Portal->>Spof: POST /api/v1/ax/skills/scan-spof
    Spof->>DB: ax_spof_rule (enabled=true) 正規表現検証
    Spof-->>Portal: スコア + 等級 (CLEAN / WARNING_SPOF / BLOCKED_UNSAFE)

    Emp->>Portal: SPOF 警告スキルを実行
    Portal->>Skill: POST /api/v1/ax/skills/{id}/execute
    Skill->>DB: HUMAN_ESCALATED 記録 + 暗黙知インタビュー生成
    Skill-->>Portal: 安全エスカレーション領収書 + インタビュー導線

    Emp->>Portal: 判断基準を入力して同意承認
    Portal->>Skill: POST /api/v1/ax/skills/tacit/{id}/respond (approve=true)
    Skill->>DB: 冪等チェック -> スキル自動パッチ + 版更新 + 再スキャン + +150P付与
    Skill-->>Portal: 自律完結昇格＆貢献クレジット記録完了
```

---

## 3. `SyncLLM` Soft Fallback 無停止切替

- AI デジタル社員の月間トークン使用率が **95% 以上** に達し、`sync.ax.llm.soft-fallback-enabled=true` の場合、HTTP 403/429 で業務を停止させず自動的に軽量モデル（`tier-3-economy`）へフォールバックします。
- 切替履歴は `ax_skill_run_log.degraded_model_used` および `ax_chat_message.degraded_fallback` に記録され、UI バッジ・実行領収書へ透明に表示されます。

---

## 4. DB 最小権限および Append-Only 監査台帳保護

6-File DB SSOT（`00_extensions.sql`〜`05_sample_dev.sql`）は `ON CONFLICT` なしの純粋 `INSERT` で構成され、アプリ実行アカウント `sync_ax_app` から 2 大監査テーブルの更新・削除権限を DB エンジン層で剥奪しています。

```sql
REVOKE UPDATE, DELETE, TRUNCATE ON TABLE public.ax_ai_employee_lifecycle_log FROM "sync_ax_app";
GRANT INSERT, SELECT ON TABLE public.ax_ai_employee_lifecycle_log TO "sync_ax_app";

REVOKE UPDATE, DELETE, TRUNCATE ON TABLE public.ax_privacy_consent_log FROM "sync_ax_app";
GRANT INSERT, SELECT ON TABLE public.ax_privacy_consent_log TO "sync_ax_app";
```
