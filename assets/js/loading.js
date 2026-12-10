/* Nasconde l'intro già vista prima che venga disegnata la pagina. */
(() => {
  'use strict';
  try {
    if (sessionStorage.getItem('corina-sina-intro-seen') === '1') {
      document.documentElement.dataset.skipIntro = 'true';
    }
  } catch (_) { /* Senza storage resta disponibile il caricamento normale. */ }
})();
