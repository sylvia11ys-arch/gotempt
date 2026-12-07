(function () {
  var KEY = 'gotempt-theme';

  function systemTheme() {
    try {
      return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    } catch (e) {
      return 'dark';
    }
  }

  function getTheme() {
    try {
      var s = localStorage.getItem(KEY);
      if (s === 'light' || s === 'dark') return s;
    } catch (e) {}
    return systemTheme();
  }

  function label(key, fallback) {
    if (window.Gotempt && typeof window.Gotempt.t === 'function') {
      return window.Gotempt.t(key);
    }
    return fallback;
  }

  function refreshLabels() {
    var theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      if (theme === 'dark') {
        btn.innerHTML = '<span class="icon" aria-hidden="true">☀️</span> ' + label('theme.light', '浅色');
        btn.setAttribute('aria-label', label('theme.toLight', '切换到浅色模式'));
      } else {
        btn.innerHTML = '<span class="icon" aria-hidden="true">🌙</span> ' + label('theme.dark', '深色');
        btn.setAttribute('aria-label', label('theme.toDark', '切换到深色模式'));
      }
    });
  }

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'light' ? '#f7f8fa' : '#0a0c10';
    refreshLabels();
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
    document.dispatchEvent(new CustomEvent('gotempt-themechange', { detail: { theme: theme } }));
  }

  if (!document.documentElement.getAttribute('data-theme')) {
    applyTheme(getTheme(), false);
  } else {
    applyTheme(document.documentElement.getAttribute('data-theme'), false);
  }

  function bind() {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      if (btn._gotemptBound) return;
      btn._gotemptBound = true;
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(cur === 'dark' ? 'light' : 'dark', true);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }

  try {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function () {
      try {
        if (!localStorage.getItem(KEY)) applyTheme(systemTheme(), false);
      } catch (e) {}
    });
  } catch (e) {}

  window.GotemptTheme = { get: getTheme, apply: applyTheme, key: KEY, refreshLabels: refreshLabels };
})();
