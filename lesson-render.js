/* lesson-render.js — SHARED renderer that turns a lesson content JSON object
 * (LESSON_DATA, loaded from lesson-XX-*.js, generated from lesson-XX-*.json)
 * into the same DOM markup the hand-written lesson templates use.
 *
 * WHY THIS EXISTS: lesson-XX-*.json is the portable, platform-agnostic source
 * of truth for lesson content (texts, exercises, correct answers, vocab).
 * This file is the HTML/web *renderer* for that content — a future native/
 * mobile app would write its own renderer against the exact same JSON and
 * never touch this file. See AGENT.md → "Content Portability" for the rule.
 *
 * Usage in a lesson page:
 *   <div id="lesson-content"></div>
 *   <script src="lesson-43-descricao-pessoas-passado.js"></script>
 *   <script src="lesson-render.js"></script>
 *   <script>renderLesson(LESSON_DATA, 'lesson-content');</script>
 *
 * Depends on shared.js already being loaded (checkFITB, showAnswers,
 * clearAnswers, toggleStudy, toggleTrans, toggleAll).
 */

function renderLesson(data, containerId) {
  var root = document.getElementById(containerId || 'lesson-content');
  if (!root || !data || !Array.isArray(data.sections)) return;
  data.sections.forEach(function (section) {
    root.appendChild(renderSection(section));
  });
}

function renderSection(section) {
  var wrap = el('div', 'section');

  if (section.type === 'intro') {
    if (section.heading) wrap.appendChild(el('h2', 'section-title', section.heading));
    (section.paragraphsHtml || []).forEach(function (html) {
      var p = el('p');
      p.style.cssText = 'color:var(--text-muted);font-size:.93rem;margin-bottom:6px;';
      p.innerHTML = html;
      wrap.appendChild(p);
    });
    if (section.image) {
      var imgWrap = el('div', section.image.wrapClass || '');
      var img = document.createElement('img');
      img.src = section.image.src;
      img.alt = section.image.alt || '';
      img.loading = 'lazy';
      imgWrap.appendChild(img);
      wrap.appendChild(imgWrap);
    }
    return wrap;
  }

  if (section.type === 'vocab-list') {
    if (section.heading) wrap.appendChild(el('h2', 'section-title', section.heading));
    var controls = el('div', 'trans-controls');
    var showAllBtn = el('button', 'btn-showall', '👁 Show all translations');
    var listClass = section.id || 'vocab-list';
    showAllBtn.setAttribute('onclick', "toggleAll(this, '." + listClass + "')");
    controls.appendChild(showAllBtn);
    wrap.appendChild(controls);

    var ul = el('ul', 'ex-list ' + listClass);
    ul.style.cssText = 'list-style:none;padding:0;margin:0;';
    (section.items || []).forEach(function (item) {
      var li = el('li', 'ex-item');
      var row = el('div', 'ex-row');
      row.appendChild(el('div', 'ex-pt', item.pt));
      var btn = el('button', 'trans-btn', 'EN');
      btn.setAttribute('onclick', 'toggleTrans(this)');
      row.appendChild(btn);
      li.appendChild(row);
      li.appendChild(el('div', 'ex-en', item.en));
      ul.appendChild(li);
    });
    wrap.appendChild(ul);
    return wrap;
  }

  if (section.type === 'exercise') {
    if (section.heading) wrap.appendChild(el('h2', 'section-title', section.heading));
    if (section.instructionsHtml) {
      var instr = el('p');
      instr.style.cssText = 'color:var(--text-muted);font-size:.93rem;margin-bottom:8px;';
      instr.innerHTML = section.instructionsHtml;
      wrap.appendChild(instr);
    }
    if (section.wordBank && section.wordBank.length) {
      wrap.appendChild(renderWordBank(section.wordBank));
    }
    if (section.study) {
      wrap.appendChild(renderStudyBlock(section.study));
    }
    if (section.kind === 'photo-choice') wrap.appendChild(renderPhotoChoice(section));
    else if (section.kind === 'fitb-lines') wrap.appendChild(renderFitbLines(section));
    else if (section.kind === 'fitb-cloze') wrap.appendChild(renderFitbCloze(section));
    else if (section.kind === 'free-write') wrap.appendChild(renderFreeWrite(section));
    return wrap;
  }

  return wrap;
}

/* ── shared exercise pieces ──────────────────────────────────── */

function renderWordBank(words) {
  var bank = el('div', 'word-bank');
  words.forEach(function (w) { bank.appendChild(el('span', '', w)); });
  return bank;
}

function renderStudyBlock(study) {
  var block = el('div', 'study-block');
  var toggle = el('button', 'study-toggle', '📖 Study first (click here)');
  toggle.setAttribute('onclick', 'toggleStudy(this)');
  toggle.setAttribute('data-open-label', '🔼 Close study');
  block.appendChild(toggle);

  var box = el('div', 'study-box');
  var spotlight = el('div', 'spotlight');
  if (study.title) spotlight.appendChild(el('h4', '', study.title));
  var body = el('div');
  body.innerHTML = study.html || '';
  while (body.firstChild) spotlight.appendChild(body.firstChild);
  box.appendChild(spotlight);
  block.appendChild(box);
  return block;
}

/* segments -> [{text}|{blank:{...}}] rendered inline into a <p> */
function renderSegments(container, segments) {
  segments.forEach(function (seg) {
    if (seg.text !== undefined) {
      container.appendChild(document.createTextNode(seg.text));
    } else if (seg.blank) {
      container.appendChild(renderBlank(seg.blank));
    }
  });
}

function renderBlank(blank) {
  var input = document.createElement('input');
  input.className = 'ti-inp';
  input.style.width = (blank.width || 80) + 'px';
  if (blank.readonly) {
    input.value = blank.value;
    input.readOnly = true;
  } else {
    input.setAttribute('data-answer', blank.answer);
    if (blank.num) input.setAttribute('placeholder', String(blank.num));
  }
  var frag = document.createDocumentFragment();
  frag.appendChild(input);
  if (!blank.readonly && blank.num) {
    frag.appendChild(el('sup', '', String(blank.num)));
  }
  return frag;
}

function renderExerciseButtons(blockId, opts) {
  var controls = document.createDocumentFragment();
  var check = el('button', 'check-btn', '✔ Verificar');
  check.setAttribute('onclick', (opts && opts.checkFn) || ("checkFITB('" + blockId + "')"));
  controls.appendChild(check);
  var show = el('button', 'btn-answer', '👁 Ver ' + ((opts && opts.answerLabel) || 'respostas'));
  show.setAttribute('onclick', (opts && opts.showFn) || 'showAnswers(this)');
  controls.appendChild(show);
  var clear = el('button', 'btn-clear', '✕ Limpar');
  clear.setAttribute('onclick', (opts && opts.clearFn) || 'clearAnswers(this)');
  controls.appendChild(clear);
  var result = el('div', 'result-msg');
  result.id = blockId + '-result';
  result.style.display = 'none';
  controls.appendChild(result);
  return controls;
}

/* ── exercise kind: photo-choice ─────────────────────────────── */

function renderPhotoChoice(section) {
  var block = el('div', 'exercise-block');
  var chips = el('div', 'photo-chips');
  chips.id = section.id;
  (section.options || []).forEach(function (opt) {
    var chip = el('span', 'photo-chip', opt.label);
    chip.setAttribute('data-photo', opt.value);
    chips.appendChild(chip);
  });
  block.appendChild(chips);

  var check = el('button', 'check-btn', '✔ Verificar');
  var show = el('button', 'btn-answer', '👁 Ver resposta');
  var clear = el('button', 'btn-clear', '✕ Limpar');
  var result = el('div', 'result-msg');
  result.id = section.id + '-result';
  result.style.display = 'none';
  block.appendChild(check);
  block.appendChild(show);
  block.appendChild(clear);
  block.appendChild(result);

  chips.querySelectorAll('.photo-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.querySelectorAll('.photo-chip').forEach(function (c) { c.classList.remove('selected'); });
      chip.classList.add('selected');
    });
  });

  function evaluate() {
    var sel = chips.querySelector('.photo-chip.selected');
    chips.querySelectorAll('.photo-chip').forEach(function (c) { c.classList.remove('correct', 'wrong'); });
    result.style.display = 'inline-block';
    if (!sel) {
      result.textContent = section.feedback.empty;
      result.className = 'result-msg bad';
      return;
    }
    var isCorrect = sel.dataset.photo === String(section.correct);
    sel.classList.add(isCorrect ? 'correct' : 'wrong');
    result.textContent = isCorrect ? section.feedback.correct : section.feedback.wrong;
    result.className = 'result-msg ' + (isCorrect ? 'good' : 'bad');
  }
  check.addEventListener('click', evaluate);
  show.addEventListener('click', function () {
    chips.querySelectorAll('.photo-chip').forEach(function (c) {
      c.classList.toggle('selected', c.dataset.photo === String(section.correct));
    });
    evaluate();
  });
  clear.addEventListener('click', function () {
    chips.querySelectorAll('.photo-chip').forEach(function (c) { c.classList.remove('selected', 'correct', 'wrong'); });
    result.style.display = 'none';
    result.textContent = '';
  });

  return block;
}

/* ── exercise kind: fitb-lines (numbered sentences, one <p> each) ── */

function renderFitbLines(section) {
  var block = el('div', 'dialogue-box fitb-block');
  block.id = section.id;
  (section.lines || []).forEach(function (segments) {
    var p = el('p');
    renderSegments(p, segments);
    block.appendChild(p);
  });
  block.appendChild(renderExerciseButtons(section.id));
  return block;
}

/* ── exercise kind: fitb-cloze (one running paragraph with blanks) ── */

function renderFitbCloze(section) {
  var block = el('div', 'dialogue-box fitb-block');
  block.id = section.id;
  var p = el('p');
  renderSegments(p, section.segments || []);
  block.appendChild(p);
  block.appendChild(renderExerciseButtons(section.id));
  return block;
}

/* ── exercise kind: free-write (open-ended textareas, no correct answer) ── */

function renderFreeWrite(section) {
  var block = el('div', 'exercise-block');
  (section.prompts || []).forEach(function (prompt, i) {
    var line = el('div', 'a-line');
    line.appendChild(el('label', '', (i + 1) + '.'));
    var ta = document.createElement('textarea');
    ta.placeholder = prompt;
    line.appendChild(ta);
    block.appendChild(line);
  });
  return block;
}

/* ── DOM helper ───────────────────────────────────────────────── */

function el(tag, className, text) {
  var node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
