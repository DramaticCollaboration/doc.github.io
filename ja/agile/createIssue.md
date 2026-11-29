---
title: 課題作成プロンプト
description: LLMプロンプトを活用してJIRAチケットテンプレート（Summary・Description・Acceptance Criteria）とUIテストシナリオを標準化・自動生成するための実践ガイドです。
head:
  - - meta
    - name: keywords
      content: LLMプロンプト生成, プロンプトベースの課題作成, AIプロンプトガイド, プロンプトテンプレート, AI支援開発, 課題の自動生成, サンプルデータ生成, UIシナリオ作成, テスト自動化ツール, QA効率化
  - - meta
    - property: og:title
      content: 課題作成プロンプトガイド
  - - meta
    - property: og:description
      content: LLMプロンプトを活用してJIRAチケットテンプレート（Summary・Description・Acceptance Criteria）とUIテストシナリオを標準化・自動生成するための実践ガイドです。
  - - meta
    - property: og:image
      content: https://doc.empasy.com/images/favicon.png
  - - meta
    - property: og:url
      content: https://doc.empasy.com/ja/agile/createIssue
sort: 7000
---

# 課題作成プロンプトガイド

## 概要

本ガイドでは、要件メモを標準化された **JIRAチケットテンプレート（Title、Summary、Description、Acceptance Criteria、Priority）** および **UI検証シナリオ** へ変換するためのLLMプロンプトテンプレートを提供します。

---

## 1. 標準課題作成プロンプトテンプレート

```text
Playwrightベースのテスト自動化ツールの課題管理システムで、新しい課題を作成します。
以下の内容をもとに、**JIRAチケットテンプレート**形式で作成してください。

リクエスト事項:
1. 課題の**タイトル(Title)**を生成
2. **JIRAチケットテンプレート**形式で作成
   - Summary
   - Description
   - Acceptance Criteria
   - Priority
3. 開発時に参照できる**UIシナリオ**例を含める

課題内容:
{{課題内容}}
```

---

## 2. 入力例

```text
Playwrightベースのテスト自動化ツールの課題管理システムで、新しい課題を作成します。
以下の内容をもとに、**JIRAチケットテンプレート**形式で作成してください。

リクエスト事項:
1. 課題の**タイトル(Title)**を生成
2. **JIRAチケットテンプレート**形式で作成
   - Summary
   - Description
   - Acceptance Criteria
   - Priority
3. 開発時に参照できる**UIシナリオ**例を含める

課題内容:
初回ログイン時にDBeaverのようなサンプルデータ生成機能を追加
```

---

## 3. 出力例および確認後の課題登録

生成された下書きについて、担当者が対象範囲と受入基準（Acceptance Criteria）を確認・修正したうえで課題管理システムへ登録します。

```markdown
## JIRAチケット例

**Title**
初回ログイン時のサンプルデータおよびサンプルプロジェクト／シナリオ自動生成機能の追加

**Summary**
新規ユーザーが初回ログインした際、プロジェクトが存在しない場合にサンプルプロジェクトとシナリオを生成することで、初期オンボーディング体験を改善する機能を追加します。

**Description**
現在のPlaywrightベーステスト自動化ツールでは、新規ユーザーが初回ログイン時にプロジェクトやシナリオが存在しない場合、空の画面のみが表示されます。
これを改善するため、以下の機能を実装します:

1. 初回ログイン時にプロジェクトが存在しない場合、**サンプル生成有無の確認ポップアップ**を表示
   * 「サンプルプロジェクトとシナリオを生成しますか？」
2. ユーザーが同意した場合、**サンプルプロジェクトとサンプルシナリオを自動生成**
3. 生成されたサンプルプロジェクトとシナリオはUI上で確認でき、即座に実行可能

**Acceptance Criteria**

* [ ] 初回ログイン時にプロジェクトが存在しない場合、ポップアップが表示されること
* [ ] 「はい」を選択した場合、サンプルプロジェクトおよびサンプルシナリオが自動生成されること
* [ ] サンプルプロジェクトがUIのプロジェクト一覧に表示されること
* [ ] サンプルシナリオが実行可能であり、正常に動作することを確認できること
* [ ] 「いいえ」を選択した場合、生成されないこと
* [ ] 当該ロジックは初回ログイン時のみ実行されること

**Priority**
Medium

**Labels**
* playwright
* onboarding
* enhancement

**Expected Benefits**
* 新規ユーザーへ即座に実行可能なサンプルを提供
* ツールの活用フローに対する直感的な理解を支援
* 空画面の代わりに基本サンプルデータを提供することによるオンボーディング改善

---

## UIシナリオ例

**サンプルプロジェクト名:** `Sample Project`

1. **サンプルシナリオ 1: Webログインテスト**
   * Step 1: ブラウザを開く
   * Step 2: URLへ移動 (`https://example.com/login`)
   * Step 3: アカウントID入力 (`qa_sample_user`)
   * Step 4: パスワード入力 (`<環境変数テストパスワード>`)
   * Step 5: ログインボタンをクリック
   * Step 6: 「ログイン成功」メッセージを確認

2. **サンプルシナリオ 2: APIヘルスチェックテスト**
   * Step 1: `GET /api/health` を呼び出し
   * Step 2: レスポンスステータスコード `200` を確認
   * Step 3: レスポンスJSON内の `"status": "ok"` 値を確認

3. **サンプルシナリオ 3: 基本UI検証テスト**
   * Step 1: メインページへ移動
   * Step 2: 画面内のロゴ画像が表示されているか確認
   * Step 3: 主要メニューボタンをクリック後、ページ遷移を確認
```
