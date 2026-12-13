(function () {
  function apply(theme, persist) {
    const isLight = theme === 'light';
    if (isLight) document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
    const btn = document.getElementById('guideThemeToggle');
    if (btn) {
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      btn.textContent = isLight ? 'Dark' : 'Light';
    }
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) {}
    }
  }

  let initial = 'dark';
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || (!saved && window.matchMedia('(prefers-color-scheme: light)').matches)) {
      initial = 'light';
    }
  } catch (e) {}
  apply(initial, false);

  document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('.topnav');
    if (nav && !document.getElementById('guideThemeToggle')) {
      const btn = document.createElement('button');
      btn.id = 'guideThemeToggle';
      btn.type = 'button';
      btn.className = 'theme-pill';
      btn.setAttribute('aria-label', 'Toggle dark or light color theme');
      nav.appendChild(btn);
      apply(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);
      btn.addEventListener('click', function () {
        const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        apply(cur === 'light' ? 'dark' : 'light', true);
      });
    }
  });
})();
