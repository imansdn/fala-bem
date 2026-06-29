# 🤖 AGENT RULES — Portuguese Learning Directory

This file is the **single source of truth** for any AI agent or new session continuing this project.
Read it fully before taking any action. Everything you need is here.

---

## 📁 Current State of the Directory

```
Lessons-Html/
├── AGENT.md                              ← You are here. Read this first.
├── index.html                            ← Main navigation hub (filter + sort + grid/list view)
├── settings.html                         ← User settings page (hover hints toggle, future settings)
├── lesson-01-sintra.html                 ← Dialogue: weekend in Sintra (B1)
├── lesson-02-sef.html                    ← Dialogue: residence permit/SEF (B1)
├── lesson-03-festividades.html           ← Culture: Portuguese festivals (A2)
├── lesson-04-turismo.html                ← Vocabulary: tourism potential (B1)
├── lesson-05-vocabulario.html            ← Vocabulary: words in tourist context (B1)
├── lesson-06-preposicoes.html            ← Grammar: a, de, para, em — intro (A2)
├── lesson-07-preposicoes-contraidas.html ← Grammar: contracted prepositions, time, direction (A2)
├── lesson-08-destino.html                ← Grammar: direction & destination — a vs. para (A2)
├── lesson-09-transportes.html            ← Grammar: transport prepositions — de vs. no/na (A2)
├── lesson-10-de-origem.html              ← Grammar: de for origin, do/da/dos/das (A2)
├── lesson-11-em-localizacao.html         ← Grammar: em for location, à/às/ao for time (A2)
├── lesson-12-locucoes-lugar.html         ← Grammar: spatial locuções (dentro de, em cima de…) (A2)
├── lesson-13-corpo-humano.html           ← Vocabulary: human body parts, SVG diagram, gender sort (A1)
├── lesson-14-saude-servicos.html         ← Vocabulary: medical specialties, verb doer, health dialogues (A1)
├── lesson-15-preterito-perfeito.html     ← Grammar: Pretérito Perfeito Simples, regular + irregular (A1)
├── lesson-16-imperativo.html             ← Grammar: Imperativo afirmativo e negativo, health advice (A1)
├── lesson-17-profissoes.html             ← Vocabulary: 13 professions + definitions, verb-noun collocations (A1)
├── lesson-18-identificacao-pessoal.html  ← Vocab+Grammar: personal ID, family, nationalities, ser, de/em (A1/A2)
├── lesson-19-vida-quotidiana.html        ← Vocab+Grammar: daily routines, reflexive verbs, estar a + inf (A1/A2)
├── lesson-20-alimentacao.html            ← Vocabulary: food categories, café, cooking; comparatives (A1/A2)
├── lesson-21-festas-tempos-livres.html   ← Vocab+Culture: leisure, seasons, festivals; dizer/ouvir/dar (A1/A2)
├── lesson-22-compras-servicos.html       ← Vocab+Grammar: shops, services, directions; saber, imperativo (A1/A2)
├── lesson-23-saude-sns.html              ← Vocabulary: health services, SNS, symptoms, advice (A1/A2)
├── lesson-24-trabalho-gramatica.html     ← Grammar: PP regular verbs, preposições de regência verbal (A2)
├── lesson-25-estudos-experiencia.html    ← Vocab+Grammar: CV/jobs, irregular PP (8 verbs), há vs desde (A2)
├── lesson-26-passado-presente.html       ← Grammar: Pretérito Imperfeito, irregular verbs, costumar+inf (A2)
├── lesson-27-habitos-recentes.html       ← Grammar: Pretérito Perfeito Composto, irregular participles (A2)
├── lesson-28-noticias-textos.html        ← Vocab+Grammar: text types, pronomes relativos, voz passiva (A2)
├── lesson-29-cidadania.html              ← Vocab+Culture: citizenship, ACM/SNS, infinitivo pessoal (A2)
└── lesson-XX-[topic].html               ← Next lesson goes here (next available number: 30)
```

**Total lessons: 29. Next number: 30.**

---

## 👤 Learner Profile

- **Language**: **European Portuguese only** — never Brazilian Portuguese
- **Level**: A1–A2 (progressing toward B1), expanding from a known A2 base
- **Sources used so far**: Escola Virtual, CESAE Digital PDFs, A1 exam Module 6454, Caderno de Formação PPT (213-page official workbook, all 12 modules completed as lessons 18–29)
- **Learning style**: dialogues, infographics, matching exercises, grammar spotlights, translation toggles
- **Preference**: more lessons with more separation is always better than fewer denser ones

---

## 📐 Lesson File Naming

```
lesson-XX-[short-topic-slug].html
```

- Next number: **30**
- Lowercase, hyphens only, no spaces or special characters
- Examples: `lesson-30-conjuntivo.html`, `lesson-30-ser-vs-estar.html`

---

## 🎨 Design System (non-negotiable)

### Fonts — always import from Google Fonts
```html
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Open+Sans:ital,wght@0,300;0,400;0,600;0,700&display=swap" rel="stylesheet">
```
- **Display / headings**: `'Nunito', sans-serif` — friendly, rounded, educational standard
- **Body text**: `'Open Sans', sans-serif` — highly readable, the gold standard for learning materials
- **Body font-size**: `18px`, **line-height**: `1.75`
- ⚠️ Do NOT use Playfair Display or Source Sans 3 — they were replaced in all 30 files on 2026-06-29

### Color Palette — always use CSS variables, never hardcode
```css
:root {
  --primary: #c0392b;        /* Portuguese red */
  --primary-light: #e74c3c;
  --accent: #f39c12;         /* warm amber */
  --bg: #fdfaf6;             /* warm off-white */
  --surface: #ffffff;
  --text: #2c2c2c;
  --text-muted: #7f8c8d;
  --success: #27ae60;
  --border: #e8e0d5;
  --trans-bg: #eaf6f0;       /* translation reveal background */
  --trans-border: #a8d8bb;   /* translation reveal accent */
}
```

### Self-contained files
- Every lesson is a **single HTML file** — all CSS and JS inline
- No external libraries except Google Fonts
- Must be mobile-responsive

---

## 🧱 Lesson File Structure

### Required metadata comment at the very top:
```html
<!--
  LESSON: [Full title]
  NUMBER: XX
  TOPIC: [Grammar / Vocabulary / Dialogue / Culture]
  LEVEL: [A1 / A2 / B1 / B2]
  SOURCE: [Page number or source description]
  CREATED: [YYYY-MM-DD]
  AUTHOR: [AI session or human]
-->
```

### Required sections (in order):
1. **Header** — lesson number, title, level badge
2. **Dialogue or Source Text** — original Portuguese with English toggle (hidden by default)
3. **Vocabulary Table** — key words with translations
4. **Grammar Spotlight** — 1–3 focused grammar points with examples
5. **Cultural Notes** — relevant context (optional but strongly encouraged)
6. **Interactive Exercise** — at least one (see exercise patterns below)

---

## 🌐 Translation Toggle System (REQUIRED in every lesson)

Every Portuguese example sentence must have English hidden by default and revealed by a toggle button.

### HTML pattern:
```html
<ul class="ex-list my-section-list">
  <li class="ex-item">
    <div class="ex-row">
      <div class="ex-pt">Sentence with <span class="prep">prep</span> highlighted.</div>
      <button class="trans-btn" onclick="toggleTrans(this)">EN</button>
    </div>
    <div class="ex-en">English translation here.</div>
  </li>
</ul>

<!-- "Show all" button above each list: -->
<div class="trans-controls">
  <button class="btn-showall" onclick="toggleAll(this, '.my-section-list')">👁 Show all translations</button>
</div>
```

### CSS (include in every lesson):
```css
.ex-en { display: none; }
.ex-en.visible { display: block; font-size: 0.92rem; font-style: italic; color: #3a8c5c;
  background: var(--trans-bg); border-left: 3px solid var(--trans-border);
  border-radius: 0 6px 6px 0; padding: 6px 12px; margin: 0 0 8px 0; line-height: 1.5; }
.trans-btn { flex-shrink: 0; background: none; border: 1.5px solid var(--border);
  border-radius: 6px; padding: 3px 9px; font-size: 0.78rem; font-weight: 600;
  color: var(--text-muted); cursor: pointer; transition: all 0.18s; margin-top: 2px; }
.trans-btn:hover, .trans-btn.active { border-color: var(--success); color: var(--success); background: var(--trans-bg); }
.btn-showall { background: none; border: 1.5px solid var(--border); border-radius: 6px;
  padding: 5px 14px; font-family: 'Open Sans', sans-serif; font-size: 0.82rem;
  color: var(--text-muted); cursor: pointer; }
.btn-showall:hover { border-color: var(--success); color: var(--success); }
.trans-controls { display: flex; justify-content: flex-end; margin-bottom: 12px; }
```

### JavaScript (include in every lesson):
```javascript
function toggleTrans(btn) {
  const item = btn.closest('.ex-item');
  const en = item.querySelector('.ex-en');
  const isVisible = en.classList.contains('visible');
  en.classList.toggle('visible', !isVisible);
  btn.classList.toggle('active', !isVisible);
  btn.textContent = isVisible ? 'EN' : 'PT';
}

function toggleAll(btn, listSelector) {
  const lists = document.querySelectorAll(listSelector);
  const allVisible = [...lists].every(l =>
    [...l.querySelectorAll('.ex-en')].every(e => e.classList.contains('visible'))
  );
  lists.forEach(list => {
    list.querySelectorAll('.ex-en').forEach(en => en.classList.toggle('visible', !allVisible));
    list.querySelectorAll('.trans-btn').forEach(b => {
      b.classList.toggle('active', !allVisible);
      b.textContent = allVisible ? 'EN' : 'PT';
    });
  });
  btn.textContent = allVisible ? '👁 Show all translations' : '🙈 Hide all translations';
}
```

---

## 🖱️ Hover Tooltip System (REQUIRED — already in all 30 files)

Every lesson file has a JS floating tooltip that shows English translations when hovering over any element with a `data-en` attribute. This system uses a **position:fixed div** (not CSS `::after`) so it works on all elements including section titles (which use `::after` for the decorative line).

### How it works:
- **CSS**: `[data-en] { cursor: help; }` + `#pt-tooltip { position: fixed; ... }` — that's it. No `::after` on `[data-en]`.
- **JS floating div**: A single `#pt-tooltip` div follows the mouse and appears on `mouseover` of any `[data-en]` element.
- **Auto-populated via JS dictionary** (runs on DOMContentLoaded):
  - Vocab cards: `.vocab-pt` / `.pt` elements get `data-en` from adjacent `.vocab-en` / `.en` siblings
  - Section titles, exercise headings, buttons: matched against a keyword dictionary
- `data-en` can also be set manually in HTML for specific phrases

### Do NOT use CSS `::after` for tooltips — it conflicts with `.section-title::after` (decorative line). Always use the JS floating div approach already in place.

### The tooltip is controlled by a user setting (ON by default):
- Setting lives in `settings.html` — linked from the index and all lesson pages (⚙️ Definições)
- Preference saved in `localStorage.getItem("tooltipsEnabled")` — `"false"` = off, anything else = on
- Lesson files read this flag on load; they do **not** have their own toggle button
- **Do NOT add a toggle button to lesson files** — the settings page is the single place to change this

### To add a translation hint to any element:
```html
<h2 class="section-title" data-en="Vocabulary">Vocabulário</h2>
<span data-en="to be (location/state)">estar</span>
```

### The tooltip JS block (at bottom of every file, just before `</script></body></html>`):
```javascript
(function() {
  var tip = document.getElementById('pt-tooltip');
  if (!tip) { tip = document.createElement('div'); tip.id = 'pt-tooltip'; document.body.appendChild(tip); }
  var hideTimer;
  document.addEventListener('mouseover', function(e) {
    var el = e.target.closest('[data-en]');
    if (!el) return;
    clearTimeout(hideTimer);
    tip.textContent = el.getAttribute('data-en');
    tip.style.opacity = '1';
    positionTip(e);
  });
  document.addEventListener('mousemove', function(e) {
    if (tip.style.opacity === '1') positionTip(e);
  });
  document.addEventListener('mouseout', function(e) {
    var el = e.target.closest('[data-en]');
    if (!el) return;
    var to = e.relatedTarget;
    if (to && el.contains(to)) return;
    hideTimer = setTimeout(function() { tip.style.opacity = '0'; }, 80);
  });
  function positionTip(e) {
    var x = e.clientX, y = e.clientY;
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    var vw = window.innerWidth, vh = window.innerHeight;
    var left = x + 14;
    var top = y - th - 10;
    if (left + tw > vw - 8) left = x - tw - 14;
    if (top < 6) top = y + 20;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }
})();
```

---

## 📦 Portuguese-only Content Boxes (cultural notes, spotlights)

Some lesson sections contain Portuguese-only prose (cultural notes, grammar spotlights). These use a **language toggle button** that reveals an English translation block on click.

### Pattern used in `lesson-29-cidadania.html` (`.cultural-box`):
```html
<!-- CSS -->
.cultural-box .cb-en { display: none; margin-top: .8rem; padding-top: .8rem;
  border-top: 1px solid rgba(0,0,0,.1); font-style: italic; color: var(--text-muted);
  font-size: .95rem; line-height: 1.65; }
.cultural-box .cb-en.visible { display: block; }
.btn-lang { background: none; border: 1.5px solid var(--h-color); color: var(--h-color);
  border-radius: 6px; padding: .2rem .65rem; font-size: .8rem; font-weight: 700;
  cursor: pointer; font-family: 'Open Sans', sans-serif; transition: all .18s; white-space: nowrap; }
.btn-lang:hover, .btn-lang.active { background: var(--h-color); color: #fff; }

<!-- HTML -->
<div class="cultural-box">
  <h3>🌍 Title <button class="btn-lang" onclick="toggleCulturalBox(this)" data-en="See in English / Hide">🇬🇧 EN</button></h3>
  <p>Portuguese text here...</p>
  <div class="cb-en">
    <p>English translation here...</p>
  </div>
</div>

<!-- JS -->
function toggleCulturalBox(btn) {
  var box = btn.closest('.cultural-box');
  var en = box.querySelector('.cb-en');
  var v = en.classList.contains('visible');
  en.classList.toggle('visible', !v);
  btn.classList.toggle('active', !v);
  btn.textContent = v ? '🇬🇧 EN' : '🇵🇹 PT';
}
```

**Note**: Most `.spotlight` and `.note-box` elements already contain bilingual content inline and do not need a toggle. Only add the toggle where the prose is purely Portuguese.

---

## 🎮 Interactive Exercise Patterns

All exercises use vanilla JS, no libraries. Choose the most appropriate type for the content.

### 1. Fill-in-the-blank (FITB)
```html
<p>Ontem eu <input class="blank-input" data-answer="fui"> ao mercado.</p>
<button onclick="checkFITB('block1')">Verificar</button>
<div id="block1-result"></div>

<script>
function checkFITB(blockId) {
  const block = document.getElementById(blockId) || document.querySelector('[data-block="' + blockId + '"]');
  const inputs = document.querySelectorAll('.blank-input'); // or scope to block
  let correct = 0;
  inputs.forEach(inp => {
    const userAns = inp.value.trim().toLowerCase();
    const correctAns = inp.dataset.answer.toLowerCase();
    if (userAns === correctAns) { inp.style.borderColor = 'var(--success)'; correct++; }
    else { inp.style.borderColor = 'var(--primary)'; }
  });
  document.getElementById(blockId + '-result').textContent = correct + '/' + inputs.length + ' corretas';
}
// Optional: lenient matching (strips accents)
function normalise(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z]/g,'');
}
</script>
```

### 2. Click-to-match (matching exercise)
```html
<!-- Two columns: terms on left, definitions on right -->
<!-- data-pair must match between term and definition -->
<div class="match-col">
  <div class="match-item" data-pair="1" onclick="selectMatch(this,'term')">médico</div>
</div>
<div class="match-col">
  <div class="match-item" data-pair="1" onclick="selectMatch(this,'def')">trata doenças</div>
</div>

<script>
let selectedTerm = null, selectedDef = null;
function selectMatch(el, side) {
  if (side === 'term') { if (selectedTerm) selectedTerm.classList.remove('selected'); selectedTerm = el; }
  else { if (selectedDef) selectedDef.classList.remove('selected'); selectedDef = el; }
  el.classList.add('selected');
  if (selectedTerm && selectedDef) {
    const ok = selectedTerm.dataset.pair === selectedDef.dataset.pair;
    [selectedTerm, selectedDef].forEach(e => {
      e.classList.remove('selected');
      e.classList.add(ok ? 'correct' : 'wrong');
      if (ok) e.style.pointerEvents = 'none';
      else setTimeout(() => e.classList.remove('wrong'), 800);
    });
    if (!ok) { selectedTerm = null; selectedDef = null; }
    else { selectedTerm = null; selectedDef = null; }
  }
}
</script>
```

### 3. Dropdown select (collocations / grammar choices)
```html
<p>Ela <select class="inline-select" data-answer="escreveu">
  <option value="">—</option>
  <option value="escreveu">escreveu</option>
  <option value="escrevia">escrevia</option>
</select> uma carta.</p>
<button onclick="checkDropdowns()">Verificar</button>

<script>
function checkDropdowns() {
  document.querySelectorAll('.inline-select').forEach(sel => {
    sel.style.borderColor = sel.value === sel.dataset.answer ? 'var(--success)' : 'var(--primary)';
  });
}
</script>
```

### 4. Drag/click into categories (gender sort, classification)
```html
<!-- Word chips that are clicked into drop zones -->
<div class="chip-pool" id="pool">
  <span class="word-chip" onclick="placeChip(this,'masc')">médico</span>
  <span class="word-chip" onclick="placeChip(this,'fem')">enfermeira</span>
</div>
<div class="drop-zone" id="zone-masc" data-gender="masc">Masculino</div>
<div class="drop-zone" id="zone-fem" data-gender="fem">Feminino</div>
<button onclick="checkGender()">Verificar</button>

<script>
const correctGender = { médico: 'masc', enfermeira: 'fem' }; // fill in all answers
function placeChip(chip, zone) {
  document.getElementById('zone-' + zone).appendChild(chip);
}
function checkGender() {
  document.querySelectorAll('.word-chip').forEach(chip => {
    const parent = chip.parentElement;
    const ok = parent.dataset.gender === correctGender[chip.textContent];
    chip.style.background = ok ? 'var(--success)' : 'var(--primary)';
    chip.style.color = 'white';
  });
}
</script>
```

---

## 🗂️ Updating index.html (REQUIRED after every new lesson)

### Card template — use this exact structure:
```html
<a href="lesson-XX-topic.html" class="lesson-card" data-types="Gramática" data-date="YYYY-MM-DD" data-num="XX">
  <div class="lesson-number">XX</div>
  <div class="lesson-topic">Topic Category</div>
  <h3>Lesson Title</h3>
  <p>Brief one-line description of what is covered.</p>
  <div class="lesson-meta">
    <span class="level">A2</span>
    <span class="type-grammar type">Gramática</span>
  </div>
  <div class="lesson-date">Adicionado em DD mmm YYYY</div>
</a>
```

**Attributes that must be present on every card:**
- `data-types` — one of: `Gramática`, `Vocabulário`, `Diálogo`, `Cultura` (drives the filter bar)
- `data-date` — ISO format `YYYY-MM-DD` (drives the sort-by-date feature)
- `data-num` — plain integer matching the lesson number (drives the sort-by-number feature)

**Type badge CSS classes:**
- `type-grammar` → `Gramática`
- `type-vocabulary` → `Vocabulário`
- `type-dialogue` → `Diálogo`
- `type-culture` → `Cultura`

**Date format** for the `.lesson-date` div: `"Adicionado em DD mmm YYYY"` — use Portuguese abbreviated months (jan, fev, mar, abr, mai, jun, jul, ago, set, out, nov, dez).

**Also update** the `<strong>29</strong>` lesson count in the stats bar to the new total.

### How the index.html toolbar works (do not break these):
- **Filter**: `.filter-btn[data-filter]` buttons toggle `.hidden` on cards; `data-types` on the card must contain the filter value string
- **Sort**: `<select id="sort-select">` triggers `sortCards(method)` using `data-date` and `data-num`
- **View toggle**: `.view-btn[data-view]` adds/removes `.list-view` class on `#lessons-grid`

---

## 📅 Lesson Dates Reference

| Lessons | Date added | data-date |
|---------|-----------|-----------|
| 01–12 | 21 mai 2026 | `2026-05-21` |
| 13–29 | 25 jun 2026 | `2026-06-25` |
| 30+ | Use today's date | Use today's ISO date |

---

## 📋 Quality Checklist Before Saving a Lesson

- [ ] Metadata comment at top of file with LESSON, NUMBER, TOPIC, LEVEL, SOURCE, CREATED, AUTHOR
- [ ] Filename follows `lesson-XX-topic.html` (next is 30)
- [ ] All 5 required sections present
- [ ] At least 1 interactive exercise
- [ ] All Portuguese example sentences use the translation toggle pattern
- [ ] CSS uses `--trans-bg` / `--trans-border` variables (not hardcoded colors)
- [ ] Body font 18px, line-height 1.75, **Open Sans** (body) + **Nunito** (headings)
- [ ] European Portuguese only — no Brazilian spelling/vocabulary
- [ ] File is self-contained (no external dependencies except Google Fonts)
- [ ] Card added to `index.html` `#lessons-grid` with `data-types`, `data-date`, `data-num`, `.lesson-date` div
- [ ] Lesson count updated in index.html stats bar
- [ ] AGENT.md directory listing and `Next available number` updated

---

## 🚫 What NOT To Do

- Do NOT use Brazilian Portuguese (say "autocarro" not "ônibus", "telemóvel" not "celular", "casa de banho" not "banheiro", etc.)
- Do NOT hardcode colors — always use CSS variables
- Do NOT use external JS libraries (no jQuery, no frameworks)
- Do NOT show English translations by default — always use the toggle pattern
- Do NOT omit `data-types`, `data-date`, or `data-num` from index cards
- Do NOT create lessons without interactive exercises
- Do NOT skip the AGENT.md metadata comment at the top of lesson files
- Do NOT use Playfair Display or Source Sans 3 — these were replaced project-wide with Nunito + Open Sans
- Do NOT create exercises without a "👁 Ver respostas" + "✕ Limpar" button pair — every exercise must have both
- Do NOT use CSS `[data-en]::after` for tooltips — it conflicts with `.section-title::after`. Always use the JS floating `#pt-tooltip` div
- Do NOT write Portuguese-only cultural notes without a `🇬🇧 EN` toggle button to reveal the English translation

---

## 📥 When Content Is Sent — What To Do

This is the most common task. The user sends material (PDF, screenshot, text, PowerPoint extract, etc.) and expects a new lesson to be built from it. Here is the exact procedure, every time:

### Step 1 — Extract the content
- **PDF with extractable text**: use `pypdf` (see below)
- **Image-based PDF or screenshot**: use `pytesseract` (see below)
- **Raw text / paste**: use it directly
- **PPT**: screenshots or text extracted per slide

### Step 2 — Plan the lesson structure
Decide: how many lessons does this material warrant? The preference is **more, shorter lessons** rather than fewer dense ones. If the content covers multiple topics (e.g. vocabulary + a grammar point + exercises), split them into separate lesson files.

### Step 3 — Build the lesson file(s)
Use the next available lesson number (currently **30**). Follow the full lesson template:
- Metadata comment at the top
- Header with lesson number, title, level badge
- Vocabulary section with translation toggle
- Grammar spotlight
- Cultural notes (if relevant)
- At least one interactive exercise with **👁 Ver respostas** + **✕ Limpar** buttons
- Fonts: Nunito (headings) + Open Sans (body)
- All CSS variables, no hardcoded colours

### Step 4 — Add to index.html
Add a card to `#lessons-grid` with the correct `data-types`, `data-date`, `data-num`, and `.lesson-date` div. Update the lesson count in the stats bar.

### Step 5 — Update AGENT.md
- Add the new file(s) to the directory listing
- Update "Next number" and "Total lessons"
- Add a changelog entry

### Step 6 — Do NOT ask for confirmation between steps
Just do all five steps — do not stop to ask for approval between steps.

---

## 🔧 Processing Uploaded PDFs

When a PDF is uploaded, follow this procedure:

1. **Check if text is extractable** — try `pypdf` first:
   ```python
   from pypdf import PdfReader
   reader = PdfReader('file.pdf')
   text = '\n'.join(p.extract_text() or '' for p in reader.pages)
   print(text[:500])  # if readable, use this; if garbled/empty, use OCR
   ```

2. **If image-based (no extractable text)** — use pytesseract with `lang='eng'` (not `'por'` — the Portuguese tessdata is not installed in this environment):
   ```python
   import pytesseract
   from pdf2image import convert_from_path
   pages = convert_from_path('file.pdf', dpi=150)  # keep dpi low to avoid OOM
   text = '\n'.join(pytesseract.image_to_string(p, lang='eng') for p in pages)
   ```

3. **Large PDFs** — process page ranges per module, not all at once (OOM risk). Use pypdf for large text-based PDFs.

4. **Learner preference**: "the more lesson and separation it's better in general" — err on the side of more, shorter lessons rather than fewer dense ones.

---

## 💡 Suggested Future Topics

*(Preposições series — lessons 06–12 — complete)*
*(Corpo Humano / Saúde series — lessons 13–16 — complete)*
*(Caderno de Formação A1/A2 workbook — lessons 18–29 — all 12 modules complete)*

- Conjuntivo / Subjuntivo (present + past)
- Pronomes pessoais (direct/indirect object: me, te, o, a, lhe, nos…)
- Ser vs Estar (deep dive with contrast exercises)
- Futuro do indicativo (simple + compound)
- Condicional
- Advérbios de modo (-mente formation + irregulars)
- Adjetivos: concordância e posição
- Expressões idiomáticas portuguesas
- Vocabulário: habitação e casa
- Vocabulário: transportes urbanos em Portugal
- Vocabulário: meteorologia e clima
- Números ordinais e cardinais (revisão)

---

## 📝 Changelog

- **2026-05-21** — Project started. Lessons 01–12 created. Index built with filter bar and grid/list view. Translation toggle system introduced. Preposições series (06–12) complete.
- **2026-06-25** — Lessons 13–16 added from A1 exam Module 6454 (Corpo Humano, Saúde e Serviços). Index upgraded with lesson date display and sort control (by number / date / type). Sort uses `data-date` + `data-num` on cards.
- **2026-06-25** — Lesson 17 added from Exercício1_Profissões.pdf (professions vocabulary + verb-noun collocations).
- **2026-06-25** — Lessons 18–29 added from Caderno de Formação PPT workbook (213-page official A1/A2 workbook, all 12 modules). Total: 29 lessons.
- **2026-06-29** — settings.html created: dedicated settings page with hover-hints toggle (localStorage-persisted). ⚙️ Definições link added to index.html header and all 29 lesson headers. Floating toggle button removed from lesson pages.
- **2026-06-29** — All 30 files (index + 29 lessons) updated: fonts switched from Playfair Display/Source Sans 3 → Nunito/Open Sans (educational standard). "👁 Ver respostas" + "✕ Limpar" button pair added to every exercise across all lessons (FITB, matching, dropdowns, MCQ, gender-sort). JS floating tooltip system added to all 30 files (`#pt-tooltip` div, `mouseover`-based, position:fixed — replaces broken CSS `::after` approach that conflicted with section-title decorative lines). Portuguese-only `.cultural-box` in lesson-29 got a `🇬🇧 EN` toggle button with full English translation of the "Portugal Multicultural" note.

---

*Maintained by Claude (Anthropic).*
