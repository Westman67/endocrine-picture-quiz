# Endocrine Picture Quiz — Comprehensive Antigravity Handoff

**Last updated:** 2026-11-29  
**Repository root:** `/Users/chriselwell/Desktop/Picture Quiz/Endocrine/Endo Quiz App`  
**Git remote:** `https://github.com/Westman67/endocrine-picture-quiz.git` (`main`, synced with `origin/main`)  
**Live GitHub Pages URL:** `https://westman67.github.io/endocrine-picture-quiz/`

---

## 1. Executive Summary & Current State

The **Endocrine Picture Quiz** is a local-first, zero-dependency vanilla JS/HTML/CSS browser application with a GitHub Pages production build (`dist/`). It uses a **single shared application engine** (`app.js`, `engine.js`, `bank-config.js`) serving **four isolated study sections** plus **Combined Practice** with a top-level **`Quiz 1` | `Quiz 2` | `All`** exam scope switcher and isolated `localStorage` progress and preference keys.

All lectures through **E9**, all **30** `26-27 Endocrine Quiz 1 (Examplify)` questions (`collection: "Q1"`, including a clean vector-rendered Q10 dose-response graph), **E16 (Calcium, CaSR, Albumin Correction & FHH)**, all **12 Scholar Rx Bricks (`EX.1–EX.12`)**, and **36 integrated Notebook-style cross-lecture comparison & synthesis questions** (bridging `E1–E9` and `E16`) live directly inside Physiology, Pathology, and Pharmacology (the standalone `Notebook` tab has been removed and `?bank=notebook` redirects cleanly to `Combined`). All 279 items are visually verified, quality-audited (`0 hard errors | 0 review leads`, `0` content lint warnings), tested (`11/11` passing), built (`dist/`), and pushed to `main`. `Clinical Cases` is kept as a clean ready stub for upcoming dedicated case sessions.

| Section | URL Param | Data Directory | Lectures & EX RxBricks | Total | Core + Q1 | EX | 3rd Party | Visual / Table / Text |
| :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Physiology** | `?bank=physiology` (default) | `data/physiology/` *(mirrored in root `data/`)* | E1–E4, E7–E9, Q1, E16 + EX.1–5, EX.7, EX.11 | **200** | 149 | 49 | 2 | 86 img / 2 table / 112 text |
| **Pathology** | `?bank=pathology` | `data/pathology/` | E5, Q1 + EX.4–6, EX.8–9, EX.12 | **52** | 31 | 18 | 3 | 30 img / 0 table / 22 text |
| **Pharmacology** | `?bank=pharmacology` | `data/pharmacology/` | E6, Q1 + EX.4, EX.5, EX.10 | **27** | 20 | 7 | 0 | 4 img / 0 table / 23 text |
| **Clinical Cases** | `?bank=clinical-cases` | `data/clinical-cases/` | Ready stub (E9 moved to Physiology) | **0** | 0 | 0 | 0 | 0 img / 0 table / 0 text |
| **Combined** | `?bank=combined` | Loads all 4 sections | **E1–E9, Q1, E16 + EX.1–EX.12** | **279** | 200 | 74 | 5 | 120 img / 2 table / 157 text |

- **Retired questions:** `1` in `data/physiology/` (duplicate E1 item) and `22` in `data/clinical-cases/` (moved/deduplicated E9 IDs preserved in `retired_questions` so existing learner `localStorage` imports never break).
- **Exam Scope Switcher (Endocrine module only):** Top-level **`Quiz 1` | `Quiz 2` | `All`** bar (`#exam-scope-bar`, persisted in `endocrine-exam-scope-v1` and `?exam=quiz1|quiz2|all`, defaulting to `quiz1`). Every question carries an explicit `exam_block: "quiz1" | "quiz2"` tag:
  - **Quiz 1 (`quiz1`):** `E1–E9` + `EX.1–EX.5` + `Q1` (`237` items: Physiology `175`, Pathology `39`, Pharmacology `23`, Clinical Cases `0` — includes `30` integrated `E1–E9` cross-lecture synthesis items and all `30` `26-27 Endocrine Quiz 1` questions selectable via the `Q1` / `Group Quiz 1 only` filter).
  - **Quiz 2 (`quiz2`):** `E10+` + `EX.6–EX.12` (`42` items: `19` E16 [including 6 cross-lecture items + side-by-side ECG comparison] + `6` EX.7/11 = Physiology `25`, Pathology `13`, Pharmacology `4`; all newly added `E10+` lectures and Clinical Cases MUST carry `"exam_block": "quiz2"` until the user says otherwise).
  - **All (`all`):** Cumulative `Quiz 1 + Quiz 2` (`279` total).
- **E0 Scholar Rx Bricks Scope Policy:** Per `E0 - Scholar Rx Bricks Scope`, **all Brick practice questions are quizzed** (all `43/43` `EX.1–EX.5` Brick practice questions for Quiz 1 are retained active), **supplementary boxes inside Bricks are NOT quizzed**, and **cell signaling & thyroid cancer details are NOT quizzed beyond their Brick practice-question basics**. When ingesting `E10+`, extract all Brick practice questions for `EX.6–EX.11` (tagged `exam_block: "quiz2"`) while strictly excluding Brick supplementary boxes.
- **Content categories (strictly 3 canonical buckets across all sections):**
  - `Physiology`: `Imaging` (15), `Diagrams/Graphs/Tables` (64), `Questions` (60)
  - `Pathology`: `Imaging` (19), `Diagrams/Graphs/Tables` (11), `Questions` (14)
  - `Pharmacology`: `Imaging` (1), `Diagrams/Graphs/Tables` (3), `Questions` (13)
  - `Clinical Cases`: ready stub (0)

---

## 2. Local Directory Map & Read-Only Rules

Treat all upstream study/image directories as **strictly read-only**. Only write inside `/Users/chriselwell/Desktop/Picture Quiz/Endocrine/Endo Quiz App` (or `/tmp` for scratch rendering).

| Purpose | Absolute macOS Path | Access Policy |
| :--- | :--- | :--- |
| **Quiz App Repo (Writable)** | `/Users/chriselwell/Desktop/Picture Quiz/Endocrine/Endo Quiz App` | Read/Write |
| **Extracted Lecture Images & 3rd-Party Visuals** | `/Users/chriselwell/Desktop/Picture Quiz/Endocrine` (`E1`–`E9`, `BB Endocrinology 1P 2026`, `Bootcamp Endocrinology`, `First Aid 2023 Endocrinology`) | **Read-only** |
| **Obsidian Endocrine Vault (Reconciled Detailed Notes)** | `/Users/chriselwell/Desktop/Systems Vault/Systems Vault/Endo/Lecture` (`E0`–`E9 ... - Detailed Notes.md`, `Lecture Index.md`) | **Read-only** |
| **Endo Lectures (RLS PDFs & Transcripts)** | `/Users/chriselwell/Desktop/Endo/Lectures` | **Read-only** |
| **Desktop Download (Newly downloaded RLS/Tran PDFs)** | `/Users/chriselwell/Desktop/Desktop Download` | **Read-only** |

**Why check the Obsidian Detailed Notes first:** Each `E<N> ... - Detailed Notes.md` file reconciles the lecture RLS PDF, transcript (`Tran`), and slide annotations, and contains explicit **`Emphasized Exam Content`**, **`Not Required`**, and **`Source Conflicts`** sections. Always read the full Detailed Notes file before writing a single question for a new lecture.

---

## 3. Application Architecture & File Map

```text
Endo Quiz App/
├── index.html                  # Single-page shell (top nav, view nav, main #app, toast, footer)
├── styles.css                  # Light/dark responsive UI styles, mobile breakpoints, scroll-fade tabs, image controls
├── app.js                      # UI views: home(), combinedHome(), caseHome(), notebookHome(), quiz(), results(), progress(), review()
├── engine.js                   # Pure quiz logic: filtering, source-group rotation, contiguous case sessions, scoring, Keanne Button, import/export
├── bank-config.js              # Section definitions (Physiology, Pathology, Pharmacology, Clinical Cases, Combined, Notebook) & isolated storage keys
├── notebook.js                 # Built-in Notebook deck normalizer/flattener (loads data/notebook/decks.json)
├── progress-migration.js       # Legacy single-bank & supplementary localStorage progress migration
├── sw.js / manifest.webmanifest# PWA offline caching
├── Start Quiz.command          # Double-click macOS launcher (serves locally via scripts/serve.py)
├── package.json                # npm scripts (test, validate, prebuild, build, start, audit, test:ui)
├── assets/
│   ├── originals/              # Lossless source teaching PNGs (<sha16>.png) — NEVER degraded, NEVER copied raw to dist/
│   ├── display/                # Quiz-safe masked/cropped WebPs (<slug>-<sha16>.webp, max 1400px, q=88, ≤ 1 MiB)
│   └── zoom/                   # High-res quiz-safe WebPs (<slug>-<sha16>.webp, max 2000px, q=90, ≤ 1 MiB)
├── data/
│   ├── question-bank.json      # Legacy root mirror of data/physiology/question-bank.json (MUST stay in sync!)
│   ├── source-manifest.json    # Legacy root mirror of data/physiology/source-manifest.json (MUST stay in sync!)
│   ├── coverage.json           # Legacy root mirror of data/physiology/coverage.json (MUST stay in sync!)
│   ├── physiology/             # E1–E4, E7–E9 + EX.1–5, EX.7, EX.11 (139 Qs)
│   ├── pathology/              # E5 + EX.4–6, EX.8–9, EX.12 (44 Qs)
│   ├── pharmacology/           # E6 + EX.4, EX.5, EX.10 (17 Qs)
│   ├── clinical-cases/         # Ready stub (0 Qs; E9 moved into Physiology)
│   └── notebook/               # Built-in agent-generated cross-lecture decks (decks.json, 30 Qs)
├── scripts/
│   ├── build.mjs               # Builds dist/ with content-hashed cache-busting, verifies asset paths ([a-z0-9]+)
│   ├── validate_bank.py        # Fail-closed schema, lineage, manifest, asset, and published dist/ validator
│   ├── audit_question_quality.py # Strict question/option/rationale/citation quality auditor (--strict)
│   ├── serve.py                # Local HTTP server with explicit .webp MIME type registration
│   └── smoke.mjs               # UI smoke test runner
├── tests/
│   └── endo-quiz.test.mjs      # 12 Node unit tests (bank integrity, E1–E9 + EX.1–12 & 43/43 EX.1–5 RQ coverage, option-length parity, Keanne Button, Learn/Exam timing, rotation, 3-bucket categories, contiguous Combined Practice cases, Notebook decks.json integrity, Quiz 1/Quiz 2 exam_block scoping)
├── reports/
│   └── preflight-audit.md      # Human-readable audit ledger updated after each lecture batch
└── dist/                       # Production build output (generated by `npm run build`)
```

**Critical Mirror Invariant:** Whenever you modify `data/physiology/{question-bank,source-manifest,coverage}.json`, you must mirror the exact same changes to the legacy root `data/{question-bank,source-manifest,coverage}.json` files. `validate_bank.py --all` validates both.

---

## 4. Non-Negotiable Content, Schema & Quality Invariants

### 4.1 Medical Grounding & Scope

- Never fabricate clinical, pathologic, radiographic, or pharmacologic facts not explicitly stated in the lecture RLS/transcript/Obsidian Detailed Notes or directly visible in the image.
- **Dr. Powers pharmacology drug coverage invariant:** For every pharmacology lecture given by Dr. C. Andrew Powers (`E6`, `E15`, `E19`, and upcoming Diabetes lectures), ensure **every covered drug** in the RLS gets a dedicated question covering its mechanism, clinical indication, pharmacokinetics/dosing, or key toxicity.
- Strictly honor `Not Required` exclusions in each lecture's Obsidian note (for example: E6 omits ACTH gelatin vial cost, recombinant vs. urinary gonadotropin origin, and granular IVF day-by-day protocols; E9 omits the endocrine disease grid, hyperphosphatemic rickets/raised FGF23, random GH/low GH during hypoglycemia, Carney complex, T₃ for depression/cardiac surgery, and MC4R/setmelanotide).
- 3rd-party visuals (`source_origin: "third_party"`): Only include 3rd-party images (Bootcamp, B&B, First Aid) that strictly match in-scope lecture topics, and always label them `source_origin: "third_party"`.

### 4.2 Schema v2 & Categories

- **Canonical `category` (3 buckets ONLY — never add new categories):**
  - `"Imaging"` — all histology, pathology, IHC, radiology, ultrasound, gross/clinical photos
  - `"Diagrams/Graphs/Tables"` — all schematic diagrams, pathways, graphs, curves, and tables
  - `"Questions"` — text-only conceptual, calculation, and clinical vignette questions (`visual_kind: "text"`)
- **Valid `format_type` enum:** `"vignette"`, `"except"`, `"two_statement"`, `"incorrect_statement"`, `"matching"`, `"comparison"` (do NOT invent values like `"interpretation"` — `tests/endo-quiz.test.mjs` enforces this enum). **Default house style:** positive single-best-answer NBME stems (`vignette`, `comparison`, `matching`, sparing `except`), crisp single-focus options (avoid stuffing 3–4 semicolon-separated sub-questions into one option), `0` `incorrect_statement` stems by default, and `two_statement` kept strictly opt-in only.
- **Valid `reasoning_order`:** integer `1`, `2`, or `3` (target mostly `2` and `3`).
- **Valid `study_skill`:** `"morphology"`, `"interpretation"`, `"stain"`, `"mechanism"`, `"management"`.
- **Valid `visual_kind`:** `"image"`, `"table"`, `"text"`.
- **Exact citations:** Every question must have `citations: [{ "document": "<Exact RLS PDF filename>", "page": <int> }]`.
- **Non-redundant 4-part answer keys:**
  - `explanation`: Structured `Step 1. ... Step 2. ...` mechanistic teaching explanation.
  - `choice_rationales`: Array of 4 index-aligned, non-empty (`>20` chars) strings; `choice_rationales[correct_index]` must not duplicate `explanation`, and every distractor rationale must name a specific absent or conflicting feature.
  - `visual_clues`: Required for all `visual_kind: "image"` items; concise, capitalized, non-duplicate with `explanation`.
  - `condition_name` & `condition_overview`: Included on all items for high-yield reinforcement.

### 4.3 Clinical Cases Contract (`data/clinical-cases/`)

- Every entry in `cases[]` (`{ case_id, lecture, title, question_ids }`) must contain at least 2 `question_ids` (`validate_bank.py` enforces `>= 2`).
- Every question belonging to a case must include `case_id`, `scenario`, `lead_in`, and `stem` (set `stem = lead_in`).
- Keep questions for the same `case_id` contiguous in `question-bank.json` in the exact order listed in `cases[].question_ids`.
- **Immediate non-spoiler Learn-mode feedback:** In Learn mode (both dedicated Clinical Cases and Combined Practice), reveal `explanation` and `choice_rationales` immediately after locking each case question (`reveal = canReveal(s, it)`), and write every case item's `explanation`, `choice_rationales`, `condition_overview`, and `visual_clues` so they explain each choice thoroughly without giving away later questions in the same case or session.

### 4.4 Option-Length Parity & Typography

Enforced in `tests/endo-quiz.test.mjs` and `scripts/audit_question_quality.py --strict`:

- **Correct-is-longest:** `≤ 45%` per section (target `≤ 35%`; currently Physiology 29.2%, Pathology 24.4%, Pharmacology 23.5%).
- **Length-flagged** (`correct >= 1.2 × max_other` AND `correct - max_other >= 10` chars): `≤ 3%` per section (currently `0.0%` across all 200 core/EX questions and all 30 built-in NotebookLM questions).
- **Answer-position balance:** Distribute `correct_index` evenly across `0, 1, 2, 3`.
- **Zero absolute giveaway words** in options (`always`, `never`, `exclusively`, `all of the above`, `none of the above`).
- **Scientific Unicode:** Use `Ca²⁺`, `PO₄³⁻`, `T₃`, `T₄`, `V₁`, `V₂`, `V₃`, `D₂`, `H⁺`, `Na⁺`, `K⁺`, `≥`, `≤`, `×`, `→`, `μg/dL` (avoid plain ASCII `Ca2+`, `T4`, `PO4`).

### 4.5 Examplify Single-Lead-In Writer Style Profile (Codified Globally in `build-medical-picture-quiz` + Endocrine Calibration)

Codified in the global `build-medical-picture-quiz` skill (`SKILL.md` + `references/question-authoring-protocol.md`, mirrored across `~/.agents/skills`, `~/.codex/skills`, and `~/.claude/skills`) and calibrated from the user's real **26-27 Endocrine Quiz 1 (Examplify)** recording (same faculty writers as the block exam; aim for **higher 2nd/3rd-order exam difficulty** while matching their exact phrasing and structure):

- **Single-lead-in, single-clause questions (avoid double-barreled `"X and Y?"` stems):** Rather than asking *"What is the diagnosis AND what is the treatment?"* with semicolon-paired options (`Diagnosis; treatment`), put the reasoning steps in the clinical/mechanistic chain and ask **one razor-sharp lead-in** (e.g., `"Which of the following is the first-line treatment for this patient?"`, `"Which of the following best describes the synthesis and storage of the hormone responsible?"`, `"Which of the following factors is primarily responsible for decreasing GH release?"`).
- **Ultra-scannable options (target 1–12 words or 1 short clause; no semicolon stacking):** Match their Examplify option rhythm — concise drug names (`Cabergoline`, `Octreotide`, `Desmopressin`), single hormones/mediators (`IGF-1`, `Oxytocin`, `Heat shock proteins (HSPs)`), single pathways (`Negative feedback from T₃/T₄ to pituitary`), or 1 clean comparative sentence (`Hormone D is the least potent because it requires the highest concentration to achieve 50% of maximal response`). Reserve paired labels strictly for `Panel A / Panel B` visual comparisons.
- **Three core stem archetypes:**
  1. **Concise clinical vignette** (age/sex + 2–4 classic clues + 1–2 focal labs/imaging measurements, e.g., `Prolactin 220 ng/mL`, `TSH normal`, `0.5 cm sellar mass`) → asks for one target (first-line drug, mechanism, hormone, or next management step).
  2. **Research / pharmacology framing** (`"A researcher is studying..."`, `"A pharmaceutical company is developing a new drug targeting..."`) → tests exact molecular steps, chaperones, receptor kinetics, or synthesis/storage rules.
  3. **Clean graph/visual attachment** (neutral `A, B, C, D` curves or clinical images) → asks which single-clause statement is most accurate.
- **Exam-difficulty calibration:** Keep the Examplify stem/option cleanliness while pitching reasoning at **exam-grade 2nd/3rd-order** (requiring a 2-step deduction — e.g., recognize FHH from vignette + low urine Ca²⁺ → pick `"Reassurance without surgery"` rather than naming FHH in the options). Note also that Endocrine writers still occasionally test classic staining (`acidophil` GH/PRL vs. `basophil` ACTH/LH) and embryologic exclusions (`"Which is NOT derived from endoderm?"` → anterior pituitary) alongside functional names.

---

## 5. Image Processing & Quiz-Safe Masking Pipeline

### Local Toolchain Note (macOS Apple Silicon)

- Homebrew binaries live in `/opt/homebrew/bin` (`export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"`): `node`, `npm`, `cwebp`, `webpinfo`, `python3` (3.12).
- `pymupdf` (`import pymupdf`) is installed; `PIL/Pillow` is NOT installed in `/opt/homebrew/bin/python3`. Use `pymupdf` (blank page of exact pixel size → `insert_image` → `draw_rect` + `insert_text` → `get_pixmap` → `cwebp`) for crisp, zero-dependency masking and cropping.

### Two-Tier Asset Rules

1. **Teaching original:** Copy untouched source PNG to `assets/originals/<sha16>.png` (where `<sha16>` is the first 16 hex chars of the file's SHA-256).
2. **Quiz-safe display & zoom WebPs:**
   - Mask only answer-revealing labels using clean opaque boxes (`#eff6ff` fill, `#1e40af` border, bold label like `Signal X`, `Cell A`, `Curve B`). Never obscure axes, units, legends, arrows, anatomy, or diagnostic pixels.
   - Never upscale low-resolution originals (if source `< 1400 px`, render at `1.0x`).
   - Save display tier (max 1400px, `cwebp -q 88`) to `assets/display/<slug>-<sha16>.webp` and zoom tier (max 2000px, `cwebp -q 90`) to `assets/zoom/<slug>-<sha16>.webp`.
   - Every WebP must be `< 1 MiB` and match regex `^assets/(display|originals|zoom)/[a-z0-9]+(?:-[a-z0-9-]+)?\.(png|webp)$`.
3. **Mandatory visual verification:** Open and visually inspect every masked display WebP at full clarity before shipping to confirm zero answer leakage, zero stray characters/parentheses peeking past mask edges, and intact pointer lines.

---

## 6. Playbook: Adding Future Lectures (E10+)

1. **Source Audit:**
   - Check `/Users/chriselwell/Desktop/Systems Vault/Systems Vault/Endo/Lecture/E<N> ... - Detailed Notes.md` (read in full: note topic, section routing, `Emphasized Exam Content`, `Not Required`, and `Source Conflicts`).
   - Check `/Users/chriselwell/Desktop/Picture Quiz/Endocrine/E<N>/` (`_extraction_index.csv` + extracted PNGs) and `/Users/chriselwell/Desktop/Endo/Lectures/` or `Desktop Download` for the RLS PDF page numbers and `pdf_sha256`.
   - Route to the matching section: `physiology`, `pathology`, `pharmacology`, or `clinical-cases`.
2. **Visual Asset Generation:**
   - Visually inspect candidate source PNGs, design leak-free masks, generate lossless PNG + display/zoom WebP tiers via `pymupdf` + `cwebp`, and visually inspect every masked WebP.
3. **Question Authoring & Integration:**
   - Author ~10 high-yield schema-v2 questions per core lecture (or 2+ questions per case for Clinical Cases), ensuring balanced `correct_index`, zero length-flagged options, exact RLS page citations, and non-redundant rationales.
   - Update `data/<section>/{source-manifest,question-bank,coverage}.json` (and mirror to root `data/` if `physiology`).
   - Update `bank-config.js` section descriptions and `tests/endo-quiz.test.mjs` (`E1–E<N>` assertion + section count floors).
   - If adding E10+ to Combined Practice, update the `Core E1–E9 only` button label in `app.js` to `Core E1–E<N> only` (its filter logic `!id.startsWith('EX.')` is already dynamic!).
4. **Verify, Build & Ship:**
   - Run the full verification suite below, update `reports/preflight-audit.md`, commit to `main`, and push (`git push origin main`).

---

## 7. Verification, Build & Local Dev Commands

Run all commands from `/Users/chriselwell/Desktop/Picture Quiz/Endocrine/Endo Quiz App` with Homebrew on `PATH`:

```bash
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

# 1. Unit tests (11 tests) + manifest/bank validation + production build (dist/)
npm run build

# 2. Validate published dist/ (verifies every image resolves, no raw originals, no files > 1 MiB)
python3 scripts/validate_bank.py --all --data dist/data --published

# 3. Strict question quality audit across all 4 sections (must return 0 hard errors | 0 review leads; supports --data data or --data data/<section>)
python3 scripts/audit_question_quality.py --data data --strict

# 4. Serve locally for interactive browser testing (registers .webp MIME type cleanly)
npm start

# 5. Optional UI smoke test
npm run test:ui

# 6. Push to GitHub Pages
git push origin main
```

---

## 8. UI Features Implemented & Suggested Next Tasks for Antigravity

### Already Built & Verified

- **Top navigation:** 6-tab switcher with live question count badges (`Physiology 139`, `Pathology 44`, `Pharmacology 17`, `Clinical Cases`, `Combined 200`, `Notebook 30`), single-row fit at `1280px` with zero overflow, horizontal scroll-fade edge hints (`@property` scroll-driven mask + `IntersectionObserver` fallback), automatic active-tab `scrollIntoView` on mobile, and light/dark theme toggle.
- **Single-section home (`app.js`):** Separate Lectures grid (`E1–E4, E7–E9` in Physiology) and collapsible EX RxBricks dropdown (`<details id="ex-lectures">`) with short topic labels and `Select all EX` / `Clear EX` buttons; 3-box multi-select Content type filter (`Imaging`, `Diagrams/Graphs/Tables`, `Questions`).
- **Combined Practice (`combinedHome`):** Multi-section checkboxes, per-section filter overrides, 3-box Content type filter, `Select all` / `Core E1–E9 only` / `EX RxBricks only` / `Clear` lecture buttons, and guaranteed contiguous multi-question clinical case blocks (never split across filters, mixed pools, or session caps).
- **Clinical Cases (`caseHome`):** Clean ready stub with Learn/Exam mode toggle and **"Practice all cases"** support ready for upcoming case sets (`HT-Pituitary_Cases_for_Small_groups_2026.docx`, etc.).
- **Notebook Review Decks (`?bank=notebook`, `data/notebook/decks.json`):** Streamlined built-in deck tab (isolated from `STUDY_SECTIONS` and Combined Practice) loading directly from `data/notebook/decks.json` (2 built-in `EE1–EE9` cross-lecture decks = `30` questions) with summary stats, **Practice All (Learn / Exam)**, **Review Missed**, **Resume saved session**, per-deck **Learn / Exam** controls, and automatic `section-counts.json` badge updates.
- **Adding a New Notebook Deck (Agent Playbook):** To add any new synthesis or lecture deck without touching app code, append a deck entry `{ id, title, collection, description, created_at, questions: [...] }` to `data/notebook/decks.json` (each question follows schema v2 with 4 balanced options, `correct_index`, stepwise `explanation`, 4 `choice_rationales`, `study_skill`, `format_type`), run `npm run build` (which automatically tests integrity + option-length parity via `tests/endo-quiz.test.mjs`, copies `decks.json` into `dist/data/notebook/`, and refreshes `section-counts.json`), then commit & push.
- **Quiz view:** Zero scroll jump on Submit/Keanne (click-time `scrollY` lock + `overflow-anchor: none`), fit-to-frame zoom default, opt-in zoom/pan/tone/fullscreen, dynamic "Compare with teaching visual" toggle, `1–4` / `Enter` / `←→` / `M` / `F` / `Z` shortcuts, right-click or `Shift+1–4` choice strikeout, locked scoring + Keanne Button override, and guarded `coverageMarkup()`.

### High-Value Next Tasks Well-Suited to Antigravity

1. **Ingest Quiz 2 / Weeks 3–4 content when ready:** Add `E10` (Thyroid Physiology) and subsequent lectures, `HT-Pituitary_Cases_for_Small_groups_2026.docx` into the `Clinical Cases` tab, and `EX.6–EX.11` Brick practice questions per `E0` scope using the Section 6 playbook above.
2. **Optional NotebookLM per-lecture decks:** Import or author additional per-lecture `EE1–EE9` decks in `?bank=notebook` if desired.
3. **Optional iCloud duplicate cleanup:** Ask before removing any untracked macOS/iCloud duplicate folders (`dist 2`…`dist 12`, ignored by git) and keep only `dist/`.
