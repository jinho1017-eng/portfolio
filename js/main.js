// 1. 요소 선택
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('nav ul');

// 2. 햄버거 메뉴: 버튼을 누르면 active 클래스를 붙였다 뗐다 함
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// 3. 부드러운 스크롤: 메뉴 링크를 누르면 해당 섹션으로 이동
const navLinks = document.querySelectorAll('nav a[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
    navMenu.classList.remove('active');
  });
});

// 4. 스크롤 이벤트: 메뉴 배경 변경 + 스크롤 탑 버튼
const header = document.querySelector('header');
const scrollTopBtn = document.querySelector('#scroll-top');

const NAV_SCROLL_THRESHOLD = 60;
const SCROLL_TOP_THRESHOLD = 300;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_THRESHOLD);
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_THRESHOLD);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 5. 다크 모드: 토글 + 로컬스토리지 저장
const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement;

const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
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

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formSuccess.textContent = '';
  let isValid = true;

  validators.forEach(([input, validate]) => {
    const message = validate(input.value);
    showError(input, message);
    if (message !== '') isValid = false;
  });

  if (isValid) {
    formSuccess.textContent = '문의가 전송되었습니다. 감사합니다!';
    contactForm.reset();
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

const projectState = {
  status: 'loading', // 'loading' | 'success' | 'error'
  repos: [],
};

const renderProjects = () => {
  const { status, repos } = projectState;
  projectList.innerHTML = '';
  projectStatus.innerHTML = '';

  if (status === 'loading') {
    projectStatus.textContent = '로딩 중...';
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
      .map(({ name, description, language, stargazers_count, html_url }) => `
        <article class="project-card">
          <h3>${name}</h3>
          <p>${description ?? '설명이 없습니다.'}</p>
          <p>${language ?? '-'} · ★ ${stargazers_count}</p>
          <a href="${html_url}" target="_blank" rel="noopener">GitHub에서 보기</a>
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
    projectState.repos = await response.json();
    projectState.status = 'success';
  } catch (error) {
    console.error(error);
    projectState.status = 'error';
  }

  renderProjects();
};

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