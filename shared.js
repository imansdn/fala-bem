/* ============================================================
   Fala Bem 🇵🇹 — Shared JavaScript
   shared.js  ·  v2.0  ·  2026-06-30

   Provides all common interactive behaviour for lesson pages.
   Add <script src="shared.js"></script> as the FIRST script
   before </body>, before any lesson-specific <script> block.
   ============================================================ */

'use strict';

/* ── BOTTOM APP NAV (mobile tab bar) ──────────────────────────
 * Call once on page load (after the <nav class="bottom-nav"> markup
 * exists in the DOM) to highlight the current page's tab.
 * Each <a class="bn-item" data-page="index"> is matched against the
 * current filename (e.g. index.html -> "index"). */
function markActiveBottomNav() {
  var nav = document.querySelector('.bottom-nav');
  if (!nav) return;
  var file = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
  nav.querySelectorAll('.bn-item').forEach(function (item) {
    item.classList.toggle('active', item.dataset.page === file);
  });
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', markActiveBottomNav);
} else {
  markActiveBottomNav();
}

/* ── SCROLL-TO-TOP BUTTON (mobile app feel) ───────────────────
 * Creates a floating round button once the DOM is ready — no
 * markup needed in the page. Fades in after scrolling ~400px. */
function initScrollTopBtn() {
  if (document.querySelector('.scroll-top-btn')) return;
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'scroll-top-btn';
  btn.setAttribute('aria-label', 'Voltar ao topo');
  btn.textContent = '⬆';
  document.body.appendChild(btn);
  var shown = false;
  function onScroll() {
    var should = window.scrollY > 400;
    if (should !== shown) {
      shown = should;
      btn.classList.toggle('visible', shown);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  onScroll();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initScrollTopBtn);
} else {
  initScrollTopBtn();
}

/* ── INSTALL APP BANNER (Add to Home Screen) ──────────────────
 * Shows a dismissible bar prompting installation:
 *  - Android/desktop Chrome/Edge: listens for `beforeinstallprompt`,
 *    defers it, and triggers prompt() when the user taps "Instalar".
 *  - iOS Safari has no such event; shows a one-time text hint
 *    instead ("toque em Partilhar > Adicionar ao ecrã principal").
 * Dismissal (or a completed install) is remembered in localStorage
 * so the banner doesn't repeat on every visit. */
(function initInstallBanner() {
  var DISMISS_KEY = 'fb_install_dismissed_at';
  var DISMISS_DAYS = 14;

  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
  }
  function recentlyDismissed() {
    var t = localStorage.getItem(DISMISS_KEY);
    if (!t) return false;
    return (Date.now() - Number(t)) / 86400000 < DISMISS_DAYS;
  }
  function isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  }

  function showBanner(html, onInstall) {
    if (document.querySelector('.install-banner')) return;
    var bar = document.createElement('div');
    bar.className = 'install-banner';
    bar.innerHTML =
      '<span class="ib-icon">📲</span>' +
      '<div class="ib-text"><strong>Instalar Fala Bem</strong>' + html + '</div>' +
      (onInstall ? '<button type="button" class="ib-install">Instalar</button>' : '') +
      '<button type="button" class="ib-dismiss" aria-label="Fechar">✕</button>';
    document.body.appendChild(bar);
    requestAnimationFrame(function () { bar.classList.add('visible'); });

    function dismiss() {
      bar.classList.remove('visible');
      setTimeout(function () { bar.remove(); }, 250);
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    }
    bar.querySelector('.ib-dismiss').addEventListener('click', dismiss);
    if (onInstall) {
      bar.querySelector('.ib-install').addEventListener('click', function () {
        onInstall();
        dismiss();
      });
    }
  }

  try {
    if (isStandalone() || recentlyDismissed()) return;
  } catch (e) { return; } // localStorage unavailable (e.g. file:// sandbox)

  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    showBanner('Acesso rápido, offline, ecrã cheio.', function () {
      if (deferredPrompt) deferredPrompt.prompt();
      deferredPrompt = null;
    });
  });
  window.addEventListener('appinstalled', function () {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    var bar = document.querySelector('.install-banner');
    if (bar) bar.remove();
  });

  // iOS Safari has no beforeinstallprompt — show a text hint instead,
  // once the page has settled (avoids flashing on first paint).
  if (isIOS()) {
    setTimeout(function () {
      if (!isStandalone() && !document.querySelector('.install-banner')) {
        showBanner(' Toque em Partilhar <span aria-hidden="true">⬆️</span> e depois em "Adicionar ao ecrã principal".', null);
      }
    }, 4000);
  }
})();

/* ── VOCAB-DATA LOADER ───────────────────────────────────────────
   Loads vocab-data.js once (if not already present) so any part of
   shared.js can look up Portuguese→English translations.           */
var _vdCbs    = [];
var _vdReady  = (typeof VOCAB_DATA !== 'undefined');
function _onVocabReady(fn) {
  if (_vdReady) { fn(); return; }
  _vdCbs.push(fn);
}
(function() {
  if (_vdReady) return;
  var s    = document.createElement('script');
  s.src    = 'vocab-data.js';
  s.onload = function() {
    _vdReady = true;
    _vdCbs.forEach(function(f) { f(); });
    _vdCbs = [];
  };
  s.onerror = function() { _vdReady = true; _vdCbs = []; }; /* fail silently */
  document.head.appendChild(s);
})();

/* ── TRANSLATION TOGGLES ─────────────────────────────────────── */

/** Toggle a single sentence's English translation.
 *  Usage: <button class="trans-btn" onclick="toggleTrans(this)">EN</button> */
function toggleTrans(btn) {
  var item = btn.closest('.ex-item');
  var en = item.querySelector('.ex-en');
  var isVisible = en.classList.contains('visible');
  en.classList.toggle('visible', !isVisible);
  btn.classList.toggle('active', !isVisible);
  btn.textContent = isVisible ? 'EN' : 'PT';
}

/** Show/hide all translations in a list.
 *  Usage: <button onclick="toggleAll(this, '.my-list')">👁 Show all</button>
 *  The selector must match the class on each <ul class="ex-list ..."> */
function toggleAll(btn, listSelector) {
  var lists = document.querySelectorAll(listSelector);
  var allVisible = Array.prototype.every.call(lists, function(l) {
    return Array.prototype.every.call(
      l.querySelectorAll('.ex-en'),
      function(e) { return e.classList.contains('visible'); }
    );
  });
  lists.forEach(function(list) {
    list.querySelectorAll('.ex-en').forEach(function(en) {
      en.classList.toggle('visible', !allVisible);
    });
    list.querySelectorAll('.trans-btn').forEach(function(b) {
      b.classList.toggle('active', !allVisible);
      b.textContent = allVisible ? 'EN' : 'PT';
    });
  });
  btn.textContent = allVisible
    ? '👁 Show all translations'
    : '🙈 Hide all translations';
}

/* ── FILL-IN-THE-BLANK ───────────────────────────────────────── */

/** Check all inputs/selects with data-answer inside the block element.
 *  Usage: <button onclick="checkFITB('block-id')">Verificar</button>
 *  The block must have id="block-id" and a sibling/child div id="block-id-result". */
function checkFITB(blockId) {
  var block = document.getElementById(blockId);
  if (!block) return;
  var inputs = block.querySelectorAll('input[data-answer], select[data-answer]');
  var correct = 0, total = inputs.length;
  inputs.forEach(function(el) {
    var answer = (el.dataset.answer || '').trim().toLowerCase();
    var value  = (el.value || '').trim().toLowerCase();
    /* normalise: strip diacritics for loose comparison */
    function norm(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, ''); }
    var ok = value !== '' && (value === answer || norm(value) === norm(answer));
    el.classList.remove('correct', 'wrong');
    if (value !== '') el.classList.add(ok ? 'correct' : 'wrong');
    if (ok) correct++;
  });
  var resultEl = document.getElementById(blockId + '-result');
  if (resultEl) {
    resultEl.style.display = 'inline-block';
    if (correct === total && total > 0) {
      resultEl.textContent = '🎉 Perfeito! ' + correct + '/' + total + ' correto!';
      resultEl.className = 'result-msg good';
    } else {
      resultEl.textContent = correct + '/' + total + ' correto. Tenta outra vez!';
      resultEl.className = 'result-msg bad';
    }
  }
}

/* ── SHOW / CLEAR ANSWERS ────────────────────────────────────── */

/** Reveal all correct answers in the nearest exercise block.
 *  Usage: <button class="btn-answer" onclick="showAnswers(this)">👁 Ver respostas</button> */
function showAnswers(btn) {
  var scope = btn.closest('.exercise-block, .fitb-block, .section, form') || document;
  scope.querySelectorAll('input[data-answer]').forEach(function(inp) {
    inp.value = inp.dataset.answer;
    inp.classList.remove('wrong');
    inp.classList.add('correct');
  });
  scope.querySelectorAll('select[data-answer]').forEach(function(sel) {
    sel.value = sel.dataset.answer;
    sel.style.borderColor = 'var(--success)';
  });
  scope.querySelectorAll('.match-item[data-pair]').forEach(function(el) {
    el.classList.remove('wrong');
    el.classList.add('correct');
  });
  scope.querySelectorAll('.word-chip[data-correct-zone]').forEach(function(chip) {
    var zone = document.getElementById(chip.dataset.correctZone);
    if (zone) zone.appendChild(chip);
    chip.style.background = 'var(--success)';
    chip.style.color = 'white';
  });
}

/** Reset all inputs and remove feedback styling.
 *  Usage: <button class="btn-clear" onclick="clearAnswers(this)">✕ Limpar</button> */
function clearAnswers(btn) {
  var scope = btn.closest('.exercise-block, .fitb-block, .section, form') || document;
  scope.querySelectorAll('input[data-answer]').forEach(function(inp) {
    inp.value = '';
    inp.classList.remove('correct', 'wrong');
    inp.style.borderColor = '';
  });
  scope.querySelectorAll('select[data-answer]').forEach(function(sel) {
    sel.value = '';
    sel.style.borderColor = '';
  });
  scope.querySelectorAll('.match-item').forEach(function(el) {
    el.classList.remove('correct', 'wrong', 'selected');
    el.style.background = '';
    el.style.color = '';
    el.style.pointerEvents = '';
  });
  scope.querySelectorAll('.word-chip.used').forEach(function(chip) {
    var pool = document.querySelector('.chip-pool, #chip-pool');
    if (pool) pool.appendChild(chip);
    chip.style.background = '';
    chip.style.color = '';
    chip.classList.remove('used');
  });
  scope.querySelectorAll('[class*="result-msg"]').forEach(function(el) {
    el.style.display = 'none';
    el.textContent = '';
  });
  scope.querySelectorAll('.result-msg').forEach(function(el) {
    el.style.display = 'none';
  });
}

/* ── CULTURAL BOX TOGGLE ─────────────────────────────────────── */

/** Toggle English translation inside a .cultural-box element. */
function toggleCulturalBox(btn) {
  var box = btn.closest('.cultural-box');
  var en = box ? box.querySelector('.cb-en') : null;
  if (!en) return;
  var v = en.classList.contains('visible');
  en.classList.toggle('visible', !v);
  btn.classList.toggle('active', !v);
  btn.textContent = v ? '🇬🇧 EN' : '🇵🇹 PT';
}

/* ── STUDY BOX TOGGLE ────────────────────────────────────────── */

/** Collapsible "study before the exercise" lecture box.
 *  Usage:
 *  <div class="study-block">
 *    <button class="study-toggle" onclick="toggleStudy(this)">📖 Estudar antes do exercício</button>
 *    <div class="study-box">...lecture content...</div>
 *  </div>
 *  The button toggles the sibling .study-box open/closed and swaps its label. */
function toggleStudy(btn) {
  var block = btn.closest('.study-block');
  var box = block ? block.querySelector('.study-box') : null;
  if (!box) return;
  var isOpen = box.classList.contains('open');
  box.classList.toggle('open', !isOpen);
  btn.classList.toggle('open', !isOpen);
  btn.textContent = isOpen ? (btn.dataset.closedLabel || '📖 Estudar antes do exercício') : (btn.dataset.openLabel || '🔼 Fechar estudo');
}

/* ── AUTO-TOOLTIP POPULATION ─────────────────────────────────── */
/* Scans the page and attaches data-en attributes to elements so
   the floating tooltip can display English hints on hover.      */
(function() {
  document.addEventListener('DOMContentLoaded', function() {

    /* 1. Vocab cards — attach EN text as data-en to the PT element */
    document.querySelectorAll('.vocab-card, .vocab-item').forEach(function(card) {
      var ptEl = card.querySelector('.vocab-pt, .pt');
      var enEl = card.querySelector('.vocab-en, .en');
      if (ptEl && enEl && !ptEl.getAttribute('data-en')) {
        var t = enEl.textContent.trim();
        if (t) ptEl.setAttribute('data-en', t);
      }
    });

    /* 2. Conjugation / vocab table cells — pair with next sibling */
    document.querySelectorAll('.conj-table td, .vocab-table td').forEach(function(td) {
      var sib = td.nextElementSibling;
      if (sib && !td.getAttribute('data-en') && /^[a-zA-Z]/.test(sib.textContent.trim())) {
        td.setAttribute('data-en', sib.textContent.trim());
      }
    });

    /* 3. Section titles + exercise headings — dictionary lookup */
    var dict = {
      'Vocabul':     'Vocabulary',
      'Gramática':   'Grammar',
      'Frases':      'Example Sentences',
      'Notas Cultur':'Cultural Notes',
      'Correspond':  'Matching exercise',
      'Diálogo':     'Dialogue',
      'Destaque':    'Spotlight',
      'Conjugação':  'Conjugation',
      'Exercício':   'Exercise',
      'Preenche':    'Fill in the blanks',
      'Corrige':     'Correct the sentences',
      'Liga':        'Match the pairs',
      'Escolhe':     'Choose the correct option',
      'Coloca':      'Place / sort the words',
      'Completa':    'Complete the sentences',
      'Associa':     'Match / associate',
      'Reescreve':   'Rewrite',
      'Seleciona':   'Select the correct answer',
      'Género':      'Grammatical gender (M/F)',
      'Masculino':   'Masculine',
      'Feminino':    'Feminine',
      'Singular':    'Singular',
      'Plural':      'Plural',
      'Infinitivo':  'Infinitive',
      'Pretérito':   'Past tense',
      'Imperativo':  'Imperative (commands)',
      'Imperfeito':  'Imperfect past',
      'Perfeito':    'Perfect past',
      'Conjuntivo':  'Subjunctive',
      'Pronome':     'Pronoun',
      'Preposi':     'Preposition',
      'Artigo':      'Article',
      'Adjetivo':    'Adjective',
      'Advérbio':    'Adverb',
      'Conector':    'Connector / conjunction',
    };
    document.querySelectorAll(
      '.section-title, .section h2, .exercise-block h4, .exercise-block h3, ' +
      '.match-col-title, .cat-label, .col-title, ' +
      '.spotlight h4, .lesson-topic, .lesson-subtitle'
    ).forEach(function(el) {
      if (el.getAttribute('data-en')) return;
      var text = el.textContent.trim();
      Object.keys(dict).forEach(function(pt) {
        if (!el.getAttribute('data-en') && text.includes(pt)) {
          el.setAttribute('data-en', dict[pt]);
        }
      });
    });

    /* 4. Common button labels */
    var btnDict = {
      'Verificar':             'Check your answers',
      'Recomeçar':             'Start over / Reset',
      'Ver respostas':         'Show answers',
      'Limpar':                'Clear',
      'Show all translations': 'Show all English translations',
    };
    document.querySelectorAll('button').forEach(function(btn) {
      var t = btn.textContent.trim();
      Object.keys(btnDict).forEach(function(pt) {
        if (t === pt && !btn.getAttribute('data-en')) {
          btn.setAttribute('data-en', btnDict[pt]);
        }
      });
    });

    /* 5. Enrich hover on exercise elements using global VOCAB_DATA */
    _onVocabReady(function() {
      if (typeof VOCAB_DATA === 'undefined') return;
      var vd = {};
      VOCAB_DATA.forEach(function(x) {
        if (x.pt && x.en) vd[x.pt.toLowerCase().replace(/\s+/g,' ').trim()] = x.en;
      });
      /* target short text-bearing nodes that may contain vocabulary */
      document.querySelectorAll(
        '.wv-t, .wv-d, .match-item, .word-chip, .chip, ' +
        '.vocab-table td, .conj-table td, ' +
        'li, td, .ord-item > span'
      ).forEach(function(el) {
        if (el.getAttribute('data-en') || el.children.length > 2) return;
        /* strip leading ordinal or letter labels (e.g. "1. ", "A — ") */
        var t = el.textContent
          .replace(/^\d+\.\s+/, '')
          .replace(/^[A-Z]\s*[—–-]\s*/, '')
          .trim().toLowerCase();
        if (t.length < 2 || t.length > 80) return;
        var en = vd[t];
        if (en) el.setAttribute('data-en', en);
      });
    });

  });
})();

/* ── FLOATING TOOLTIP ────────────────────────────────────────── */
/* Reads tooltipsEnabled from localStorage (set by settings.html) */
(function() {
  var tip, hideTimer;

  document.addEventListener('DOMContentLoaded', function() {
    tip = document.getElementById('pt-tooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'pt-tooltip';
      document.body.appendChild(tip);
    }
    /* Tooltips are hover-only — disable entirely on touch devices */
    if (window.matchMedia('(pointer: coarse)').matches) return;
    var enabled = Storage.getRaw('tooltipsEnabled') !== 'false';

    document.addEventListener('mouseover', function(e) {
      if (!enabled) return;
      var el = e.target.closest('[data-en]');
      if (!el) return;
      clearTimeout(hideTimer);
      tip.textContent = el.getAttribute('data-en');
      tip.style.opacity = '1';
      positionTip(e);
    });
    document.addEventListener('mousemove', function(e) {
      if (enabled && tip.style.opacity === '1') positionTip(e);
    });
    document.addEventListener('mouseout', function(e) {
      var el = e.target.closest('[data-en]');
      if (!el) return;
      var to = e.relatedTarget;
      if (to && el.contains(to)) return;
      hideTimer = setTimeout(function() { tip.style.opacity = '0'; }, 80);
    });
  });

  function positionTip(e) {
    if (!tip) return;
    var x = e.clientX, y = e.clientY;
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    var vw = window.innerWidth;
    var left = x + 14;
    var top  = y - th - 10;
    if (left + tw > vw - 8) left = x - tw - 14;
    if (top < 6) top = y + 20;
    tip.style.left = left + 'px';
    tip.style.top  = top  + 'px';
  }
})();

/* ── DEFINITION POPUP + LEITNER INTEGRATION ─────────────────── */
(function() {
  'use strict';

  var LKEY    = 'leitner_v1';
  var CKEY    = 'leitner_custom_v1';
  var LESSON  = location.pathname.split('/').pop() || '';
  var PV      = {};           /* page vocab lookup: normalised(pt) → en */
  var cW = '', cE = '', selRect = null;

  /* utils */
  function today() { return new Date().toISOString().slice(0, 10); }
  function esc(s)  { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function nk(s)   { return s.trim().toLowerCase().replace(/\s+/g,' '); }
  function cln(w)  { return w.replace(/^(o\/a|o|a|os|as)\s+/i,'').split('/')[0].trim(); }

  /* storage */
  function loadL() { return Storage.get(LKEY, {}); }
  function saveL(s){ Storage.set(LKEY, s); }
  function loadC() { return Storage.get(CKEY, []); }
  function saveC(a){ Storage.set(CKEY, a); }
  function wk(pt, lesson) { return pt + '|' + lesson; }

  /* leitner status */
  function lStatus(word) {
    var state = loadL(), wl = word.toLowerCase();
    for (var k in state) {
      if (k.split('|')[0].toLowerCase() === wl) return { found: true, box: state[k].box || 0 };
    }
    var c = loadC();
    for (var i = 0; i < c.length; i++) {
      if (c[i].pt.toLowerCase() === wl) {
        var ws = state[wk(c[i].pt, c[i].lesson)];
        return { found: true, box: ws ? ws.box : 0 };
      }
    }
    return { found: false };
  }

  function addWord(pt, en) {
    var c = loadC();
    if (!c.some(function(w) { return w.pt.toLowerCase() === pt.toLowerCase(); }))
      c.push({ pt: pt, en: en || '', lesson: LESSON });
    saveC(c);
    var state = loadL(), k = wk(pt, LESSON);
    if (!state[k]) state[k] = { box: 0, nextReview: today(), status: 'new' };
    saveL(state);
  }

  /* dictionary links */
  function dictHTML(word) {
    var cw = cln(word);
    return '<a class="dp-dl" href="https://www.infopedia.pt/dicionarios/lingua-portuguesa/' +
      encodeURIComponent(cw) + '" target="_blank" rel="noopener">🔍 Infopédia</a> ' +
      '<a class="dp-dl" href="https://translate.google.com/?sl=pt-PT&tl=en&text=' +
      encodeURIComponent(word) + '&op=translate" target="_blank" rel="noopener">🌐 Google</a>';
  }

  /* build DOM elements */
  var selBtn, pop;
  document.addEventListener('DOMContentLoaded', function() {
    selBtn = document.createElement('button');
    selBtn.id = 'def-sel-btn';
    selBtn.textContent = '📖 Ver definição';
    pop = document.createElement('div');
    pop.id = 'def-pop';
    document.body.appendChild(selBtn);
    document.body.appendChild(pop);

    /* position floating button near selection */
    function placeSelBtn(rect) {
      var bw = selBtn.offsetWidth || 140, bh = selBtn.offsetHeight || 30;
      var vw = window.innerWidth, vh = window.innerHeight;
      var left = rect.left + (rect.width / 2) - (bw / 2);
      var top  = rect.bottom + 8;
      if (top + bh > vh - 8) top = rect.top - bh - 8;
      if (left + bw > vw - 8) left = vw - bw - 8;
      if (left < 8) left = 8;
      if (top  < 8) top  = 8;
      selBtn.style.left = left + 'px';
      selBtn.style.top  = top  + 'px';
    }

    /* ── Show button on text selection (desktop: mouseup, mobile: selectionchange) ── */
    function handleSelection(e) {
      if (selBtn.contains(e.target) || pop.contains(e.target)) return;
      setTimeout(function() {
        var sel  = window.getSelection();
        var word = sel ? sel.toString().trim() : '';
        if (!word || word.length > 160) { selBtn.style.display = 'none'; return; }
        cW = word;
        cE = PV[nk(word)] || PV[nk(cln(word))] || '';
        selRect = sel.rangeCount > 0 ? sel.getRangeAt(0).getBoundingClientRect() : null;
        selBtn.style.display = 'block';
        if (selRect) placeSelBtn(selRect);
      }, 80); /* slightly longer delay on mobile for selection to settle */
    }

    document.addEventListener('mouseup', handleSelection);

    /* Mobile: selectionchange fires after long-press text selection */
    document.addEventListener('selectionchange', function() {
      var sel = window.getSelection();
      if (!sel || !sel.toString().trim()) return;
      /* Only act on touch devices */
      if (!window.matchMedia('(pointer: coarse)').matches) return;
      clearTimeout(window._selTimer);
      window._selTimer = setTimeout(function() {
        var word = sel.toString().trim();
        if (!word || word.length > 160) return;
        cW = word;
        cE = PV[nk(word)] || PV[nk(cln(word))] || '';
        selRect = sel.rangeCount > 0 ? sel.getRangeAt(0).getBoundingClientRect() : null;
        selBtn.style.display = 'block';
        if (selRect) placeSelBtn(selRect);
      }, 300);
    });

    selBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      selBtn.style.display = 'none';
      showPop(cW, cE, selRect);
    });
    /* Touch tap on selBtn */
    selBtn.addEventListener('touchend', function(e) {
      e.preventDefault();
      e.stopPropagation();
      selBtn.style.display = 'none';
      showPop(cW, cE, selRect);
    });

    /* close on Esc / click outside / touch outside */
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') { pop.style.display = 'none'; selBtn.style.display = 'none'; }
    });
    document.addEventListener('mousedown', function(e) {
      if (!selBtn.contains(e.target) && !pop.contains(e.target)) {
        if (pop.style.display === 'none') selBtn.style.display = 'none';
        if (!pop.contains(e.target)) pop.style.display = 'none';
      }
    });
    document.addEventListener('touchstart', function(e) {
      if (!selBtn.contains(e.target) && !pop.contains(e.target)) {
        selBtn.style.display = 'none';
        pop.style.display = 'none';
      }
    }, { passive: true });
    document.addEventListener('scroll', function() { selBtn.style.display = 'none'; }, true);

    /* page vocab scan (populates PV lookup) */
    function scan() {
      document.querySelectorAll('.vocab-item, .vocab-pair, .vocab-card').forEach(function(el) {
        var pt = el.querySelector('.vocab-pt, .pt');
        var en = el.querySelector('.vocab-en, .en');
        if (pt && en) PV[nk(pt.textContent)] = en.textContent.trim();
      });
      document.querySelectorAll('.ex-item').forEach(function(el) {
        var pt = el.querySelector('.ex-pt, .line-pt');
        var en = el.querySelector('.ex-en, .line-en');
        if (pt && en) PV[nk(pt.textContent)] = en.textContent.trim();
      });
      document.querySelectorAll('.dialogue-line').forEach(function(el) {
        var pt = el.querySelector('.line-pt');
        var en = el.querySelector('.line-en');
        if (pt && en) PV[nk(pt.textContent)] = en.textContent.trim();
      });
    }
    scan();

    /* Also populate PV from VOCAB_DATA so any lesson gets translations */
    _onVocabReady(function() {
      if (typeof VOCAB_DATA === 'undefined') return;
      VOCAB_DATA.forEach(function(x) {
        if (x.pt && x.en) PV[nk(x.pt)] = x.en;
      });
    });
  });

  /* build popup */
  function showPop(word, en, rect) {
    var ls = lStatus(word);
    var bHTML;
    if (ls.found) {
      var bl = ls.box === 0 ? 'Nova' : ls.box >= 5 ? 'Conhecida ✓' : 'Caixa ' + ls.box;
      var bc = ls.box === 0 ? 'badge-new' : ls.box >= 5 ? 'badge-known' : 'badge-learning';
      bHTML = '<span class="dp-badge ' + bc + '">' + bl + '</span><span class="dp-lnote">já no Leitner</span>';
    } else {
      bHTML = '<span class="dp-lnote">ainda não está no Leitner</span>';
    }

    pop.innerHTML =
      '<div class="dp-head">' +
        '<div>' +
          '<div class="dp-word">' + esc(word) + '</div>' +
          (en ? '<div class="dp-en-hint">' + esc(en) + '</div>' : '') +
        '</div>' +
        '<button class="dp-close" id="dp-close-btn" aria-label="Fechar">✕</button>' +
      '</div>' +
      '<div class="dp-body">' +
        '<div class="dp-sec">Dicionários</div>' +
        '<div class="dp-dlinks">' + dictHTML(word) + '</div>' +
        '<div class="dp-sec">Leitner</div>' +
        '<div class="dp-lrow" id="dp-lrow">' + bHTML + '</div>' +
        (!ls.found ? '<button class="dp-addbtn" id="dp-add">➕ Adicionar ao Leitner</button>' : '') +
      '</div>' +
      '<div class="dp-foot">Selecione texto para ver definição · Esc para fechar</div>';

    pop.style.display = 'block';
    document.getElementById('dp-close-btn').onclick = function() { pop.style.display = 'none'; };

    /* position popup */
    var pw = 310, ph = pop.scrollHeight || 280;
    var vw = window.innerWidth, vh = window.innerHeight;
    var left, top;
    if (rect) {
      left = rect.left + (rect.width / 2) - (pw / 2);
      top  = rect.bottom + 44;
      if (top + ph > vh - 8) top = rect.top - ph - 8;
      if (left + pw > vw - 8) left = vw - pw - 8;
      if (left < 8) left = 8;
      if (top  < 8) top  = 8;
    } else {
      left = Math.max(8, (vw - pw) / 2);
      top  = Math.max(8, (vh - ph) / 2);
    }
    pop.style.left = left + 'px';
    pop.style.top  = top  + 'px';

    /* add-to-leitner */
    var addBtn = document.getElementById('dp-add');
    if (addBtn) {
      addBtn.addEventListener('click', function() {
        addWord(word, en);
        addBtn.textContent = '✓ Adicionado!';
        addBtn.classList.add('added');
        addBtn.disabled = true;
        setTimeout(function() {
          var row = document.getElementById('dp-lrow');
          if (row) row.innerHTML = '<span class="dp-badge badge-new">Nova</span><span class="dp-lnote">adicionada ao Leitner</span>';
          if (addBtn.parentNode) addBtn.style.display = 'none';
        }, 700);
      });
    }
  }

})();

/* ── Progress tracking: mark-as-done button ──────────────────────────────────
 * Clicking the button navigates to index.html with a URL param (?done=fname or
 * ?undo=fname). index.html receives the param, saves it to its OWN localStorage,
 * then renders progress. This sidesteps file:// localStorage isolation in Safari
 * where each page has its own storage namespace.
 * ─────────────────────────────────────────────────────────────────────────── */
(function() {
  var fname = decodeURIComponent(
    location.pathname.split('/').pop() || location.href.split('/').pop().split('?')[0]
  );
  if (!fname || !fname.match(/^lesson-\d+/)) return;

  // Read completion state from the URL param written by index.html when it loaded this lesson
  // (index.html sets data-done on <body> via URL param echo — see index.html)
  // Fallback: check own localStorage (same-origin http:// servers share it fine)
  function isVisited() {
    try {
      var v = JSON.parse(localStorage.getItem('fb_visited') || '[]');
      return v.indexOf(fname) !== -1;
    } catch(e) { return false; }
  }

  var navBar = document.querySelector('.lesson-nav-bar');
  if (!navBar) return;

  // Resolve the path to index.html relative to this lesson file
  var indexHref = 'index.html';
  var navIndex = navBar.querySelector('.nav-index');
  if (navIndex) indexHref = navIndex.getAttribute('href') || 'index.html';

  function updateBtn(btn, done) {
    btn.textContent = done ? '✓ Concluída' : 'Marcar como concluída';
    btn.style.background  = done ? 'var(--success,#27ae60)' : '';
    btn.style.color       = done ? '#fff' : '';
    btn.style.borderColor = done ? 'var(--success,#27ae60)' : '';
  }

  var btn = document.createElement('button');
  btn.className = 'btn nav-done-btn';
  updateBtn(btn, isVisited());

  btn.addEventListener('click', function() {
    var nowDone = !isVisited();
    // Navigate to index.html with the action encoded in the URL.
    // index.html reads this param on load, writes to ITS localStorage, then
    // calls renderProgress() — guaranteed to work on any protocol/browser.
    var action = nowDone ? 'done' : 'undo';
    window.location.href = indexHref + '?' + action + '=' + encodeURIComponent(fname);
  });

  // Insert after the index link
  if (navIndex && navIndex.nextSibling) {
    navBar.insertBefore(btn, navIndex.nextSibling);
  } else {
    navBar.appendChild(btn);
  }
})();
