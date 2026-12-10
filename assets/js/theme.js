/* Applica il tema prima degli stili per evitare un lampo della palette originale. */
(() => {
  'use strict';
  // Preferenza del tema del portfolio.
  const KEY = 'corina-sina-theme';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let preference = null;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'dark' || saved === 'light') preference = saved;
  } catch (_) { /* Il tema funziona anche quando lo storage è bloccato. */ }

  function apply() {
    const dark = preference ? preference === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#182b62' : '#1a26e0';
    for (const button of document.querySelectorAll('[data-theme-choice]')) {
      button.setAttribute('aria-pressed', String(button.dataset.themeChoice === root.dataset.theme));
    }
  }

  apply();
  system.addEventListener('change', () => { if (!preference) apply(); });
  window.addEventListener('storage', event => {
    if (event.key !== KEY && event.key !== null) return;
    preference = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
    apply();
  });
  document.addEventListener('DOMContentLoaded', () => {
    for (const button of document.querySelectorAll('[data-theme-choice]')) {
      button.addEventListener('click', () => {
        preference = button.dataset.themeChoice;
        try { localStorage.setItem(KEY, preference); } catch (_) {}
        apply();
        const live = document.getElementById('live');
        if (live) live.textContent = preference === 'dark' ? 'Tema scuro attivato' : 'Tema originale attivato';
      });
    }
    apply();
  });
})();
