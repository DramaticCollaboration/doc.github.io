import{_ as a,c as i,o as n,a5 as e}from"./chunks/framework.D142L0eF.js";const d=JSON.parse('{"title":"課題作成プロンプト","description":"LLMプロンプトを活用してJIRAチケットテンプレート（Summary・Description・Acceptance Criteria）とUIテストシナリオを標準化・自動生成するための実践ガイドです。","frontmatter":{"title":"課題作成プロンプト","description":"LLMプロンプトを活用してJIRAチケットテンプレート（Summary・Description・Acceptance Criteria）とUIテストシナリオを標準化・自動生成するための実践ガイドです。","head":[["meta",{"name":"keywords","content":"LLMプロンプト生成, プロンプトベースの課題作成, AIプロンプトガイド, プロンプトテンプレート, AI支援開発, 課題の自動生成, サンプルデータ生成, UIシナリオ作成, テスト自動化ツール, QA効率化"}],["meta",{"property":"og:title","content":"課題作成プロンプト | Empasy Docs"}],["meta",{"property":"og:description","content":"LLMプロンプトを活用してJIRAチケットテンプレート（Summary・Description・Acceptance Criteria）とUIテストシナリオを標準化・自動生成するための実践ガイドです。"}],["meta",{"property":"og:image","content":"https://doc.empasy.com/images/favicon.png"}],["meta",{"property":"og:url","content":"https://doc.empasy.com/ja/agile/createIssue"}],["meta",{"name":"robots","content":"index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}],["link",{"rel":"canonical","href":"https://doc.empasy.com/ja/agile/createIssue"}],["link",{"rel":"alternate","hreflang":"ko","href":"https://doc.empasy.com/agile/createIssue"}],["link",{"rel":"alternate","hreflang":"en","href":"https://doc.empasy.com/en/agile/createIssue"}],["link",{"rel":"alternate","hreflang":"ja","href":"https://doc.empasy.com/ja/agile/createIssue"}],["link",{"rel":"alternate","hreflang":"x-default","href":"https://doc.empasy.com/agile/createIssue"}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:site_name","content":"Empasy Docs"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["meta",{"name":"twitter:title","content":"課題作成プロンプト | Empasy Docs"}],["meta",{"name":"twitter:description","content":"LLMプロンプトを活用してJIRAチケットテンプレート（Summary・Description・Acceptance Criteria）とUIテストシナリオを標準化・自動生成するための実践ガイドです。"}],["script",{"type":"application/ld+json","data-empasy-page-jsonld":"true"},"{\\"@context\\":\\"https://schema.org\\",\\"@graph\\":[{\\"@type\\":\\"TechArticle\\",\\"headline\\":\\"課題作成プロンプト\\",\\"description\\":\\"LLMプロンプトを活用してJIRAチケットテンプレート（Summary・Description・Acceptance Criteria）とUIテストシナリオを標準化・自動生成するための実践ガイドです。\\",\\"url\\":\\"https://doc.empasy.com/ja/agile/createIssue\\",\\"inLanguage\\":\\"ja-JP\\",\\"mainEntityOfPage\\":{\\"@type\\":\\"WebPage\\",\\"@id\\":\\"https://doc.empasy.com/ja/agile/createIssue\\"},\\"author\\":{\\"@type\\":\\"Organization\\",\\"@id\\":\\"https://empasy.io/#organization\\",\\"name\\":\\"Empasy Inc.\\",\\"url\\":\\"https://empasy.io/\\"},\\"publisher\\":{\\"@type\\":\\"Organization\\",\\"@id\\":\\"https://empasy.io/#organization\\",\\"name\\":\\"Empasy Inc.\\",\\"url\\":\\"https://empasy.io/\\",\\"logo\\":{\\"@type\\":\\"ImageObject\\",\\"url\\":\\"https://doc.empasy.com/images/favicon.png\\"}}},{\\"@type\\":\\"BreadcrumbList\\",\\"itemListElement\\":[{\\"@type\\":\\"ListItem\\",\\"position\\":1,\\"name\\":\\"Empasy Docs (JA)\\",\\"item\\":\\"https://doc.empasy.com/ja/\\"},{\\"@type\\":\\"ListItem\\",\\"position\\":2,\\"name\\":\\"課題作成プロンプト\\",\\"item\\":\\"https://doc.empasy.com/ja/agile/createIssue\\"}]}]}"]],"sort":7000},"headers":[],"relativePath":"ja/agile/createIssue.md","filePath":"ja/agile/createIssue.md","lastUpdated":1795951504000}'),t={name:"ja/agile/createIssue.md"};function p(l,s,h,k,r,E){return n(),i("div",null,[...s[0]||(s[0]=[e(`<h1 id="課題作成プロンプトガイド" tabindex="-1">課題作成プロンプトガイド <a class="header-anchor" href="#課題作成プロンプトガイド" aria-label="Permalink to “課題作成プロンプトガイド”">​</a></h1><h2 id="概要" tabindex="-1">概要 <a class="header-anchor" href="#概要" aria-label="Permalink to “概要”">​</a></h2><p>本ガイドでは、要件メモを標準化された <strong>JIRAチケットテンプレート（Title、Summary、Description、Acceptance Criteria、Priority）</strong> および <strong>UI検証シナリオ</strong> へ変換するためのLLMプロンプトテンプレートを提供します。</p><hr><h2 id="_1-標準課題作成プロンプトテンプレート" tabindex="-1">1. 標準課題作成プロンプトテンプレート <a class="header-anchor" href="#_1-標準課題作成プロンプトテンプレート" aria-label="Permalink to “1. 標準課題作成プロンプトテンプレート”">​</a></h2><div class="language-text"><button title="コードをコピー" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span>Playwrightベースのテスト自動化ツールの課題管理システムで、新しい課題を作成します。</span></span>
<span class="line"><span>以下の内容をもとに、**JIRAチケットテンプレート**形式で作成してください。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>リクエスト事項:</span></span>
<span class="line"><span>1. 課題の**タイトル(Title)**を生成</span></span>
<span class="line"><span>2. **JIRAチケットテンプレート**形式で作成</span></span>
<span class="line"><span>   - Summary</span></span>
<span class="line"><span>   - Description</span></span>
<span class="line"><span>   - Acceptance Criteria</span></span>
<span class="line"><span>   - Priority</span></span>
<span class="line"><span>3. 開発時に参照できる**UIシナリオ**例を含める</span></span>
<span class="line"><span></span></span>
<span class="line"><span>課題内容:</span></span>
<span class="line"><span>{{課題内容}}</span></span></code></pre></div><hr><h2 id="_2-入力例" tabindex="-1">2. 入力例 <a class="header-anchor" href="#_2-入力例" aria-label="Permalink to “2. 入力例”">​</a></h2><div class="language-text"><button title="コードをコピー" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span>Playwrightベースのテスト自動化ツールの課題管理システムで、新しい課題を作成します。</span></span>
<span class="line"><span>以下の内容をもとに、**JIRAチケットテンプレート**形式で作成してください。</span></span>
<span class="line"><span></span></span>
<span class="line"><span>リクエスト事項:</span></span>
<span class="line"><span>1. 課題の**タイトル(Title)**を生成</span></span>
<span class="line"><span>2. **JIRAチケットテンプレート**形式で作成</span></span>
<span class="line"><span>   - Summary</span></span>
<span class="line"><span>   - Description</span></span>
<span class="line"><span>   - Acceptance Criteria</span></span>
<span class="line"><span>   - Priority</span></span>
<span class="line"><span>3. 開発時に参照できる**UIシナリオ**例を含める</span></span>
<span class="line"><span></span></span>
<span class="line"><span>課題内容:</span></span>
<span class="line"><span>初回ログイン時にDBeaverのようなサンプルデータ生成機能を追加</span></span></code></pre></div><hr><h2 id="_3-出力例および確認後の課題登録" tabindex="-1">3. 出力例および確認後の課題登録 <a class="header-anchor" href="#_3-出力例および確認後の課題登録" aria-label="Permalink to “3. 出力例および確認後の課題登録”">​</a></h2><p>生成された下書きについて、担当者が対象範囲と受入基準（Acceptance Criteria）を確認・修正したうえで課題管理システムへ登録します。</p><div class="language-markdown"><button title="コードをコピー" class="copy"></button><span class="lang">markdown</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## JIRAチケット例</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Title**</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">初回ログイン時のサンプルデータおよびサンプルプロジェクト／シナリオ自動生成機能の追加</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Summary**</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">新規ユーザーが初回ログインした際、プロジェクトが存在しない場合にサンプルプロジェクトとシナリオを生成することで、初期オンボーディング体験を改善する機能を追加します。</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Description**</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">現在のPlaywrightベーステスト自動化ツールでは、新規ユーザーが初回ログイン時にプロジェクトやシナリオが存在しない場合、空の画面のみが表示されます。</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">これを改善するため、以下の機能を実装します:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">1.</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 初回ログイン時にプロジェクトが存在しない場合、</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**サンプル生成有無の確認ポップアップ**</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">を表示</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 「サンプルプロジェクトとシナリオを生成しますか？」</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">2.</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> ユーザーが同意した場合、</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**サンプルプロジェクトとサンプルシナリオを自動生成**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">3.</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 生成されたサンプルプロジェクトとシナリオはUI上で確認でき、即座に実行可能</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Acceptance Criteria**</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] 初回ログイン時にプロジェクトが存在しない場合、ポップアップが表示されること</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] 「はい」を選択した場合、サンプルプロジェクトおよびサンプルシナリオが自動生成されること</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] サンプルプロジェクトがUIのプロジェクト一覧に表示されること</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] サンプルシナリオが実行可能であり、正常に動作することを確認できること</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] 「いいえ」を選択した場合、生成されないこと</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] 当該ロジックは初回ログイン時のみ実行されること</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Priority**</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">Medium</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Labels**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> playwright</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> onboarding</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> enhancement</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Expected Benefits**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 新規ユーザーへ即座に実行可能なサンプルを提供</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> ツールの活用フローに対する直感的な理解を支援</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 空画面の代わりに基本サンプルデータを提供することによるオンボーディング改善</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">---</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## UIシナリオ例</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**サンプルプロジェクト名:**</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> \`Sample Project\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">1.</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **サンプルシナリオ 1: Webログインテスト**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 1: ブラウザを開く</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 2: URLへ移動 (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`https://example.com/login\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 3: アカウントID入力 (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`qa_sample_user\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 4: パスワード入力 (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`&lt;環境変数テストパスワード&gt;\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 5: ログインボタンをクリック</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 6: 「ログイン成功」メッセージを確認</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">2.</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **サンプルシナリオ 2: APIヘルスチェックテスト**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 1: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`GET /api/health\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> を呼び出し</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 2: レスポンスステータスコード </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`200\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> を確認</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 3: レスポンスJSON内の </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`&quot;status&quot;: &quot;ok&quot;\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 値を確認</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">3.</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **サンプルシナリオ 3: 基本UI検証テスト**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 1: メインページへ移動</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 2: 画面内のロゴ画像が表示されているか確認</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 3: 主要メニューボタンをクリック後、ページ遷移を確認</span></span></code></pre></div>`,13)])])}const g=a(t,[["render",p]]);export{d as __pageData,g as default};
