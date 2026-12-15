# 김진호 포트폴리오

외부 라이브러리 없이 **순수 HTML, CSS, JavaScript**로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 제 저장소 목록을 불러와 Projects 섹션에 보여주고, 다크 모드·햄버거 메뉴·폼 유효성 검사 같은 인터랙션을 직접 구현했습니다.

- **배포 URL**: https://jinho1017-eng.github.io/portfolio/
- **GitHub 저장소**: https://github.com/jinho1017-eng/portfolio

## 목차

1. [스크린샷](#스크린샷)
2. [사용 기술](#사용-기술)
3. [폴더 구조](#폴더-구조)
4. [요구사항 체크리스트](#요구사항-체크리스트)
5. [주요 기능](#주요-기능): [반응형 레이아웃](#반응형-레이아웃), [인터랙션](#인터랙션), [GitHub API 연동](#github-api-연동)
6. [설계 이유](#설계-이유): [시맨틱 태그](#1-시맨틱-태그-어떤-기준으로-구조를-나눴나), [Flexbox와 Grid](#2-flexbox와-grid-언제-무엇을-썼나), [ES6+ 문법](#3-es6-문법-왜-썼나), [DOM 조작](#4-dom-조작-선택--이벤트-연결--화면-변경)
7. ["이벤트 → 상태 → 렌더링" 흐름](#이벤트--상태--렌더링-흐름)
8. [보너스 과제](#보너스-과제)
9. [접근성](#접근성)
10. [트러블슈팅](#트러블슈팅)
11. [실행 방법](#실행-방법)
12. [코드 규칙](#코드-규칙)

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark.png) |

## 사용 기술

| 구분 | 내용 |
|---|---|
| 마크업 | HTML5 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| 스타일 | CSS3, CSS 변수, Flexbox, Grid, 미디어 쿼리 (모바일 퍼스트) |
| 동작 | JavaScript (ES6+), DOM API, `fetch` + `async/await`, Intersection Observer |
| 외부 API | [GitHub REST API](https://docs.github.com/rest) (`/users/{아이디}/repos`) |
| 폼 전송 | [Formspree](https://formspree.io) (Contact 폼을 이메일로 전달) |
| 폰트 | Google Fonts (Noto Sans KR, JetBrains Mono) |
| 배포 | GitHub Pages |
| 개발 환경 | VS Code + Live Server |

## 폴더 구조

```
.
├── index.html        # 메인 페이지
├── css/
│   └── styles.css    # 전체 스타일
├── js/
│   └── app.js        # 모든 인터랙션과 API 연동
├── images/
│   ├── profile.svg   # 프로필 캐릭터 일러스트 (직접 그린 SVG)
│   └── screenshots/  # README용 스크린샷
└── README.md
```

## 요구사항 체크리스트

과제의 기능 요구사항과, 각각이 구현된 위치입니다.

| # | 요구사항 | 구현 위치 (파일 · 코드) |
|---|---|---|
| 1 | 폴더 구조 분리, 외부 CSS·JS 연결 | `index.html`, `css/`, `js/`, `images/` 분리 · `<link rel="stylesheet" href="css/styles.css">`, `<script src="js/app.js" defer>` |
| 2 | 시맨틱 태그 | `index.html` · `header`, `nav`, `main`, `section` ×5, `footer` / `app.js` · 프로젝트 카드 `article` |
| 2 | 섹션 6개, 네비 앵커 링크 | Hero, About, Skills, Projects, Contact, Footer · 메뉴 `<a href="#about">` 등 |
| 2 | 이미지 `alt`, 폼 `label` 연결 | 프로필 이미지 `alt` · `<label for="name">` ↔ `<input id="name">` (이름·이메일·메시지) |
| 3 | CSS 변수 | `styles.css` · `:root`에 색상(`--primary-color` 등), 폰트(`--font-main`, `--font-mono`), 간격(`--spacing`, `--radius`) |
| 3 | 다크 모드 변수 | `styles.css` · `.dark, [data-theme="dark"]`에서 같은 변수 이름에 다른 값 |
| 3 | 네비게이션 Flexbox | `styles.css` · `nav { display: flex; justify-content: space-between; }` |
| 3 | 프로젝트 카드 Grid | `styles.css` · `#project-list { grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }` |
| 3 | 모바일 퍼스트, 768px / 1024px | `styles.css` · 기본 스타일 + `@media (min-width: 768px)`, `@media (min-width: 1024px)` |
| 3 | 모바일 햄버거 | `styles.css` · 기본 `nav ul { display: none; }`, 768px 이상에서 `#menu-toggle { display: none; }` |
| 3 | hover + transition, box-shadow | `styles.css` · `.btn-primary:hover`, `.project-card:hover` 등에 `transition` / `.project-card { box-shadow: var(--shadow); }` |
| 4 | `defer`, `const`·`let`만 사용 | `index.html` · `<script ... defer>` / `app.js` · `var` 0개 |
| 4 | `addEventListener` (onclick 없음) | `app.js` · 모든 이벤트를 `addEventListener`로 연결, HTML에 `on...=` 속성 0개 |
| 4 | `querySelector`, `querySelectorAll` | `app.js` · 요소 선택 전부 / `querySelectorAll('a[href^="#"]')`, `querySelectorAll('section')` |
| 4 | `textContent`, `innerHTML` | `app.js` · `showError()`의 `errorElement.textContent` / `renderProjects()`의 `projectList.innerHTML` |
| 4 | `classList.add` / `remove` / `toggle` | `app.js` · 스크롤 애니메이션 `add('visible')` / `closeMenu()`의 `remove('active')` / 햄버거 `toggle('active')`, 다크 모드 `toggle('dark')` |
| 4 | `click`, `submit`, `scroll`, `input` 이벤트 | `app.js` · 버튼·링크 `click` / 폼 `submit` / `window` `scroll` / 입력칸 `input`(에러 난 칸을 입력할 때마다 다시 검사) |
| 4 | `event.preventDefault()` | `app.js` · 폼 `submit`(새로고침 막기), `#` 링크 `click`(기본 점프 대신 부드러운 스크롤) |
| 5 | 햄버거 메뉴 토글 | `app.js` · `navMenu.classList.toggle('active')` |
| 5 | 부드러운 스크롤 | `app.js` · `target.scrollIntoView({ behavior: 'smooth' })` |
| 5 | 스크롤 탑 버튼 (300px) | `app.js` · `SCROLL_TOP_THRESHOLD = 300`, `updateScrollUI()` |
| 5 | 네비게이션 스타일 변경 (60px) | `app.js` · `NAV_SCROLL_THRESHOLD = 60`, `header.classList.toggle('scrolled', ...)` |
| 5 | 다크 모드 + 로컬스토리지 | `app.js` · `root.classList.toggle('dark')`, `localStorage.setItem('theme', ...)` |
| 5 | 스크롤 애니메이션 (threshold 0.2) | `app.js` · `OBSERVER_THRESHOLD = 0.2`, `new IntersectionObserver(..., { threshold: OBSERVER_THRESHOLD })` |
| 6 | 필수값·이메일 형식 검사 | `app.js` · `validateName()`, `validateEmail()`(`EMAIL_PATTERN`), `validateMessage()` |
| 6 | 에러 메시지를 입력칸 근처에 표시 | `index.html` · 각 입력칸 아래 `<span id="email-error">` 등 / `app.js` · `showError()` |
| 6 | 제출 시 기본 동작 방지 + 성공 메시지 | `app.js` · `submit`에서 `event.preventDefault()`, `renderFormStatus('success')` |
| 7 | 화살표 함수, 템플릿 리터럴, 구조분해 | `app.js` 전체 · [설계 이유 3번](#3-es6-문법-왜-썼나)에 예시 정리 |
| 7 | `map` / `filter` / `forEach` | `app.js` · 카드 생성 `map` / 포크 제외·언어 필터 `filter` / 링크·입력칸 이벤트 연결 `forEach` |
| 8 | `fetch` + `async/await` | `app.js` · `loadProjects()`에서 `https://api.github.com/users/jinho1017-eng/repos` 호출 |
| 8 | 로딩 / 성공 / 에러 / 빈 상태 UI | `app.js` · `renderProjects()`가 `projectState.status`에 따라 스피너, 카드, 에러+다시 시도, 빈 메시지 출력 |
| 8 | `try/catch` 에러 처리 | `app.js` · `loadProjects()`(403 레이트 리밋 포함), 폼 전송 |
| 9 | 상태 → 렌더링 흐름 3개 이상 | 6개 · ["이벤트 → 상태 → 렌더링" 흐름](#이벤트--상태--렌더링-흐름) 참고 |
| 10 | GitHub Pages 배포, README | https://jinho1017-eng.github.io/portfolio/ · 이 문서 |

## 주요 기능

### 페이지 구성
Hero, About, Skills, Projects, Contact, Footer 6개 섹션으로 구성했습니다.
레이아웃을 `div`로만 감싸지 않고 역할에 맞는 시맨틱 태그를 사용했습니다.

### 반응형 레이아웃
- **모바일 퍼스트**로 기본 스타일을 작성하고, `min-width` 미디어 쿼리로 화면이 넓어질 때만 스타일을 덧붙였습니다.
- 브레이크포인트: **768px**(태블릿), **1024px**(데스크톱)
- 네비게이션은 **Flexbox**(로고 왼쪽, 메뉴 오른쪽), 프로젝트 카드는 **Grid**(`repeat(auto-fit, minmax(...))`)로 배치했습니다.
- 모바일에서는 메뉴가 숨겨지고 햄버거 버튼이 나타납니다.

**모바일 퍼스트를 선택한 이유**

| 이유 | 설명 |
|---|---|
| 성능 | 기본 스타일이 가장 단순한 한 줄(1단) 레이아웃이라, 성능과 네트워크가 가장 약한 휴대폰은 가로 배치(Hero, About)나 펼쳐진 메뉴 같은 추가 레이아웃 규칙을 적용할 필요가 없습니다. 복잡한 레이아웃은 화면이 넓은 기기에서만 적용됩니다. |
| 진입점 단순화 | 출발점이 "가장 작은 화면" 하나라서, 스타일이 `기본 → 768px → 1024px` 한 방향으로만 쌓입니다. 데스크톱을 먼저 만들고 `max-width`로 줄이면 이미 적용한 규칙을 되돌리는 덮어쓰기 코드가 생기는데, 모바일 퍼스트는 추가만 하면 되어 코드가 짧고 어디서 바뀌는지 찾기 쉽습니다. |
| 콘텐츠 우선 | 좁은 화면에서는 꼭 필요한 내용만 넣을 수밖에 없어서, 무엇이 핵심 콘텐츠인지 먼저 정하게 됩니다. |

예를 들어 네비게이션 메뉴는 기본값이 `display: none`(햄버거로 열기)이고 768px 이상에서만 `display: flex`로 펼쳐지며, Hero는 기본이 세로 배치이고 1024px 이상에서만 가로 배치로 바뀝니다.

### 인터랙션

| 기능 | 동작 | 기준값 |
|---|---|---|
| 햄버거 메뉴 | 클릭 시 `classList.toggle('active')`로 열고 닫기, Esc 키로 닫기 | - |
| 부드러운 스크롤 | 페이지 안의 `#` 링크 클릭 시 해당 섹션으로 부드럽게 이동 | - |
| 네비게이션 배경 변경 | 스크롤하면 헤더에 배경색과 구분선 표시 | **60px** 이상 |
| 스크롤 탑 버튼 | 일정 이상 내려가면 나타나고, 클릭 시 맨 위로 이동 | **300px** 이상 |
| 스크롤 애니메이션 | 섹션이 화면에 들어오면 서서히 나타남 (Intersection Observer) | threshold **0.2** |
| 다크 모드 | 토글 버튼 클릭 시 `classList.toggle('dark')`로 `<html>`의 `.dark` 클래스를 붙였다 떼며 전환, `localStorage`에 저장해 새로고침 후에도 유지 | - |
| 폼 유효성 검사 | 빈 칸·이메일 형식 검사, 입력칸 아래에 에러 메시지 표시 | - |

### GitHub API 연동
`fetch`와 `async/await`로 저장소 목록을 가져와 `map`으로 카드 HTML을 만듭니다. 요청 결과에 따라 네 가지 상태를 화면에 표시합니다.

| 상태 | 화면 |
|---|---|
| 로딩 | 스피너 + "로딩 중..." |
| 성공 | 프로젝트 카드 목록 (이름, 설명, 언어, 스타 수, 업데이트 날짜) |
| 에러 | "프로젝트를 불러올 수 없습니다" + [다시 시도] 버튼 |
| 빈 데이터 | "표시할 프로젝트가 없습니다" |

- 포크한 저장소는 `filter`로 제외합니다.
- `fetch`는 403·404 같은 HTTP 에러에서 예외를 던지지 않기 때문에 `response.ok`를 직접 확인해 에러 상태로 넘깁니다. 인증 없이 호출하면 **시간당 60회 제한**이 있어, 초과하면(403) 에러 화면이 표시됩니다.
- API에서 받은 글자는 `escapeHTML` 함수로 특수문자를 바꾼 뒤 `innerHTML`에 넣어, 글자가 HTML 태그로 실행되지 않게 했습니다.

## 설계 이유

### 1. 시맨틱 태그: 어떤 기준으로 구조를 나눴나
`div`는 "그냥 상자"라서 안에 무엇이 들었는지 알려주지 못합니다. 시맨틱 태그를 쓰면 **스크린리더**가 "탐색 영역", "본문"처럼 구역을 알려줄 수 있고, **검색엔진**이 페이지 구조를 이해하기 쉬우며, **코드를 읽는 사람**도 태그 이름만 보고 역할을 알 수 있습니다.

태그는 "이 영역이 페이지에서 어떤 역할인가"를 기준으로 골랐습니다.

| 태그 | 사용한 곳 | 고른 기준 |
|---|---|---|
| `header` | 로고, 메뉴, 테마 버튼 | 모든 화면 위에 공통으로 나오는 머리말 |
| `nav` | 섹션 이동 링크 묶음 | 페이지 안을 이동하는 주요 링크 모음 |
| `main` | Hero부터 Contact까지 | 이 페이지의 핵심 내용 (페이지에 하나만) |
| `section` | Hero, About, Skills, Projects, Contact | 제목을 가진 하나의 주제 구역. `id`를 붙여 메뉴 앵커로 이동 |
| `article` | 프로젝트 카드 | 따로 떼어 내도 그 자체로 완결되는 독립 콘텐츠. GitHub API 데이터로 JS가 생성 |
| `footer` | 저작권, 소셜 링크 | 페이지 맺음말 |

제목도 `h1`(Hero, 1개) → `h2`(각 섹션 제목) → `h3`(Skills 그룹, 프로젝트 카드 이름) 순서로 단계를 맞췄습니다.

### 2. Flexbox와 Grid: 언제 무엇을 썼나
- **Flexbox**는 **한 방향(가로 한 줄 또는 세로 한 줄)**으로 요소를 늘어놓고 정렬할 때 씁니다. 각 요소의 크기는 내용에 맞춰 정해집니다.
- **Grid**는 **행과 열을 함께** 나눠 칸을 맞출 때 씁니다. 칸의 크기를 바깥 틀에서 먼저 정하고 내용을 채웁니다.

| 방식 | 사용한 곳 | 고른 이유 |
|---|---|---|
| Flexbox | 네비게이션 | 로고와 메뉴를 한 줄에 두고 `justify-content: space-between`으로 양 끝에 배치 |
| Flexbox | Hero 버튼, 필터 버튼 | 버튼을 가로로 늘어놓고, 자리가 모자라면 `flex-wrap`으로 다음 줄로 넘김 |
| Flexbox | About, Hero | 모바일에서는 세로(`column`), 넓은 화면에서는 가로(`row`)로 방향만 바꾸면 됨 |
| Flexbox | Contact 폼 | 라벨, 입력칸, 에러 메시지를 세로 한 줄로 쌓고 `gap`으로 간격 통일 |
| Grid | 프로젝트 카드 목록 | 카드 여러 개를 같은 너비의 칸으로 맞춰야 함. `repeat(auto-fit, minmax(min(100%, 280px), 1fr))`로 미디어 쿼리 없이 화면 폭에 따라 1열 → 2열 → 3열로 자동 변경 |
| Grid | Skills 그룹 | 그룹들을 같은 너비의 열로 나란히 배치 |

정리하면, **"한 줄로 흘러가며 정렬"이면 Flexbox, "칸을 나눠 맞추기"면 Grid**를 골랐습니다.

### 3. ES6+ 문법: 왜 썼나
반복문과 임시 변수를 직접 관리하지 않고 **"데이터 → 화면"으로 바꾸는 과정을 짧고 읽기 쉽게** 쓰기 위해 사용했습니다. React에서도 목록을 `map`으로 그리기 때문에 미리 익숙해지는 목적도 있습니다.

| 문법 | 실제 코드 | 쓴 이유 |
|---|---|---|
| 화살표 함수 | `repos.filter(({ fork }) => !fork)` | 콜백을 짧게 쓸 수 있어 "무엇을 걸러내는지"가 한눈에 보임 |
| 구조분해 할당 | `const { status, repos, filter } = projectState;` | 객체에서 필요한 값만 꺼내 `projectState.status`처럼 반복해서 쓰지 않아도 됨 |
| 매개변수 구조분해 | `.map(({ name, description, language }) => ...)` | API 응답 객체의 수십 개 속성 중 카드에 필요한 것만 꺼냄 |
| 템플릿 리터럴 | `` `<h3>${escapeHTML(name)}</h3>` `` | 문자열 `+` 연결 없이 HTML 모양 그대로 값을 끼워 넣음 |
| `map` | 저장소 배열 → 카드 HTML 배열 → `join('')` | 데이터 개수만큼 카드를 만드는 "변환" 작업 |
| `filter` | 포크 저장소 제외, 언어별 필터 | 조건에 맞는 것만 남기는 작업. 원본 배열은 바뀌지 않음 |
| `forEach` | 링크마다 클릭 이벤트 연결, 폼 칸마다 검사 | 결과 배열 없이 각 요소에 "동작"만 실행할 때 |
| `??` (null 병합) | `description ?? '설명이 없습니다.'` | 설명이 없는(`null`) 저장소에 기본 문구 표시 |
| `Set` + 펼침(`...`) | `[...new Set(repos.map(getLanguage))]` | 언어 목록의 중복을 없애 필터 버튼 생성 |

### 4. DOM 조작: 선택 → 이벤트 연결 → 화면 변경
모든 인터랙션은 같은 3단계로 만들었습니다. 햄버거 메뉴를 예로 들면 다음과 같습니다.

```js
// ① 선택: querySelector로 조작할 요소를 찾아 변수에 담음
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('nav ul');

// ② 이벤트 연결: HTML의 onclick 대신 addEventListener로 "클릭되면 할 일"을 등록
menuToggle.addEventListener('click', () => {
  // ③ 화면 변경: 스타일을 직접 바꾸지 않고 클래스만 붙였다 뗌
  const isOpen = navMenu.classList.toggle('active'); // 붙였으면 true, 뗐으면 false
  updateMenuButton(isOpen);                          // 아이콘(☰/✕)과 aria-expanded도 맞춤
});
```

- **선택**: 여러 요소를 한꺼번에 다룰 때는 `querySelectorAll`로 가져와 `forEach`로 하나씩 이벤트를 연결했습니다. (예: 페이지 안의 모든 `#` 링크)
- **이벤트 연결**: `addEventListener`를 쓰면 HTML(구조)과 JS(동작)가 분리되고, 한 요소에 여러 동작을 붙일 수도 있습니다.
- **화면 변경**: 모양은 CSS의 `.active` 클래스에 정의해 두고 JS는 클래스만 바꿉니다. 그래서 인라인 스타일 없이도 모양을 바꿀 수 있고, 디자인을 고칠 때 CSS만 수정하면 됩니다.

## "이벤트 → 상태 → 렌더링" 흐름

React의 상태-렌더링 개념을 순수 JavaScript로 연습하기 위해, 각 기능을 **상태를 바꾸는 코드**와 **상태를 보고 화면을 그리는 함수**로 나눴습니다.

| 이벤트 | 상태 | 화면 업데이트 |
|---|---|---|
| 다크 모드 버튼 클릭 | `<html>`의 `.dark` 클래스 (`classList.toggle`), `data-theme` 값 | CSS 변수가 바뀌어 전체 색상 변경 |
| 페이지 로드, 다시 시도 클릭 | `projectState.status` (`loading` / `success` / `error`) | `renderProjects()`가 상태별 화면 출력 |
| 필터 버튼 클릭 | `projectState.filter` | `renderProjects()`가 선택한 언어의 카드만 출력 |
| 폼 입력·제출 | 각 칸의 유효성 결과, 전송 상태 | 에러 메시지·성공 메시지 표시/숨김 |
| 스크롤 | `window.scrollY` | `updateScrollUI()`가 헤더 배경과 탑 버튼 표시 |
| 햄버거 클릭 | 메뉴 열림 여부 | `updateMenuButton()`이 아이콘과 `aria-expanded` 변경 |

## 보너스 과제

- [x] **프로젝트 필터링**: 저장소 언어로 버튼을 만들고(`new Set`으로 중복 제거), 클릭하면 `filter`로 해당 언어만 표시합니다. 버튼은 이벤트 위임으로 부모 요소에 한 번만 연결했습니다.
- [x] **타이핑 효과**: Hero의 `whoami` 명령어가 한 글자씩 입력됩니다 (`setTimeout` + 재귀 함수, 글자당 120ms).
- [x] **폼 실제 전송**: Contact 폼을 [Formspree](https://formspree.io)로 `fetch` POST 전송해 실제 메일로 받습니다. 보내는 동안 버튼이 "보내는 중..."으로 바뀌어 중복 전송을 막고, 실패하면 에러 메시지를 띄우고 입력값을 그대로 남깁니다.
- [x] **시스템 다크 모드 감지**: 직접 고른 테마가 없으면 `prefers-color-scheme`으로 OS 설정을 따르고, 보는 중에 OS 설정이 바뀌어도 따라갑니다.

## 접근성

- 모든 이미지에 의미 있는 `alt`, 모든 입력칸에 `<label for>` 연결
- 키보드 포커스 표시(`:focus-visible`), 햄버거 버튼의 `aria-expanded`
- OS의 "움직임 줄이기" 설정을 켜면 스크롤 애니메이션과 타이핑 효과를 끔

## 트러블슈팅

개발하면서 실제로 겪은 문제와 해결 과정입니다.

| 문제 | 원인 | 해결 |
|---|---|---|
| 테스트 중 Projects 섹션에 카드가 갑자기 안 보임 | 짧은 시간에 새로고침을 반복해 GitHub API의 시간당 60회 제한을 넘음 (403 응답) | 미리 만들어 둔 에러 화면과 [다시 시도] 버튼이 제대로 뜨는 것을 확인했고, 한도가 풀린 뒤 정상 표시됨. 이후 짧은 시간의 반복 새로고침을 피함 |
| 페이지 중간에서 새로고침하면 헤더 배경과 스크롤 탑 버튼이 스크롤 위치와 안 맞음 | 브라우저가 이전 스크롤 위치를 복원할 때는 `scroll` 이벤트가 오지 않을 수 있음 | 상태를 반영하는 `updateScrollUI()`를 스크롤 때뿐 아니라 처음 실행 시와 `load` 이벤트 때도 호출 |
| 코드를 수정했는데 브라우저 화면이 그대로임 | 브라우저가 예전 JS·CSS 파일을 캐시에서 불러옴 | 강력 새로고침(`Ctrl + Shift + R`)으로 새 파일을 불러옴 |

## 실행 방법

**바로 보기**: 설치 없이 브라우저에서 https://jinho1017-eng.github.io/portfolio/ 에 접속하면 됩니다.

**코드를 수정하며 실행하기 (개발용)**
1. 저장소를 내려받습니다.
2. VS Code에서 폴더를 열고 `index.html`을 **Live Server**로 실행합니다.

## 코드 규칙

- `var` 대신 `const`, `let`만 사용
- HTML에 `onclick` 같은 속성을 쓰지 않고 `addEventListener`로 이벤트 연결
- 인라인 스타일(`style="..."`) 사용하지 않음. 모양 변경은 모두 클래스로 처리
- React, jQuery, Bootstrap 등 외부 라이브러리 사용하지 않음
