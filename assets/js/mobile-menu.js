/* Navigazione mobile: apertura, focus e ripristino della navigazione desktop. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const button = $('#menu-toggle'), nav = $('#main-nav'), backdrop = $('#menu-backdrop');
  const mobile = matchMedia('(max-width:899px)');
  let open = false;
  const inertBefore = new Map();

  function setOpen(value, restoreFocus = false) {
    open = mobile.matches && value;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Chiudi il menu' : 'Apri il menu');
    nav.hidden = mobile.matches && !open;
    backdrop.hidden = !open;
    document.documentElement.classList.toggle('mobile-menu-open', open);
    if (open) {
      document.querySelectorAll('.pg,footer').forEach(node => {
        if (!inertBefore.has(node)) inertBefore.set(node, node.inert);
        node.inert = true;
      });
    } else {
      inertBefore.forEach((inert, node) => node.inert = inert);
      inertBefore.clear();
      if (restoreFocus && mobile.matches) button.focus({preventScroll: true});
    }
  }

  button.addEventListener('click', () => setOpen(!open));
  backdrop.addEventListener('click', () => setOpen(false, true));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  $('.settings-toggle')?.addEventListener('click', () => setOpen(false));
  $('#a1').addEventListener('click', () => setOpen(false));
  $('header>a').addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => {
    if (!open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false, true);
    } else if (event.key === 'Tab') {
      const links = [...nav.querySelectorAll('a')];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === button) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); button.focus();
      }
    }
  });
  mobile.addEventListener('change', () => {
    const focusWasInNav = nav.contains(document.activeElement);
    setOpen(false, focusWasInNav);
    if (!mobile.matches && document.activeElement === button) nav.querySelector('a').focus({preventScroll: true});
    window.dispatchEvent(new Event('resize'));
  });
  setOpen(false);
  window.dispatchEvent(new Event('resize'));
})();
