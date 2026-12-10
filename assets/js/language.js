/* Traduzione in-place: conserva nodi, eventi, animazioni e contenuti del poster. */
(() => {
  'use strict';
  // Preferenza della lingua del portfolio.
  const KEY = 'corina-sina-language';
  const root = document.documentElement;
  const normalise = text => text.trim().replace(/\s+/g, ' ').replace(/[’]/g, "'");
  const dictionary = new Map();
  const folded = new Map();
  let loadingEnglish;
  function loadEnglish() {
    if (!loadingEnglish) {
      loadingEnglish = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'assets/js/translations-en.js?v=language-39';
        script.onload = () => {
          for (const [it, en] of Object.entries(window.PORTFOLIO_EN)) {
            const key = normalise(it);
            dictionary.set(key, en);
            folded.set(key.toLowerCase(), en);
          }
          resolve();
        };
        script.onerror = () => {
          script.remove();
          loadingEnglish = undefined;
          reject(new Error('English translations unavailable'));
        };
        document.head.appendChild(script);
      });
    }
    return loadingEnglish;
  }
  const records = new WeakMap();
  const paragraphs = new WeakMap();
  const attributes = ['aria-label', 'title', 'placeholder', 'alt', 'aria-valuetext', 'content'];
  let language = 'it', observer;
  let preferred = 'it', choice = 0;
  try { if (localStorage.getItem(KEY) === 'en') preferred = 'en'; } catch (_) {}
  const requested = new URL(location.href).searchParams.get('lang');
  if (requested === 'it' || requested === 'en') preferred = requested;

  function english(text) {
    const key = normalise(text);
    if (dictionary.has(key)) return dictionary.get(key);
    if (folded.has(key.toLowerCase())) return folded.get(key.toLowerCase());
    let match;
    if ((match = key.match(/^(.+?) \| (Corina Sina — Graphic e digital designer)$/))) return english(match[1]) + ' | ' + english(match[2]);
    if ((match = key.match(/^Pagina: (.+)$/))) return 'Page: ' + english(match[1]);
    if ((match = key.match(/^(\d+) progett[oi] mostrati$/))) return match[1] + (match[1] === '1' ? ' project shown' : ' projects shown');
    if ((match = key.match(/^(.+), (\d{4}|In corso|—)$/))) return english(match[1]) + ', ' + english(match[2]);
    if ((match = key.match(/^Progetto (\d+ \/ \d+) · (.+) · (\d+|In corso|—)$/))) return `Project ${match[1]} · ${english(match[2])} · ${english(match[3])}`;
    if ((match = key.match(/^Progetto (\d+ \/ \d+) · (.+)$/))) return 'Project ' + match[1] + ' · ' + english(match[2]);
    if ((match = key.match(/^Prossimo: (.+)$/))) return 'Next: ' + english(match[1]);
    if ((match = key.match(/^Poster con (\d+) element[oi]\. (.*)$/))) {
      const title = match[2].startsWith('Titolo: ') ? 'Title: ' + match[2].slice(8) : english(match[2]);
      return `Poster with ${match[1]} ${match[1] === '1' ? 'element' : 'elements'}. ${title}`;
    }
    if ((match = key.match(/^Anteprima del poster: (.*)$/))) return 'Poster preview: ' + (match[1] === 'senza titolo' ? 'untitled' : match[1]);
    if ((match = key.match(/^Selezionato: (.+)$/))) return 'Selected: ' + english(match[1][0].toUpperCase() + match[1].slice(1)).toLowerCase();
    if ((match = key.match(/^(\d+)\. (.+) · (.+)$/))) return `${match[1]}. ${english(match[2])} · ${english(match[3])}`;
    if ((match = key.match(/^(Colore|Sfondo|Elemento ricolorato):? (.+)$/))) return ({Colore:'Colour', Sfondo:'Background', 'Elemento ricolorato':'Element recoloured:'})[match[1]] + ' ' + english(match[2]);
    if ((match = key.match(/^Forma aggiunta: (.+)$/))) {
      const colours = ['Blu notte', 'Arancione', 'Lavanda', 'Petrolio', 'Corallo', 'Bianco', 'Giallo', 'Menta', 'Viola', 'Rosa', 'Lime', 'Blu'];
      const colour = colours.find(c => match[1].endsWith(' ' + c));
      if (colour) return 'Shape added: ' + english(match[1].slice(0, -colour.length - 1)) + ' ' + english(colour);
    }
    if ((match = key.match(/^(.+) (attiva|disattivata)$/))) return english(match[1]) + (match[2] === 'attiva' ? ' enabled' : ' disabled');
    if ((match = key.match(/^(\d+) per cento$/))) return match[1] + ' percent';
    if ((match = key.match(/^([^:]+): (.+)$/)) && ["ABMC","Tokyo Project","Astroloom","Women in Myth","Teloni Travel"].includes(match[1])) return match[1] + ': ' + english(match[2]);
    // Le didascalie e i metadati composti hanno separatori espliciti.
    if (key.includes('✦')) return key.split(/\s*✦\s*/).map(english).join(' ✦ ').trim();
    if (key.includes(' · ')) return key.split(' · ').map(english).join(' · ');
    return text.trim();
  }
  const t = text => language === 'en' ? english(text) : text;
  window.I18N = {t, get language() { return language; }};

  function translateField(node, field, value, write) {
    if (!value || !value.trim()) return;
    let fields = records.get(node);
    if (!fields) records.set(node, fields = new Map());
    let record = fields.get(field);
    if (!record || value !== record.last) {
      record = {source:value, last:value};
      fields.set(field, record);
    }
    const translated = language === 'en' ? english(record.source) : record.source;
    const next = field === 'text' ? value.match(/^\s*/)[0] + translated.trim() + value.match(/\s*$/)[0] : translated;
    record.last = next;
    if (value !== next) write(next);
  }
  // Translate the whole sentence before placing the emphasis in its English position.
  function translateParagraph(node) {
    if (node?.tagName !== 'P' || node.children.length !== 1) return false;
    const strong = node.firstElementChild;
    if (strong.tagName !== 'STRONG' || strong.children.length) return false;
    let record = paragraphs.get(node);
    if (!record || record.strong !== strong || record.last !== node.textContent) {
      const source = node.textContent, emphasis = strong.textContent;
      const full = dictionary.get(normalise(source)), highlight = english(emphasis);
      if (!full || !highlight) return false;
      const at = full.toLowerCase().indexOf(highlight.toLowerCase());
      if (at < 0) return false;
      record = {strong, it:[strong.previousSibling?.textContent || '', emphasis, strong.nextSibling?.textContent || ''],
        en:[full.slice(0, at), full.slice(at, at + highlight.length), full.slice(at + highlight.length)],
        language:'it', last:source};
      paragraphs.set(node, record);
    }
    if (record.language !== language) {
      const [before, emphasis, after] = record[language];
      strong.textContent = emphasis;
      node.replaceChildren(before, strong, after);
      record.language = language;
      record.last = node.textContent;
    }
    return true;
  }
  function translateNode(node) {
    if (node.nodeType === 3) {
      if (!node.parentElement || node.parentElement.closest('script,style,noscript,textarea,[data-no-translate],[data-i18n-animated]')) return;
      translateField(node, 'text', node.nodeValue, value => { node.nodeValue = value; });
    } else if (node.nodeType === 1) {
      if (node.matches('script,style,noscript,[data-no-translate]')) return;
      for (const attr of attributes) {
        if (node.hasAttribute(attr)) translateField(node, attr, node.getAttribute(attr), value => node.setAttribute(attr, value));
      }
      if (!node.matches('textarea') && !translateParagraph(node)) node.childNodes.forEach(translateNode);
    }
  }
  function apply() {
    observer?.disconnect();
    root.lang = language;
    translateNode(document.documentElement);
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.content = language === 'en' ? 'en_GB' : 'it_IT';
    const selector = document.getElementById('language-toggle');
    if (selector) {
      selector.hidden = false;
      selector.setAttribute('aria-label', language === 'it' ? 'Lingua del sito' : 'Site language');
      selector.querySelectorAll('button').forEach(button => {
        button.setAttribute('aria-pressed', String(button.lang === language));
      });
    }
    document.querySelectorAll('a[href]').forEach(link => {
      const match = link.getAttribute('href').match(/^(index\.html|portfolio-static\.html|progetto-[a-z0-9-]+\.html)(?:\?[^#]*)?(#.*)?$/);
      if (!match) return;
      const url = new URL(link.getAttribute('href'), location.href);
      url.searchParams.set('lang', language);
      link.setAttribute('href', match[1] + url.search + url.hash);
    });
    document.querySelectorAll('a[href^="book.html"]').forEach(link => {
      const url = new URL(link.href);
      url.searchParams.set('lang', language);
      link.setAttribute('href', 'book.html' + url.search);
    });
    document.querySelectorAll('[data-privacy]').forEach(link => {
      link.href = language === 'en' ? 'privacy-en.html' : 'privacy.html';
      link.textContent = language === 'en' ? 'Privacy and cookies' : 'Privacy e cookie';
    });
    document.querySelectorAll('[data-cv]').forEach(link => link.href = 'assets/books/cv-' + language + '.pdf');
    document.dispatchEvent(new Event('languagechange'));
    // I callback ricreano solo le lettere animate, non gli elementi del Lab.
    translateNode(document.documentElement);
    observer?.observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:attributes});
    window.dispatchEvent(new Event('resize'));
  }
  async function choose(next, persist = true) {
    const current = ++choice;
    if (next === 'en') {
      try {
        await loadEnglish();
      } catch {
        if (current !== choice) return;
        apply();
        const live = document.getElementById('live');
        if (live) live.textContent = 'Traduzione inglese non disponibile. Riprova.';
        return;
      }
      if (current !== choice) return;
    }
    language = next;
    if (persist) {
      try { localStorage.setItem(KEY, language); } catch (_) {}
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      try { history.replaceState(history.state, '', url); } catch (_) { /* Anche i file locali restano traducibili. */ }
    }
    apply();
    if (persist) {
      const live = document.getElementById('live');
      if (live) live.textContent = language === 'en' ? 'Language: English' : 'Lingua: Italiano';
    }
  }
  document.addEventListener('DOMContentLoaded', () => {
    observer = new MutationObserver(mutations => {
      observer.disconnect();
      for (const mutation of mutations) {
        if (mutation.type !== 'attributes') {
          const parent = mutation.target.nodeType === 1 ? mutation.target : mutation.target.parentElement;
          if (parent?.closest('[data-no-translate],[data-i18n-animated]')) continue;
          if (translateParagraph(parent?.closest('p'))) continue;
        }
        if (mutation.type === 'childList') mutation.addedNodes.forEach(translateNode);
        else if (mutation.type === 'characterData') translateNode(mutation.target);
        else {
          const node = mutation.target, attr = mutation.attributeName;
          if (!node.closest('[data-no-translate]') && node.hasAttribute(attr)) translateField(node, attr, node.getAttribute(attr), value => node.setAttribute(attr, value));
        }
      }
      observer.observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:attributes});
    });
    document.querySelectorAll('#language-toggle button').forEach(button => {
      button.addEventListener('click', () => {
        choose(button.lang);
      });
    });
    window.addEventListener('storage', event => {
      if (event.key === KEY || event.key === null) choose(event.newValue === 'en' ? 'en' : 'it', false);
    });
    if (preferred === 'en') {
      const selector = document.getElementById('language-toggle');
      if (selector) selector.hidden = false;
    }
    choose(preferred, false);
  });
})();
