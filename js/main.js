/* ==========================================================
   김성재 프로필 사이트 - 스크립트
   - 다크 모드 토글 (localStorage 저장)
   - 모바일 메뉴 열기/닫기
   - 스크롤 시 요소 등장 애니메이션
   - 스크롤 위치에 따른 내비게이션 스타일 및 활성 메뉴 표시
   - 이메일 복사 버튼
   - 푸터 연도 자동 표시
   ========================================================== */

(function () {
  'use strict';

  const html = document.documentElement;
  const navbar = document.getElementById('navbar');
  const themeToggle = document.getElementById('theme-toggle');
  const iconMoon = document.getElementById('icon-moon');
  const iconSun = document.getElementById('icon-sun');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const copyBtn = document.getElementById('copy-email');
  const copyFeedback = document.getElementById('copy-feedback');
  const yearEl = document.getElementById('year');

  /* ---------- 다크 모드 ---------- */
  function applyTheme(isDark) {
    html.classList.toggle('dark', isDark);
    iconMoon.classList.toggle('hidden', isDark);
    iconSun.classList.toggle('hidden', !isDark);
  }

  // 저장된 설정이 없으면 시스템 설정을 따름
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

  themeToggle.addEventListener('click', () => {
    const isDark = !html.classList.contains('dark');
    applyTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  /* ---------- 모바일 메뉴 ---------- */
  function setMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  menuToggle.addEventListener('click', () => {
    setMenu(mobileMenu.classList.contains('hidden'));
  });

  // 모바일 메뉴 링크를 누르면 메뉴 닫기
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  /* ---------- 스크롤 등장 애니메이션 ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // IntersectionObserver를 지원하지 않는 브라우저는 바로 표시
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 스크롤 시 내비게이션 스타일 + 활성 메뉴 ---------- */
  const navLinks = document.querySelectorAll('.nav-link, .side-link');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 16);

    // 현재 화면에 걸쳐 있는 섹션을 찾아 메뉴 강조
    const offset = window.innerHeight * 0.35;
    let currentId = '';
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= offset) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('is-active', isActive);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 이메일 복사 ---------- */
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'tjdwo9577@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyFeedback.textContent = '이메일 주소가 복사되었습니다.';
      } catch (err) {
        copyFeedback.textContent = '복사에 실패했습니다. 이메일 주소를 직접 선택해 주세요.';
      }
      copyFeedback.classList.remove('opacity-0');
      clearTimeout(copyBtn._timer);
      copyBtn._timer = setTimeout(() => copyFeedback.classList.add('opacity-0'), 2000);
    });
  }

  /* ---------- 푸터 연도 ---------- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
