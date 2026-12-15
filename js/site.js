// CardMind 官网 · 极简交互：主题切换、移动端菜单、滚动进入动画。无框架、无外部依赖。
(function () {
  'use strict';
  var root = document.documentElement;

  // 主题：localStorage 记忆 > 系统偏好。无 JS 时纯 CSS 媒体查询兜底。
  var themeBtn = document.querySelector('[data-theme-toggle]');
  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', theme === 'light' ? '切换到深色主题' : '切换到浅色主题');
    }
  }
  var stored = null;
  try { stored = localStorage.getItem('cm-theme'); } catch (e) {}
  if (stored === 'light' || stored === 'dark') applyTheme(stored);
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      if (!current) {
        current = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      }
      var next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem('cm-theme', next); } catch (e) {}
    });
  }

  // 移动端导航菜单
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var navLinks = document.querySelector('[data-nav-links]');
  if (menuBtn && navLinks) {
    var setMenu = function (open) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) navLinks.setAttribute('data-open', '');
      else navLinks.removeAttribute('data-open');
    };
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') setMenu(false);
    });
    document.addEventListener('click', function (ev) {
      if (!navLinks.hasAttribute('data-open')) return;
      if (ev.target instanceof Node && !navLinks.contains(ev.target) && !menuBtn.contains(ev.target)) setMenu(false);
    });
    navLinks.addEventListener('click', function (ev) {
      if (ev.target instanceof Element && ev.target.closest('a')) setMenu(false);
    });
  }

  // 滚动进入动画：初始态在这里添加，JS 不可用时内容不隐藏。
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('[data-reveal]');
  if (!reduce && 'IntersectionObserver' in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
    targets.forEach(function (el) {
      el.classList.add('reveal-init');
      io.observe(el);
    });
  }
})();