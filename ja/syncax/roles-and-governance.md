---
title: "SyncAX 8大標準役割体系および Trust-by-Design ガバナンス"
description: "SyncAX の 8大標準役割 RBAC マトリクス、目的制限監視遮断ファイアウォール、k-anonymity 逆算防止、自動決定異議申立（Append-Only）を解説します。"
sidebarTitle: 8大役割・Trust-by-Design
sort: 3
---

# 8大標準役割体系＆Trust-by-Design ガバナンス

## 1. 8大標準役割 権限・プライバシー境界マトリクス

| 役割コード | 役割名 | 主な利用アプリ | データ範囲 | 主な責務 | 個人 M/M・DM 閲覧 |
| :--- | :--- | :--- | :--- | :--- | :---: |
| `role_employee` | 一般従業員 | ポータル (`web`) | `SELF` + 公開 | AI 同僚協業、スキル作成/実行、暗黙知承認、Opt-in・異議申立 | **本人のみ閲覧** |
| `role_skill_champion` | スキルリーダー | `web` + 一部 `admin` | `TEAM` | チームスキル SPOF 品質審査、昇格決裁、暗黙知促進 | **システム遮断** |
| `role_team_lead` | チーム長・部長 | `admin` + `web` | `DEPT_TREE` | 部署 AI 社員番号申請/昇格、匿名チーム AX 管制、FDE 要請 | **システム遮断** |
| `role_fde` | FDE 転換エンジニア | `admin` + `web` | `ASSIGNED_DEPT` | 登録率 vs 完結率ギャップ診断、RAG コネクタ・SPOF ルール調整 | **システム遮断** |
| `role_hr_ax` | HR / AX 推進 TF | `admin` + `web` | `ALL` (集計) | AI 社員番号公式人事台帳、貢献クレジット報奨、全社告知 | **システム遮断** |
| `role_exec` | 経営層 (C-Level) | `admin` (読取専用) | `ALL` (匿名集計) | 全社 AX ROI・成熟度ヒートマップ・AI 社員ポートフォリオ（書込/停止 403） | **システム遮断** |
| `role_security_dpo` | 情報セキュリティ / DPO | `admin` | `ALL` (監査) | 監視遮断テスト、自動決定異議処理、**AI キルスイッチ**、監査ログ | 遮断ログのみ |
| `role_admin` | プラットフォーム管理者 | `admin` + `web` | `ALL` (システム) | SSO・RBAC・動的メニュー・`sys_config`・AI プロンプト・A2A 運用 | **システム遮断** |

---

## 2. Trust-by-Design 4大技術セーフガード

1. **目的制限監視遮断ファイアウォール (`AxPurposeLimitationGuardService`)**: 個人別 M/M 採点や個人 DM・会議発話量ランキング照会を DB ルール（`PURPOSE_LIMITATION`）で検知し、HTTP 403 で即時遮断のうえ `SURVEILLANCE_BLOCKED` として永久記録します。
2. **小規模チーム `k-anonymity` 保護＆合算逆算（Differencing Leak）遮断**: 人数 5 名未満（`sync.ax.kpi.min-group-size`）の小規模チームは行単位でマスクするだけでなく、**上段の全社合計サマリ算出からも除外**して差分逆算を完全に封じます。
3. **自動決定への異議申立（個人情報保護法第37条の2準拠）Append-Only 台帳**: DPO による異議処理時も元レコードを更新せず `OBJECTION_RESOLVED` 後続レコードを追記することで、法的証跡の改ざん不能性を担保します。
4. **貢献者保護インセンティブ (`ax_credit_ledger`)**: 暗黙知インタビュー承認（`+150P`）および同僚による自律完結再利用（`+15P`/回）を永続クレジットとして作成者へ帰属させます。
