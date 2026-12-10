// Caricato soltanto dal link di verifica. Le misure rimangono nella pagina.
(() => {
  const band = document.getElementById('band');
  const viewport = document.getElementById('r1');
  const text = viewport.querySelector('.row > span');
  const panel = document.createElement('aside');
  panel.style.cssText = 'position:fixed;bottom:8px;left:8px;right:8px;z-index:2147483647;padding:12px;background:white;color:#12123a;border:2px solid currentColor;border-radius:8px;font:16px/1.4 system-ui';
  const label = document.createElement('strong');
  label.textContent = 'Verifica della fascia';
  const result = document.createElement('p');
  result.textContent = 'Scorri fino alla fascia gialla e lasciala visibile per tre secondi.';
  panel.append(label, result);
  document.body.append(panel);
  let start, previous, movement, states;
  function measure() {
    const rect = viewport.getBoundingClientRect();
    if (document.hidden || rect.bottom <= 0 || rect.top >= panel.getBoundingClientRect().top || !rect.height) {
      start = undefined;
      return;
    }
    const now = performance.now();
    const x = text.getBoundingClientRect().left;
    if (start === undefined) {
      start = now;
      previous = x;
      movement = 0;
      states = new Set();
      result.textContent = 'Misurazione in corso. Lascia il dito sollevato.';
    }
    states.add(viewport.dataset.bandState || 'avvio non rilevato');
    movement += Math.abs(x - previous);
    previous = x;
    if (now - start < 3000) return;
    clearInterval(interval);
    result.textContent = 'Movimento in 3 secondi: ' + Math.round(movement) + ' px. Stato: ' + [...states].join(', ') +
      '. Animazione: ' + (now - Number(viewport.dataset.bandTick || -Infinity) < 650 ? 'in esecuzione' : 'in attesa') +
      '. Larghezze (schermo, testo): ' + viewport.clientWidth + ', ' + text.offsetWidth + ' px.';
  }
  const interval = setInterval(measure, 150);
  requestAnimationFrame(() => band.scrollIntoView({block:'center', behavior:'instant'}));
})();
