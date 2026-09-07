# 🤖 AGENT RULES — Fala Bem 🇵🇹 Portuguese Learning Directory

This file is the **single source of truth** for any AI agent or new session continuing this project.
Read it fully before taking any action. Everything you need is here.

---

## 📁 Directory Structure

```
Lessons-Html/
├── AGENT.md                              ← You are here. Read this first.
├── build-data.py                         ← ⭐ Regenerates vocab-data.js/lessons.json, validates data, bumps CACHE_VERSION
├── shared.css                            ← ⭐ SHARED design system — every lesson links this
├── shared.js                             ← ⭐ SHARED logic — every lesson links this
├── lesson-render.js                      ← ⭐ SHARED renderer — turns lesson-XX-*.json content into DOM (see "Content Portability")
├── storage.js                            ← ⭐ localStorage abstraction — use Storage.get/set/remove everywhere
├── vocab-data.js                         ← ⭐ vocabulary words as JS var (loaded by leitner.html; count drifts, don't hardcode — see vocab-data.json)
├── vocab-data.json                       ← Same data as JSON, source of truth (for future API/server use)
├── lessons-data.js                       ← ⭐ lesson metadata cards as JS var, source of truth (loaded by index.html)
├── lessons.json                          ← Same data as JSON, regenerated from lessons-data.js by build-data.py (for future API/server use)
├── manifest.json                         ← PWA manifest (name, icons, theme, shortcuts)
├── sw.js                                 ← Service worker — cache-first, full offline support
├── icon-32.png                           ← App icon 32×32
├── icon-192.png                          ← App icon 192×192 (PWA)
├── icon-512.png                          ← App icon 512×512 (PWA splash)
├── index.html                            ← Main navigation hub (filter + sort + grid/list view)
├── settings.html                         ← User settings page (hover hints toggle)
├── leitner.html                          ← Spaced repetition flashcard system (word count grows with vocab-data.js)
├── explore.html                          ← Semantic vocabulary browser (topic cards, count grows over time)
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
├── lesson-40-profissoes-candidatura.html ← Comprehension: profession/workplace/vocab matching + job-ad reading V/F (A2)
├── lesson-41-adjetivos-superlativo-imperfeito.html ← Grammar: adjective identification, superlativo absoluto sintético, pretérito imperfeito + writing (A2)
├── lesson-42-descricao-lugares-passado.html ← Grammar: reading comprehension (topics), word-bank FITB, pretérito imperfeito conjugation table (A2)
├── lesson-43-descricao-pessoas-passado.html ← Grammar: photo elimination reasoning, imperfeito-vs-presente FITB, personalized writing, reading-cloze (A2) — content-JSON reference implementation, see "Content Portability"
└── lesson-XX-[topic].html               ← Next lesson (number: 44)
```

**Total lessons: 43 · Next number: 44**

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
- Next number: **44**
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

- Self-contained per-file `<style>` block (own `.lesson-header` gradient, own `.check-btn` color) — still links `shared.css`/`shared.js`/`storage.js` for tooltips, Leitner, translation toggles, `showAnswers`/`clearAnswers`.
- **Type-in fill-in-the-blank pattern** (`.ti-row`/`.ti-bullet`/`.ti-inp` — used by lessons 33, 38, 39): base styles now live in `shared.css` (added during the 2026-07 optimization pass). Each lesson only needs its own `.ti-inp:focus{border-bottom-color:#HEX;}` override (pick a color matching the lesson's header gradient) in its inline `<style>` block — do NOT redefine the full `.ti-row`/`.ti-bullet`/`.ti-inp` rules per-lesson anymore. If a lesson needs a different `.ti-inp` width, add a small `.ti-inp{width:NNNpx;}` override too (see lesson 38).
- **No SVG hero image.**
- `<div class="container">` directly after the header — **not** wrapped in `<main>`.
- Still include: badges (`Lição N`, level, topic), back-link, prev/next `.lesson-nav-bar`, footer, SW registration script.
- **REQUIRED**: a "Vocabulário Útil" section with translation toggles (`<ul class="ex-list SOMETHING-list"><li class="ex-item"><div class="ex-row"><div class="ex-pt">…</div><button class="trans-btn" onclick="toggleTrans(this)">EN</button></div><div class="ex-en">…</div></li></ul>` + a `👁 Show all translations` button calling `toggleAll(this, '.SOMETHING-list')`). Pick 5–15 key words/phrases from the lesson's source material. Do NOT skip this — lessons 38–39 initially shipped without it and had to be retrofitted.
- **REQUIRED**: register the same words in `vocab-data.json` (append entries: `pt`, `en`, `lesson`, `lessonTitle`, `sentences: [{pt, en}]`) — do NOT add a duplicate entry if the exact same `pt` phrase already exists from another lesson; instead merge your new example sentence into that entry's `sentences` array (duplicate `pt` keys create redundant, disconnected Leitner review cards for the same word — see `o centro de saúde`/`a carta de apresentação` dedup in the changelog).
- **REQUIRED**: keep `lessons.json` in sync with `lessons-data.js` — they must always have the same entry count.
- `explore.html` (topic browser) registration remains optional/skipped for quick-exercise lessons — the vocab/translation requirement above is independent of this and must never be skipped.

### Regenerating data files — use `build-data.py`, not ad-hoc snippets

Run this from the repo root any time you edit `vocab-data.json` or `lessons-data.js`, before committing:

```bash
python3 build-data.py            # regenerates vocab-data.js + lessons.json, validates, bumps sw.js CACHE_VERSION
python3 build-data.py --check    # validate only (CI-style), no files written, no cache bump
```

It validates: no missing `en` translations (word-level or per-sentence), no duplicate `pt` keys in `vocab-data.json`, and that `lessons-data.js`/`lessons.json` entry counts match. It exits non-zero (after still writing the regenerated files) if validation fails, so you can catch and fix issues before committing. It also auto-bumps `sw.js` `CACHE_VERSION` (e.g. `fala-bem-v14` → `fala-bem-v15`) so that step is never forgotten — do not bump it manually if you use this script.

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
| 40 | olive green | `#556b2f` |
| 41 | burgundy wine | `#6e2142` |
| 42 | slate blue-grey | `#34495e` |
| 43 | raspberry | `#a3145c` |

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

## 📱 Mobile App Feel — Bottom Tab Bar, Scroll-Top Button, Install Banner (MANDATORY, started 2026-09-07)

> **Rule**: the 4 app-hub pages (`index.html`, `leitner.html`, `explore.html`, `settings.html`)
> must each carry a fixed bottom tab bar (`.bottom-nav`), mimicking a native mobile app's tab
> bar, so the site feels more like an installed app than a website. This is an ongoing
> initiative — apply the same pattern to any NEW hub-style page, and retrofit other
> mobile-app affordances (see below) opportunistically as pages are touched.

### Markup (identical across all 4 hub pages)

```html
<body class="has-bottom-nav">
  ...
  <nav class="bottom-nav" aria-label="Navegação principal">
    <a href="index.html" class="bn-item" data-page="index">
      <span class="bn-icon">🏠</span><span class="bn-label">Início</span>
    </a>
    <a href="leitner.html" class="bn-item" data-page="leitner">
      <span class="bn-icon">🃏</span><span class="bn-label">Leitner</span>
    </a>
    <a href="explore.html" class="bn-item" data-page="explore">
      <span class="bn-icon">🔍</span><span class="bn-label">Explorar</span>
    </a>
    <a href="settings.html" class="bn-item" data-page="settings">
      <span class="bn-icon">⚙️</span><span class="bn-label">Definições</span>
    </a>
  </nav>
  <script>
  (function () {
    var file = (location.pathname.split('/').pop() || 'index.html').replace('.html', '');
    document.querySelectorAll('.bottom-nav .bn-item').forEach(function (item) {
      item.classList.toggle('active', item.dataset.page === file);
    });
  })();
  </script>
</body>
```

### CSS

**Important — these 4 hub pages do NOT link `shared.css`/`shared.js`** (they're a separate,
self-contained design system, each with its own inline `:root` tokens). The canonical
`.bottom-nav`/`body.has-bottom-nav` CSS lives in `shared.css` (§16b) for future lesson-page
reuse, but **must also be copied into each hub page's own inline `<style>` block** (they all
share the same `--primary`/`--surface`/`--border`/`--text-muted` token names, so the same CSS
block works verbatim in all 4). Hidden above 900px width (`@media (min-width: 900px)`) — a
bottom tab bar isn't a desktop pattern; desktop keeps using each page's existing header links.

### Other mobile-app affordances applied at the same time

- **`viewport-fit=cover`** added to every page's viewport meta tag (all 47 HTML files) so
  `env(safe-area-inset-bottom, 0px)` works correctly on notched/rounded-corner phones (iPhone
  home indicator area) — required for the bottom nav to not sit under the home indicator.
- 44px minimum touch targets (already done, see shared.css §"Mobile touch ergonomics").

### Scroll-to-top button (MANDATORY, added 2026-09-07 — applies to ALL pages, hub + lesson)

A floating round button (⬆, bottom-right) fades in once the user scrolls down ~400px and
smooth-scrolls back to top on tap. **Created entirely by JS — no HTML markup needed in any
page.** `initScrollTopBtn()` in `shared.js` runs automatically on `DOMContentLoaded` for every
lesson page (they already load `shared.js`). Because the 4 hub pages don't load `shared.js`,
the identical function body is duplicated into each hub page's own inline `<script>` block
(same duplication pattern as the bottom-nav active-tab script). CSS lives in `shared.css`
(`.scroll-top-btn`), duplicated into each hub page's inline `<style>` for the same reason.
Automatically sits higher (`bottom: calc(64px + 16px + safe-area)`) on pages with
`body.has-bottom-nav` so it doesn't overlap the tab bar; reverts to a lower offset above 900px
where the bottom nav is hidden.

### Install-app banner — "Add to Home Screen" (MANDATORY, added 2026-09-07 — applies to ALL pages)

A dismissible bar fixed to the top of the viewport prompting PWA installation:
- **Android / desktop Chrome / Edge**: listens for the native `beforeinstallprompt` event,
  calls `preventDefault()` to defer it, shows the banner, and calls the deferred `prompt()`
  when the user taps "Instalar".
- **iOS Safari**: has no `beforeinstallprompt` event at all, so after a page has settled (4s
  delay, to avoid flashing on first paint) it shows a one-time text hint instead ("Toque em
  Partilhar ⬆️ e depois em 'Adicionar ao ecrã principal'").
- Suppressed entirely if already running standalone (`display-mode: standalone` or
  `navigator.standalone`), and suppressed for 14 days after the user dismisses it or after
  `appinstalled` fires — remembered via `localStorage['fb_install_dismissed_at']`.

Same pattern as the scroll-top button: **created entirely by JS, no markup needed.**
`initInstallBanner()` (an IIFE) lives in `shared.js` for lesson pages; the identical logic is
duplicated into each hub page's inline `<script>` since they don't load `shared.js`. CSS
(`.install-banner`) lives in `shared.css`, duplicated into each hub page's inline `<style>`.
z-index 600 (above `.bottom-nav`'s 500, below `#pt-tooltip`'s 9999).

**If you ever touch `shared.js`/`shared.css` for either of these two features, remember to
mirror the change in all 4 hub pages' inline `<style>`/`<script>` blocks too** — that's the
established (if repetitive) convention for this project's separate hub design system.

### Not yet done — future opportunities for a more native feel

- Lesson pages (`lesson-XX-*.html`) still only have `.lesson-nav-bar` (in-flow prev/index/next
  links, not fixed) — no bottom tab bar there yet. Not retrofitted yet because lesson pages are
  content-dense and a persistent fixed bar would compete with the exercise UI; revisit if it's
  wanted there too.
- Pull-to-refresh, native-style page transitions, haptic feedback on button press, swipe
  gestures between lessons — all require either JS libraries or a Capacitor/native wrapper (see
  "Mobile App Roadmap"), not pursued yet.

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

### Study-before-exercise box (collapsible lecture)
```html
<div class="study-block">
  <button class="study-toggle" onclick="toggleStudy(this)" data-open-label="🔼 Close study">📖 Study first (click here)</button>
  <div class="study-box">
    <div class="spotlight">
      <h4>💡 Short rule title</h4>
      <p>Plain-English explanation of the grammar/vocab needed for this exercise.</p>
    </div>
  </div>
</div>
<div class="exercise-block" id="ex1">...</div>
```
Place one of these immediately before an `.exercise-block` (or before a canonical-template quiz section), closed by default (`.study-box` has no `open` class), so the learner studies the rule first and only then does the test. `.study-block`/`.study-toggle`/`.study-box` live in `shared.css`; `toggleStudy()` lives in `shared.js` — do not redefine.

**Now applied to ALL 41 lessons** (as of 2026-07-16) — this is a standard part of every lesson, not optional. New lessons should include one from the start.

Content requirements (all boxes, all lessons):
- **English, plain/ELI5 language** — no jargon, explain like to a total beginner. Button label is always exactly `📖 Study first (click here)` / `data-open-label="🔼 Close study"` (do not use the older Portuguese "📖 Estudar antes do exercício" / "🔼 Fechar estudo" labels — fully retired).
- **Self-sufficient** — don't just restate the general grammar rule; explicitly walk through every question/blank/pair/photo in the exercise that follows, with the correct answer and a short reason, so a learner could answer everything correctly from the study box alone.
- **Writing/composition exercises** with no single correct answer get a full copy-and-adapt model answer instead of an answer key (see lesson-41 Section 4 for the pattern).
- For canonical-template lessons (1–29, always-visible Portuguese `.rule-card` sections before one quiz), leave the rule-cards untouched — add one study box directly before the quiz/exercise block only.
- For quick-exercise-template lessons (30–41), add one study box before each individual exercise section.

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

1. Extract content (pypdf / pytesseract / PyMuPDF for images — see PDF Processing section)
2. Plan lesson split — prefer more shorter lessons
3. Build lesson files: **author the lesson's content as `lesson-XX-slug.json` first** (texts,
   exercises, answers, vocab — see "Content Portability" section for the schema), run
   `python3 build-data.py` to generate `lesson-XX-slug.js`, then build the HTML shell
   (canonical template for multi-section lessons, quick-exercise template for single-worksheet
   PDFs — see respective sections above) with a `#lesson-content` container + `lesson-render.js`
   call instead of hardcoded section markup. This is MANDATORY for every new lesson — not
   optional, not "migrate later".
4. Register in `lessons-data.js` (source of truth) — do NOT hand-edit `lessons.json`, it's regenerated by `build-data.py` (canonical lessons also get a card added to `index.html` if not using the dynamic-render path)
5. Update `explore.html` — `LESSON_SUBS` + `TOPICS` (optional/skippable for quick-exercise lessons, but strongly preferred — all 39 lessons are now covered as of the 2026-07-08 optimization pass, so keep it that way)
6. Add a "Vocabulário Útil" translation-toggle section in the lesson itself AND register the same words in `vocab-data.json` (source of truth — check for existing `pt` entries first and merge sentences instead of duplicating) (NOT optional, even for quick-exercise lessons — see Quick-Exercise Template section for the exact markup). **Also register every real Portuguese word or phrase appearing ANYWHERE on the rendered page that a learner could plausibly select** — the select-to-translate popup (`shared.js`) is a GLOBAL page-text feature: it works on any selected text anywhere on the page, doesn't distinguish UI chrome from lesson content, and does exact-string matching only (no article-stripping, no gender-slash parsing) — so a dictionary-style entry alone will NOT make a bare word (e.g. "advogado", "comboio", "barriga", "clique") translatable; it needs its own separate entry using the EXACT bare string as shown on the page. Check ALL FOUR categories, every time:
   - **(a) Exercise content** — `<select>` option values, clue-text spans, quiz answer choices, fill-in-blank target words, matching-exercise items.
   - **(b) Plain example/practice sentences** — dialogue lines, `.ex-pt`/`.pt-word` spans, `correction-wrong` example sentences.
   - **(c) UI/instruction text** — hint lines (`.hint`, 💡 lines), exercise instructions (`.ex-instructions`), button labels (Verificar, Limpar, Recomeçar, Ver respostas, etc.), placeholders. Most recurring instruction phrases already have entries from the 2026-07-16 backfill — reuse them, don't duplicate.
   - **(d) Lesson header/subtitle banner text** — the `<p>` line right after `<h1>` inside `.lesson-header-inner` (the descriptive tagline under the lesson title, e.g. "Vocabulário turístico, futuro próximo e expressões do quotidiano").
   
   Skip only true grammar-filler words (bare articles, prepositions alone, pronouns, conjunctions) that carry no standalone teaching value. This was a real gap found and backfilled site-wide in five passes on 2026-07-16 (662 + 467 + 42 + 28 + 32 = 1231 entries added, `vocab-data.json` now 1490 entries) — don't reintroduce it in new lessons.
6b. **Mandatory self-check before moving on**: run `python3 check_vocab_coverage.py lesson-NN-name.html` (a heuristic single-word coverage scanner, see the script's own docstring). It lists every distinct Portuguese word on the page with no exact single-word match in `vocab-data.json`. It's noisy on purpose (still flags proper nouns, template/UI text, English words in study boxes, and grammar words the stopword list missed) — skim the output yourself, ignore obvious non-content noise, and add a `vocab-data.json` entry for every real content word it surfaces (using the exact bare string shown on the page, per step 6 above). It only catches single words, not multi-word exercise phrases — spot-check those manually too. This self-check is what replaces needing a retroactive site-wide audit — do it as part of finishing the lesson, every time, not after a user reports a missing translation.
7. Run `python3 build-data.py` to regenerate `vocab-data.js` + `lessons.json`, validate, and bump `sw.js` CACHE_VERSION automatically
8. Update `AGENT.md` — directory, next number, changelog
9. Update `sw.js` — add new files to `PRECACHE_URLS` (CACHE_VERSION is already bumped by step 7)
9. Update `LESSONS` list in `/outputs/add_prevnext_nav.py` with new lesson entries (so nav bars stay consistent if the script is re-run)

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
- **Embedding real worksheet photos (deliberate, narrow exception)**: as of lesson 40, this codebase DOES contain real image assets, extracted directly from the source PDF, when a picture-matching exercise is only solvable by seeing the actual photo (e.g. matching a numbered photo to a profession by what the person is wearing/holding). Use PyMuPDF's raw image extraction (not page rendering) to pull just the embedded image, not the whole page:
  ```python
  import fitz
  doc = fitz.open('file.pdf')
  for i, page in enumerate(doc):
      for img in page.get_images(full=True):
          xref = img[0]
          base = doc.extract_image(xref)
          open(f'/tmp/pdf_images/p{i}_img{xref}.{base["ext"]}', 'wb').write(base["image"])
  ```
  Save the cropped/relevant image(s) into the repo's `images/` directory (created for this purpose) with a descriptive name like `lesson-NN-fotos-<topic>.jpg`, reference them with a plain `<img src="images/...">` tag (add a `.photo-grid-wrap`-style wrapper inline in the lesson's `<style>` for layout), and **register the new file(s) in `sw.js` `PRECACHE_URLS`** for offline support.
  - Only extract the specific photo(s) actually required to answer the question — never the whole worksheet page, decorative logos, or unrelated images.
  - Cross-check the correct answer key against any handwritten student answers visible in the original PDF render (page render, not the raw image) — invented/guessed answers for picture-based items are unreliable; verify against the source.
  - For everything else — worksheets whose content can be **fully and accurately reproduced as text** (tables, word lists, job ads, template diagrams) — still prefer the older approach below (descriptive captions, no image asset) since it's simpler and keeps the lesson self-contained.
  - For purely decorative or non-essential worksheet images (workplace-matching template art, vocab-table screenshots, etc.), do NOT embed them — text already captures the needed content.
- **Descriptive-caption alternative (default, no image needed)**: when a worksheet's picture content can be captured accurately in words, re-author picture-matching exercises as short **descriptive Portuguese captions** per numbered item (e.g. "Está sentada a uma máquina de escrever, com as mãos sobre as teclas.") paired with a fill-in-the-blank or dropdown for the target word/phrase. This keeps the lesson self-contained, on-brand, and adds bonus reading practice. See lesson-38 for a worked example.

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
- Do NOT add a `vocab-data.json` entry without a non-empty `en` field (word-level) AND a non-empty `en` for every item in `sentences` — every leitner word must be fully bilingual. Run `python3 build-data.py --check` to validate before regenerating.
- Do NOT add a duplicate `vocab-data.json` entry for a `pt` phrase that already exists (even from a different lesson) — merge the new example sentence into the existing entry's `sentences` array instead. `build-data.py --check` flags duplicates.
- Do NOT redefine `.ti-row`/`.ti-bullet`/`.ti-inp` base styles per-lesson in quick-exercise lessons — they live in `shared.css` now; only override `.ti-inp:focus` (color) and, if needed, `.ti-inp` width per lesson.
- Do NOT attempt to further merge `.lesson-header`/`.spotlight`/`.check-btn`/`.section`/`.badge`/`.back-link` between the canonical (1–29) and quick-exercise (30+) tiers — this was evaluated during the 2026-07 optimization pass and deliberately deferred: the two tiers have structurally different DOM/markup for these elements (quick-exercise lessons hardcode header gradients per-lesson instead of using the `--header-1`/`--header-2` CSS vars) and `shared.js` depends on exact class names (`.exercise-block`, `.section`, `.section-title`, `.spotlight`) via `closest()` calls and a tooltip-term scanner — retrofitting risks visual regressions that can't be verified without a browser in this environment. Only extract CSS that is byte-for-byte identical across files with zero DOM-structure risk (like `.ti-inp` was).
- Do NOT hardcode a lesson/word count anywhere (`<strong>29</strong>`, `PROGRESS_TOTAL = 35`, etc.) — always compute it from `LESSONS_DATA.length` / `VOCAB_DATA.length` at render time. Static files that truly can't run JS (e.g. `manifest.json`) should state counts qualitatively instead of a number that will drift. This exact bug (a stale hardcoded `29`/`35` in `index.html`'s progress bar) was caught and fixed on 2026-07-08 — see changelog.
- Do NOT call a function that depends on `const`/`let` variables declared later in the same script — unlike `var` (hoisted, just `undefined` until assigned), `const`/`let` are in the temporal dead zone until their declaration line executes, so an early call throws a `ReferenceError` that silently aborts the rest of the script. In `index.html`, `renderLessonCards(LESSONS_DATA)` must run AFTER `cards`/`countEl`/`currentFilter`/`grid` are declared — this exact ordering bug caused the progress bar to get stuck on "…" and was fixed on 2026-07-08.
- Do NOT write English explanations/instructions using grammar jargon ("defective verb", "grammatical subject", "3rd person forms", etc.) — describe what actually happens in plain words instead (e.g. "it only changes to match the body part that hurts, not the person" rather than "grammatical subject agreement"). This applies to grammar-block explanations, exercise instructions, and `explore.html` `enHint` fields. The Portuguese teaching content itself should stay at its real course level — only the English-language scaffolding around it needs to be simple. See the 2026-07-08 changelog entry for examples of before/after rewrites.

```python
# Validate no vocab entry is missing an English translation, and no duplicate pt keys
# (this logic is built into build-data.py --check — prefer that over running this manually):
import json
data = json.load(open('vocab-data.json', encoding='utf-8'))
missing = [d['pt'] for d in data if not d.get('en','').strip() or any(not s.get('en','').strip() for s in d.get('sentences', []))]
print('missing EN:', missing or 'none — all good')
```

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
| M6 | Extract lesson *content* to `lesson-XX-*.json` (renderer reads it via `lesson-render.js`) | 🟡 In progress — schema defined, lesson 43 migrated as proof of concept; lessons 1–42 still hardcoded, migrate opportunistically | `lesson-43-descricao-pessoas-passado.json/.js`, `lesson-render.js`, `build-data.py` |
| M7 | (Future) Add Capacitor shell for iOS/Android native packaging | ⏳ Pending | New `capacitor.config.ts` |
| M8 | (Future) Replace `fetch('vocab-data.json')` with real API calls | ⏳ Pending | `storage.js` → `api.js` |

### Key design decisions made for mobile-readiness

- **`storage.js`** — single file to swap `localStorage` for `AsyncStorage` (React Native) or `SQLite` (Capacitor). Never call `localStorage` directly anywhere.
- **`vocab-data.js`** + **`lessons-data.js`** — content is decoupled from HTML and loaded via `<script src>` (works over `file://` and `http://`). The `.json` twins are kept as the source of truth for future server/API use. A native app can bundle the `.js` files or switch to real API calls.
- **Service worker** — `sw.js` uses cache-first strategy. All lessons work fully offline (`PRECACHE_URLS` must list every lesson file — kept manually in sync, see "New Content Procedure").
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

## 📦 Content Portability — Lesson Content JSON (MANDATORY for new lessons)

> **Rule: every NEW lesson's actual content — texts, exercises, correct answers, feedback
> messages, vocab list — MUST be authored as a `lesson-XX-*.json` file, not hardcoded
> directly into the lesson's HTML.** The HTML/CSS/JS is a *renderer* for that JSON, nothing
> more. This is what makes lesson content reusable if the project ever moves to a native
> mobile app (Capacitor/React Native) or a backend API — a future app writes its own
> renderer against the exact same JSON files and never touches this repo's HTML/CSS.

Rationale: HTML mixes content and presentation inseparably. JSON is the portable, engine-agnostic
representation. This mirrors the pattern the project already uses for `vocab-data.json` →
`vocab-data.js` and `lessons-data.js` → `lessons.json` — a `.json` source of truth, regenerated
into a `.js` global-var file by `build-data.py` so it still loads via plain `<script src>` (works
over `file://`, no fetch/CORS issues).

### How it works (see lesson 43 for a full worked example)

1. Author `lesson-XX-slug.json` — the lesson's content, see schema below.
2. Run `python3 build-data.py` — it auto-discovers every `lesson-*.json` file, validates it
   (missing answers, missing exercise `kind`, etc.), and generates the companion
   `lesson-XX-slug.js` (`var LESSON_DATA = {...};`).
3. In `lesson-XX-slug.html`, replace hardcoded section markup with a single empty container
   and load the renderer:
   ```html
   <div class="container">
     <div id="lesson-content"><!-- populated by lesson-render.js from LESSON_DATA --></div>
   </div>
   <script src="lesson-XX-slug.js"></script>
   <script src="storage.js"></script>
   <script src="shared.js"></script>
   <script src="lesson-render.js"></script>
   <script>renderLesson(LESSON_DATA, 'lesson-content');</script>
   ```
   Lesson-specific CSS (colours, layout tweaks) stays in the page's own `<style>` block as
   before — only the content markup itself moves into JSON.
4. `lesson-render.js` (a new shared file, same status as `shared.js`/`shared.css`) generates
   DOM that is byte-for-byte compatible with what `checkFITB()`/`showAnswers()`/
   `clearAnswers()`/`toggleTrans()`/`toggleAll()`/`toggleStudy()` in `shared.js` already expect
   (same classes, same `data-answer` attributes) — **zero changes needed to `shared.js`**.

### JSON schema

```jsonc
{
  "id": "lesson-XX-slug",
  "num": 43,
  "title": "Lesson title",
  "topic": "Gramática",
  "level": "A2",
  "sections": [
    // intro / reading text block
    { "type": "intro", "heading": "…", "paragraphsHtml": ["… <em>may contain inline HTML</em> …"],
      "image": { "src": "images/…jpg", "alt": "…", "wrapClass": "photo-lead" } },

    // vocabulary list (translation-toggle section)
    { "type": "vocab-list", "id": "unique-list-class", "heading": "Vocabulário Útil",
      "items": [ { "pt": "…", "en": "…" } ] },

    // exercise — one of 4 "kind" values:
    { "type": "exercise", "kind": "photo-choice", "id": "photo-ex", "heading": "…",
      "instructionsHtml": "…", "study": { "title": "…", "html": "…" },
      "options": [ { "value": "1", "label": "Foto 1" } ],
      "correct": "3",
      "feedback": { "empty": "…", "correct": "…", "wrong": "…" } },

    { "type": "exercise", "kind": "fitb-lines", "id": "fitb-x", "heading": "…",
      "instructionsHtml": "…", "study": {...},
      // one array of segments per numbered sentence/line
      "lines": [ [ { "text": "1. Quando … " }, { "blank": { "answer": "tinha", "width": 90, "num": 1 } }, { "text": " o cabelo." } ] ] },

    { "type": "exercise", "kind": "fitb-cloze", "id": "fitb-y", "heading": "…",
      "instructionsHtml": "…", "wordBank": ["ser","estar"], "study": {...},
      // ONE flat array of segments — a single running paragraph with inline blanks
      "segments": [ { "text": "Quando era pequeno, " }, { "blank": { "answer": "passava", "width": 100, "num": 1 } }, { "text": " sempre os verões…" } ] },

    { "type": "exercise", "kind": "free-write", "id": "free-x", "heading": "…",
      "instructionsHtml": "…", "wordBank": [...], "study": {...},
      "prompts": [ "Quando tinha … anos, usava…. Agora…" ] }
  ]
}
```

- A `"blank"` is either `{ "readonly": true, "value": "usava", "width": 90 }` (a worked example,
  shown filled-in and locked) or `{ "answer": "tinha", "width": 90, "num": 2 }` (a real blank —
  `num` renders as the small superscript hint number and must be unique/sequential within the
  exercise).
- `study` is optional per exercise — the collapsible "📖 Study first" box (`toggleStudy()`).
- `wordBank` is optional — renders the pill-style word list above an exercise.
- Every exercise needs a unique `id` (used for `checkFITB(id)` / `#id-result`).

### What stays out of JSON (still hand-authored per lesson, in the HTML `<head>`)

- The SVG hero illustration / hero image markup (lesson 43 uses a plain content image instead —
  either is fine, but neither needs to live in JSON; it's presentational, not learnable content).
- Lesson-specific CSS overrides (colours, spacing) in the `<style>` block.
- `<title>`, header `<h1>`/badges/crumb, footer, prev/next nav — page chrome, not lesson content.

### Migration status

Lesson 43 is the reference implementation (`lesson-43-descricao-pessoas-passado.json` +
`.js` + updated `.html`). Lessons 1–42 remain hardcoded HTML for now — **do not mass-migrate
them speculatively**; migrate a lesson to this pattern only when it's being substantially
edited anyway, to avoid a large, low-value diff. Every lesson **created from now on** must
use this JSON-first pattern from the start.

---

## 🏗️ Architecture Improvement Backlog (not started — for future discussion/decision)

Ideas raised during the 2026-07-08 optimization pass, not yet implemented. Revisit and prioritize when doing the next round of structural cleanup.

1. **Centralized computed constants** (`site-config.js` or similar) — expose `TOTAL_LESSONS`/`TOTAL_VOCAB` (derived from `LESSONS_DATA.length`/`VOCAB_DATA.length`) from one place so `index.html`, `leitner.html`, `explore.html` all read the same values instead of each computing `.length` inline ad hoc. Lower risk of a repeat of the "hardcoded 29" bug (fixed 2026-07-08) if every page shares one accessor instead of reimplementing it.
2. **Shared state/store module** — progress tracking (`fb_visited`) and Leitner box state currently live in `localStorage` + inline `<script>` blocks duplicated per page (`index.html`, `shared.js`). Before a native/React Native port, this should become a real shared state module (mirroring what `storage.js` already did for raw `localStorage` calls) so pages aren't reimplementing the same read/write/merge logic.
3. **AGENT.md doc-drift** — the changelog entries with historical counts (e.g. "29 lessons", "174 words") are fine to leave as-is since they describe a past state, but any *forward-looking* reference sections (directory tree, template docs) should avoid embedding current counts — prefer wording like "grows with vocab-data.js" (already applied 2026-07-08) so they don't need future edits every time content is added.
4. **`build-data.py` as a real pre-commit/CI gate** — currently a manually-run script. Once tooling is worth the setup cost, wire it into a git pre-commit hook (or an `npm`/`make` target) so `--check` runs automatically before every commit, catching drift/duplicates before they land instead of relying on someone remembering to run it.
5. **`.lesson-header`/`.spotlight`/`.check-btn` design-system unification** — canonical (1–29) and quick-exercise (30+) lesson tiers still style these differently (see "What NOT To Do"). Worth a deliberate, browser-verified pass later (ideally with visual regression testing / a real browser tool) rather than continuing to defer indefinitely.
6. **Visual regression testing** — no browser automation is available in the AI agent's environment today, which is why several CSS changes have been scoped conservatively (safe extractions only). If Playwright/Puppeteer + screenshot diffing were added to the repo, future CSS refactors (like #5) could be done with actual verification instead of static reasoning alone.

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
- **2026-07-08 (vocab/translation fix)** — Discovered lessons 38–39 shipped with no "Vocabulário Útil" translation-toggle section, and lessons 36–39 had never been added to `vocab-data.json`/`vocab-data.js` (so their words were absent from `leitner.html`'s spaced-repetition deck and the site-wide select-to-translate popup). Also discovered `lessons.json` had drifted out of sync with `lessons-data.js` (stuck at 35 entries since lesson 36 was added). Fixed all three: added translation-toggle vocab sections to lessons 38–39, added 25 new vocab entries across lessons 36–39 to `vocab-data.json`/`.js`, resynced `lessons.json` to match `lessons-data.js` (39 entries), bumped `sw.js` CACHE_VERSION to v14. Updated the Quick-Exercise Template section and New Content Procedure to make the vocab/translation step explicitly REQUIRED (not skippable) going forward, with copy-paste snippets for regenerating `vocab-data.js` and `lessons.json`.
- **2026-07-08 (optimization pass)** — Four fixes: (1) **`explore.html` coverage** — lessons 30–39 (previously entirely absent from the topic browser) added to `LESSON_SUBS` and folded into existing/new `TOPICS` entries (`preterito` += lesson-35, `profissoes` += lesson-30/32, `estudos` += lesson-36/37/39, `rotina` += lesson-34, new `verbos-ar` topic for lesson-31/33, new `presente-continuo` topic for lesson-38) — all 39 lessons are now discoverable via topic browsing, up from 29/39. (2) **Vocab dedup** — merged 2 duplicate `pt` entries (`o centro de saúde`, `a carta de apresentação`) that existed as separate rows for 2 lessons each; duplicates created redundant, disconnected Leitner review cards for the same word (Leitner box keys are `pt|lesson`, so each duplicate was tracked as an independent flashcard). Sentences from both lessons were merged into a single entry per word; `vocab-data.json` now has 197 entries (was 199). (3) **`build-data.py`** created — a real script (replacing ad-hoc copy-paste Python snippets in this file) that regenerates `vocab-data.js` from `vocab-data.json` and `lessons.json` from `lessons-data.js`, validates no missing EN translations and no duplicate `pt` keys, and auto-bumps `sw.js` `CACHE_VERSION`. Run `python3 build-data.py` after editing either source file; use `--check` for validation-only. (4) **CSS dedup** — `.ti-row`/`.ti-bullet`/`.ti-inp` (the type-in-blank pattern used by lessons 33/38/39, byte-for-byte identical except per-lesson focus color) extracted into `shared.css`; each lesson's inline `<style>` now only carries its `.ti-inp:focus` color override (and a width override for lesson 38). Deliberately did NOT touch `.lesson-header`/`.spotlight`/`.check-btn`/`.section`/`.badge` — see "What NOT To Do" for why. `sw.js` CACHE_VERSION bumped to v15.
- **2026-07-08 (fix hardcoded lesson count)** — User caught `index.html`'s progress bar still showing "X / 29" after lessons 30–39 were added. Root cause: `PROGRESS_TOTAL = 35` was a hardcoded, already-stale JS constant, and the header's `<strong>29</strong>` lesson-count stat plus the initial "0 / 29" progress label were static HTML text — none of them derived from `LESSONS_DATA` (the actual source of truth). Fixed: `PROGRESS_TOTAL` now reads `LESSONS_DATA.length` at runtime; the header stat (`#stat-lesson-count`) and progress label are now populated by `renderProgress()` instead of hardcoded in markup. Also removed the hardcoded "29 lições" count from `manifest.json`'s PWA description (drifts the same way, no dynamic rendering available there since it's static JSON metadata, not app code). **Lesson learned / going forward**: NEVER hardcode a lesson/word count anywhere in HTML or JS — always read `.length` off `LESSONS_DATA` / `VOCAB_DATA` at render time, or state counts qualitatively in places (like `manifest.json`) that can't compute dynamically. `sw.js` CACHE_VERSION bumped to v16.
- **2026-07-08 (fix "…" stuck on progress bar — pre-existing TDZ bug)** — After the fix above, the progress bar/stat showed a stuck "…" placeholder instead of a number. Root cause (pre-existing, unrelated to that fix): `renderLessonCards(LESSONS_DATA)` was called in `index.html` *before* `const cards`, `const countEl`, `let currentFilter`, and `const grid` were declared further down the same script. Since `renderLessonCards()` internally calls `applyFilter()` → `cards()`, this threw `ReferenceError: Cannot access 'cards' before initialization` (a temporal-dead-zone violation), silently aborting the rest of the script — including the later `renderProgress()` call that would have replaced the "…" placeholders. Fixed by moving the `renderLessonCards(LESSONS_DATA)` call to after all of `cards`/`countEl`/`currentFilter`/`grid` are declared. Verified with a headless jsdom run (`node -e "... JSDOM.fromURL(...)"`) showing zero window errors and correct `39` rendered everywhere. `sw.js` CACHE_VERSION bumped to v17. **Takeaway**: `const`/`let` declared with `var`-style forward references works by accident in `var`-based code, but breaks silently for `const`/`let` — keep initialization calls at the bottom of a script, after all declarations they depend on.
- **2026-07-08 (simplify English explanations)** — User asked for all English-facing explanatory text to be rewritten in very simple, plain language (Portuguese content unchanged — that stays at its real CEFR difficulty level so learning value isn't lost). Rewrote grammar-block explanations and exercise instructions in lessons 1, 2, 4, 13, 14, 15, 16, 17, 18, 19 (the only lessons with English instructional text — lessons 21+ already use Portuguese instructions, which were left untouched) to remove jargon (e.g. "defective verb", "3rd person forms", "grammatical subject" → replaced with plain descriptions of what actually happens). Also rewrote all 23 `enHint` fields in `explore.html`'s `TOPICS` array to be friendlier/simpler one-liners. Checked `vocab-data.json`'s 197 `en` translations and found them already simple (direct word/phrase translations, no jargon) — no changes needed there. `sw.js` CACHE_VERSION bumped to v18.
- **2026-07-14** — Lessons 40–41 added from CESAE Digital "Teste Módulo 6455 — Eu e o mundo do trabalho" (Grupos I–III), using the lightweight lesson-30+ template. Lesson 40 (Compreensão, olive green `#556b2f`): profession/description matching, profession/workplace matching, vocabulary-set/profession matching, and a job-ad (Embaixada da Alemanha recruitment) reading comprehension with V/F. Lesson 41 (Gramática, burgundy wine `#6e2142`): click-to-select adjective identification exercise (new interactive pattern — clickable `.word` spans, no prior precedent), superlativo absoluto sintético FITB (ótimo/paupérrimo/facílimo/amicíssimo/fidelíssimo/péssimo), pretérito imperfeito conjugation FITB, and a guided job-application writing exercise (word count) reusing the lesson 40 job ad. Registered both in `lessons-data.js`, `sw.js` PRECACHE_URLS, and `explore.html` (`lesson-40` added to the existing `profissoes` topic; new `adjetivos` topic created for `lesson-41`). Added 18 new vocab entries across lessons 40–41 to `vocab-data.json`/`.js` (215 total) and merged one new example sentence into the existing `disponibilidade imediata` entry (lesson 37) instead of duplicating it. Ran `build-data.py` to resync `lessons.json` (39→41 entries) and bump `sw.js` CACHE_VERSION to v19.
- **2026-07-14 (study-before-exercise boxes)** — Added a new reusable, site-wide UI component: `.study-block`/`.study-toggle`/`.study-box` in `shared.css` + `toggleStudy()` in `shared.js` — a collapsible "📖 Estudar antes do exercício" lecture box that sits before an exercise's `.exercise-block`, closed by default, so a learner studies the rule first and then opens the test. Applied it to all 4 exercise sections in both lesson 40 (profession genders, `em`+artigo contractions, vocabulary-by-profession, how to read a job ad) and lesson 41 (what an adjective is, superlativo absoluto sintético — converted from an always-visible `.spotlight`, pretérito imperfeito conjugation table, job-application writing structure). Only applied to lessons 40–41 per user request; not retrofitted to earlier lessons. `sw.js` CACHE_VERSION bumped to v20 (shared.css/shared.js changed, so the whole site's cache needs refreshing, not just the two lesson files).
- **2026-07-14 (real photos + English study boxes)** — User pointed out the source PDF's profession-matching exercise (lesson 40, Section 1) is only solvable by looking at its numbered photo grid — the invented text-clue descriptions authored on 2026-07-14 were largely wrong guesses. Extracted the two essential embedded images from the PDF via PyMuPDF (`doc.extract_image`), saved as `images/lesson-40-fotos-profissoes-1-12.jpg` and `images/lesson-40-fotos-profissoes-13-14.jpg` (first real image assets in the project — a deliberate, narrow exception to the "no image-asset precedent" note from the 2026-07-08 lesson 38–39 entry; only the two photos actually required to solve the exercise were kept, no decorative/logo images). Cross-referenced the student's handwritten answers visible in the original PDF render and **corrected the Section 1 answer key** (was: mostly-wrong invented guesses; now: Foto1=enfermeiro, Foto2=secretária, Foto3=jornalista, Foto4=engenheiro, Foto5=informático, Foto6=dona de casa, Foto7=aluno, Foto8=ator, Foto9=estudante, Foto10=advogada, Foto11=médico, Foto12=professora, Foto13=empregado de mesa, Foto14=cantor). Added `.photo-grid-wrap` CSS (inline in lesson-40, per the quick-exercise-template convention of lesson-specific styles) for the image layout. Also rewrote all 8 study-box lecture texts across lessons 40–41 from Portuguese into simple, plain English ("study it like explaining to a beginner") with English button labels ("📖 Study first (click here)" / "🔼 Close study"), per user request — exercise content itself (the Portuguese being tested) is untouched. Registered both new images in `sw.js` PRECACHE_URLS; bumped `CACHE_VERSION` to v21.
- **2026-07-14 (deeper study-box content)** — User asked the study boxes to "teach a little more". Expanded all 8 English study-box lectures (lessons 40–41) with additional explanation: patterns/rules spelled out step-by-step (not just one example), more vocabulary with translations, tips for recognizing patterns, and the regular formation rule shown alongside the irregular exceptions being tested (e.g. lesson 41's superlativo box now explains the regular "-íssimo" rule before listing the irregular forms actually tested; lesson 41's imperfeito box now explains the "signal words" that hint at this tense). Also confirmed all 18 vocab entries from lessons 40–41 were already present in `vocab-data.json`/`vocab-data.js` (9 each) and are live in `leitner.html`'s spaced-repetition deck since it reads dynamically from `VOCAB_DATA`. `sw.js` CACHE_VERSION bumped to v22 (lesson HTML content changed).
- **2026-07-14 (study boxes fully self-sufficient)** — User asked that each study box explain everything about its exercise so thoroughly that reading it alone is enough to answer every question (not just teach the general rule). Rewrote all 8 study boxes to explicitly walk through every single item in their exercise: lesson 40 Section 1 now describes exactly what's visible in each of the 14 numbered photos (clothing/tools/pose) tied to its correct profession word; Section 2 now lists all 8 job→workplace pairs directly; Section 4 now walks through each of the 3 V/F statements against the ad text with the reasoning for true/false spelled out. Lesson 41 Section 1 now lists the exact adjective(s) to click in each of the 10 practice sentences (a–j); Section 3 now gives the exact conjugated form needed for every verb blank in the exercise (dizer, ir, dar, ouvir, ser, acordar, viver); Section 4 (writing) now includes a full copy-and-adapt model application letter using the Embassy job ad. Section 2 (superlativo) was already fully explicit (all 6 tested words) and needed no further changes. `sw.js` CACHE_VERSION bumped to v23.
- **2026-07-16 (study boxes rolled out to all lessons)** — User asked for the same collapsible study-box pattern (introduced for lessons 40–41) across the entire site. Added 63 study boxes total across all 39 remaining lessons (1–39), reusing the existing `.study-block`/`.study-toggle`/`.study-box` component in `shared.css` and `toggleStudy()` in `shared.js` — no new CSS/JS was needed. Each box is in plain English and explicitly walks through every question/blank/pair in its exercise (not just a generic grammar recap), matching the self-sufficient style established for lessons 40–41; writing/composition exercises without a single correct answer instead got a full copy-and-adapt model answer. For the older "canonical" template (lessons 1–29, which already has always-visible Portuguese `.rule-card` grammar sections followed by one quiz), existing rule-cards were left untouched — one English study box was added directly before each quiz/exercise block. For the lightweight "quick-exercise" template (lessons 30–39, same structure as 40–41), one study box was added before each exercise section. Work was split across 5 parallel background agents by lesson range (1–8, 9–16, 17–24, 25–29, 30–39) to keep each agent's context focused; each batch validated independently with `build-data.py --check` and an HTML parse check before this final consolidated pass. One incidental fix: lesson 14 had a mismatched dialogue answer key, corrected so its new study box matches the exercise. `sw.js` CACHE_VERSION bumped to v24.
- **2026-07-16 (fix missing translation popup on lesson 40 profession words)** — User reported no translation appeared in the select-to-translate popup when clicking "advogado" inside lesson 40's Exercise 2 clue text. Root cause: the popup's word lookup (`nk()` in `shared.js`) only matches the *exact* selected string against `vocab-data.json` `pt` keys — it does not strip articles or gender-slash notation. Lesson 40's Section 1 dropdown options and Section 2 clue text use bare profession words ("advogado", "médico", "professor", "dona de casa", etc.), but only gendered dictionary-style entries like `"o/a advogado/a"` and sentence-level "Vocabulário Útil" translations existed — no exact-match entry for the bare word forms actually appearing in the exercises. Added 19 new standalone vocab entries to `vocab-data.json` for lesson 40 (médico, enfermeiro, ator, engenheiro, aluno, advogado, advogada, empregado de mesa, secretária, informático, professor, professora, estudante, jornalista, cantor, dona de casa, empresário, arquiteto, empregada doméstica) — each with an example sentence, per the standard schema. Re-ran `build-data.py`, which bumped `sw.js` CACHE_VERSION to v25 (now 234 total vocab entries). **Takeaway for future lessons**: when an exercise uses bare/inflected word forms (no article, single gender) rather than the "o/a palavra/a" dictionary form, register the bare form(s) actually rendered on the page as their own `vocab-data.json` entries too — the popup lookup is exact-string-match only, so dictionary-style entries alone won't make in-exercise words clickable-translatable. A similar gap likely exists in other older lessons (not yet audited) — worth checking if reported again.
- **2026-07-16 (site-wide vocab audit — every exercise word now translatable)** — Following the lesson 40 fix above, did a full site-wide audit of all 41 lessons to close this gap everywhere, not just lesson 40. Split the work across 5 parallel background agents by lesson range (1–8, 9–16, 17–24, 25–32, 33–41), each reading every exercise (`<select>` options, clue-text spans, quiz answer choices, fill-in-blank targets, matching items) and proposing new `vocab-data.json` entries for any real content word not already present as an exact-match `pt` key — grammar-filler words (articles, bare prepositions, pronouns, conjunctions) were correctly excluded. To avoid concurrent read-modify-write conflicts on the shared `vocab-data.json`, each agent wrote its proposals to an isolated scratch file instead of editing the real file directly; a final merge pass then combined all 5 scratch files, deduped against the existing 234 entries and across batches (case-insensitive exact `pt` match; 71 cross-batch duplicates removed), and appended the resulting 662 genuinely-new entries to `vocab-data.json`. Ran `build-data.py`, which validated cleanly (no missing translations, no duplicate vocab, lessons in sync) and bumped `sw.js` CACHE_VERSION to v26. **`vocab-data.json` now has 896 total entries** (up from 234), covering the large majority of real content vocabulary used across all exercises site-wide. **Takeaway for future lessons**: per the New Content Procedure, always register the *exact bare word form(s)* actually rendered/selectable in new exercises as their own `vocab-data.json` entries (not just a dictionary-style "o/a palavra/a" form) — this keeps the select-to-translate popup and the Leitner deck (which reads the same `VOCAB_DATA`) working for every new word from day one, instead of needing a retroactive audit.
- **2026-07-16 (vocab audit round 2 — plain-sentence exercise text, body parts)** — User reported "barriga" (lesson 14, health lesson) still had no translation despite the audit above. Root cause: the first audit pass scoped itself to structured exercise widgets (`<select>` options, clue-text spans, quiz choices) but missed a second category — real content words embedded directly in plain example/practice SENTENCES shown as exercise content (`.ex-pt`/`.pt-word` spans, `correction-wrong` example sentences, dialogue lines) — since the select-to-translate popup works on ANY selected page text, not just structured widgets. Fixed lesson 14 immediately (17 body-part/symptom words: barriga, cabeça, pernas, pés, olhos, joelhos, pescoço, estômago, ouvidos, nariz, garganta, dentes, boca, etc.). Then re-ran the same 5-parallel-agent audit pattern across all 41 lessons, this time explicitly scoped to plain-sentence exercise text (not re-covering the already-audited widget text) and with special instructions to check body-part/health vocabulary completeness in every lesson using it. Merged 501 batch proposals, deduped 34 cross-batch duplicates, added 467 genuinely new entries. Ran `build-data.py` — validated cleanly, bumped `sw.js` CACHE_VERSION to v28. **`vocab-data.json` now has 1380 total entries.** **Takeaway for future lessons**: "register every exercise word" (Procedure step 6) means literally every real content word appearing ANYWHERE on the rendered page that a learner could plausibly select — inside dropdowns, clue text, quiz choices, AND inside plain example/practice sentences, dialogue lines, and correction exercises — not just structured interactive widgets, since the popup is a global page-text feature. Also added `check_vocab_coverage.py`, a heuristic single-word coverage scanner (see its docstring) — Procedure step 6b now makes running it against a lesson file a mandatory self-check before considering that lesson done, so future gaps are caught while building instead of via a retroactive audit.
- **2026-07-16 (vocab audit round 3 — UI/instruction text)** — User reported "Clique" (a UI hint word — "💡 Clique em cada linha para ver a tradução") also had no translation. Root cause: rounds 1–2 only covered lesson *content* vocabulary (exercise words, example sentences) — a third category was still missing: recurring UI/instruction text itself (hint lines, `.ex-instructions` exercise directions, button labels like "Verificar"/"Limpar"/"Recomeçar"/"Ver respostas", placeholders). Since the popup is global and doesn't distinguish UI chrome from lesson content, these are selectable too and are real Portuguese words/phrases a learner might want translated. Manually audited hints, button labels, and instruction-div text across all lesson files (not delegated — small bounded scope) and added 42 new entries covering common recurring instruction vocabulary: clique/clicar, verificar, escolha/escolhe/seleciona, resposta/respostas, correta/corretas, frase/frases, preposição/preposições, espaço, preenche, completa/complete, observe, indica/indicam, verdadeiras/falsas, vocabulário, gramática, progresso, palavra/palavras/palavra-chave, pesquisar, tópico, imagem, direção, banco de palavras, and others. Ran `build-data.py` twice (v29 then v30) — validated cleanly each time. **`vocab-data.json` now has 1430 total entries.** **Takeaway for future lessons**: Procedure step 6 now explicitly requires THREE categories — (a) exercise content, (b) plain example/practice sentences, (c) UI/instruction text (hints, instructions, button labels, placeholders) — treat all recurring instruction phrases as vocabulary too, not just lesson-specific content.
- **2026-07-16 (vocab audit round 4 — high-frequency common words)** — User kept finding individual missing words one at a time (e.g. "cada" inside the same hint sentence as "clique"). Ran `check_vocab_coverage.py` in aggregate mode across ALL 41 lesson files at once (not just one lesson) to rank every still-missing single word by site-wide frequency, instead of continuing to fix words one report at a time. The output is dominated by noise (English study-box text, which correctly needs no translation, and proper nouns like Ana/Pedro/Irenka/Tiago/Maria), but a real tail of common Portuguese words was still missing — added 28 more high-frequency entries: cada, linha, ver, lição, índice, poder, haver, bem, vou, sou, estou, verbo, verbos, todos, exemplo, módulo, profissões, passado, dizer, alguém, agora, artigo, simples, lugar, pessoa, normalmente, usar, onde. Ran `build-data.py` repeatedly (v31→v33) — validated cleanly each time. **`vocab-data.json` now has 1458 total entries.** **Honest caveat**: the aggregate scan still shows ~2700 distinct "missing" words site-wide, but the overwhelming majority are English text (study boxes, UI copy already in English — correctly untranslated) or proper nouns (character names, place names) that don't need entries. True 100% completeness of every rare/unique Portuguese word across all 41 lessons was not exhaustively verified word-by-word — if a specific word is still reported missing, add it the same way (check `vocab-data.json`, add entry, run `build-data.py`); for a full deep pass, re-run the aggregate scan above and triage the remaining list.
- **2026-07-16 (vocab audit round 5 — lesson header/subtitle banner text)** — User reported "expressões" (from the lesson-01 header tagline "Vocabulário turístico, futuro próximo e expressões do quotidiano") had no translation — a FOURTH category, distinct from rounds 1–4: the descriptive `<p>` banner line right after `<h1>` inside `.lesson-header-inner` at the top of a lesson. Only 7 of the 41 lessons use this older canonical-template header pattern (lessons 1–6 and 12; lessons 7–11/13+ and the quick-exercise template don't have it). Extracted and audited all 7 subtitle lines, added 32 new entries (adjetivos, administrativo, atrás, calendário, cima, comidas, concordância, contexto, debaixo, dentro, descritivo, difíceis, expressões/expressão, festas, formal, futuro, importantes, lado, linguagem, obrigações, partir, pontos, principais, prática, próximo, quotidiano, significado, símbolos, tradições, transportes, turismo). Ran `build-data.py` — validated cleanly, bumped `sw.js` CACHE_VERSION to v34. **`vocab-data.json` now has 1490 total entries.** Procedure step 6 rewritten as a 4-category bulleted checklist (exercise content / plain sentences / UI-instruction text / header-subtitle text) to make it scannable and to fold in this new category — check all four for every new and existing lesson.
- **2026-07-16 (Lesson 42 — Descrição de Lugares: Passado e Presente)** — Added from CESAE Digital worksheet "Como era esta cidade antigamente?" (`Exercícios_DescriçãoDeLugares_PassadoePresente.pdf`, image-based/scanned — rendered to PNG via PyMuPDF and read visually, since `pypdf` text extraction returned empty). Lightweight quick-exercise template, slate blue-grey `#34495e`. Source worksheet: an interview with Nadia Bentahar (a Moroccan professor who moved to Lisbon in 1998) describing how the city changed — old vs. new photo of Praça do Comércio, a listening-topics exercise (adapted to reading since no audio file was available), a 9-blank word-bank FITB reproducing the full interview text (quase/diferentes/juntas/anos/todo/calor/menos/só/sentados), and a pretérito imperfeito conjugation table (11 verbs × 5 persons) built around the verb forms highlighted in the interview text — the worksheet's own partially-pre-filled cells (viajar row, part of the fazer row) were kept read-only as worked examples, and the `haver` row's inapplicable person columns (eu/tu/vocês-eles-elas) rendered as blocked "—" cells since `haver` (existential "there was/were") is invariant and only exists in the impersonal 3rd-person form. Registered in `lessons-data.js`, `sw.js` PRECACHE_URLS (CACHE_VERSION → v37), and `explore.html` (folded into the existing `passado-presente` topic alongside lesson 26, since both cover the same grammar point). Added 70 new vocab entries (word-bank targets, highlighted verb forms as both bare infinitives and every conjugated form appearing as visible text, topic-chip phrases with articles, key interview vocabulary) and merged one sentence into the existing `antigamente` entry — `vocab-data.json` now has 1575 total entries. Lesson 41's dangling `nav-next` fixed to point to lesson 42. **Note**: the PDF was initially reported as inaccessible (no attachment path saved in two prior messages); the user supplied the real file path (`.../A2/session8-jul15/...pdf`) on request, which resolved it — always verify a PDF is actually readable from disk before answering from an attachment reference alone.
- **2026-07-17 (Lesson 43 — Descrição de Pessoas: Passado e Presente)** — Added from CESAE Digital worksheet "Como eras quando tinhas 17 anos?" (`Exercício_Descriçãode Pessoas_PassadoePresente.pdf`, delivered as a native document attachment this time, not a scanned/image-only PDF requiring PyMuPDF rendering). Lightweight quick-exercise template, raspberry `#a3145c`. Source worksheet: Verónica looking at an old photo of her friend Carla among 3 similar illustrations, a 6-item imperfeito-vs-presente FITB about teenage Carla (glasses, hair, boots, parents' approval, stubbornness), a personalized writing exercise, and a reading-cloze about Gábor's childhood summers in a Hungarian village. **Adaptation**: Exercise H is a listening exercise (references an unavailable `67 Faixa 67.mp3` audio file) asking which of 3 illustrated photos matches a spoken description — with no audio and no answer key, rendered the embedded illustrations via PyMuPDF to inspect them directly: all three show glasses + long black hair, but only photo 3 wears green sneakers instead of boots, so it's the one photo that can be ruled out using the Exercise 2 clues ("ia para a escola de botas"); photos 1–2 remain indistinguishable without the audio. Reframed Exercise 1 as an elimination-reasoning exercise (click the photo that can be ruled out, not "guess the one correct photo") rather than force a guess — this is more honest than picking arbitrarily between 1 and 2. Extracted the 3-illustration image as `images/lesson-43-fotos-carla.jpg` (a narrow image-asset exception, same precedent as lesson 40's profession photos, since the visual distinction is essential to solving the exercise); registered it in `sw.js` PRECACHE_URLS. The Gábor countryside/wheat-field photo backdrop was NOT extracted as an asset since it's purely decorative and not needed to solve that exercise. Exercise 3 (personalized writing, "Faça frases sobre si") was implemented as free-writing `<textarea>` fields with example placeholders (no auto-check), following the same pattern used in lessons 39/41 for open-ended writing. Registered in `lessons-data.js`, `sw.js` PRECACHE_URLS (CACHE_VERSION → v40), and `explore.html` (folded into the existing `passado-presente` topic alongside lessons 26 and 42). Added 30 new vocab entries (glasses/hair/boots/village/forest vocabulary, both FITB target word forms, and the elimination-exercise's photo labels) and merged 7 new example sentences into existing entries (usa, tinha, havia, estava, gostam, era, pintar) instead of duplicating them — `vocab-data.json` now has 1605 total entries. Lesson 42's dangling `nav-next` fixed to point to lesson 43.
- **2026-07-17 (Lesson 43 — study boxes for every exercise)** — User asked for study boxes to be added anywhere missing and for all of them to be richer/more attractive/easier to understand. Lesson 43 originally shipped with only 1 of 4 exercises having a study box (Exercise 1). Added self-sufficient `📖 Study first` boxes to Exercises 2–4 (previously missing) and enriched all 4 with bulleted `<ul>` breakdowns instead of dense paragraphs, plus a closing 💡 tip line each: Exercise 1 now lists each visual clue (glasses/hair/boots) against the 3 photos explicitly; Exercise 2 walks through all 6 answers with the verb/reasoning for each blank (including why "pintava" rather than "tinha" for the hair-color blank); Exercise 3 gives one full example sentence per word-bank verb (all 12) so a learner can copy-and-adapt instead of starting from a blank page; Exercise 4 walks through all 7 Gábor-text blanks in context and explains the regular (-ar/-er/-ir) vs. irregular (ser/ter) imperfeito split. No new CSS/JS needed — reused the existing `.study-block`/`.study-toggle`/`.study-box`/`.spotlight` components with inline `<ul>` styling for the bullet lists. `sw.js` CACHE_VERSION bumped to v41 (lesson HTML content changed, no vocab/lessons-data edits this round).
- **2026-07-17 (content portability — lesson-content JSON, MANDATORY going forward)** — User raised a real concern: the site's lesson *content* (texts, exercises, answers) is hardcoded directly into HTML, making it unusable if the project ever migrates to a native mobile app. Designed and shipped a JSON content schema (`type: intro/vocab-list/exercise`, exercise `kind: photo-choice/fitb-lines/fitb-cloze/free-write`, segment-based text-with-blanks representation — see new "Content Portability" section for the full spec) and a new shared renderer, `lesson-render.js`, that turns that JSON into the exact same DOM `shared.js`'s `checkFITB()`/`showAnswers()`/`clearAnswers()`/`toggleTrans()`/`toggleAll()`/`toggleStudy()` already expect (verified with a headless jsdom smoke test simulating fill-in-blank checking, photo-choice selection, and clear/show-answers — all matched the original hardcoded page's behavior exactly, e.g. "🎉 Perfeito! 10/10 correto!"). Migrated **lesson 43** end-to-end as the reference implementation: extracted its content into `lesson-43-descricao-pessoas-passado.json`, extended `build-data.py` to auto-discover any `lesson-*.json` file, validate it (missing answers/kind), and regenerate a companion `lesson-43-descricao-pessoas-passado.js` (`var LESSON_DATA = {...}`, same `.json`-source→`.js`-generated pattern as `vocab-data`/`lessons-data`), and rewrote the lesson's HTML to load `lesson-render.js` + call `renderLesson(LESSON_DATA, 'lesson-content')` instead of hardcoding its 4 exercises + vocab list. Registered `lesson-render.js` and lesson 43's new `.json`/`.js` files in `sw.js` PRECACHE_URLS. Updated the Mobile App Roadmap's M6 row (was "Pending", now "In progress — schema defined, lesson 43 migrated"). **New mandatory rule**: every lesson created from now on MUST author its content as `lesson-XX-*.json` first (see "New Content Procedure" step 3) — lessons 1–42 stay hardoded HTML and are migrated only opportunistically when substantially edited anyway, not as a speculative mass migration. `sw.js` CACHE_VERSION bumped to v42.
- **2026-09-07 (bottom app-tab-bar — mobile app feel, MANDATORY going forward)** — User asked for the site to feel more like an installed mobile app. Added a fixed bottom tab bar (`.bottom-nav`, 4 tabs: 🏠 Início / 🃏 Leitner / 🔍 Explorar / ⚙️ Definições, active-tab highlighting via matching the current filename) to all 4 app-hub pages (`index.html`, `leitner.html`, `explore.html`, `settings.html`). Since these 4 pages are a separate, self-contained design system that does NOT link `shared.css`/`shared.js` (each has its own inline `:root` tokens), the `.bottom-nav` CSS was added both to `shared.css` (§16b, for future lesson-page reuse) AND copied into each hub page's own inline `<style>` block (they share the same token names, so the same CSS works verbatim in all 4); `markActiveBottomNav()` added to `shared.js` for future reuse, with an equivalent small inline script duplicated in each hub page today since they don't load `shared.js`. Hidden above 900px width — a bottom tab bar isn't a desktop pattern. Also added `viewport-fit=cover` to every page's viewport meta tag (all 47 HTML files) so `env(safe-area-inset-bottom, 0px)` correctly reserves space above the iPhone home-indicator area. Verified with headless jsdom runs against all 4 real hub-page files: nav renders with 4 items and the correct tab highlights `active` on each page, zero script errors. New mandatory rule documented in AGENT.md ("Mobile App Feel — Bottom Tab Bar"): any new hub-style page must carry the same bottom nav; lesson pages (`lesson-XX-*.html`) are NOT retrofitted yet (their `.lesson-nav-bar` prev/next stays as-is — a persistent fixed bar would compete with dense exercise UI) — revisit if wanted there too. No `sw.js` CACHE_VERSION bump needed for this pass alone since no new files were added, but bump it on the next content change per usual practice.

- **2026-09-07 (scroll-to-top button + install-app banner — mobile app feel, MANDATORY going forward)** — Continuing the mobile-app-feel push: added (1) a floating scroll-to-top button (`.scroll-top-btn`, appears after ~400px scroll, smooth-scrolls to top on tap) and (2) a dismissible "Add to Home Screen" install banner (`.install-banner`, listens for `beforeinstallprompt` on Android/desktop Chrome/Edge, shows a one-time text hint on iOS Safari since it has no such event, remembers dismissal for 14 days via `localStorage['fb_install_dismissed_at']`, suppressed entirely when already running standalone). **Both are created entirely by JS — no HTML markup was added to any of the 47 pages.** `initScrollTopBtn()` and `initInstallBanner()` live in `shared.js` (auto-run for all lesson pages); the identical logic is duplicated into each of the 4 hub pages' inline `<script>` blocks since they don't load `shared.js` (same established duplication pattern as the bottom-nav script). CSS (`.scroll-top-btn`, `.install-banner`) added to `shared.css` §16c/§16d and duplicated into each hub page's inline `<style>`. Verified with headless jsdom: button visibility toggles correctly on scroll; full install-banner flow (event fires → banner shows → tap "Instalar" → `prompt()` called → dismissal persisted → banner removed) confirmed end-to-end via an isolated unit-test harness. `sw.js` CACHE_VERSION bumped v42→v43 (no new files added, but `shared.js`/`shared.css`/4 hub pages changed and need refreshing for existing installs). New mandatory rule documented in AGENT.md: any future shared-UI change to these two features must be mirrored into all 4 hub pages' inline blocks.

---

*Maintained by Claude (Anthropic) · Fala Bem 🇵🇹*
