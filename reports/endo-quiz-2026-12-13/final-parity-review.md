# Endo Quiz App final parity review

Installed build `5cf480be3a31f937` · December 13, 2026

Three independent reviewers checked question quality, image relevance, and app behavior. All three worked from the installed build and reviewed the same eight questions before widening their checks. The review was read-only and used the supplied Endocrine course materials.

## Findings to address first

| Area | Where | Finding and proposed correction | Evidence |
| --- | --- | --- | --- |
| Case consistency | `q-e35-c17-statin-acei-finerenone-aspirin`, C | The case lists atorvastatin and lisinopril. The keyed choice asks the learner to start both drug classes. Restore the course medication list consistently across the three Case 17 questions, retain C, and pair it with the course medications figure. | E35 Detailed Notes, Case 3 and Reducing cardiovascular risk. Filled pp. 7–9. E35 RLS p. 17. |
| Saved progress | `q-e1-3p-bitemporal-hemianopia` retirement record | An older saved session containing this retired question fails to load. Its retirement record lacks the original choice count required by the import validator. Restore the verified count of four and test resuming a session containing both active and retired items. | Installed physiology bank, `retired_questions`. Installed `engine.js`, `validateImport`. Repository revision `3bfc225`. Reproduced with a synthetic browser session. |
| Linked case practice | Combined Practice, format and focus filters | With pictures and Text-only each split the same six cases. High-Yield Final Focus splits eight. The dedicated Clinical Cases route keeps case groups intact. Use complete case blocks in Combined Practice and align its selection counts with the case rules. | Installed `app.js`, `combinedPool` and start handler. Browser reproduced E11 acromegaly at one of three with pictures, two of three with Text-only, and E32 longitudinal diabetes at one of three with Final Focus. |
| Explanation accuracy | `q-e18-mtc-amyloid-ret-testing`, A and visual clues | The key remains supported. The explanation treats secretory diarrhea and a positive Congo red result as observed. The case shows a thyroid biopsy with a pink deposit on H&E. Describe the visible deposit, explain that Congo red can confirm amyloid, and keep diarrhea as an optional disease association if needed. | E18 RLS pp. 14–16 and Detailed Notes, Medullary thyroid carcinoma. Installed H&E in fit and zoom. |
| Acute response and sourcing | `q-e36-quiz2-30`, D | The timing is unstated, while another rationale raises chronic desensitization. The keyed feedback adds a renal mechanism that the course notes flag as inconsistent across lectures. Specify an early response and use the E36 explanation based on osteoclast inhibition. | E36 handout p. 18, upper panel. E19 Detailed Notes, Source Conflicts. |
| Clinical clue | `q-e36-quiz2-06`, D | The stem specifies sea salt, while the rationale makes the mechanism conditional on it being uniodized. Specify noniodized salt and ask about compensatory thyroid enlargement if adapting the handout wording. | E36 handout p. 2, upper panel. EX.6 Detailed Notes, iodine deficiency review. |

## Confirmed image and feedback improvements

| Question and choice | What to change | Supplied evidence |
| --- | --- | --- |
| `q-e18-atc-giant-cell-braf`, A and D | A shows papillary cancer histology for a question about rapid BRAF testing in anaplastic cancer. Use the ATC treatment panel. D names follicular carcinoma molecular drivers but shows morphology only. Use the E18 follicular driver panel. | Current E18 RLS pp. 9–10. Matching E18 RLS p. 28 right panel and p. 8 FTC panel. |
| `q-e11-c4-igf1-ogtt-workup`, B | Replace the postdiagnosis treatment algorithm with a figure that teaches IGF-1 screening and oral glucose confirmation. Remove it from B if no suitable authorized figure is available. The dexamethasone figure under C fits that distractor. | Current E5 RLS p. 47. E11 Detailed Notes, acromegaly workup, RLS pp. 33–34. |
| `q-e35-c16-carb-ratio-fasting-vs-postprandial`, C | Replace generic insulin pharmacokinetics with the worked carbohydrate calculation and the postmeal timing panel. Use the left p. 12 panel so the next item’s counseling answer stays out of this feedback. | E35 RLS p. 11 and p. 12 left panel. |
| `q-e35-c16-hypoglycemia-rescue-lipohypertrophy`, D | Replace the hepatic fatty-acid diagram with the panel showing family glucagon training and rotation of injection sites. | E35 RLS p. 12, Risks and Patient Precautions. |
| `q-e35-c17-statin-acei-finerenone-aspirin`, C | Use the cardiovascular medication and screening slide. The current slide repeats the earlier albuminuria question’s figure. | Current E35 RLS p. 15. Matching E35 RLS p. 17. |
| `q-e15-c5-storm-beta-blocker`, A | Use a focused propranolol crop in this step. The full table includes iodide timing and mechanism, which the next case question asks the learner to reason through. | E15 RLS p. 22, Thyroid Storm Drugs and Doses. Installed ordered Case 5. |
| `q-e24-c8-cushing-localization`, A | Show only the ACTH and cortisol material in this step. The full case slide also explains the glucose and muscle findings and the mechanism for hypokalemia, which later questions test. | E24 RLS p. 80, Patient C. Installed ordered Case 8. |
| `q-e30-c10-cushing-specific-clues`, A | Move the screening test table exclusively to the next question, where it already appears. Use a figure showing the visible case findings in the first question. | E30 RLS p. 11, Tests for Cushing’s Syndrome. Installed ordered Case 10. |
| `q-xlec-comprehensive-9`, B | Replace the SERMs and calcitonin slide with a focused crop showing the Laron syndrome indication. Omit the nearby composition wording flagged by the course notes. | E6 RLS p. 12, Recombinant Human GH Uses. E6 Detailed Notes, Source Conflicts. |
| `q-ex1-rq-digeorge-third-pouch`, C | Replace the hypocalcemia-sign image with the pouch embryology drawing, which labels the relevant thymus and parathyroid origins. | E1 RLS p. 37, Parathyroid embryology. |
| `q-e12-postpartum-lymphocytic-thyroiditis`, A | Replace the gross Hashimoto photo with a source-backed postpartum microscopic figure if available. A Hashimoto histology image can work as a clearly labeled comparison to the missing features. | E12 Detailed Notes, postpartum thyroiditis. E12 RLS pp. 37, 41–42. |
| `q-e34-c13-pregnancy-stop-da-monitor-symptoms`, C | Replace the macroadenoma shrinkage image with a figure showing the visual field loss that symptom monitoring aims to detect. The pregnancy rationale still comes from the notes. | E34 RLS pp. 24, 27–28. E34 Detailed Notes, Treatment of prolactinomas and pregnancy considerations. |
| `q-e22-appetite-suppressors-serotonin-5ht2c-insulin`, A | The leptin diagram omits both actions tested by this choice. Use a figure that shows the serotonin and insulin pathways or retain the explanation alone. The notes present the insulin effect on NPY-sensitive neurons as proposed, so qualify that claim in the rationale. | E22 RLS pp. 43–46 and Detailed Notes, Appetite suppressors. Installed choice figure. |
| `q-e18-xlec-nodule-suppressed-tsh-scan`, C | The current papillary carcinoma image reinforces the distractor’s wrong tumor association. Use the course marker comparison that associates calcitonin with medullary carcinoma. | E18 Detailed Notes, laboratory investigations and medullary thyroid carcinoma. E18 RLS p. 22, Calcitonin and CEA panel. |

## Shared parity sample

All eight authored keys were supported by the course materials. Each item also passed the installed browser’s draft-save, resume, scoring, reveal, and image placement check. Choice letters below use the authored order.

| Question | Authored key | Reconciled editorial or image judgment |
| --- | --- | --- |
| E1 thyroid descent | B | Keep the conditional hypothyroidism explanation and the ectopic thyroid figure. Correct the awkward C-cell lineage wording in distractor A when editing next. |
| E25 adrenocortical carcinoma | A | Keep the local invasion or distant metastasis choice and its four image pairings. Clarify that Weiss scoring and reticulin are separate supporting criteria. |
| E36 Q13 Hashimoto thyroiditis | B | Keep the lymphocytic-injury explanation and the E12 histology. |
| E36 Q29 mixed meal | A | Keep the clarified glucose-rise stem, the distinct distractors, and the paired E28 alpha and beta cell diagrams. |
| E11 acromegaly testing | B | Keep the screen and confirmation wording. Replace the keyed treatment figure as described above. |
| EX.6 Hashimoto versus other goiters | A | Keep the thyroid findings, antibody clues, and feedback micrograph. |
| E18 medullary thyroid carcinoma | A | Keep RET testing and the molecular driver comparisons. Revise the explanation and visual clues as described above. |
| E35 albuminuria | A | Keep the category, follow-up, and E35 p. 15 figure. Update the shared medication list if correcting Case 17. |

## Coverage and limits

- The running app checked all 856 questions, 3,486 authored choices, and 1,775 feedback image placements. All 15 unit tests and the app’s bank validation passed. All 856 items have a study skill.
- All 520 effective feedback image files decoded. A total of 1,711 choice explanations have an image across 762 questions. The image reviewer directly inspected all 36 questions whose images changed in the previous pass. Four of those questions still have a figure recommended for revision. The reviewer also screened the full bank and inspected targeted matches outside that set.
- A text recognition screen covered 232 scored visual questions at both fit and zoom, for 464 files. The two exact keyed phrase hits were neutral vessel and region labels alongside the other choices. This check cannot detect every possible answer cue.
- An independent scratch rebuild reproduced all 1,490 canonical files, including 1,457 image assets. The installed distribution also contains 1,084 files absent from that build, totaling about 104 MiB. The app’s canonical references matched. The three concept-label migrations and the E24 retirement passed a synthetic saved-progress test. The older E1 retirement exception is described above.
- No structural question errors or prose semicolons were flagged. Three colon flags were fusion notation. The generic four-choice linter flagged 63 course items with recorded source formats. Two E17 supplied questions had visibly longer keys. Broader dash flags include structured scenario labels.
- Bank-wide rendering and automated screening were paired with targeted source and pixel review. The team did not individually re-source all 856 questions or verify every image pairing at the lecture-page level.
