/* ============================================================
   COSCO Research Archive — Dark Mode Toggle (theme.js)
   ============================================================ */
(function () {
  const KEY = 'cosco-theme';
  const DARK = 'dark';
  const LIGHT = 'light';

  // 读取保存的主题
  const saved = localStorage.getItem(KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (prefersDark ? DARK : LIGHT);

  document.documentElement.setAttribute('data-theme', theme);

  // 等待 DOM 就绪后绑定按钮
  window.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;

    btn.textContent = theme === DARK ? '☀️' : '🌙';
    btn.setAttribute('aria-label', '切换深色/浅色模式');

    btn.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      var next = current === DARK ? LIGHT : DARK;
      document.documentElement.setAttribute('data-theme', next);
      btn.textContent = next === DARK ? '☀️' : '🌙';
      localStorage.setItem(KEY, next);
    });
  });
})();
