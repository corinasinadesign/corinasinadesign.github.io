(() => {
  const params = new URLSearchParams(location.search);
  let saved;
  try { saved = localStorage.getItem('corina-sina-language'); } catch {}
  const en = (params.get('lang') || saved) === 'en';
  document.documentElement.lang = en ? 'en' : 'it';
  const catalog = {
    portfolio: ['Portfolio', 31],
    moete: ['MOETE', 44],
    somnia: ['Somnia', 34],
    tokyo: ['Tokyo Project', 21],
    musicultura: ['Musicultura', 40],
    austen: [en ? 'Sense and Sensibility' : 'Ragione e sentimento', 21],
    floravie: ['Floravie', 60],
    'gran-sasso': [en ? 'Gran Sasso · Project book (in Italian)' : 'Gran Sasso · Book di progetto', 112],
    'gran-sasso-ricerca': [en ? 'Gran Sasso · Research book (in Italian)' : 'Gran Sasso · Book di ricerca', 192],
    chupa: ['Timeless with Chupa Chups', 43],
    principito: [en ? 'The Little Prince' : 'Il Piccolo Principe', 36]
  };
  const key = Object.hasOwn(catalog,params.get('book')) ? params.get('book') : 'portfolio';
  if (window === window.top || params.get('embedded') !== '1') {
    location.replace('index.html?lang=' + (en ? 'en' : 'it') + '#/book/' + key);
    return;
  }
  const [title, total] = catalog[key];
  document.body.dataset.book = key;
  const lang = en ? 'en' : 'it';
  const granSasso = key === 'gran-sasso' || key === 'gran-sasso-ricerca';
  const artDirection = key === 'chupa' || key === 'principito';
  const folder = granSasso || (en && artDirection) ? key : key + '-' + lang;
  const id = name => document.getElementById(name);
  const spread = id('spread'), desk = id('desk'), jump = id('jump');
  document.querySelector('main').setAttribute('aria-label', title);
  document.title = title + ' · Corina Sina';
  const pdf = id('pdf');
  if (key === 'portfolio') {
    pdf.href = 'assets/books/' + folder + '.pdf';
    pdf.hidden = false;
  } else {
    pdf.remove();
  }
  const pageLabel = en ? 'Page' : 'Pagina';
  id('page-label').textContent = pageLabel;
  id('prev').ariaLabel = en ? 'Previous page' : 'Pagina precedente';
  id('next').ariaLabel = en ? 'Next page' : 'Pagina successiva';
  for (let n = 1; n <= total; n++) jump.add(new Option(n,n));
  const narrow = matchMedia('(max-width:760px)');
  const motion = matchMedia('(prefers-reduced-motion:reduce)');
  let zoom = false, single = false, current = 1, target = 1, ratio = 1;
  let revision = 0, turning = false;
  const paired = () => !narrow.matches && !single && !zoom;
  const first = n => paired() && n > 1 ? n - n % 2 : n;
  const last = n => Math.min(total, first(n) + Number(paired() && first(n) > 1));
  const nextPage = (n,d) => d > 0 ? Math.min(total,last(n)+1) : Math.max(1,first(n)-1);
  const pageVersion = {'gran-sasso':'?v=2', 'floravie-en':'?v=3', 'floravie-it':'?v=3', 'moete-en':'?v=2'}[folder] || '';
  const path = n => 'assets/books/' + folder + '/' + n + '.webp' + pageVersion;
  const reading = id('reading'), readPage = id('read-page');
  const editionLanguage = granSasso ? 'it' : lang;
  reading.setAttribute('aria-label', en ? 'Page reading' : 'Lettura della tavola');
  readPage.textContent = en ? 'Read page text' : 'Leggi il testo';
  let readingPages, loadingText = false, textError = false;

  function imageLabel(n) {
    const record = readingPages?.[n - 1];
    if (record && !reading.hidden) return '';
    return record?.description || title + ' · ' + pageLabel + ' ' + n;
  }
  function updateImageLabels() {
    for (const img of spread.querySelectorAll('img[data-page]')) {
      img.alt = imageLabel(Number(img.dataset.page));
    }
  }
  function renderReading() {
    if (reading.hidden) return;
    reading.replaceChildren();
    if (!readingPages) {
      reading.textContent = textError
        ? (en ? 'Text unavailable.' : 'Testo non disponibile.')
        : (en ? 'Loading page text…' : 'Caricamento del testo…');
      if (textError) {
        const retry = document.createElement('button');
        retry.textContent = en ? 'Try again' : 'Riprova';
        retry.onclick = loadReading;
        reading.append(' ', retry);
      }
      return;
    }
    for (const n of slots(current).filter(Boolean)) {
      const record = readingPages[n - 1];
      const heading = document.createElement('h2');
      heading.textContent = pageLabel + ' ' + n;
      reading.append(heading);
      for (const [field, label] of [
        ['description', en ? 'Image description' : 'Descrizione visiva'],
        ['text', en ? 'Text from the page' : 'Testo dalla tavola']
      ]) {
        if (!record[field]) continue;
        const subheading = document.createElement('h3');
        subheading.textContent = label;
        const paragraph = document.createElement('p');
        paragraph.lang = editionLanguage;
        paragraph.textContent = record[field];
        reading.append(subheading, paragraph);
      }
    }
    reading.scrollTop = 0;
  }
  function loadReading() {
    if (readingPages || loadingText) return;
    loadingText = true;
    textError = false;
    renderReading();
    const script = document.createElement('script');
    script.src = 'assets/books/' + folder + '/reading.js';
    script.onload = () => {
      loadingText = false;
      readingPages = window.BOOK_READING;
      updateImageLabels();
      renderReading();
    };
    script.onerror = () => {
      loadingText = false;
      textError = true;
      script.remove();
      renderReading();
    };
    document.head.append(script);
  }
  readPage.onclick = () => {
    reading.hidden = !reading.hidden;
    updateImageLabels();
    readPage.setAttribute('aria-expanded', String(!reading.hidden));
    readPage.textContent = reading.hidden ? (en ? 'Read page text' : 'Leggi il testo')
      : (en ? 'Close text' : 'Chiudi testo');
    layout();
    renderReading();
    if (!reading.hidden) reading.focus();
  };
  function image(n) {
    const img = new Image();
    img.alt = imageLabel(n);
    img.dataset.page = n;
    img.lang = editionLanguage;
    img.src = path(n);
    return img;
  }
  function slots(n) {
    if (!paired()) return [n];
    if (n === 1) return [0,1];
    const left = first(n);
    return [left,left < total ? left+1 : 0];
  }
  function center(n) {
    if (!paired()) return 0;
    const [left,right] = slots(n);
    return !left ? -25 : !right ? 25 : 0;
  }
  function layout() {
    const columns = paired() ? 2 : 1;
    const room = desk.clientWidth - (narrow.matches ? 16 : 48);
    const width = zoom ? Math.max(room,1400) : Math.min(room,(desk.clientHeight-32)*ratio*columns);
    spread.style.width = width + 'px';
    spread.style.height = width / columns / ratio + 'px';
  }
  function leaves(numbers, interactive = false) {
    spread.replaceChildren();
    numbers.forEach(n => {
      const leaf = document.createElement('div');
      leaf.className = n ? 'leaf paper' : 'leaf';
      if (n) leaf.append(image(n));
      if (interactive && key === 'portfolio') {
        for (const {label,target,rect} of window.PORTFOLIO_BOOK_LINKS[lang][n] || []) {
          const internal = typeof target === 'number';
          const link = document.createElement(internal ? 'button' : 'a');
          link.className = 'page-link';
          link.setAttribute('aria-label',label);
          link.title = label;
          const [x,y,w,h] = rect;
          Object.assign(link.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
          if (internal) {
            link.type = 'button';
            link.onclick = () => { reset(target); jump.focus({preventScroll:true}); };
            } else {
              link.href = target;
              link.target = '_top';
            }
          leaf.append(link);
        }
      }
      spread.append(leaf);
    });
  }
  function controls() {
    jump.value = target;
    id('count').textContent = (last(target) > target ? '– ' + last(target) + ' ' : '') + '/ ' + total;
    id('prev').disabled = first(target) === 1;
    id('next').disabled = last(target) === total;
    id('mode').hidden = narrow.matches || zoom;
    id('mode').textContent = single ? (en ? 'Two pages' : 'Due pagine') : (en ? 'Single page' : 'Pagina singola');

    id('zoom').textContent = zoom ? (en ? 'Fit page' : 'Adatta') : 'Zoom +';
    id('zoom').setAttribute('aria-pressed', String(zoom));
  }
  function draw() {
    leaves(slots(current),true);
    renderReading();
    spread.classList.toggle('paired',paired());
    spread.style.transform = 'translateX(' + center(current) + '%)';
    const img = spread.querySelector('img');
    const size = () => {
      if (img.isConnected && img.naturalWidth) {
        ratio = img.naturalWidth/img.naturalHeight;
        layout();
      }
    };
    img.onload = size;
    size();
    layout();
    controls();
    for (const d of [-1,1]) {
      const n = nextPage(current,d);
      if (first(n) !== first(current)) slots(n).filter(Boolean).forEach(image);
    }
  }
  function reset(n) {
    revision++;
    spread.getAnimations({subtree:true}).forEach(a => a.cancel());
    turning = false;
    current = target = n;
    desk.scrollTo(0,0);
    draw();
    id('status').textContent = pageLabel + ' ' + n;
  }
  async function flip(from,to) {
    const forward = to > from, before = slots(from), after = slots(to);
    const sheet = document.createElement('div');
    sheet.className = 'turn';
    sheet.setAttribute('aria-hidden','true');
    let angleFrom = 0, angleTo = forward ? -180 : 180;
    if (paired()) {
      leaves(forward ? [before[0],after[1]] : [after[0],before[1]]);
      sheet.classList.add(forward ? 'forward' : 'reverse');
      sheet.append(image(forward ? before[1] : before[0]),image(forward ? after[0] : after[1]));
    } else {
      leaves([forward ? to : from]);
      sheet.classList.add('single');
      sheet.append(image(forward ? from : to));
      angleFrom = forward ? 0 : -90;
      angleTo = forward ? -90 : 0;
    }
    spread.append(sheet);
    const timing = {duration:420,easing:'cubic-bezier(.35,.04,.25,1)',fill:'forwards'};
    const moving = sheet.animate([
      {transform:'rotateY('+angleFrom+'deg)'},

      {transform:'rotateY('+angleTo+'deg)'}
    ],timing);
    let shift;
    if (center(from) !== center(to)) {
      shift = spread.animate([from,to].map(n => ({transform:'translateX('+center(n)+'%)'})),timing);
    }
    try { await moving.finished; }
    catch { /* A direct page or layout choice supersedes the turn. */ }
    moving.cancel();
    shift?.cancel();
  }
  async function advance() {
    if (turning) return;
    turning = true;
    const token = revision;
    while (first(current) !== first(target)) {
      const dest = nextPage(current,Math.sign(target-current));
      try {
        await Promise.all(slots(dest).filter(Boolean).map(n => image(n).decode()));
      } catch {
        if (token !== revision) return;
        target = current;
        id('status').textContent = en ? 'Page unavailable. Try again.' : 'Pagina non disponibile. Riprova.';
        break;
      }
      if (token !== revision) return;
      if (first(current) === first(target) || Math.sign(dest-current) !== Math.sign(target-current)) continue;
      if (!motion.matches && !zoom && spread.animate) await flip(current,dest);
      if (token !== revision) return;
      current = dest;
      if (zoom) desk.scrollTo(0,0);
      draw();
    }
    current = target;
    turning = false;
    controls();
    id('status').textContent ||= pageLabel + ' ' + first(current) + (last(current)>first(current) ? '–'+last(current) : '');
  }
  function turn(d) {
    const n = nextPage(target,d);
    if (first(n) === first(target)) return;
    target = first(n);
    id('status').textContent = '';
    controls();
    void advance();
  }
  id('prev').onclick = () => turn(-1);
  id('next').onclick = () => turn(1);
  jump.onchange = () => reset(Number(jump.value));
  id('mode').onclick = () => { single = !single; reset(target); };
  id('zoom').onclick = () => {
    zoom = !zoom;
    desk.classList.toggle('zoomed',zoom);
    reset(target);
  };
  addEventListener('keydown', e => {
    if (e.target === jump || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      turn(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let origin;
  spread.onpointerdown = e => {
    if (zoom || !e.isPrimary || e.button !== 0 || e.target.closest('.page-link')) return;
    origin = [e.clientX,e.clientY];
    spread.setPointerCapture(e.pointerId);
  };
  spread.onpointercancel = () => { origin = null; };
  spread.onpointerup = e => {
    if (!origin || !e.isPrimary) return;
    const dx = e.clientX-origin[0], dy = e.clientY-origin[1];
    origin = null;
    if (Math.abs(dx)>32 && Math.abs(dx)>Math.abs(dy)) turn(dx<0 ? 1 : -1);
    else if (Math.abs(dx)<8 && Math.abs(dy)<8) {
      const bounds = spread.getBoundingClientRect();
      turn(e.clientX < bounds.left+bounds.width/2 ? -1 : 1);
    }
  };
  narrow.addEventListener('change', () => reset(target));
  addEventListener('resize',layout);
  draw();
  loadReading();
})();
