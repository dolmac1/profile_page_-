/* ===== 다크모드 ===== */
const html       = document.documentElement;
const darkToggle = document.getElementById('dark-toggle');
const darkIcon   = document.getElementById('dark-icon');

function applyDark(isDark) {
  html.classList.toggle('dark', isDark);
  darkIcon.textContent = isDark ? '☀️' : '🌙';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// 초기화: 저장된 테마 또는 OS 설정 반영
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyDark(saved ? saved === 'dark' : prefersDark);

darkToggle.addEventListener('click', () => {
  applyDark(!html.classList.contains('dark'));
});

/* ===== 햄버거 메뉴 ===== */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', isOpen);
  hamburger.classList.toggle('open', !isOpen);
});

// 모바일 메뉴 링크 클릭 시 닫기
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    hamburger.classList.remove('open');
  });
});

/* ===== 스크롤 진행률 바 ===== */
const progressBar = document.getElementById('progress-bar');

function updateProgress() {
  const scrollTop  = window.scrollY;
  const docHeight  = document.body.scrollHeight - window.innerHeight;
  const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = progress + '%';
}

/* ===== 네비게이션 스크롤 배경 ===== */
const navbar = document.getElementById('navbar');

function updateNavbar() {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}

/* ===== Nav 활성화 하이라이트 ===== */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.id;
    }
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href')?.slice(1);
    link.classList.toggle('active', href === current);
  });
}

/* ===== 스크롤 이벤트 통합 ===== */
window.addEventListener('scroll', () => {
  updateProgress();
  updateNavbar();
  updateActiveNav();
}, { passive: true });

// 초기 실행
updateNavbar();
updateActiveNav();

/* ===== Intersection Observer — 페이드인 애니메이션 ===== */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // 한 번만 실행
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in, .slide-in').forEach(el => {
  observer.observe(el);
});
