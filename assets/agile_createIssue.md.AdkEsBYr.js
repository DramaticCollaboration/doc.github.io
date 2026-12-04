import{_ as a,c as i,o as n,a5 as t}from"./chunks/framework.D142L0eF.js";const o=JSON.parse('{"title":"이슈 생성 프롬프트","description":"LLM 프롬프트를 활용해 JIRA 티켓 템플릿(Summary, Description, Acceptance Criteria)과 UI 테스트 시나리오를 표준화하여 자동 생성하는 실무 프롬프트 가이드입니다.","frontmatter":{"title":"이슈 생성 프롬프트","description":"LLM 프롬프트를 활용해 JIRA 티켓 템플릿(Summary, Description, Acceptance Criteria)과 UI 테스트 시나리오를 표준화하여 자동 생성하는 실무 프롬프트 가이드입니다.","head":[["meta",{"name":"keywords","content":"LLM 프롬프트 생성, 프롬프트 기반 이슈 작성, AI 프롬프트 가이드, 프롬프트 템플릿, AI 기반 개발 지원, 자동화 이슈 생성, 샘플 데이터 생성, UI 시나리오 작성, 테스트 자동화 툴, QA 효율화"}],["meta",{"property":"og:title","content":"이슈 생성 프롬프트 | Empasy Docs"}],["meta",{"property":"og:description","content":"LLM 프롬프트를 활용해 JIRA 티켓 템플릿(Summary, Description, Acceptance Criteria)과 UI 테스트 시나리오를 표준화하여 자동 생성하는 실무 프롬프트 가이드입니다."}],["meta",{"property":"og:image","content":"https://doc.empasy.com/images/favicon.png"}],["meta",{"property":"og:url","content":"https://doc.empasy.com/agile/createIssue"}],["meta",{"name":"robots","content":"index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}],["link",{"rel":"canonical","href":"https://doc.empasy.com/agile/createIssue"}],["link",{"rel":"alternate","hreflang":"ko","href":"https://doc.empasy.com/agile/createIssue"}],["link",{"rel":"alternate","hreflang":"en","href":"https://doc.empasy.com/en/agile/createIssue"}],["link",{"rel":"alternate","hreflang":"ja","href":"https://doc.empasy.com/ja/agile/createIssue"}],["link",{"rel":"alternate","hreflang":"x-default","href":"https://doc.empasy.com/agile/createIssue"}],["meta",{"property":"og:type","content":"article"}],["meta",{"property":"og:site_name","content":"Empasy Docs"}],["meta",{"name":"twitter:card","content":"summary_large_image"}],["meta",{"name":"twitter:title","content":"이슈 생성 프롬프트 | Empasy Docs"}],["meta",{"name":"twitter:description","content":"LLM 프롬프트를 활용해 JIRA 티켓 템플릿(Summary, Description, Acceptance Criteria)과 UI 테스트 시나리오를 표준화하여 자동 생성하는 실무 프롬프트 가이드입니다."}],["script",{"type":"application/ld+json","data-empasy-page-jsonld":"true"},"{\\"@context\\":\\"https://schema.org\\",\\"@graph\\":[{\\"@type\\":\\"TechArticle\\",\\"headline\\":\\"이슈 생성 프롬프트\\",\\"description\\":\\"LLM 프롬프트를 활용해 JIRA 티켓 템플릿(Summary, Description, Acceptance Criteria)과 UI 테스트 시나리오를 표준화하여 자동 생성하는 실무 프롬프트 가이드입니다.\\",\\"url\\":\\"https://doc.empasy.com/agile/createIssue\\",\\"inLanguage\\":\\"ko-KR\\",\\"mainEntityOfPage\\":{\\"@type\\":\\"WebPage\\",\\"@id\\":\\"https://doc.empasy.com/agile/createIssue\\"},\\"author\\":{\\"@type\\":\\"Organization\\",\\"@id\\":\\"https://empasy.io/#organization\\",\\"name\\":\\"Empasy Inc.\\",\\"url\\":\\"https://empasy.io/\\"},\\"publisher\\":{\\"@type\\":\\"Organization\\",\\"@id\\":\\"https://empasy.io/#organization\\",\\"name\\":\\"Empasy Inc.\\",\\"url\\":\\"https://empasy.io/\\",\\"logo\\":{\\"@type\\":\\"ImageObject\\",\\"url\\":\\"https://doc.empasy.com/images/favicon.png\\"}}},{\\"@type\\":\\"BreadcrumbList\\",\\"itemListElement\\":[{\\"@type\\":\\"ListItem\\",\\"position\\":1,\\"name\\":\\"Empasy Docs\\",\\"item\\":\\"https://doc.empasy.com/\\"},{\\"@type\\":\\"ListItem\\",\\"position\\":2,\\"name\\":\\"이슈 생성 프롬프트\\",\\"item\\":\\"https://doc.empasy.com/agile/createIssue\\"}]}]}"]],"sort":7000},"headers":[],"relativePath":"agile/createIssue.md","filePath":"ko/agile/createIssue.md","lastUpdated":1795951504000}'),e={name:"agile/createIssue.md"};function p(l,s,h,k,r,E){return n(),i("div",null,[...s[0]||(s[0]=[t(`<h1 id="이슈-생성-프롬프트-가이드" tabindex="-1">이슈 생성 프롬프트 가이드 <a class="header-anchor" href="#이슈-생성-프롬프트-가이드" aria-label="Permalink to “이슈 생성 프롬프트 가이드”">​</a></h1><h2 id="개요" tabindex="-1">개요 <a class="header-anchor" href="#개요" aria-label="Permalink to “개요”">​</a></h2><p>본 가이드는 LLM을 활용하여 요구사항 메모를 표준화된 <strong>JIRA 이슈 티켓(Title, Summary, Description, Acceptance Criteria, Priority)</strong> 및 <strong>UI 검증 시나리오</strong>로 변환하기 위한 표준 프롬프트 템플릿을 제공합니다.</p><hr><h2 id="_1-표준-이슈-생성-프롬프트-템플릿" tabindex="-1">1. 표준 이슈 생성 프롬프트 템플릿 <a class="header-anchor" href="#_1-표준-이슈-생성-프롬프트-템플릿" aria-label="Permalink to “1. 표준 이슈 생성 프롬프트 템플릿”">​</a></h2><div class="language-text"><button title="코드 복사" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span>Playwright 기반 테스트 자동화 도구의 이슈 관리 시스템에서 새로운 이슈를 생성하려고 합니다.</span></span>
<span class="line"><span>다음 내용을 바탕으로 **JIRA 티켓 템플릿** 형태로 작성해 주십시오.</span></span>
<span class="line"><span></span></span>
<span class="line"><span>요청 사항:</span></span>
<span class="line"><span>1. 이슈 **제목(Title)** 생성</span></span>
<span class="line"><span>2. **JIRA 티켓 템플릿** 형식으로 작성</span></span>
<span class="line"><span>   - Summary</span></span>
<span class="line"><span>   - Description</span></span>
<span class="line"><span>   - Acceptance Criteria</span></span>
<span class="line"><span>   - Priority</span></span>
<span class="line"><span>3. 개발 시 참고할 수 있는 **UI 시나리오** 예시 포함</span></span>
<span class="line"><span></span></span>
<span class="line"><span>이슈 내용:</span></span>
<span class="line"><span>{{이슈 내용}}</span></span></code></pre></div><hr><h2 id="_2-입력-예시" tabindex="-1">2. 입력 예시 <a class="header-anchor" href="#_2-입력-예시" aria-label="Permalink to “2. 입력 예시”">​</a></h2><div class="language-text"><button title="코드 복사" class="copy"></button><span class="lang">text</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span>Playwright 기반 테스트 자동화 도구의 이슈 관리 시스템에서 새로운 이슈를 생성하려고 합니다.</span></span>
<span class="line"><span>다음 내용을 바탕으로 **JIRA 티켓 템플릿** 형태로 작성해 주십시오.</span></span>
<span class="line"><span></span></span>
<span class="line"><span>요청 사항:</span></span>
<span class="line"><span>1. 이슈 **제목(Title)** 생성</span></span>
<span class="line"><span>2. **JIRA 티켓 템플릿** 형식으로 작성</span></span>
<span class="line"><span>   - Summary</span></span>
<span class="line"><span>   - Description</span></span>
<span class="line"><span>   - Acceptance Criteria</span></span>
<span class="line"><span>   - Priority</span></span>
<span class="line"><span>3. 개발 시 참고할 수 있는 **UI 시나리오** 예시 포함</span></span>
<span class="line"><span></span></span>
<span class="line"><span>이슈 내용:</span></span>
<span class="line"><span>첫 로그인 시 DBeaver와 같은 샘플 데이터 생성 기능 추가</span></span></code></pre></div><hr><h2 id="_3-출력-예시-및-검토-후-이슈-등록" tabindex="-1">3. 출력 예시 및 검토 후 이슈 등록 <a class="header-anchor" href="#_3-출력-예시-및-검토-후-이슈-등록" aria-label="Permalink to “3. 출력 예시 및 검토 후 이슈 등록”">​</a></h2><p>생성된 초안은 담당자가 범위와 수용 기준(Acceptance Criteria)을 검토·수정 후 이슈 트래커에 등록합니다.</p><div class="language-markdown"><button title="코드 복사" class="copy"></button><span class="lang">markdown</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## JIRA 티켓 예시</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Title**</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">첫 로그인 시 샘플 데이터 및 샘플 프로젝트/시나리오 자동 생성 기능 추가</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Summary**</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">신규 사용자가 첫 로그인했을 때 프로젝트가 없으면 샘플 프로젝트와 시나리오를 생성하도록 하여, 초기 온보딩 경험을 개선하는 기능 추가</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Description**</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">현재 Playwright 기반 테스트 자동화 도구에서는 신규 사용자가 첫 로그인 시 프로젝트나 시나리오가 없으면 빈 화면만 표시됩니다.</span></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">이를 개선하기 위해 다음 기능을 구현합니다:</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">1.</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 첫 로그인 시 프로젝트가 존재하지 않으면 </span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**샘플 생성 여부 확인 팝업**</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 제공</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> &quot;샘플 프로젝트와 시나리오를 생성하시겠습니까?&quot;</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">2.</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 사용자가 동의하면 </span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**샘플 프로젝트와 샘플 시나리오 자동 생성**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">3.</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 생성된 샘플 프로젝트와 시나리오는 UI에서 확인 가능하며 즉시 실행 가능</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**Acceptance Criteria**</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] 첫 로그인 시 프로젝트가 없는 경우 확인 팝업 표시</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] &quot;예&quot; 선택 시 샘플 프로젝트 및 샘플 시나리오 자동 생성</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] 샘플 프로젝트가 UI 프로젝트 목록에 정상 표시</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] 샘플 시나리오 실행 및 정상 동작 확인</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] &quot;아니오&quot; 선택 시 생성 생략</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> [ ] 해당 로직은 최초 로그인 시점에만 실행</span></span>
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
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 신규 사용자에게 즉시 실행 가능한 샘플 제공</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 도구 활용 흐름의 직관적 이해 지원</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">*</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 빈 화면 대신 기본 샘플 데이터 제공으로 초기 온보딩 개선</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">---</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#005CC5;--shiki-light-font-weight:bold;--shiki-dark:#79B8FF;--shiki-dark-font-weight:bold;">## UI 시나리오 예시</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;">**샘플 프로젝트명:**</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;"> \`Sample Project\`</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">1.</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **샘플 시나리오 1: 웹 로그인 테스트**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 1: 브라우저 실행</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 2: URL 이동 (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`https://example.com/login\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 3: 계정 ID 입력 (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`qa_sample_user\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 4: 비밀번호 입력 (</span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`&lt;환경변수 테스트 비밀번호&gt;\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;">)</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 5: 로그인 버튼 클릭</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 6: &quot;로그인 성공&quot; 메시지 표시 확인</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">2.</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **샘플 시나리오 2: API 상태 확인 테스트**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 1: </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`GET /api/health\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 호출</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 2: 응답 상태 코드 </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`200\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 확인</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 3: 응답 JSON 내 </span><span style="--shiki-light:#005CC5;--shiki-dark:#79B8FF;">\`&quot;status&quot;: &quot;ok&quot;\`</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> 값 확인</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">3.</span><span style="--shiki-light:#24292E;--shiki-light-font-weight:bold;--shiki-dark:#E1E4E8;--shiki-dark-font-weight:bold;"> **샘플 시나리오 3: 기본 UI 검증 테스트**</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 1: 메인 페이지 이동</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 2: 화면 내 로고 이미지 렌더링 여부 확인</span></span>
<span class="line"><span style="--shiki-light:#E36209;--shiki-dark:#FFAB70;">   *</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> Step 3: 주요 메뉴 버튼 클릭 후 페이지 전환 확인</span></span></code></pre></div>`,13)])])}const d=a(e,[["render",p]]);export{o as __pageData,d as default};
