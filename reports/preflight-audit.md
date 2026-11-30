# Endocrine Picture Quiz — Preflight Audit

## Bank Summary (E1–E9 + EX.1–EX.12)

| Section | Lectures & EX RxBricks | Total Items | Core Lectures | EX RxBricks | 3rd Party |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Physiology** | E1–E4, E7–E9 + EX.1–EX.5, EX.7, EX.11 | 139 | 88 | 49 | 2 |
| **Pathology** | E5 + EX.4–EX.6, EX.8, EX.9, EX.12 | 44 | 23 | 18 | 3 |
| **Pharmacology** | E6 + EX.4, EX.5, EX.10 | 17 | 10 | 7 | 0 |
| **Clinical Cases** | Ready stub (E9 moved to Physiology after E8) | 0 | 0 | 0 | 0 |
| **Combined** | E1–E9 + EX.1–EX.12 | 200 | 121 | 74 | 5 |
| **Notebook** | 2 built-in `EE1–EE9` decks (`data/notebook/decks.json`) | 30 | — | — | — |

## E0 Scholar Rx Bricks Scope Alignment
- **Brick practice questions (quizzed):** All **43/43** Quiz 1 (`EX.1–EX.5`) Brick practice questions (`EX.1: 8`, `EX.2: 4`, `EX.3: 12`, `EX.4: 10`, `EX.5: 9`) are active and verified, plus **8** core `EX.1–EX.5` Brick visuals and **23** core basics-level `EX.6–EX.12` preview items (verified against `EX.6` practice questions).
- **Supplementary boxes & advanced details (not quizzed):** Zero items draw from Brick supplementary boxes; cell signaling and thyroid cancer stay strictly at Brick practice-question / basic level; `q-ex2-thyroid-follicle-c-cell` reconciled with E1's endoderm C-cell lineage.

## Verification Gate Results
- `npm test`: **12/12 passing** across all 4 sections (`Physiology`, `Pathology`, `Pharmacology`, `Clinical Cases` stub + engine case tests), `data/notebook/decks.json`, and `Quiz 1` / `Quiz 2` / `All` `exam_block` scoping (`Quiz 1`: `177` core/EX + `30` Notebook; `Quiz 2`: `23` `EX.6–EX.12` ready for `E10+`), covering `E1–E9` + `EX.1–EX.12`, all 43 `EX.1–EX.5` Brick practice questions per `E0`, all 20 unique self-contained E9 items positioned in Physiology directly after E8, zero `two_statement` / `incorrect_statement` items, contiguous Combined Practice clinical cases, lineage, assets, schema v2, 3 canonical categories, option-length parity (`0.0%` length-flagged), Keanne Button, and Learn/Exam timing.
- `scripts/audit_question_quality.py --data data --strict`: **0 hard errors | 0 review leads** across all 4 sections (Physiology 139, Pathology 44, Pharmacology 17, Clinical Cases ready stub).
- `npm run build`, `scripts/validate_bank.py --all --data dist/data --published`, and skill `lint_questions.py --data dist/data --strict`: all 5 section manifests valid, **355** published WebP images verified (`0` error-level findings; `0` absolute, `0` duplicate, `0` leak, `0` length, `0` url_leak warnings across all 200 core/EX + 30 built-in NotebookLM items), zero raw originals in `dist/`, zero files > 1 MiB, and `dist/data/section-counts.json` = `{"clinical-cases":0,"pathology":44,"pharmacology":17,"physiology":139,"total":200}`.
- **Live Browser Verification (`1280×800` & `390×844`, Light & Dark Mode):**
  - `1280×800` desktop header fits all 6 tabs (`Physiology 139`, `Pathology 44`, `Pharmacology 17`, `Clinical Cases`, `Combined 200`, `Notebook 30`) + right nav + `#theme-toggle` inside `x ≤ 1280` with `0px` horizontal overflow.
  - Submit-scroll regression verified (`scrollY === 0` before, immediately after, and 200ms after Submit across consecutive Physiology Learn items; `overflow-anchor: none` + click-time `scrollY` lock).
  - `?bank=notebook` verified in light and dark mode (2 built-in `EE1–EE9` decks = 30 questions, Studio Prompt Library filters + Invoker Command Copy feedback, Learn mode feedback/rationales, `0` console errors).
  - `390×844` mobile layout verified on `?bank=physiology` and `?bank=notebook` with `0px` horizontal overflow, scroll-driven edge fade hints (`@property --fade-start/--fade-end` + `IntersectionObserver` fallback), and automatic active-tab `scrollIntoView` inside `#bank-switch`.
- **Post-Audit Macro & Micro Improvements:**
  - **PWA & Caching:** Isolated service worker cache to `endo-quiz-offline-<version>` with prefix-scoped cleanup (no cross-app collision with sibling quizzes on `westman67.github.io`), added `icon.svg` + complete `manifest.webmanifest`, and generated lightweight `data/section-counts.json` (83 bytes) to eliminate redundant 4-bank nav fetches.
  - **UI & Responsive Fixes:** Eliminated `1280px` desktop header right-edge overflow across all 6 tabs, added scroll-driven fade hints + active-tab auto-scroll on `#bank-switch`, fixed question-submit scroll jump, guaranteed contiguous clinical case blocks in Combined Practice, consolidated `@media(max-width:850px)` rules, aligned `.file-label` height with buttons, added `.pill-btn` affordance, clean `.choice-text` strikeout, and footer disclaimer preservation (`#footer-title`).
  - **Notebook Review Decks (`?bank=notebook`):** Streamlined into a clean data-driven built-in deck tab backed by `data/notebook/decks.json` (`2` built-in `EE1–EE9` cross-lecture decks = `30` questions; auto-counted in `section-counts.json` and validated by `tests/endo-quiz.test.mjs`), with **Practice All (Learn / Exam)**, **Review Missed**, per-deck **Learn / Exam** cards, and `[hidden] { display: none !important; }` hiding unused `Source review` cleanly.
  - **Clinical Cases & Quiz UX:** Added **Learn / Exam** mode toggle, **"Practice all cases"** button, and per-case completion badges on `caseHome()`; enabled `A–E` / `Shift+A–E` keyboard choice & strikeout on clinical cases and `O` shortcut for teaching original; upgraded Flag Image across all sections to native `<dialog>` with `aria-labelledby`, `autofocus`, `closedby="any"`, and modal `overscroll-behavior: contain`; applied `fetchpriority="high"` on active `#quiz-image`, `fetchpriority="low"` on hidden comparison images, next-image preloading, and global `withGlobalSeen()` resurface weighting.
  - **Content & Visual Polish:** Eliminated all 13 `two_statement` items, all 3 negative `incorrect_statement` stems, and simplified 25 overloaded multi-clause questions (`12` E9 + `13` additional Pathology/Pharmacology/Physiology items) into crisp single-focus NBME stems/options; resolved all initial audit leads, inline page tags, ASCII `V1`/`V2`/`V3` clues, and `"masked"` meta-language; re-masked `q-e3-ip3-dag-convergence`, `q-e3-camp-pka-pde`, `q-e6-degarelix-vs-leuprolide`, and `q-e5-kallmann-syndrome`; added cropped high-res 3rd-party PTC histology comparison to `q-ex6-papillary-thyroid-carcinoma`.
