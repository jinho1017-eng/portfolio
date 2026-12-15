# 김진호 포트폴리오

외부 라이브러리 없이 **순수 HTML, CSS, JavaScript**로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 제 저장소 목록을 불러와 Projects 섹션에 보여주고, 다크 모드·햄버거 메뉴·폼 유효성 검사 같은 인터랙션을 직접 구현했습니다.

- **배포 URL**: https://jinho1017-eng.github.io/portfolio/
- **GitHub 저장소**: https://github.com/jinho1017-eng/portfolio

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

## 주요 기능

### 페이지 구성
Hero, About, Skills, Projects, Contact, Footer 6개 섹션으로 구성했습니다.
레이아웃을 `div`로만 감싸지 않고 역할에 맞는 시맨틱 태그를 사용했습니다.

### 반응형 레이아웃
- **모바일 퍼스트**로 기본 스타일을 작성하고, `min-width` 미디어 쿼리로 화면이 넓어질 때만 스타일을 덧붙였습니다.
- 브레이크포인트: **768px**(태블릿), **1024px**(데스크톱)

**모바일 퍼스트를 선택한 이유**

| 이유 | 설명 |
|---|---|
| 성능 | 기본 스타일이 가장 단순한 한 줄(1단) 레이아웃이라, 성능과 네트워크가 가장 약한 휴대폰은 가로 배치(Hero, About)나 펼쳐진 메뉴 같은 추가 레이아웃 규칙을 적용할 필요가 없습니다. 복잡한 레이아웃은 화면이 넓은 기기에서만 적용됩니다. |
| 진입점 단순화 | 출발점이 "가장 작은 화면" 하나라서, 스타일이 `기본 → 768px → 1024px` 한 방향으로만 쌓입니다. 데스크톱을 먼저 만들고 `max-width`로 줄이면 이미 적용한 규칙을 되돌리는 덮어쓰기 코드가 생기는데, 모바일 퍼스트는 추가만 하면 되어 코드가 짧고 어디서 바뀌는지 찾기 쉽습니다. |
| 콘텐츠 우선 | 좁은 화면에서는 꼭 필요한 내용만 넣을 수밖에 없어서, 무엇이 핵심 콘텐츠인지 먼저 정하게 됩니다. |

예를 들어 네비게이션 메뉴는 기본값이 `display: none`(햄버거로 열기)이고 768px 이상에서만 `display: flex`로 펼쳐지며, Hero는 기본이 세로 배치이고 1024px 이상에서만 가로 배치로 바뀝니다.
- 네비게이션은 **Flexbox**(로고 왼쪽, 메뉴 오른쪽), 프로젝트 카드는 **Grid**(`repeat(auto-fit, minmax(...))`)로 배치했습니다.
- 모바일에서는 메뉴가 숨겨지고 햄버거 버튼이 나타납니다.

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

## 실행 방법

1. 저장소를 내려받습니다.
2. VS Code에서 폴더를 열고 `index.html`을 **Live Server**로 실행합니다.

## 코드 규칙

- `var` 대신 `const`, `let`만 사용
- HTML에 `onclick` 같은 속성을 쓰지 않고 `addEventListener`로 이벤트 연결
- 인라인 스타일(`style="..."`) 사용하지 않음. 모양 변경은 모두 클래스로 처리
- React, jQuery, Bootstrap 등 외부 라이브러리 사용하지 않음
