// Lo scorrimento nativo resta disponibile anche quando l'animazione è in pausa.
(() => {
  const viewport = document.getElementById('r1');
  const copy = viewport.querySelector('.row > span');
  const mobile = matchMedia('(max-width:760px), (hover:none)');
  const root = document.documentElement;
  const diagnose = new URLSearchParams(location.search).has('verifica-fascia');
  let visible = false;
  let touching = false;
  let timer;
  let frame = null;
  let previous = 0;
  let fraction = 0;
  let period = copy.offsetWidth;
  let sampleTime = 0;

  function advance(now) {
    const distance = (previous ? Math.min(now - previous, 100) * .08 : 0) + fraction;
    previous = now;
    const pixels = Math.floor(distance);
    fraction = distance - pixels;
    if (pixels && period) viewport.scrollLeft = (viewport.scrollLeft + pixels) % period;
    if (diagnose && now - sampleTime >= 250) {
      sampleTime = now;
      viewport.dataset.bandTick = String(Math.round(now));
    }
    frame = requestAnimationFrame(advance);
  }

  function sync() {
    if (diagnose) viewport.dataset.bandState = !mobile.matches ? 'layout desktop' : !visible ? 'fascia fuori vista' : touching ? 'tocco in corso' : timer ? 'pausa dopo il tocco' : document.hidden ? 'scheda in background' : root.classList.contains('a-calm') ? 'movimento ridotto' : 'avviata';
    if (mobile.matches && visible && !touching && !timer && !document.hidden && !root.classList.contains('a-calm')) {
      if (frame === null) frame = requestAnimationFrame(advance);
    } else {
      cancelAnimationFrame(frame);
      frame = null;
      previous = 0;
    }
  }

  function release(event) {
    touching = event.touches.length > 0;
    clearTimeout(timer);
    timer = setTimeout(() => { timer = 0; sync(); }, 1200);
  }

  viewport.addEventListener('touchstart', () => { touching = true; sync(); }, {passive:true});
  window.addEventListener('touchend', e => { if (touching) release(e); }, {passive:true, capture:true});
  window.addEventListener('touchcancel', e => { if (touching) release(e); }, {passive:true, capture:true});
  document.addEventListener('visibilitychange', () => { touching = false; sync(); });
  mobile.addEventListener('change', () => { viewport.scrollLeft = 0; sync(); });
  new ResizeObserver(() => { period = copy.offsetWidth; }).observe(copy);
  new MutationObserver(sync).observe(root, {attributes:true, attributeFilter:['class']});
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(viewport);
})();
