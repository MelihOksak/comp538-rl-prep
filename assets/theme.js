/*
  COMP538 RL lessons — light/dark theme toggle.

  Load in <head> WITHOUT defer so the saved theme applies before first paint:
    <script src="../assets/theme.js"></script>
  It sets <html data-theme="light|dark"> (course.css reads it) and adds a
  fixed toggle button to the page. With no saved choice it follows the
  system setting. The choice is remembered per browser (localStorage).
*/
(function () {
  'use strict';
  var KEY = 'rl538:theme';
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function systemDark() {
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function current() {
    var t = root.getAttribute('data-theme');
    return t || (systemDark() ? 'dark' : 'light');
  }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      var next = theme === 'dark' ? 'light' : 'dark';
      btn.textContent = theme === 'dark' ? '☀' : '☾';
      btn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
      btn.title = 'Switch to ' + next + ' mode';
    }
  }

  var s = saved();
  if (s === 'light' || s === 'dark') root.setAttribute('data-theme', s);

  function addButton() {
    if (document.getElementById('theme-toggle')) return;
    var btn = document.createElement('button');
    btn.id = 'theme-toggle';
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch (e) { /* storage unavailable */ }
      apply(next);
    });
    document.body.appendChild(btn);
    apply(current());
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addButton);
  else addButton();
})();
