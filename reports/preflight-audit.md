# Endocrine Picture Quiz — Preflight Audit

## Bank Summary (E1–E9 + EX.1–EX.12)

| Section | Lectures & EX RxBricks | Total Items | Core Lectures | EX RxBricks | 3rd Party |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Physiology** | E1–E4, E7–E9 + EX.1–EX.5, EX.7, EX.11 | 139 | 88 | 49 | 2 |
| **Pathology** | E5 + EX.4–EX.6, EX.8, EX.9, EX.12 | 44 | 23 | 18 | 3 |
| **Pharmacology** | E6 + EX.4, EX.5, EX.10 | 17 | 10 | 7 | 0 |
| **Clinical Cases** | Ready stub (E9 moved to Physiology after E8) | 0 | 0 | 0 | 0 |
| **Combined** | E1–E9 + EX.1–EX.12 | 200 | 121 | 74 | 5 |

## E0 Scholar Rx Bricks Scope Alignment
- **Brick practice questions (quizzed):** All **43/43** Quiz 1 (`EX.1–EX.5`) Brick practice questions (`EX.1: 8`, `EX.2: 4`, `EX.3: 12`, `EX.4: 10`, `EX.5: 9`) are active and verified, plus **8** core `EX.1–EX.5` Brick visuals and **23** core basics-level `EX.6–EX.12` preview items (verified against `EX.6` practice questions).
- **Supplementary boxes & advanced details (not quizzed):** Zero items draw from Brick supplementary boxes; cell signaling and thyroid cancer stay strictly at Brick practice-question / basic level; `q-ex2-thyroid-follicle-c-cell` reconciled with E1's endoderm C-cell lineage.

## Verification Gate Results
- `npm test`: **9/9 passing** across all 4 sections (`Physiology`, `Pathology`, `Pharmacology`, `Clinical Cases` stub + engine case tests), covering `E1–E9` + `EX.1–EX.12`, all 43 `EX.1–EX.5` Brick practice questions per `E0`, all 20 unique self-contained E9 items (including all 7 E9 masked diagrams/algorithms) positioned in Physiology directly after E8, zero Reproduction-style `two_statement` items, lineage, assets, schema v2, 3 canonical categories, option-length parity (0 length-flagged across all 200 items), Keanne Button, Learn/Exam timing, Clinical Cases Learn/Exam + Practice All Cases, and rotation/filtering.
- `scripts/audit_question_quality.py --data data --strict`: **0 hard errors | 0 review leads** across all 4 sections (Physiology 139, Pathology 44, Pharmacology 17, Clinical Cases ready stub).
- `npm run build`, `scripts/validate_bank.py --all --data dist/data --published`, and skill `lint_questions.py --data dist/data --app-root dist --strict`: all 5 section manifests valid, **355** published WebP images verified with opaque 24-hex URLs (`0` absolute, `0` duplicate, `0` leak, `0` length, `0` url_leak warnings), zero raw originals in `dist/`, zero orphaned assets, zero files > 1 MiB, and `dist/data/section-counts.json` = `{"clinical-cases":0,"pathology":44,"pharmacology":17,"physiology":139,"total":200}`.
- **Post-Audit Macro & Micro Improvements:**
  - **PWA & Caching:** Isolated service worker cache to `endo-quiz-offline-<version>` with prefix-scoped cleanup (no cross-app collision with sibling quizzes on `westman67.github.io`), added `icon.svg` + complete `manifest.webmanifest`, and generated lightweight `data/section-counts.json` (83 bytes) to eliminate redundant 4-bank nav fetches.
  - **UI & Responsive Fixes:** Eliminated `1280px` desktop header right-edge overflow (stacked 2-line brand lockup) and `"Diagrams/Graphs/Tables"` box text clipping; converted mobile `<= 850px` `.bank-switch` into a single horizontal-scroll bar; consolidated all `@media(max-width:850px)` blocks; aligned `.file-label` ("Import progress") height with buttons; added `.pill-btn` affordance on secondary controls, `a.button` empty-state styles, clean `.choice-text` strikeout (badge uncrossed), and footer disclaimer preservation (`#footer-title`).
  - **Clinical Cases & Quiz UX:** Added **Learn / Exam** mode toggle, **"Practice all cases"** button, and per-case completion badges on `caseHome()`; enabled `A–E` / `Shift+A–E` keyboard choice & strikeout on clinical cases and `O` shortcut for teaching original; upgraded Flag Image across all sections to native `<dialog>` with `aria-labelledby`, `autofocus`, `closedby="any"`, and modal `overscroll-behavior: contain`; applied `fetchpriority="high"` on active `#quiz-image`, `fetchpriority="low"` on hidden comparison images, next-image preloading, and global `withGlobalSeen()` resurface weighting.
  - **Content & Visual Polish:** Resolved all 12 initial audit leads (absolute wording in E7/E9 options, distractor rationale alignment), 15 inline page tags, 3 ASCII `V1`/`V2`/`V3` clues, and `"masked"` meta-language; upgraded `q-e1-3p-sella-turcica-compression` distractors; re-masked `q-e3-ip3-dag-convergence` (`Effector A` / `Kinase B`), `q-e3-camp-pka-pde` (`Enzyme X`), `q-e6-degarelix-vs-leuprolide` (removed stray `|`), and `q-e5-kallmann-syndrome` (clean red `X` + `Origin / signal ?` box); added cropped high-res 3rd-party PTC histology comparison to `q-ex6-papillary-thyroid-carcinoma`.
