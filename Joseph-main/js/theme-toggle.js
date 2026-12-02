'use strict';

// Dark-mode toggle: flips html[data-theme] between "dark" and "light"
// (light is the default when the attribute is absent) and persists the
// choice in localStorage under "jn-theme". An inline script in <head>
// restores the saved theme before first paint.
(function () {
  var toggle = document.getElementById('theme-toggle');
  var root = document.documentElement;

  function apply(theme) {
    if (theme === 'dark') {
      root.dataset.theme = 'dark';
    } else {
      root.removeAttribute('data-theme');
    }
    if (toggle) {
      var isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try {
        localStorage.setItem('jn-theme', next);
      } catch (e) { /* storage unavailable; theme still applies for this page */ }
    });
  }
})();
