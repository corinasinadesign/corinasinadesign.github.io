/* Il Lab mobile riusa gli stessi nodi, il canvas e tutti i gestori desktop. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const root = document.documentElement;
  const workspace = $('#lab-mobile-workspace');
  const mobile = matchMedia('(max-width:1199px)');
  const tabs = [...workspace.querySelectorAll('[role="tab"]')];
  let active = 'shapes', mounted = false;
  const placements = [
    ['.lintro', '#lab-mobile-header'],
    ['#lundo', '#lab-mobile-toolbar'],
    ['#lsel', '#lab-panel-edit'],
    ['.labpaper', '#lab-mobile-preview'],
    ['#labshapes', '#lab-panel-shapes'],
    ['#labadd', '#lab-panel-shapes'],
    ['#labcols', '#lab-panel-colors'],
    ['#labbgs', '#lab-panel-colors'],
    ['.ltext-add', '#lab-panel-text'],
    ['#leffects', '#lab-panel-effects'],
    ['.lact', '#lab-panel-edit'],
    ['.lsave', '#lab-panel-save'],
  ].map(([selector, target]) => ({node: $(selector), target: $(target), marker: null}));

  function selectPanel(name, focus = false) {
    active = name;
    if (focus) $('#' + tabs.find(tab => tab.dataset.panel === name).getAttribute('aria-controls')).scrollTop = 0;
    tabs.forEach(tab => {
      const selected = tab.dataset.panel === name;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      $('#' + tab.getAttribute('aria-controls')).hidden = !selected;
      if (selected && focus) {
        tab.focus({preventScroll: true});
        tab.scrollIntoView({block: 'nearest', inline: 'nearest'});
      }
    });
  }

  function sizeWorkspace() {
    const viewport = window.visualViewport;
    const height = viewport ? viewport.height : innerHeight;
    root.style.setProperty('--lab-viewport-height', height + 'px');
    const headerHeight = $('header').getBoundingClientRect().height;
    root.classList.toggle('lab-short', height - headerHeight < 360);
  }

  function syncLayout() {
    if (mobile.matches !== mounted) {
      if (mobile.matches) {
        placements.forEach(item => {
          item.marker = document.createComment('Lab desktop: posizione originale');
          item.node.parentNode.insertBefore(item.marker, item.node);
          item.target.appendChild(item.node);
        });
      } else {
        placements.forEach(item => {
          item.marker.replaceWith(item.node);
          item.marker = null;
        });
      }
      mounted = mobile.matches;
      root.classList.toggle('lab-mobile', mounted);
      workspace.hidden = !mounted;
      selectPanel(active);
      // Anche il righello e la maschera del poster aggiornano le misure.
      window.dispatchEvent(new Event('resize'));
    }
    sizeWorkspace();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectPanel(tab.dataset.panel));
    tab.addEventListener('keydown', event => {
      const next = event.key === 'ArrowRight' || event.key === 'ArrowDown' ? (index + 1) % tabs.length
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? (index + tabs.length - 1) % tabs.length
          : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : -1;
      if (next < 0) return;
      event.preventDefault();
      selectPanel(tabs[next].dataset.panel, true);
    });
  });
  mobile.addEventListener('change', syncLayout);
  window.addEventListener('resize', sizeWorkspace);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', sizeWorkspace);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(sizeWorkspace).observe($('header'));
  syncLayout();
})();
