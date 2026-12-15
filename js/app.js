// 1. 요소 선택
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('nav ul');

// 2. 햄버거 메뉴: 버튼을 누르면 active 클래스를 붙였다 뗐다 함
// 메뉴 상태(열림/닫힘)에 맞춰 버튼의 아이콘과 접근성 정보를 바꾸는 함수
const updateMenuButton = (isOpen) => {
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  menuToggle.textContent = isOpen ? '✕' : '☰';
};

menuToggle.addEventListener('click', () => {
  // toggle은 클래스를 붙였으면 true, 뗐으면 false를 돌려줌
  const isOpen = navMenu.classList.toggle('active');
  updateMenuButton(isOpen);
});

const closeMenu = () => {
  navMenu.classList.remove('active');
  updateMenuButton(false);
};

// Esc 키로 메뉴 닫기 (키보드 사용자용)
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navMenu.classList.contains('active')) {
    closeMenu();
    menuToggle.focus();
  }
});

// 3. 부드러운 스크롤: 페이지 안의 # 링크(메뉴, Hero 버튼 등)를 누르면 해당 섹션으로 이동
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const hash = link.getAttribute('href');
    const target = document.querySelector(hash);
    if (!target) return; // 이동할 섹션이 없으면 브라우저 기본 동작에 맡김

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    history.pushState(null, '', hash); // 주소창에 #about 등을 남겨서 뒤로가기·공유가 되게
    closeMenu();
  });
});

// 4. 스크롤 이벤트: 메뉴 배경 변경 + 스크롤 탑 버튼
const header = document.querySelector('header');
const scrollTopBtn = document.querySelector('#scroll-top');

const NAV_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;

// 현재 스크롤 위치(상태)를 보고 헤더·버튼 모양(화면)을 맞추는 함수
const updateScrollUI = () => {
  const scrollY = window.scrollY;
  header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_THRESHOLD);
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_THRESHOLD);
};

window.addEventListener('scroll', updateScrollUI);
// 페이지 중간에서 새로고침하면 브라우저가 스크롤 위치를 복원하는데,
// 이때는 scroll 이벤트가 안 올 수 있어서 처음과 로드 완료 시에도 한 번씩 실행
updateScrollUI();
window.addEventListener('load', updateScrollUI);

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 5. 다크 모드: <html>의 .dark 클래스 토글 + 로컬스토리지 저장
const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;

// 테마 상태('light' | 'dark') → 화면: 클래스, data-theme 속성, 버튼 글자를 한 번에 맞춤
const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  root.classList.toggle('dark', isDark); // 두 번째 인자가 true면 붙이고, false면 뗌
  root.setAttribute('data-theme', theme);
  // 버튼에는 "누르면 바뀔 테마" 이름을 표시
  themeToggle.textContent = isDark ? 'light' : 'dark';
};

// 보너스: 시스템(OS) 다크 모드 설정 감지
const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const getSystemTheme = () => (systemDarkQuery.matches ? 'dark' : 'light');

// 우선순위: 사용자가 직접 고른 테마(localStorage) → 없으면 시스템 설정
const savedTheme = localStorage.getItem('theme');
applyTheme(savedTheme ?? getSystemTheme());

// 직접 고른 적이 없으면, 사이트를 보는 중에 OS 설정이 바뀌어도 따라감
systemDarkQuery.addEventListener('change', () => {
  if (localStorage.getItem('theme') === null) {
    applyTheme(getSystemTheme());
  }
});

// 버튼 클릭 → .dark 클래스 토글(상태 전환) → 화면 반영 → 로컬스토리지 저장
themeToggle.addEventListener('click', () => {
  const isDark = root.classList.toggle('dark'); // 붙였으면 true, 뗐으면 false
  const nextTheme = isDark ? 'dark' : 'light';
  applyTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});

// 6. 폼 유효성 검사
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formSuccess = document.querySelector('#form-success');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateName = (value) => (value.trim() === '' ? '이름을 입력해주세요.' : '');

const validateEmail = (value) => {
  if (value.trim() === '') return '이메일을 입력해주세요.';
  if (!EMAIL_PATTERN.test(value.trim())) return '올바른 이메일 형식이 아닙니다.';
  return '';
};

const validateMessage = (value) => (value.trim() === '' ? '메시지를 입력해주세요.' : '');

const showError = (input, message) => {
  const errorElement = document.querySelector(`#${input.id}-error`);
  errorElement.textContent = message;
  input.classList.toggle('input-error', message !== '');
};

const validators = [
  [nameInput, validateName],
  [emailInput, validateEmail],
  [messageInput, validateMessage],
];

// 보너스: Formspree로 실제 이메일 전송
// Formspree에서 만든 폼 주소를 넣으면 실제로 전송되고, 비워 두면 화면에만 성공 메시지를 보여줌
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xdezzbye';
const submitButton = contactForm.querySelector('button[type="submit"]');

// 전송 상태 → 화면 (버튼 글자, 결과 메시지)
const renderFormStatus = (status) => {
  const isSending = status === 'sending';
  submitButton.disabled = isSending;
  submitButton.textContent = isSending ? '보내는 중...' : '보내기';

  const messages = {
    idle: '',
    sending: '',
    success: '문의가 전송되었습니다. 감사합니다!',
    error: '전송에 실패했습니다. 잠시 후 다시 시도해주세요.',
  };
  formSuccess.textContent = messages[status];
  formSuccess.classList.toggle('failed', status === 'error');
};

const sendForm = async () => {
  if (FORMSPREE_ENDPOINT === '') return true; // 전송 주소가 없으면 전송한 것으로 처리

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: new FormData(contactForm),
    headers: { Accept: 'application/json' },
  });
  return response.ok;
};

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  renderFormStatus('idle');
  let isValid = true;

  validators.forEach(([input, validate]) => {
    const message = validate(input.value);
    showError(input, message);
    if (message !== '') isValid = false;
  });

  if (!isValid) return;

  renderFormStatus('sending');
  try {
    const isSent = await sendForm();
    if (!isSent) throw new Error('전송 실패');
    renderFormStatus('success');
    contactForm.reset();          // 성공했을 때만 입력값 지우기
  } catch (error) {
    console.error(error);
    renderFormStatus('error');    // 실패하면 입력값은 그대로 둠
  }
});

validators.forEach(([input, validate]) => {
  input.addEventListener('input', () => {
    if (input.classList.contains('input-error')) {
      showError(input, validate(input.value));
    }
  });
});

// 7. GitHub API 연동: 상태(state) → 렌더링(render)
const GITHUB_USERNAME = 'jinho1017-eng';
const projectList = document.querySelector('#project-list');
const projectStatus = document.querySelector('#project-status');

const projectFilter = document.querySelector('#project-filter');

const projectState = {
  status: 'loading', // 'loading' | 'success' | 'error'
  repos: [],
  filter: 'all',     // 'all' 또는 언어 이름 (보너스: 언어별 필터)
};

const OTHER_LANGUAGE = '기타'; // 언어 정보가 없는 저장소
const getLanguage = ({ language }) => language ?? OTHER_LANGUAGE;

// 외부(API)에서 받은 글자를 innerHTML에 넣기 전에 HTML 특수문자를 바꿔서
// 글자가 태그로 해석되지 않게 함 (예: '<b>' → '&lt;b&gt;')
const HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);

// 'Jupyter Notebook' → 'lang-jupyter-notebook' 처럼 CSS 클래스 이름으로 변환
const toLangClass = (language) =>
  language ? `lang-${language.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : '';

// 필터 버튼 그리기: 저장소 언어 목록에서 중복을 없애(Set) 버튼으로 만듦
const renderFilters = () => {
  const { status, repos, filter } = projectState;
  if (status !== 'success' || repos.length === 0) {
    projectFilter.innerHTML = '';
    return;
  }

  const languages = [...new Set(repos.map(getLanguage))];
  const buttons = [
    { value: 'all', label: '전체', count: repos.length },
    ...languages.map((language) => ({
      value: language,
      label: language,
      count: repos.filter((repo) => getLanguage(repo) === language).length,
    })),
  ];

  projectFilter.innerHTML = buttons
    .map(({ value, label, count }) => `
      <button type="button" data-filter="${escapeHTML(value)}"
        class="${value === filter ? 'active' : ''}" aria-pressed="${value === filter}">
        ${escapeHTML(label)} <span>${count}</span>
      </button>
    `)
    .join('');
};

const renderProjects = () => {
  const { status, filter } = projectState;
  // 필터 상태에 맞는 저장소만 골라서 그림
  const repos = filter === 'all'
    ? projectState.repos
    : projectState.repos.filter((repo) => getLanguage(repo) === filter);

  renderFilters();
  projectList.innerHTML = '';
  projectStatus.innerHTML = '';

  if (status === 'loading') {
    projectStatus.innerHTML = `
      <div class="spinner" aria-hidden="true"></div>
      <p>로딩 중...</p>
    `;
  } else if (status === 'error') {
    projectStatus.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button id="retry-button" type="button">다시 시도</button>
    `;
    document.querySelector('#retry-button').addEventListener('click', loadProjects);
  } else if (repos.length === 0) {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';
  } else {
    projectList.innerHTML = repos
      .map(({ name, description, language, stargazers_count, updated_at, html_url }) => `
        <article class="project-card">
          <h3>${escapeHTML(name)}</h3>
          <p class="project-desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
          <dl class="project-meta">
            <div><dt>lang</dt><dd class="lang ${toLangClass(language)}">${escapeHTML(language ?? OTHER_LANGUAGE)}</dd></div>
            <div><dt>stars</dt><dd>${escapeHTML(stargazers_count)}</dd></div>
            <div><dt>updated</dt><dd>${new Date(updated_at).toLocaleDateString('ko-KR')}</dd></div>
          </dl>
          <a class="project-link" href="${escapeHTML(html_url)}" target="_blank" rel="noopener">저장소 열기</a>
        </article>
      `)
      .join('');
  }
};

const loadProjects = async () => {
  projectState.status = 'loading';
  renderProjects();

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated`
    );
    if (!response.ok) {
      throw new Error(`요청 실패: ${response.status}`);
    }
    const repos = await response.json();
    // 내가 직접 만든 저장소만 남기고, 남의 저장소를 복사한(fork) 것은 제외
    projectState.repos = repos.filter(({ fork }) => !fork);
    projectState.filter = 'all';
    projectState.status = 'success';
  } catch (error) {
    console.error(error);
    projectState.status = 'error';
  }

  renderProjects();
};

// 필터 버튼 클릭 → 필터 상태 변경 → 목록 다시 그리기
// 버튼이 다시 그려져도 동작하도록 부모(#project-filter)에 한 번만 연결 (이벤트 위임)
projectFilter.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  projectState.filter = button.dataset.filter;
  renderProjects();
});

loadProjects();

// 8. 스크롤 애니메이션: Intersection Observer
const OBSERVER_THRESHOLD = 0.2;

const observer = new IntersectionObserver((entries, observerInstance) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observerInstance.unobserve(entry.target);
    }
  });
}, { threshold: OBSERVER_THRESHOLD });

document.querySelectorAll('section').forEach((section) => {
  section.classList.add('fade-in');
  observer.observe(section);
});
// 9. 타이핑 효과: Hero 프롬프트의 명령어를 한 글자씩 표시
const typingText = document.querySelector('#typing-text');
const TYPING_SPEED = 120; // 글자 하나당 ms
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const typeText = (element, text, index = 0) => {
  element.textContent = text.slice(0, index);
  if (index < text.length) {
    setTimeout(() => typeText(element, text, index + 1), TYPING_SPEED);
  }
};

// 움직임 줄이기 설정이면 글자를 처음부터 다 보여줌
if (!prefersReducedMotion) {
  typeText(typingText, typingText.textContent);
}
