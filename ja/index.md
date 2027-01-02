---
layout: home
title: "SyncVerse 製品群 公式技術ドキュメント・開発者ガイド"

hero:
    name: "エムパシー技術ドキュメント"
    text: "SyncVerse 製品群 導入・構成・連携ガイド"
    tagline: "共通基盤（SyncBoot）上の中核6製品と用途別5モジュールの構成、API仕様、運用ガイドの公式ドキュメントです。"
    actions:
      - text: 連携構造を見る
        link: /ja/ecosystem/
        theme: brand
      - text: 技術用語集
        link: /ja/glossary/
        theme: alt
      - text: 統合デモポータル ↗
        link: https://demo.empasy.io/ja/
        theme: alt

head:
  - - meta
    - name: keywords
      content: エムパシー技術ドキュメント, Empasy Docs, SyncVerse 製品群 マニュアル, SyncVerse, SyncETA, SyncBoot, SyncCMS, SyncInsight, SyncLLM, SyncCrawl, SyncAPIM, SyncWatch, SyncShop, SyncOps, API ドキュメント
  - - meta
    - property: og:title
      content: "エムパシー技術ドキュメント (Empasy Docs) — SyncVerse 製品群 公式開発・運用ガイド"
  - - meta
    - property: og:description
      content: "Empasy SyncVerse 製品群 中核ソリューション6種および目的別拡張モジュール5種の導入、アーキテクチャ、API連携、運用ガイドを提供します。"
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/ja/

footer: Copyright © 2026 Empasy Inc. All rights reserved.
---

<div id="solutions"></div>

## 本ドキュメントポータルの役割

> 本サイト（`doc.empasy.com`）は、**開発者およびシステム運用者向けの公式技術マニュアルおよび技術用語の信頼できる唯一の情報源（SSOT）**です。
> 非開発者向けのわかりやすい製品紹介は[株式会社エムパシー公式サイト（empasy.io）](https://empasy.io/ja/pages/index.html)の各製品ページで、インストール不要のライブデモは[統合デモポータル（demo.empasy.io）](https://demo.empasy.io/ja/)でご利用いただけます。また、エコシステム全体の標準技術用語は[全社技術用語集（/ja/glossary/）](/ja/glossary/)でご確認いただけます。

---

## 単一の共通基盤とモジュール一覧

SyncVerse 製品群 は互いに関連性のない11個の個別システムを別々に構築したものではなく、**共通のバックオフィス・認証・監査基盤（`SyncBoot` および共通モジュール）上で、実際の企業プロジェクトで繰り返し必要とされた業務機能をモジュール単位で整理したアーキテクチャ**です。

必要な領域から始めて、後から他のモジュールをつなぐ際も権限体系と共通仕様（REST / MCP）をそのまま使えます。上部の構成図からAPIパスと連携関係を確認するか、下記の一覧から各ガイドへ移動できます。

### 中核ソリューション 6種

| ソリューション | 役割概要 | ドキュメント |
| :--- | :--- | :--- |
| **SyncVerse** | 5段階設計スタジオ・Word/Excel成果物の自動最新化、15種+コーディングAI隔離切替、AI DBA点検、職務分離承認およびスナップショット復旧 | [SyncVerse ガイド →](/ja/syncverse/) |
| **SyncETA** | 正式登録特許 第10-2979038号 · 7,000+ URL実証 · 確定回帰の追加LLM課金0円 · 3モデルAI多数決交差判定 · Web・実機(Android/iOS)ビジョンAI QA | [SyncETA ガイド →](/ja/synceta/) |
| **SyncLLM** | AI仲介手数料0%（原価直結）、可逆個人情報置換・原文復元、部署別予算上限遮断、CPU軽量フィルタ（GPU 0円）および2026 AI基本法監査台帳 | [SyncLLM ガイド →](/ja/syncllm/) |
| **SyncAPIM** | コード・証明書修正0行（eBPF/プロキシ）、セキュリティ区域別サーバ間通信マップ、誤検知事前検証付き無停止仮想パッチ、CPU AI検知・開発者ポータル | [SyncAPIM ガイド →](/ja/syncapim/) |
| **SyncBoot** | Spring Boot 4.0・Java 25・PostgreSQL 18.6 ベース 50種+企業SIキット、再デプロイ0回権限・暗号化、行（Row）隔離および18種+経営ポータル | [SyncBoot ガイド →](/ja/syncboot/) |
| **SyncCMS** | ノーコードビジュアルビルダー・AIウィジェット、文単位AIファクトチェック、自動A/B実験、SEO・GEO事前診断、段落差分承認および韓・英・日用語集翻訳 | [SyncCMS ガイド →](/ja/synccms/) |

### 目的別拡張モジュール 6種

| 領域 | ソリューション | 役割概要 | ドキュメント |
| :--- | :--- | :--- | :--- |
| **データ・分析** | **SyncInsight** | 原本非複製 HWPX・PDF・大容量CSV/Parquet・DB横断分析（NL2SQL）、生成SQL・出典の透明公開および読み取り専用・部署ACL隔離 | [SyncInsight ガイド →](/ja/syncinsight/) |
| **データ・分析** | **SyncCrawl** | AI初回学習→低コスト固定API収集（反復AI課金0円）、サンプル検証付き自己修復、失敗ブラウザ録画映像、クリーンMarkdown Web-to-RAG | [SyncCrawl ガイド →](/ja/synccrawl/) |
| **セキュリティ管理** | **SyncWatch** | KISA・NVD・CISA＋閉域網オフライン配布収集、社内SBOM精密照合、AI・API・コード3方向自動変換、2名電子署名配布・4段階局所隔離 | [SyncWatch ガイド →](/ja/syncwatch/) |
| **業務・サービス** | **SyncShop** | 9モジュール独立分散マイクロサービス（MSA）自社EC、最低利益保護ガード・スナップショット即時復元、管理者MD AI・購入者AI | [SyncShop ガイド →](/ja/syncshop/) |
| **業務・サービス** | **SyncOps** | 二重単価リアルタイム損益（P&L）、90日資金繰り予測、AI税務（法人カード・銀行/税務・付加価値税）、KOSA要員/入札経歴書、下請15日・4大保証 | [SyncOps ガイド →](/ja/syncops/) |
| **業務・AX転換** | **SyncAX** | AI社員番号（AI-0117）人事台帳、ノーコード業務スキル化（2時間→40秒）、SPOF静的ゲート、暗黙知インタビュー・貢献クレジット、ACL RAG、監視遮断・k-anonymity ROI | [SyncAX ガイド →](/ja/syncax/) |

---

## 開発標準・プロジェクト方法論・資料室

| 区分 | 内容概要 | リンク |
| :--- | :--- | :--- |
| **全社技術用語集** | MCP、A2A、AgentScope Java、NL2SQL、GraphRAG、HITL、eBPF、FinOps など標準技術用語の定義 | [全社技術用語集 →](/ja/glossary/) |
| **共通モジュールおよび SDK** | 共通コア（`sync-core`）、ドメイン共通モジュール（`sync-module-*`）、連携 SDK ガイド | [開発者センター →](/ja/sdk/) · [共通モジュール →](/ja/ecosystem/shared-modules-and-sdk) |
| **事業全周期方法論** | 提案・分析・設計・実装・テスト・移行の6段階遂行手順および点検基準 | [方法論概要 →](/ja/methodology/) |
| **標準成果物様式（125種）** | 90-8-2 全社標準フォーマットで統一された段階別オフィス文書125種、同期マークダウン14種、規模別 Tailoring プリセット | [標準成果物様式 →](/ja/methodology/enterprise-document-templates) |
| **アジャイルおよび Git 協業** | スクラムバン（Scrumban）運用手順、Git ブランチ戦略、スプリントチェックリスト | [アジャイルガイド →](/ja/agile/) |
| **紹介資料・提案書（PDF）** | 要約パンフレット、統合提案書および製品別個別提案書 PDF 一覧 | [提案書資料室 →](/ja/proposals/) |
| **SyncETA インストーラー** | Windows・macOS デスクトップアプリ公式ダウンロードページ | [SyncETA ダウンロード ↗](https://empasy.io/ja/download_eta.html) |

---

## 主な現場実証およびアーキテクト実績

株式会社エムパシーは**正式登録特許 第10-2979038号（2026年6月登録）**、**革新成長型ベンチャー企業認証（第20261111030084号）**、**企業附設研究所**を基盤に、27年実績（1999年〜）の首席アーキテクトと直営3研究開発チームで SyncVerse 製品群を磨き上げてきました。秘密保持契約（NDA）に基づき顧客企業の実名および個別契約数値は非公開とし、法人直接実証とアーキテクト実績を透明に区別して記載します。

| 区分・産業分野 | 適用モジュール | 主な実証・実施内容 |
| :--- | :--- | :--- |
| **法人実証 · グローバル電子・EC ＆ エドテック** | **SyncETA** | グローバル多言語サイト **7,000+ URL** 自動品質診断の実証および国内代表大規模エドテック向けリリース前定期QA自動化を構築 |
| **法人実証 · グローバルK-ビューティー ＆ 大手製造** | **SyncVerse · SyncCrawl** | グローバルK-ビューティー企業向け実戦AIエージェント運用および大手製造・素材グループ向け低コスト固定API収集（`SyncCrawl`）を実証 |
| **27年アーキテクト · 大手製造・モビリティ・IT** | **SyncBoot · SyncCMS** | 大規模業務システム・バックオフィス刷新、標準権限・電子決裁および海外法人多言語ポータル統合の設計知見を製品標準化 |
| **27年アーキテクト · 情報セキュリティ・公共教育** | **SyncAPIM · SyncWatch** | 大容量リアルタイムセキュリティ・運行監視および広域公共教育データ基盤の構築知見を閉域網防御設計へ結実 |
