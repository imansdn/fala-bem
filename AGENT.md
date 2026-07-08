# 🤖 AGENT RULES — Fala Bem 🇵🇹 Portuguese Learning Directory

This file is the **single source of truth** for any AI agent or new session continuing this project.
Read it fully before taking any action. Everything you need is here.

---

## 📁 Directory Structure

```
Lessons-Html/
├── AGENT.md                              ← You are here. Read this first.
├── shared.css                            ← ⭐ SHARED design system — every lesson links this
├── shared.js                             ← ⭐ SHARED logic — every lesson links this
├── storage.js                            ← ⭐ localStorage abstraction — use Storage.get/set/remove everywhere
├── vocab-data.js                         ← ⭐ 174 vocabulary words as JS var (loaded by leitner.html)
├── vocab-data.json                       ← Same data as JSON (for future API/server use)
├── lessons-data.js                       ← ⭐ 29 lesson metadata cards as JS var (loaded by index.html)
├── lessons.json                          ← Same data as JSON (for future API/server use)
├── manifest.json                         ← PWA manifest (name, icons, theme, shortcuts)
├── sw.js                                 ← Service worker — cache-first, full offline support
├── icon-32.png                           ← App icon 32×32
├── icon-192.png                          ← App icon 192×192 (PWA)
├── icon-512.png                          ← App icon 512×512 (PWA splash)
├── index.html                            ← Main navigation hub (filter + sort + grid/list view)
├── settings.html                         ← User settings page (hover hints toggle)
├── leitner.html                          ← Spaced repetition flashcard system (174+ words)
├── explore.html                          ← Semantic vocabulary browser (21 topic cards)
├── lesson-01-sintra.html                 ← Dialogue: weekend in Sintra (B1)
├── lesson-02-sef.html                    ← Dialogue: residence permit/SEF (B1)
├── lesson-03-festividades.html           ← Culture: Portuguese festivals (A2)
├── lesson-04-turismo.html                ← Vocabulary: tourism vocabulary (B1)
├── lesson-05-vocabulario.html            ← Vocabulary: words in tourist context (B1)
├── lesson-06-preposicoes.html            ← Grammar: a, de, para, em — intro (A2)
├── lesson-07-preposicoes-contraidas.html ← Grammar: contracted prepositions (A2)
├── lesson-08-destino.html                ← Grammar: direction & destination (A2)
├── lesson-09-transportes.html            ← Grammar: transport prepositions (A2)
├── lesson-10-de-origem.html              ← Grammar: de for origin (A2)
├── lesson-11-em-localizacao.html         ← Grammar: em for location (A2)
├── lesson-12-locucoes-lugar.html         ← Grammar: spatial locuções (A2)
├── lesson-13-corpo-humano.html           ← Vocabulary: human body parts (A1)
├── lesson-14-saude-servicos.html         ← Vocabulary: medical / health (A1)
├── lesson-15-preterito-perfeito.html     ← Grammar: Pretérito Perfeito Simples (A1)
├── lesson-16-imperativo.html             ← Grammar: Imperativo afirmativo e negativo (A1)
├── lesson-17-profissoes.html             ← Vocabulary: 13 professions (A1)
├── lesson-18-identificacao-pessoal.html  ← Vocab+Grammar: personal ID, family (A1/A2)
├── lesson-19-vida-quotidiana.html        ← Vocab+Grammar: daily routines (A1/A2)
├── lesson-20-alimentacao.html            ← Vocabulary: food, café, cooking (A1/A2)
├── lesson-21-festas-tempos-livres.html   ← Vocab+Culture: leisure, seasons (A1/A2)
├── lesson-22-compras-servicos.html       ← Vocab+Grammar: shops, services (A1/A2)
├── lesson-23-saude-sns.html              ← Vocabulary: SNS, health services (A1/A2)
├── lesson-24-trabalho-gramatica.html     ← Grammar: work vocabulary + verb grammar (A2)
├── lesson-25-estudos-experiencia.html    ← Vocab+Grammar: CV, jobs, irregular PP (A2)
├── lesson-26-passado-presente.html       ← Grammar: Pretérito Imperfeito (A2)
├── lesson-27-habitos-recentes.html       ← Grammar: Pretérito Perfeito Composto (A2)
├── lesson-28-noticias-textos.html        ← Vocab+Grammar: text types, passive voice (A2)
├── lesson-29-cidadania.html              ← Vocab+Culture: citizenship, civic life (A2)
├── lesson-30-vf-familia-joao.html        ← Comprehension: V/F Sara Santos family text (A2)
├── lesson-31-presente-ar-familia.html    ← Grammar: Presente -ar verbs, family context (A2)
├── lesson-32-vocabulario-trabalho.html   ← Vocabulary: work/contracts terms (A2)
├── lesson-33-presente-ar-estagio.html    ← Grammar: Presente -ar verbs, internship context (A2)
├── lesson-34-rotina-sara-santos.html     ← Comprehension: order routine actions (A2)
├── lesson-35-email-preterito-perfeito.html ← Grammar: Pretérito Perfeito in email (A2)
├── lesson-36-carta-apresentacao.html     ← Writing: cover letter for job application (A2)
├── lesson-37-entrevista-emprego.html     ← Comprehension: HR interview question categories (A2)
├── lesson-38-escritorio-presente-continuo.html ← Grammar: Presente Contínuo, estar a + infinitivo (A2)
├── lesson-39-entrevista-jornalista.html  ← Comprehension: journalist interview FITB + writing (A2)
└── lesson-XX-[topic].html               ← Next lesson (number: 40)
```

**Total lessons: 39 · Next number: 40**

---

## 👤 Learner Profile

- **Language**: **European Portuguese only** — never Brazilian Portuguese
- **Level**: A1–A2 (progressing toward B1)
- **Sources**: Escola Virtual, CESAE Digital PDFs, A1 exam Module 6454, Caderno de Formação (213-page A1/A2 workbook, all 12 modules → lessons 18–29)
- **Learning style**: dialogues, infographics, matching exercises, grammar spotlights, translation toggles
- **Preference**: more lessons with more separation is always better than fewer denser ones

---

## 🗂️ File Naming

```
lesson-XX-[short-topic-slug].html
```
- Next number: **40**
- Lowercase, hyphens only, no spaces or special characters
- Examples: `lesson-30-conjuntivo.html`, `lesson-30-ser-vs-estar.html`

---

## 🏗️ Architecture — Shared Design System

> **This is the most important section. Read before creating or editing any file.**

The project uses two shared files that every lesson must link. They contain all CSS and JS that is common across lessons. **Never duplicate anything that is already in these files.**

### `shared.css` — design tokens + all common components

Link it in every lesson `<head>`, immediately after the Google Fonts `<link>`:

```html
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Open+Sans:ital,wght@0,300;0,400;0,600;0,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="shared.css">
<style>
  /* LESSON-SPECIFIC CSS ONLY — everything in shared.css is already available */
</style>
```

**What shared.css provides (do NOT redeclare in lessons):**
- `:root` design tokens (all CSS variables)
- `*` reset, `body` base styles
- `.lesson-header` — canonical page header (dark blue gradient)
- `.lesson-img-wrap` + SVG responsive rules
- `main` / `.container` layout (max-width, padding)
- `.section`, `.section-title`, `.section-label`
- Generic `table`, `th`, `td` styles
- `.vocab-card`, `.vocab-item`, `.vocab-pt`, `.vocab-en`, `.pt`, `.en`
- Translation toggles: `.ex-list`, `.ex-item`, `.ex-en`, `.trans-btn`, `.btn-showall`, `.trans-controls`
- Exercise controls: `.blank-input`, `.inline-select`, `.check-btn`, `.result-msg`
- Buttons: `.btn-answer`, `.btn-clear`, `.back-btn`
- Grammar boxes: `.grammar-box`, `.note-box`, `.spotlight`
- Tooltip: `[data-en]`, `#pt-tooltip`
- Definition popup: `#def-sel-btn`, `#def-pop`, all `.dp-*` classes
- Footer
- Mobile responsive breakpoints

### `shared.js` — all shared JavaScript

Add it as the **first** `<script>` tag before `</body>`, before any lesson-specific script:

```html
<script src="shared.js"></script>
<script>
  /* LESSON-SPECIFIC JS ONLY — all shared functions are already available */
</script>
</body>
```

**What shared.js provides (do NOT redeclare in lessons):**
- `toggleTrans(btn)` — translation toggle per sentence
- `toggleAll(btn, selector)` — show/hide all translations in a list
- `checkFITB(blockId)` — fill-in-the-blank checker (handles `<input>` + `<select>`)
- `showAnswers(btn)` — reveal all correct answers in an exercise block
- `clearAnswers(btn)` — reset all exercise inputs
- Auto-tooltip IIFE — scans vocab cards + section titles for `data-en` attributes
- Floating tooltip IIFE — `#pt-tooltip`, localStorage-controlled via settings.html
- Definition popup IIFE — full Leitner integration, word selection button, popup UI

---

## 📐 Canonical Lesson Template

Use this exact structure for every new lesson (30+):

```html
<!--
  LESSON: [Full lesson title]
  NUMBER: XX
  TOPIC: [Grammar / Vocabulary / Dialogue / Culture]
  LEVEL: [A1 / A2 / B1]
  SOURCE: [Source description or page number]
  CREATED: [YYYY-MM-DD]
  AUTHOR: Claude (Anthropic)
-->
<!DOCTYPE html>
<html lang="pt">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Lição XX — [Title] · Fala Bem 🇵🇹</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🇵🇹</text></svg>">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Open+Sans:ital,wght@0,300;0,400;0,600;0,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="shared.css">
<style>
  /* Lesson-specific component styles ONLY */
  /* Do not repeat anything already defined in shared.css */
</style>
</head>
<body>

<div class="lesson-header">
  <a href="index.html" class="back-link">← Voltar ao índice</a>
  <a href="settings.html" class="back-link" style="margin-left:auto;opacity:.65;font-size:.85rem">⚙️ Definições</a>
  <h1>Lição XX — [Title]</h1>
  <div class="meta">
    <span>[Icon] Módulo X</span>
    <span>🎯 Nível A2</span>
    <span>📖 [Topic]</span>
  </div>
</div>

<div class="lesson-img-wrap">
  <svg viewBox="0 0 900 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="[Description in Portuguese]">
    <title>[SVG title in Portuguese]</title>
    <!-- gradient IDs must be prefixed with lesson number e.g. g30bg, g30sky -->
  </svg>
</div>

<main>
  <div class="container">

    <div class="section">
      <h2 class="section-title" data-en="Vocabulary">Vocabulário</h2>
      <!-- vocab cards, tables, etc. -->
    </div>

    <div class="section">
      <h2 class="section-title" data-en="Grammar">Gramática</h2>
      <!-- grammar boxes, conjugation tables, example sentences with toggles -->
    </div>

    <div class="section">
      <h2 class="section-title" data-en="Exercise">Exercício</h2>
      <div id="ex1" class="exercise-block">
        <p>Ontem eu <input class="blank-input" data-answer="fui"> ao mercado.</p>
        <div class="exercise-controls">
          <button class="check-btn" onclick="checkFITB('ex1')">Verificar</button>
          <button class="btn-answer" onclick="showAnswers(this)">👁 Ver respostas</button>
          <button class="btn-clear" onclick="clearAnswers(this)">✕ Limpar</button>
        </div>
        <div id="ex1-result" class="result-msg" style="display:none"></div>
      </div>
    </div>

  </div>
</main>

<nav class="lesson-nav-bar" aria-label="Navegação entre lições">
  <a href="lesson-NN-prev.html" class="nav-prev">← Lição NN</a>
  <a href="index.html" class="nav-index">📚 Índice</a>
  <a href="lesson-NN-next.html" class="nav-next">Lição NN →</a>
  <!-- For first lesson: replace nav-prev with <span class="nav-spacer"></span> -->
  <!-- For last lesson: replace nav-next with <span class="nav-spacer"></span>  -->
</nav>

<footer>
  <p>Fala Bem 🇵🇹 · Lição XX · <a href="index.html">← Voltar ao índice</a></p>
</footer>

<script src="shared.js"></script>
<script>
  /* Lesson-specific JS only */
  /* toggleTrans, toggleAll, checkFITB, showAnswers, clearAnswers,
     tooltips, and the definition popup are already in shared.js */
</script>
</body>
</html>
```

---

## ⚡ Quick-Exercise Template (lessons 30+)

For single-worksheet PDFs (one or two exercises, not a full multi-section lesson), use this **lighter template** instead of the canonical one above — it's faster to author and is what every lesson from 30 onward actually uses in practice:

- Self-contained per-file `<style>` block (own `.lesson-header` gradient, own `.check-btn`/`.ti-inp` colors) — still links `shared.css`/`shared.js`/`storage.js` for tooltips, Leitner, translation toggles, `showAnswers`/`clearAnswers`.
- **No SVG hero image.**
- `<div class="container">` directly after the header — **not** wrapped in `<main>`.
- Still include: badges (`Lição N`, level, topic), back-link, prev/next `.lesson-nav-bar`, footer, SW registration script.
- **Not added to `explore.html`** (topic browser) or `leitner.html` vocab extraction — this is optional/skipped for quick-exercise lessons. Only `lessons-data.js` and `sw.js` need updating.

### Header gradient colors used so far (pick a new, visually distinct one for the next lesson)

| Lesson(s) | Color | Hex |
|---|---|---|
| 30 | blue | `#1a5276` |
| 31 | green | `#1a7a45` |
| 32 | purple | `#7d3c98` |
| 33 | red | `#c0392b` |
| 34 | orange | `#d35400` |
| 35 | slate-blue | `#0f3460` |
| 36 | teal | `#117864` |
| 37 | amber/gold | `#b9770e` |
| 38 | indigo/violet | `#5b2c6f` |
| 39 | rust brown | `#873600` |

### Badge class mapping (only 4 classes exist in index.html: `type-grammar`, `type-vocabulary`, `type-dialogue`, `type-culture`)

Map non-matching topic labels to the closest class:
- "Escrita" (writing) → `type-vocabulary`
- "Compreensão" (comprehension/FITB/matching) → `type-dialogue`
- When genuinely unsure, check how the most recent 2–3 quick-exercise lessons mapped a similar topic and follow precedent.

---

## 🎨 Design Tokens (defined in shared.css — reference only, do not redefine)

```css
:root {
  --primary:      #c0392b;   /* Portuguese red */
  --primary-light:#e74c3c;
  --accent:       #f39c12;   /* warm amber */
  --bg:           #fdfaf6;   /* warm off-white page background */
  --surface:      #ffffff;   /* card/section background */
  --text:         #2c2c2c;
  --text-muted:   #7f8c8d;
  --success:      #27ae60;
  --error:        #e74c3c;
  --border:       #e8e0d5;
  --trans-bg:     #eaf6f0;
  --trans-border: #a8d8bb;
  --h-color:      #2e4057;
}
```

**Fonts** (Nunito + Open Sans only — never Playfair Display or Source Sans 3):
- Headings: `font-family: 'Nunito', sans-serif`
- Body: `font-family: 'Open Sans', sans-serif` · `font-size: 18px` · `line-height: 1.75`

---

## 🧱 Structural Standards

### Header — always `.lesson-header` (dark blue gradient)
```html
<div class="lesson-header">
  <a href="index.html" class="back-link">← Voltar ao índice</a>
  <a href="settings.html" class="back-link" style="margin-left:auto;opacity:.65;font-size:.85rem">⚙️ Definições</a>
  <h1>Lição XX — Title</h1>
  <div class="meta">...</div>
</div>
```
**Do NOT use** `.hero`, `.header`, or any other class for the page header.

### Content — `<main>` wrapping `.container`
```html
<main>
  <div class="container">
    <!-- all lesson sections go here -->
  </div>
</main>
```

### SVG hero — immediately after `.lesson-header`, immediately before `<main>`
```html
</div><!-- closes .lesson-header -->

<div class="lesson-img-wrap">
  <svg viewBox="0 0 900 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="...">
    <title>...</title>
  </svg>
</div>

<main>
```

---

## 🌐 Translation Toggle Pattern

```html
<div class="trans-controls">
  <button class="btn-showall" onclick="toggleAll(this, '.section-list')">👁 Show all translations</button>
</div>

<ul class="ex-list section-list">
  <li class="ex-item">
    <div class="ex-row">
      <div class="ex-pt">Eu trabalho em Lisboa.</div>
      <button class="trans-btn" onclick="toggleTrans(this)">EN</button>
    </div>
    <div class="ex-en">I work in Lisbon.</div>
  </li>
</ul>
```

Use a unique class on each `<ul>` (e.g. `.section-list`, `.grammar-list`) and pass the same selector to `toggleAll`.

---

## 🎮 Exercise Patterns

### FITB (fill in the blank)
```html
<div id="ex1" class="exercise-block">
  <p>Ontem eu <input class="blank-input" data-answer="fui"> ao mercado.</p>
  <div class="exercise-controls">
    <button class="check-btn" onclick="checkFITB('ex1')">Verificar</button>
    <button class="btn-answer" onclick="showAnswers(this)">👁 Ver respostas</button>
    <button class="btn-clear" onclick="clearAnswers(this)">✕ Limpar</button>
  </div>
  <div id="ex1-result" class="result-msg" style="display:none"></div>
</div>
```
`checkFITB` handles both `<input data-answer>` and `<select data-answer>` automatically.

### Dropdown select
```html
<select class="inline-select" data-answer="escreveu">
  <option value="">—</option>
  <option>escreveu</option>
  <option>escrevia</option>
</select>
```

### Matching (lesson-specific JS required)
```html
<div class="match-item" data-pair="1" onclick="selectMatch(this,'term')">médico</div>
```
Add `selectMatch` to the lesson-specific `<script>` block.

**Every exercise block must have exactly**: `Verificar` + `👁 Ver respostas` + `✕ Limpar`.

---

## 🗂️ Updating index.html

```html
<a href="lesson-30-topic.html" class="lesson-card" data-types="Gramática" data-date="2026-06-30" data-num="30">
  <div class="lesson-number">30</div>
  <div class="lesson-topic">Gramática</div>
  <h3>Lesson Title</h3>
  <p>Brief one-line description.</p>
  <div class="lesson-meta">
    <span class="level">A2</span>
    <span class="type-grammar type">Gramática</span>
  </div>
  <div class="lesson-date">Adicionado em 30 jun 2026</div>
</a>
```

Required attributes: `data-types`, `data-date` (ISO), `data-num`. Update the lesson count in the stats bar.
Badge classes: `type-grammar` · `type-vocabulary` · `type-dialogue` · `type-culture`

---

## 📅 Lesson Dates

| Lessons | data-date    |
|---------|--------------|
| 01–12   | `2026-05-21` |
| 13–29   | `2026-06-25` |
| 30+     | today's ISO date |

---

## 📥 New Content Procedure

1. Extract content (pypdf / pytesseract)
2. Plan lesson split — prefer more shorter lessons
3. Build lesson files using canonical template (include `.lesson-nav-bar` before `<footer>`)
4. Add card to `index.html` (data-types, data-date, data-num)
5. Update `explore.html` — `LESSON_SUBS` + `TOPICS`
6. Update `leitner.html` — run vocab extraction
7. Update `AGENT.md` — directory, next number, changelog
8. Update `LESSONS` list in `/outputs/add_prevnext_nav.py` with new lesson entries (so nav bars stay consistent if the script is re-run)

Do NOT stop for confirmation between steps.

---

## 📦 explore.html Updates

#### `LESSON_SUBS`:
```javascript
'lesson-30-topic.html': 'Short subtitle in Portuguese (max ~60 chars)',
```

#### `TOPICS` entry:
```javascript
{ id:'slug', cat:'grammar', icon:'🔮', title:'PT Title', en:'EN Title',
  hint:'Short PT description.', enHint:'Short EN description.',
  tags:['tag1','tag2','tag3'],
  lessons:['lesson-30-topic.html'] }
```
`cat` values: `grammar` · `vocab` · `daily` · `culture` · `work` · `civic`

---

## 🃏 leitner.html Vocab Extraction

```python
python3 << 'EOF'
import re, glob, json
from bs4 import BeautifulSoup

PATTERNS = [
  ('vocab-pt','vocab-en'), ('pt','en'), ('word','def'),
  ('term','definition'), ('pt-word','en-word'), ('portuguese','english')
]
vocab = []
seen = set()

for f in sorted(glob.glob('/sessions/bold-festive-ride/mnt/Lessons-Html/lesson-*.html')):
  lesson_file = f.split('/')[-1]
  soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
  for pt_cls, en_cls in PATTERNS:
    for pt_el in soup.find_all(class_=pt_cls):
      en_el = pt_el.find_next(class_=en_cls)
      if not en_el: continue
      pt = pt_el.get_text(' ', strip=True)
      en = en_el.get_text(' ', strip=True)
      if not pt or not en or len(pt) > 60: continue
      key = pt.lower()
      if key not in seen:
        seen.add(key)
        vocab.append({'pt': pt, 'en': en, 'lesson': lesson_file})

print(f'// {len(vocab)} words extracted')
print('var VOCAB_DATA = ' + json.dumps(vocab, ensure_ascii=False, indent=2) + ';')
EOF
```

Paste output into `leitner.html` replacing `var VOCAB_DATA = [...]`.

---

## 🔧 PDF Processing

```python
# Text PDF:
from pypdf import PdfReader
text = '\n'.join(p.extract_text() or '' for p in PdfReader('file.pdf').pages)

# Image PDF (OCR — only useful for scanned TEXT, not cartoons/drawings):
import pytesseract
from pdf2image import convert_from_path
text = '\n'.join(pytesseract.image_to_string(p, lang='eng') for p in convert_from_path('file.pdf', dpi=150))
```

### Viewing picture-based worksheets (cartoons, numbered scenes, diagrams)

OCR does not help when a worksheet's content is a hand-drawn scene (e.g. numbered figures to describe). To actually *see* the page, render it to PNG and use the `view` tool:

```bash
python3 -c "
import fitz  # PyMuPDF — already installed in this environment
doc = fitz.open('file.pdf')
for i, page in enumerate(doc):
    pix = page.get_pixmap(matrix=fitz.Matrix(3,3))  # 3x zoom ≈ high-res
    pix.save(f'/tmp/pdfpage_{i+1}.png')
"
```
- `qlmanage -t -s 2000 -o /tmp file.pdf` (macOS Quick Look) also works as a fallback for page 1 only, but PyMuPDF (`fitz`) handles *all* pages and is the preferred tool.
- Use `sips -c H W --cropOffset Y X in.png --out crop.png` to zoom into sub-regions of a busy image before viewing, if needed (note: crop offset args are `Y X`, not `X Y`, based on observed sips behavior).
- **Never embed the scanned worksheet image itself as a site asset** — this codebase has zero image-asset precedent (only 3 PWA icons exist, no lesson ever links an external image). Instead, re-author picture-matching exercises as short **descriptive Portuguese captions** per numbered item (e.g. "Está sentada a uma máquina de escrever, com as mãos sobre as teclas.") paired with a fill-in-the-blank or dropdown for the target word/phrase. This keeps the lesson self-contained, on-brand, and adds bonus reading practice. See lesson-38 for a worked example.

Shell path: `/sessions/bold-festive-ride/mnt/Lessons-Html/`
File tool path: `/Users/admin.iman.sadrian/Documents/portugues class/Lessons-Html/`

---

## 🗺️ explore.html — LESSON_SUBS Reference

```
lesson-01-sintra.html                → Visita a Sintra — pontos de interesse
lesson-02-sef.html                   → AIMA/SEF, vistos e autorização de residência
lesson-03-festividades.html          → Festas nacionais: Santo António, Natal…
lesson-04-turismo.html               → Turismo em Portugal e vocabulário de viagem
lesson-05-vocabulario.html           → Estratégias de dedução e vocabulário avançado
lesson-06-preposicoes.html           → Preposições básicas: de, em, a, para, com
lesson-07-preposicoes-contraidas.html→ Contrações: do, da, no, na, ao, à…
lesson-08-destino.html               → Preposições com destinos e movimentos
lesson-09-transportes.html           → Autocarro, comboio, metro, carro…
lesson-10-de-origem.html             → Usar "de" para indicar origem
lesson-11-em-localizacao.html        → Usar "em" para indicar localização
lesson-12-locucoes-lugar.html        → dentro de, em cima de, ao lado de…
lesson-13-corpo-humano.html          → Órgãos, membros e partes do rosto
lesson-14-saude-servicos.html        → Sintomas, médicos e marcação de consultas
lesson-15-preterito-perfeito.html    → Verbos regulares e irregulares no passado
lesson-16-imperativo.html            → Ordens, conselhos — forma afirmativa e negativa
lesson-17-profissoes.html            → Profissões — géneros e formas masculino/feminino
lesson-18-identificacao-pessoal.html → Nome, morada, estado civil, documentos
lesson-19-vida-quotidiana.html       → Rotinas, horários e expressões de frequência
lesson-20-alimentacao.html           → Alimentos, culinária e restaurantes
lesson-21-festas-tempos-livres.html  → Festas e actividades de lazer
lesson-22-compras-servicos.html      → Lojas, serviços e como pedir direções
lesson-23-saude-sns.html             → SNS, urgências e serviços de saúde
lesson-24-trabalho-gramatica.html    → Infinitivo pessoal e vocabulário profissional
lesson-25-estudos-experiencia.html   → CV, entrevista de emprego e vocabulário académico
lesson-26-passado-presente.html      → Imperfeito vs. presente do indicativo
lesson-27-habitos-recentes.html      → Pretérito perfeito composto: tenho feito…
lesson-28-noticias-textos.html       → Notícias, cartas formais e informais
lesson-29-cidadania.html             → Cidadania, direitos e documentos
```

---

## 🚫 What NOT To Do

- Do NOT use Brazilian Portuguese (`autocarro` not `ônibus`, `telemóvel` not `celular`, `casa de banho` not `banheiro`)
- Do NOT hardcode colours — always use CSS variables
- Do NOT duplicate CSS/JS that is already in `shared.css` / `shared.js`
- Do NOT use `.hero`, `.header`, or other class names for the page header — always `.lesson-header`
- Do NOT use `<div class="container">` as the outermost content wrapper — use `<main>`
- Do NOT use Playfair Display or Source Sans 3 — Nunito + Open Sans only
- Do NOT show English translations by default — always use the toggle pattern
- Do NOT omit `data-types`, `data-date`, or `data-num` from index cards
- Do NOT create exercises without `👁 Ver respostas` + `✕ Limpar` buttons
- Do NOT use CSS `[data-en]::after` for tooltips — use the JS floating tooltip in `shared.js`
- Do NOT use external JS libraries
- Do NOT add a tooltip toggle to individual lesson pages — `settings.html` controls it globally
- Do NOT call `localStorage` directly anywhere — always use `Storage.get / Storage.set / Storage.remove` from `storage.js`
- Do NOT use `fetch()` to load data files — the app runs over `file://` protocol where fetch() is blocked. Use `<script src="data.js">` instead (sets a global variable, works everywhere)
- Do NOT hardcode lesson metadata or vocab arrays in HTML — load from `lessons-data.js` / `vocab-data.js` via script tag
- Do NOT add new lesson files without also updating `sw.js` PRECACHE_URLS, `lessons.json`, AND `lessons-data.js`
- When adding new vocab: update both `vocab-data.json` (source of truth) and regenerate `vocab-data.js` from it

---

## 📱 Mobile App Roadmap

This project is being progressively prepared for conversion to a mobile app (PWA first, then native via Capacitor or React Native). All tasks below should be completed before starting a native conversion.

### Architecture target

```
Web (current)           →  PWA (installable)  →  Native (Capacitor/React Native)
localStorage               localStorage           AsyncStorage / SQLite
Hardcoded HTML data        JSON files             REST API / local JSON bundle
Direct DOM                 Same                   React Native components
```

### Task checklist

| # | Task | Status | Files affected |
|---|------|--------|----------------|
| M1 | Extract `VOCAB_DATA` → `vocab-data.json`; `leitner.html` fetches it | ✅ Done | `vocab-data.json`, `leitner.html` |
| M2 | Extract lesson metadata → `lessons.json`; `index.html` renders from it | ✅ Done | `lessons.json`, `index.html` |
| M3 | Create `storage.js` — wrap all `localStorage` calls in one module | ✅ Done | `storage.js`, `shared.js`, `leitner.html`, `index.html` |
| M4 | Add `manifest.json` + `sw.js` service worker (offline PWA) | ✅ Done | `manifest.json`, `sw.js`, all HTML files |
| M5 | Fix mobile touch ergonomics (44px targets, tooltip touch fallback) | ✅ Done | `shared.css`, `shared.js` |
| M6 | (Future) Extract lesson *content* to `lessons/lesson-XX.json` | ⏳ Pending | 29 lesson files |
| M7 | (Future) Add Capacitor shell for iOS/Android native packaging | ⏳ Pending | New `capacitor.config.ts` |
| M8 | (Future) Replace `fetch('vocab-data.json')` with real API calls | ⏳ Pending | `storage.js` → `api.js` |

### Key design decisions made for mobile-readiness

- **`storage.js`** — single file to swap `localStorage` for `AsyncStorage` (React Native) or `SQLite` (Capacitor). Never call `localStorage` directly anywhere.
- **`vocab-data.js`** + **`lessons-data.js`** — content is decoupled from HTML and loaded via `<script src>` (works over `file://` and `http://`). The `.json` twins are kept as the source of truth for future server/API use. A native app can bundle the `.js` files or switch to real API calls.
- **Service worker** — `sw.js` uses cache-first strategy. All 29 lessons work fully offline.
- **Design tokens** — all colours/sizes in `:root` CSS variables, trivially portable to React Native StyleSheet or Tailwind.
- **Component map** (each maps 1:1 to a React Native component when the time comes):
  - `VocabCard` → `.vocab-card` + `.vocab-pt` + `.vocab-en`
  - `ExerciseBlock` → `.exercise-block` + `checkFITB()`
  - `TranslationRow` → `.ex-item` + `.trans-btn` + `toggleTrans()`
  - `LessonNavBar` → `.lesson-nav-bar`
  - `ProgressBar` → `.progress-section` + `fb_visited` in `storage.js`
  - `LeitnerCard` → Leitner flip card in `leitner.html`

### When you're ready to go native

1. Install Capacitor: `npm init @capacitor/app && npm i @capacitor/core @capacitor/cli`
2. Point it at this folder: `npx cap init "Fala Bem" "pt.falabem.app" --web-dir .`
3. Add platforms: `npx cap add ios && npx cap add android`
4. Swap `storage.js` to use `@capacitor/preferences` instead of `localStorage`
5. Add push notifications via `@capacitor/push-notifications` (for Leitner review reminders)

---

## 💡 Suggested Future Topics

- Conjuntivo / Subjuntivo (present + past)
- Pronomes pessoais (me, te, o, a, lhe, nos…)
- Ser vs Estar (deep dive)
- Futuro do indicativo
- Condicional
- Advérbios de modo (-mente)
- Adjetivos: concordância e posição
- Expressões idiomáticas portuguesas
- Vocabulário: habitação e casa
- Vocabulário: meteorologia e clima

---

## 📝 Changelog

- **2026-05-21** — Project started. Lessons 01–12. Index, filter bar, grid/list view. Translation toggle system. Preposições series (06–12) complete.
- **2026-06-25** — Lessons 13–17 (A1 exam + professions PDF). Index: lesson dates, sort control. Lessons 18–29 (Caderno de Formação, all 12 modules). Total: 29 lessons.
- **2026-06-29** — settings.html. Font unification (Nunito + Open Sans, all 29 files). Ver respostas + Limpar on all exercises. Floating tooltip. Definition popup + Leitner. leitner.html (174 words). explore.html (21 topic cards).
- **2026-06-30 (mobile prep)** — **PWA + mobile scalability refactor**: `vocab-data.json` (174 words extracted from leitner.html), `lessons.json` (29 lesson cards extracted from index.html), `storage.js` (localStorage abstraction — zero raw calls remain in app code), `manifest.json` + `sw.js` (full offline PWA, cache-first for all 42 assets, "Add to Home Screen" on iOS/Android), `icon-192.png` + `icon-512.png`, mobile touch ergonomics (44px targets via `@media (pointer: coarse)`, tooltip disabled on touch, definition popup now responds to `selectionchange` + `touchend`). AGENT.md updated with Capacitor conversion guide.
- **2026-06-30** — SVG hero illustrations added to all 29 lessons. Bug fix: missing `</div>` restored in lessons 05–29 (header div unclosed, all content was inside dark header). **Design system refactor**: `shared.css` + `shared.js` extracted; all 29 lessons updated to link shared files; inline duplicate CSS/JS stripped; header class standardised to `.lesson-header`; content standardised to `<main>`. AGENT.md rewritten to document new architecture. Lesson-07 oversized inline CSS trimmed (371→265 lines). **Prev/next navigation** (`← Lição N / Lição N+1 →`) added to all 29 lessons via `.lesson-nav-bar` (CSS in shared.css). **Progress tracking**: `shared.js` now marks each lesson as visited in `localStorage` (`fb_visited`); `index.html` shows a progress bar (X/29 with %) and green ✓ badges on visited lesson cards.
- **2026-06-30 (quick exercises)** — Lessons 30–35 added from single-exercise CESAE Digital PDFs (V/F comprehension, Presente -ar verbs ×2, work vocabulary matching, routine ordering, email FITB). These use a lighter self-contained template (inline header gradient + styles per lesson, no SVG hero) rather than the full canonical template — faster to author for single-exercise worksheets. Registered in `lessons-data.js` and `sw.js` PRECACHE_URLS. Not added to `explore.html` (topic browser) — quick-exercise lessons are optional there.
- **2026-07-08** — Lessons 36–37 added from "Carta de Apresentação / Entrevista de Emprego" CESAE PDF (Módulo 10 — Profissões), following the same lightweight lesson-30–35 template. Lesson 36: cover-letter phrases, model letter (Ema), guided writing exercise with word count, self-check checklist. Lesson 37: HR interview question-categorisation matching exercise (dados biográficos / formação académica / experiência profissional / qualidades pessoais / outros), interview vocabulary, role-play prompt. Registered in `lessons-data.js` and `sw.js` (CACHE_VERSION bumped to v12). Lesson 35's dangling nav-next fixed to point to lesson 36.
- **2026-07-08** — Lessons 38–39 added from "Exercício_ExperiênciasProfissionais.pdf" (Módulo 8 — Estudos e Experiências Profissionais), same lightweight template. Lesson 38: presente contínuo (estar a + infinitivo) grammar spotlight + the classic "O que está a acontecer no escritório?" 13-figure exercise, re-authored as descriptive-caption fill-in-the-blank rows (no scanned image assets used) since the site has no image-asset precedent. Lesson 39: Ficha Modular 8 journalist-interview FITB (8 blanks: posso/como/que/fazer/anda/algumas/quanto/viver) plus a guided first-person written-response exercise. Registered in `lessons-data.js` and `sw.js` (CACHE_VERSION bumped to v13). Lesson 37's dangling nav-next fixed to point to lesson 38.

---

*Maintained by Claude (Anthropic) · Fala Bem 🇵🇹*
