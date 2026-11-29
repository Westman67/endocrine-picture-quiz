export const DEFAULT_NOTEBOOK_URL = 'https://notebooklm.link.google/xMisacWgpUIP';
export const DEFAULT_PROTOCOL_DOC_URL = 'https://docs.google.com/document/d/1lGlPXiPSLj2OiNhForWp4dphJrmG6FqIjTr26yfHP4o/edit?usp=drivesdk';

export const NOTEBOOK_STORAGE = {
    decks: 'endocrine-notebook-decks-v1',
    prompts: 'endocrine-notebook-prompts-v1',
    url: 'endocrine-notebook-url-v1',
};

export const VALID_SKILLS = new Set(['morphology', 'interpretation', 'stain', 'mechanism', 'management']);

export const DEFAULT_PROMPTS = [
    {
        "id": "builtin-cum-comprehensive",
        "builtin": true,
        "group": "cumulative",
        "lecture": "EE1–EE9",
        "title": "EE1–EE9 — Comprehensive Endocrinology & Pituitary Review",
        "source": "EE1–EE9 (all 9 lecture PDFs)",
        "settings": "Difficulty: Hard · Quantity: 20 questions · 8 cross-lecture themes",
        "prompt": "Use ONLY the selected sources (EE1 through EE9) to generate a 20-question, NBME-style single-best-answer comprehensive review quiz that actively MIXES AND MATCHES concepts across lectures rather than testing lectures in isolation. Do not introduce outside facts, unstated thresholds, or images; test all histology, signaling cascades, receptor kinetics, feedback loops, and diagnostic/management algorithms through precise verbal descriptions and integrative clinical or mechanistic scenarios.\n\nDesign 20 nonoverlapping second- and third-order integrative questions spanning the 8 cross-lecture themes below (2–3 questions per theme), prioritizing scenarios that bridge basic histology/cell signaling, hypothalamic-pituitary physiology, pathology, pharmacology, and clinical case reasoning:\n\nTheme 1 — Hormone Chemistry, Ultrastructure, Receptor Signaling & Kinetics (EE1 + EE2 + EE3 + EE6)\nIntegrate peptide/amine secretory granules (including catecholamines) vs. steroid smooth ER/lipid droplets; amino-acid-derived T3/T4 (nuclear receptors, carrier-bound, slow/persistent) vs. catecholamines (surface receptors, rapid); GPCR Gαs/Gαi (decreasing PKA phosphorylation)/Gαq vs. intracellular ER IP3R/RyR channels; preformed disulfide-linked insulin receptor (MAPK growth vs. PI3K/AKT metabolism) vs. cytokine JAK2-STAT dimers (GH/PRL); and spare receptors (EC50 vs. Kd, [H] = (Bound/Free)*Kd) vs. steroid non-spare downregulation.\nTrap: Assuming secretory granules exclude catecholamines, placing IP3R/RyR on the plasma membrane, equating Kd with EC50, or overlooking normal free cortisol when estrogen raises CBG/total cortisol.\n\nTheme 2 — Pituitary Embryology, Sellar Anatomy, PitNET Pathology & Mass Effects (EE1 + EE4 + EE5 + EE9)\nIntegrate Rathke's pouch (oral ectoderm) vs. neural ectoderm, superior sellar expansion compressing crossing nasal retinal fibers at the optic chiasm (bitemporal hemianopia), pituitary apoplexy (acute hemorrhage OR ischemic infarction requiring urgent decompression + IV glucocorticoids), WHO 2022 PitNET reticulin-loss vs. hyperplasia and PIT1/TPIT/SF1 IHC, adamantinomatous (CTNNB1, wet keratin, calcifications) vs. papillary (BRAF V600E) craniopharyngioma, and incidentaloma/post-op management (replacing glucocorticoids BEFORE thyroid hormone).\nTrap: Localizing bitemporal hemianopia to the optic nerve, treating apoplexy as exclusively hemorrhagic, relying on H&E without reticulin/IHC, or replacing levothyroxine before cortisol post-op.\n\nTheme 3 — Hypothalamic-Pituitary Portal System, Pulsatility & Stalk Effect vs. Prolactinoma (EE1 + EE4 + EE5 + EE6 + EE8 + EE9)\nIntegrate two-capillary-bed portal delivery (avoiding systemic dilution and preserving pulses), continuous GnRH receptor desensitization vs. degarelix immediate antagonism (no flare) and CRPC abiraterone (+ glucocorticoid) + AR antagonists, tonic dopamine (PIH) inhibition of lactotrophs, stalk effect (↓FSH/LH/TSH/ACTH/GH, ↑PRL) vs. panhypopituitarism vs. Sheehan syndrome vs. lymphocytic hypophysitis, prolactinoma (PRL >200, Kiss-1/GnRH suppression, first-line cabergoline acting outside the BBB) vs. antipsychotic D2 blockade vs. primary hypothyroidism-induced pituitary enlargement, and pregnancy-lactation dissociation (placental steroids blocking milk synthesis; PRL secretory epithelium vs. oxytocin myoepithelial ejection; progestin-only contraception).\nTrap: Predicting decreased PRL after stalk transection, recommending surgery first for prolactinoma or hypothyroid pituitary enlargement, or attributing an initial testosterone flare to degarelix.\n\nTheme 4 — Posterior Pituitary Synthesis, Osmoregulation, DI/SIAD & AVP Pharmacology (EE1 + EE4 + EE5 + EE6 + EE7)\nIntegrate SON/PVN magnocellular synthesis and Neurophysin II/copeptin co-secretion with pituicyte gatekeeping; effective osmolality (2[Na+]+2[K+]+Glu/18, excluding urea) and AVP (~280 mOsm/kg) vs. thirst thresholds; V2 (Gs → PKA → apical AQP2 water channel insertion) vs. V1/V3 (Gq); water deprivation/AVP challenge and copeptin (central vs. nephrogenic vs. gestational vasopressinase vs. primary polydipsia) vs. euvolemic SIAD; post-neurosurgical triple-phase response (avoiding long-acting DDAVP in Phase 1); free-water deficit and chronic hypernatremia correction <=0.5 mmol/L/hr (idiogenic osmoles); and DDAVP (Cys1 deamination + D-Arg8; daily urine breakthrough; oral enuresis vs. parenteral/intranasal vWD/hemophilia A; neonatal liquid-nutrition dilemma) vs. conivaptan/tolvaptan.\nTrap: Calling aquaporin-2 an ADH receptor, attributing AVP synthesis to the posterior pituitary, giving long-acting DDAVP in Phase 1 post-op DI, or correcting chronic hypernatremia rapidly.\n\nTheme 5 — Growth Hormone Axis, Fed/Fasting Dissociation & Targeted Therapeutics (EE2 + EE4 + EE6 + EE8 + EE9)\nIntegrate GH binding proteins and hepatic/renal clearance; thyroid hormone permissiveness for GH synthesis (isolated GH deficiency vs. congenital hypothyroidism/cretinism); IGF-1 (12–20 hr half-life) hypothalamic SST/GHRH feedback and OGTT suppression vs. arginine stimulation (avoiding random GH); direct GH lipolytic/diabetogenic actions vs. dual-effector bone growth; fed vs. postabsorptive fasting dissociation (low insulin/nutrient scarcity lowering IGF-1 while GH rises for \"survival over growth\"); mid-parental height; and somatropin (open epiphyses) vs. mecasermin (recombinant IGF-1 in Laron dwarfism) vs. pegvisomant (GHR antagonist in acromegaly) vs. octreotide/lanreotide (acromegaly, palliative carcinoid, VIPoma, sulfonylurea overdose).\nTrap: Expecting IGF-1 to rise during fasting, claiming hepatic IGF-1 alone drives normal growth without direct GH action, giving GH after epiphyseal closure or in Laron syndrome, or claiming pegvisomant shrinks pituitary tumors.\n\nTheme 6 — Thyroid, Parathyroid & Bone/Mineral Integration (EE1 + EE2 + EE5 + EE9)\nIntegrate endodermal origin of BOTH thyroid follicular and C-cells, descent from foramen cecum (treating ectopic midline thyroid with levothyroxine rather than premature excision), follicular polarity (basolateral TSH-R/NIS vs. apical pendrin/colloid TPO; active follicles have less colloid), peripheral T4→T3 activation vs. inactive reverse T3, Hashimoto hypothyroidism (anti-TPO/Tg, ↓EPO anemia, levothyroxine ~7-day t1/2 → 4–5 weeks to steady state), 4th-pouch superior vs. 3rd-pouch inferior parathyroids, CaSR regulation, primary vs. secondary HPT, PTH indirect osteoblast RANKL↑/OPG↓ activation and anabolic paradox (intermittent vs. sustained), and proximal phosphate inhibition (~90%→~60%) + 1α-hydroxylase drivers (↑PTH, ↓Ca2+, ↓PO43-/↓FGF23).\nTrap: Assigning neural crest origin to C-cells, placing NIS on the apical membrane, having PTH bind osteoclasts directly, or measuring 1,25-(OH)2D instead of 25-OH-D for vitamin D deficiency.\n\nTheme 7 — Adrenal Cortex vs. Medulla, Cushing Syndrome & Adrenal Insufficiency (EE1 + EE5 + EE9)\nIntegrate mesodermal adrenal cortex (ZG/Ang II/aldosterone; ZF/ACTH/cortisol; ZR/androgens) vs. neural crest medulla (chromaffin granules, sympathetic ACh, 80% Epi), dual blood supply delivering cortisol to induce medullary PNMT, Cushing localization (rule out exogenous first; pituitary vs. ectopic ACTH + POMC/MSH vs. suppressed-ACTH adrenal tumor; pediatric rising weight + falling height percentile; post-unilateral-adrenalectomy temporary glucocorticoid + stress-dose teaching), and primary Addison disease (loss of cortisol AND aldosterone, mucosal hyperpigmentation, glucocorticoid + fludrocortisone, APS 1/2 vs. male VLCFA adrenoleukodystrophy, falling A1c in T1DM, pernicious anemia) vs. central adrenal insufficiency (preserved RAAS/aldosterone).\nTrap: Placing aldosterone under ACTH control, discharging a unilateral adrenalectomy patient without glucocorticoid coverage, or expecting aldosterone loss in secondary pituitary ACTH deficiency.\n\nTheme 8 — Pancreatic Islets, Diabetes Pathophysiology, DKA/HHS & Hypoglycemia (EE1 + EE2 + EE3 + EE8 + EE9)\nIntegrate intermixed human islet architecture (~60% beta, ~30% alpha, ~10% delta), paracrine insulin suppression of glucagon, equimolar C-peptide (T1DM loss vs. T2DM resistance vs. insulinoma vs. exogenous insulin overdose), GLUT1 (brain/RBC/placenta) vs. GLUT2 (pancreas/liver/kidney) vs. GLUT4 (muscle/fat), sulfonylurea SUR/K_ATP failure in β-cell-depleted T1DM, DKA ketogenesis (disinhibited HSL + unopposed glucagon), glucose-corrected Na+, HHS (>300 mOsm/kg), rapid DKA from kinked insulin-pump tubing (no long-acting depot), and rapid sympathetic catecholamines vs. slower permissive cortisol in hypoglycemia.\nTrap: Describing human islets with rodent core-mantle segregation, expecting sulfonylureas to work without β-cells, ignoring glucose correction for Na+, or mistaking low-C-peptide hypoglycemia for insulinoma.\n\nRespect all explicit course exclusions (do not test detailed POMC cleavage cascades, exact anterior pituitary spatial zonation, excluded congenital/PitNET gene names, granulation subtypes, recombinant vs. urinary gonadotropin sources, unlectured perioperative AVP tables, granular JAK-STAT biochemistry, or unemphasized tumor predisposition syndromes). Enforce strict NBME item quality: single best answer, balanced option lengths, parallel near-miss distractors, zero stem-to-option leaks, and concise mechanistic explanations."
    },
    {
        "id": "builtin-cum-clinical-vignette",
        "builtin": true,
        "group": "cumulative",
        "lecture": "EE1–EE9",
        "title": "EE1–EE9 — Clinical Vignette & Lab Localization Review",
        "source": "EE1–EE9 (all 9 lecture PDFs)",
        "settings": "Difficulty: Hard · Quantity: 20 questions · 7 clinical integration clusters",
        "prompt": "Use ONLY the selected sources (EE1 through EE9) to generate a 20-question, NBME-style single-best-answer clinical review quiz that leans heavily on focused 2–6 sentence clinical vignettes, laboratory/electrolyte pattern localization, dynamic suppression/stimulation testing, and pharmacologic or postoperative management across lectures rather than isolated basic recall. Do not introduce outside facts, unstated thresholds, or images; test all visual, histological, and schematic concepts through precise verbal clinical descriptions.\n\nEnsure broad, nonoverlapping coverage across the 7 clinical integration clusters below (2–3 questions per cluster), designing scenarios that combine multiple lectures and avoid repeating the exact scenarios from standard single-lecture drills:\n\n1. Sellar Masses, Visual/Cranial Nerve Localization & Post-Op Pituitary Emergencies (EE1 + EE4 + EE5 + EE9)\nTest: Differentiate bitemporal hemianopia (crossing nasal retinal fibers at optic chiasm) from cavernous sinus cranial nerve palsies and pituitary apoplexy (acute hemorrhage OR ischemic infarction with thunderclap headache, ophthalmoplegia, urgent transsphenoidal decompression + IV glucocorticoids); apply WHO 2022 PitNET reticulin loss and PIT1/TPIT/SF1 IHC; contrast adamantinomatous vs. papillary craniopharyngioma; and sequence post-pituitary-surgery care (monitor ADH polyuria; replace glucocorticoids BEFORE thyroid hormone to avoid adrenal crisis).\n\n2. Hyperprolactinemia Workup, Stalk Effect & Lactation/Gonadal Pharmacology (EE1 + EE4 + EE5 + EE6 + EE8 + EE9)\nTest: Distinguish prolactinoma (PRL >200 ng/mL, Kiss-1/GnRH suppression causing male ED/gynecomastia or female amenorrhea/galactorrhea, first-line cabergoline acting outside the BBB) from pituitary stalk compression, antipsychotic D2 blockade, and primary hypothyroidism-induced pituitary enlargement (resolving with levothyroxine rather than surgery); contrast Sheehan syndrome (postpartum hemorrhage + portal ischemia sparing posterior pituitary) vs. lymphocytic hypophysitis (autoimmune/checkpoint inhibitor + DI); and manage GnRH agonists (leuprolide initial flare) vs. antagonists (degarelix) and CRPC (abiraterone + glucocorticoid).\n\n3. Polyuria–Polydipsia, Osmoregulation & Sodium Correction Safety (EE1 + EE4 + EE5 + EE6 + EE7)\nTest: Work up polyuria–polydipsia using simultaneous serum/urine osmolality, water deprivation (stopping for tachycardia/hypovolemia rather than weight loss alone), aqueous vasopressin challenge, and copeptin (central vs. nephrogenic vs. gestational vasopressinase vs. primary polydipsia) vs. euvolemic SIAD; manage post-neurosurgical triple-phase DI/SIADH transitions (avoiding long-acting DDAVP in Phase 1); calculate free-water deficit and enforce <=0.5 mmol/L/hr chronic hypernatremia correction (idiogenic osmoles); and select DDAVP (daily urine breakthrough; oral enuresis vs. parenteral/intranasal vWD; neonatal liquid-nutrition thiazide/low-solute dilemma) vs. vaptans.\n\n4. Growth Hormone Excess/Deficiency, Fed/Fasting Dissociation & Targeted Therapy (EE2 + EE4 + EE6 + EE8 + EE9)\nTest: Differentiate isolated GH deficiency vs. congenital hypothyroidism/cretinism vs. Laron dwarfism (high GH, low IGF-1, mecasermin) vs. gigantism/acromegaly (IGF-1 screening + OGTT suppression rather than random GH); apply fed vs. postabsorptive fasting dissociation (low insulin/nutrient scarcity lowering IGF-1 while GH rises); and select somatropin (open epiphyses) vs. pegvisomant (GHR antagonist) vs. octreotide/lanreotide (acromegaly, palliative carcinoid/VIPoma, sulfonylurea overdose).\n\n5. Thyroid, Parathyroid & Bone/Mineral Clinical Reasoning (EE1 + EE2 + EE5 + EE9)\nTest: Manage undescended midline thyroid (levothyroxine to suppress TSH rather than premature excision), interpret Hashimoto hypothyroidism (anti-TPO/Tg, ↓EPO anemia, levothyroxine 4–5 weeks to steady state) and binding-protein changes (pregnancy/OCPs raising total hormone while free hormone stays normal), distinguish primary vs. secondary hyperparathyroidism, trace PTH indirect RANKL↑/OPG↓ and proximal phosphate inhibition (~90%→~60%) + 1α-hydroxylase drivers (↑PTH, ↓Ca2+, ↓PO43-/↓FGF23), and contrast sustained vs. intermittent PTH bone effects.\n\n6. Adrenal Excess, Insufficiency & Etiologic Flowchart Localization (EE1 + EE5 + EE9)\nTest: Localize Cushing syndrome (rule out exogenous first; pituitary vs. ectopic ACTH + POMC/MSH hyperpigmentation vs. suppressed-ACTH adrenal tumor; pediatric rising weight + falling height percentile; post-unilateral-adrenalectomy temporary glucocorticoid + stress-dose teaching), and differentiate primary Addison disease (cortisol + aldosterone loss, mucosal hyperpigmentation, glucocorticoid + fludrocortisone, APS 1/2 vs. male VLCFA adrenoleukodystrophy, falling A1c in T1DM, pernicious anemia) vs. central adrenal insufficiency (preserved aldosterone).\n\n7. Diabetes Pathophysiology, DKA/HHS & Hypoglycemia Differential (EE1 + EE2 + EE3 + EE8 + EE9)\nTest: Contrast T1DM (low C-peptide, GLUT4 loss, unopposed glucagon/HSL ketogenesis, sulfonylurea SUR/K_ATP failure, rapid DKA from kinked insulin-pump tubing with no long-acting depot), glucose-corrected Na+, and HHS (>300 mOsm/kg) against insulinoma (high insulin + high C-peptide) vs. exogenous insulin overdose (high insulin + low C-peptide) and rapid sympathetic catecholamines vs. slower permissive cortisol.\n\nRespect all explicit course exclusions (no detailed POMC cleavage cascades, exact pituitary spatial zonation, excluded congenital/PitNET gene names, granulation subtypes, recombinant vs. urinary gonadotropin sources, unlectured perioperative AVP tables, granular JAK-STAT biochemistry, or unemphasized tumor predisposition syndromes). Enforce strict NBME item quality: single best answer, parallel near-miss distractors, balanced option lengths, zero stem-to-option leaks, and concise mechanistic explanations."
    },
    {
        "id": "builtin-cum-reusable-template",
        "builtin": true,
        "group": "cumulative",
        "lecture": "Template",
        "title": "Reusable Cumulative Cross-Lecture Review Template",
        "source": "Any selected lecture range (e.g., EE1–EE9)",
        "settings": "Swap bracketed placeholders for any block or exam review",
        "prompt": "Using ONLY the selected sources ([e.g., EE1–EE9]), generate a [20]-question, Hard-difficulty NBME-style comprehensive review quiz and dispatch it directly with a clear, properly formatted title (e.g., \"[EE1–EE9] — Comprehensive [Topic] Review\").\nRequirements:\n- Actively mix and match concepts across multiple lectures within each question (bridging histology, cell signaling, physiology, pathology, pharmacology, and clinical cases) rather than testing any lecture in isolation.\n- Prioritize second- and third-order application and integration over simple recall, using a balanced mix of focused clinical vignettes, lab/electrolyte localization, mechanism-of-action, and quantitative reasoning items.\n- Strictly honor all lecturer corrections, priority cues, and explicit course exclusions from the sources, and keep all questions text-only (no image dependencies).\n- Ensure nonoverlapping coverage across all major themes, parallel near-miss distractors, and concise explanations showing why the best answer works and why the closest competing option fails."
    },
    {
        "id": "builtin-ee1",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE1",
        "title": "EE1 — Endocrine Histology: A Review of Systems",
        "source": "EE1 Endocrine Histology.pdf",
        "settings": "Difficulty: Hard · Quantity: More · 8 objective clusters",
        "prompt": "Use ONLY the selected source \"EE1 Endocrine Histology.pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school exams and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all visual, histological, and schematic concepts through precise verbal descriptions and mechanistic scenarios.\n\nEnsure broad, nonoverlapping coverage across all eight objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of clinical vignettes (2–6 focused sentences with only decision-relevant clues), nonclinical mechanistic/physiological scenarios, verbal histology/ultrastructure interpretations, laboratory pattern distinctions, and management/embryologic localization items.\n\nObjective 1 — Hormone Classes, Ultrastructure & Signaling\nTest: Predict cellular ultrastructure (secretory granules vs. abundant smooth ER, lipid droplets, and foamy cytoplasm) and receptor/signaling speed from hormone class. Highlight that T3/T4 are amino acid derivatives acting via intracellular nuclear receptors like steroids, whereas epinephrine/norepinephrine are amino acid derivatives stored in secretory granules that act at cell-surface receptors.\nTrap: Assuming secretory granules are exclusive to peptide hormones or that all amino acid derivatives share the same receptor location.\nLevel: Second-order.\n\nObjective 2 — Pituitary Embryology, Hypothalamic Linkage & Sellar Mass Effects\nTest: Contrast anterior pituitary (Rathke's pouch/oral ectoderm, hypophyseal portal system with two capillary beds) and posterior pituitary (diencephalon/neural ectoderm, direct axonal link), and link sellar anatomy to superior expansion of anterior adenomas (including nonfunctioning chromophobe adenomas) compressing the optic chiasm (bitemporal hemianopsia) or persistent Rathke's pouch remnants forming Rathke cleft cysts.\nTrap: Attributing adenomas to posterior pituitary glial cells or expecting direct axonal delivery of hypothalamic releasing factors to the anterior lobe.\nLevel: Second-/Third-order.\n\nObjective 3 — Posterior Pituitary Microanatomy, Pituicyte Gatekeeping & ADH Localization\nTest: Distinguish hypothalamic synthesis (magnocellular neurons in supraoptic and paraventricular nuclei) and axonal transport/storage (hypothalamic-pituitary tract, Herring bodies) from posterior pituitary release. Identify visible H&E nuclei as glial pituicytes (which actively retract processes to permit hormone entry into fenestrated capillaries and can form pituicytomas), and predict central diabetes insipidus from hypothalamic or tract damage.\nTrap: Mistaking pituicyte nuclei for hormone-synthesizing neuronal cell bodies or treating pituicytes as purely passive support cells.\nLevel: Second-order.\n\nObjective 4 — Prohormone Processing & Equimolar Surrogate Biomarkers\nTest: Explain endopeptidase cleavage of precursors inside secretory vesicles and apply 1:1 molar co-secretion of copeptin (with vasopressin/ADH) to distinguish central vs. nephrogenic diabetes insipidus, and C-peptide (with insulin) to distinguish deficient insulin production from insulin resistance in hyperglycemia. Include general awareness that tissue-specific POMC processing generates distinct neuropeptides implicated in monogenic obesity.\nTrap: Swapping central vs. nephrogenic DI copeptin profiles, misattributing prohormone cleavage to ER signal-peptide removal, or testing detailed POMC cleavage cascades.\nLevel: Third-order.\n\nObjective 5 — Anterior Pituitary Cell Types, Regulation & Progressive Hypopituitarism\nTest: Use functional cell names (lactotrophs, somatotrophs, gonadotrophs, corticotropes, thyrotropes, chromophobes) to predict hormone changes after hypothalamic/stalk disruption or progressive pituitary compression, emphasizing tonic negative dopamine regulation of lactotrophs and relative preservation of centrally located corticotropes until late hypopituitarism.\nTrap: Treating prolactin as positively stimulated by a hypothalamic releasing factor, testing historical acidophil/basophil terminology over functional names, or requiring memorization of the exact spatial zonation map.\nLevel: Second-/Third-order.\n\nObjective 6 — Thyroid Embryology, Polarity, Biosynthesis & C-Cells\nTest: Integrate endodermal origin of BOTH follicular and parafollicular (C) cells, thyroid descent from the foramen cecum (managing an undescended midline thyroid mass with thyroid hormone replacement to reduce TSH stimulation rather than premature excision), follicular colloid inverse relationship with metabolic activity, basolateral TSH-R/NIS vs. apical pendrin and colloid TPO roles, peripheral T4-to-T3 conversion by type II deiodinase, and non-HPT-axis calcitonin/medullary cancer origin.\nTrap: Assigning neural crest origin to C-cells, placing NIS on the apical membrane, linking C-cells to TSH, expecting routine H&E identification of C-cells, or recommending immediate surgical removal of an ectopic midline thyroid.\nLevel: Second-/Third-order.\n\nObjective 7 — Parathyroid Embryology, CaSR Regulation & Bone Remodeling Paradox\nTest: Contrast 4th-pouch superior vs. 3rd-pouch inferior parathyroid origins, chief (rER-rich, basophilic) vs. oxyphil (mitochondria-rich, eosinophilic) histology, direct ionized-calcium sensing via CaSR (independent of HP axis), post-thyroidectomy hypocalcemia, indirect osteoclast activation via osteoblast RANKL upregulation and OPG suppression, and the anabolic paradox (sustained resorption vs. intermittent bone formation).\nTrap: Swapping 3rd/4th pouch origins, having PTH bind osteoclasts directly, or reversing OPG's directional change.\nLevel: Second-/Third-order.\n\nObjective 8 — Adrenal Cortex vs. Medulla, Dual Blood Supply & Islets of Langerhans\nTest: Contrast mesodermal adrenal cortex (ZG/aldosterone via angiotensin II; ZF/cortisol and ZR/androgens via ACTH; steroid-secreting histology without granules) and neural-crest adrenal medulla (chromaffin cells, sympathetic ACh, granules, 80% epinephrine/20% norepinephrine), explain cortical sinusoids delivering cortisol to induce medullary PNMT, and identify human pancreatic islet composition (~60% beta, ~30% alpha, ~10% delta) with intermixed alpha/beta architecture.\nTrap: Placing aldosterone under ACTH control, assigning neural crest origin to the cortex, or describing human islets with rodent core-mantle segregation.\nLevel: Second-/Third-order.\n\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped directions, or wrong anatomic sites; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    },
    {
        "id": "builtin-ee2",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE2",
        "title": "EE2 — Introduction to Endocrine Physiology",
        "source": "EE2 Introduction to Endocrine Physiology.pdf",
        "settings": "Difficulty: Hard · Quantity: More · 6 objective clusters",
        "prompt": "Use ONLY the selected source \"EE2 Introduction to Endocrine Physiology.pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school exams and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all dose-response curves, equations, feedback diagrams, and physiological patterns through precise verbal descriptions and quantitative/mechanistic scenarios.\n\nEnsure broad, nonoverlapping coverage across all six objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 focused sentences with only decision-relevant clues), nonclinical physiological/quantitative scenarios, laboratory/assay interpretation items, and endocrine localization questions.\n\nObjective 1 — Chemical Communication Modes & Target Specificity\nTest: Distinguish endocrine (bloodstream bulk flow), paracrine (interstitial diffusion, e.g., insulin inhibiting glucagon within the pancreas), autocrine (self-monitoring feedback on the secreting cell), exocrine (ducts contiguous with the external environment), and neuroendocrine reflexes (neural afferent plus endocrine efferent, e.g., suckling-induced prolactin). Link target tissue responsiveness to specific receptor expression and coupled intracellular signaling pathways.\nTrap: Treating insulin as exclusively endocrine, assuming exocrine secretions act in internal interstitial compartments, or attributing tissue specificity to hormone delivery rather than receptor expression.\nLevel: Second-order.\n\nObjective 2 — Growth vs. Development, Aromatization & Fuel Redundancy\nTest: Contrast growth (mass increase via hyperplasia and/or hypertrophy) and development (functional maturity) by differentiating isolated growth hormone deficiency (short stature/dwarfism with preserved intellect) from congenital hypothyroidism (short stature because thyroid hormone is required for GH synthesis, plus irreversible intellectual disability/cretinism, justifying mandatory newborn screening). Also test peripheral adipose aromatization of testosterone to estrogen causing male gynecomastia, Vitamin D as an endogenously synthesized secosteroid hormone (UV opening of 7-dehydrocholesterol B-ring), and non-redundant anabolic insulin versus redundant catabolic hormones (glucagon, epinephrine, GH).\nTrap: Conflating growth with development, attributing intellectual disability to isolated GH deficiency, assuming catabolic hormones lack redundancy, or testing the unverified estimate of insulin-related endocrine disorders.\nLevel: Second-/Third-order.\n\nObjective 3 — Peptide/Amine vs. Steroid/Thyroid Synthesis, Transport & Kinetics\nTest: Contrast water-soluble peptides/amines (ER pre-prohormone, Golgi prohormone, secretory granule cleavage releasing active hormone plus equimolar C-peptide or copeptin via Ca2+-triggered exocytosis, free blood transport, short half-life, rapid onset, short duration paralleling plasma level) with lipid-soluble steroids and steroid-mimicking thyroid hormones (cholesterol-derived in mitochondria, synthesis rate proportional to secretory rate, no coordinated granule storage but passive adipose/membrane lipid buffering, carrier-protein transport, long half-life, nuclear transcription/translation, slow onset, prolonged duration outlasting plasma clearance). Apply binding-protein physiology (estrogen in pregnancy or oral contraceptives raising hepatic transcortin/CBG and total cortisol while free, feedback-regulated cortisol stays normal) and explain why prolonged glucocorticoid tapering primarily prevents HPA-axis suppression/adrenal insufficiency.\nTrap: Assuming total rather than free hormone drives negative feedback, expecting rapid granule release of steroids, or attributing prolonged steroid action solely to plasma half-life.\nLevel: Second-/Third-order.\n\nObjective 4 — Feedback Control Loops & Chronobiology\nTest: Differentiate negative feedback (homeostatic constancy; short-loop physiological-variable-driven vs. long-loop endocrine-axis-driven), positive feedback (episodic reproductive events: pre-ovulatory estrogen triggering the LH surge; suckling-induced oxytocin/milk letdown), closed-loop versus open-loop control (suckling-induced prolactin does not terminate suckling; pathology arises when closed loops become open), and chronological patterns (pulsatile peptide release; ultradian; circadian via retinohypothalamic tract to suprachiasmatic nucleus to pineal melatonin with sleep GH peaks and early-morning ACTH/cortisol peaks; infradian such as menstrual/seasonal; developmental).\nTrap: Confusing positive feedback with open-loop control, classifying prolactin's suckling response as closed-loop negative feedback, or testing deferred details of individual tropic hormones.\nLevel: Second-order.\n\nObjective 5 — Receptor Kinetics (Kd vs. EC50), Spare Receptors & Quantitative Binding\nTest: Distinguish receptor affinity (Kd = V2/V1 = [R][H]/[RH], a chemical property) from functional sensitivity (EC50/ED50, reflecting receptor number, affinity, and downstream kinase amplification). Contrast receptor downregulation with no spare receptors (e.g., steroids, EC50 = Kd: decreased maximum response with unchanged Kd and unchanged EC50/sensitivity relative to each curve's maximum) versus with spare receptors (e.g., insulin needing 10–15% occupancy, EC50 <= Kd: preserved maximum response until reserve is exhausted, decreased sensitivity/increased EC50, unchanged Kd). Apply [H] = (Bound/Free) * Kd quantitatively to calculate hormone concentration changes needed to maintain a fixed number of bound receptors after up- or down-regulation.\nTrap: Equating affinity (Kd) with sensitivity (EC50), claiming downregulation always lowers maximum response or always shifts EC50, or overlooking post-receptor signaling defects when hormone levels and Kd are normal.\nLevel: Third-order.\n\nObjective 6 — Hormone Assays & Classification of Endocrine Pathology\nTest: Compare bioassays (rapid, sensitive, nonspecific, hard to standardize), chemical assays (highly specific/accurate, slow, low sensitivity), and radioimmunoassays/binding assays (competitive displacement, rapid, sensitive, inexpensive, requiring antibody specificity QC). Classify endocrine disorders from hormone-stimulus appropriateness into primary (gland fails to respond to feedback), secondary (external non-hormonal abnormality drives an appropriate gland response, e.g., dietary/GI hypocalcemia causing secondary hyperparathyroidism), tertiary (inappropriate upstream endocrine signal from hypothalamus/pituitary driving an appropriate peripheral gland response), target-tissue resistance (receptor loss or post-receptor uncoupling, e.g., Type 2 diabetes), and transport/clearance abnormalities (e.g., renal failure prolonging hormone half-life).\nTrap: Swapping secondary (non-hormonal stimulus) and tertiary (upstream hormonal signal) classifications, or attributing normal hormone levels with blunted tissue response to altered receptor affinity rather than post-receptor uncoupling.\nLevel: Second-/Third-order.\n\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped directions, or wrong anatomic sites; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    },
    {
        "id": "builtin-ee3",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE3",
        "title": "EE3 — Receptor Signaling: Pathways, Integration and Dysregulation",
        "source": "EE3 Hormones, Receptors and Cell Signaling .pdf",
        "settings": "Difficulty: Hard · Quantity: More · 6 objective clusters",
        "prompt": "Use ONLY the selected source \"EE3 Hormones, Receptors and Cell Signaling .pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school exams and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all signaling diagrams, receptor tables, mutation maps, and pathway cascades through precise verbal descriptions and mechanistic or clinical scenarios.\n\nEnsure broad, nonoverlapping coverage across all six objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 sentences with only decision-relevant clues), nonclinical mechanistic/molecular scenarios, mutation-to-phenotype predictions, and targeted-therapy mechanism items.\n\nObjective 1 — Ligand Chemistry, Receptor Localization, Kinetics & Target Specificity\nTest: Relate ligand polarity (hydrophilic peptides vs. liposoluble steroids) to receptor localization, explain how target-tissue responsiveness depends on receptor expression despite widespread circulating ligand distribution, and contrast signaling speed and mechanism across ligand-gated ion channels (milliseconds, direct ion flux converting chemical to electrical signals, distinct from voltage-gated channels), GPCRs (seconds, indirect metabotropic cascades), kinase-linked receptors (hours), and nuclear receptors (hours). Clarify that IP3 receptors and ryanodine receptors are intracellular ER ion channels rather than plasma membrane receptors.\nTrap: Confusing ligand-gated with voltage-gated ion channels, misclassifying IP3/ryanodine receptors as plasma membrane receptors, or testing unaddressed details of the nitric oxide/carbon monoxide PKG pathway.\nLevel: Second-order.\n\nObjective 2 — GPCR Cycle, Signal Integration & Gαs/Gαi/Gαq Amplification\nTest: Trace heterotrimeric G-protein activation (agonist-induced GDP release, GTP binding at 10x higher intracellular concentration, Gα-GTP dissociation from Gβγ so both activate distinct effectors) and signal termination via intrinsic Gα-GTPase activity (predicting how faster vs. slower GTP hydrolysis alters signal duration). Apply signal integration (opposing Gαs and Gαi effects on adenylyl cyclase, net cAMP, and PKA in myocardial cells, noting Gαi decreases PKA-mediated phosphorylation) and PDE-mediated cAMP breakdown. Contrast Gαs/PKA amplification (simultaneously activating lipase and phosphorylase kinase while inhibiting glycogen synthase, plus nuclear CREB activation) with Gαq/PLCβ cleavage of PIP2 into IP3 (ER Ca2+ release activating calmodulin/CaMK) and DAG (converging with Ca2+ on PKC).\nTrap: Assuming phosphorylation always activates target enzymes (e.g., glycogen synthase), treating Gαi as increasing protein phosphorylation, overlooking Gβγ effector signaling, or forgetting PDE terminates cAMP independently of synthesis.\nLevel: Second-/Third-order.\n\nObjective 3 — RTK Mechanisms, Insulin/IGF1R Branching & Ras/GAP Regulation\nTest: Contrast single-transmembrane-helix RTKs with seven-pass GPCRs, tracing ligand-induced dimerization and trans-autophosphorylation while recognizing the insulin receptor exception (preformed, disulfide-linked complex undergoing conformational change). Distinguish the two insulin/IGF1R branches downstream of IRS tyrosine phosphorylation: GRB2/SOS (GNRP) → Ras-GTP → Raf → MEK → ERK (MAPK pathway controlling growth and differentiation) versus PI3K → PIP3 → PDK1 → AKT (metabolic actions, mTOR translation/autophagy, FOXO metabolic stress phosphorylation). Predict how GNRP (SOS) versus GAP (accelerating monomeric Ras GTP hydrolysis) regulate RTK signaling strength and duration.\nTrap: Describing the insulin receptor as assembling from separate monomers only upon ligand binding, swapping the MAPK (growth/differentiation) and PI3K/AKT (metabolic) branches, or confusing monomeric Ras with heterotrimeric G proteins.\nLevel: Second-/Third-order.\n\nObjective 4 — Cytokine (JAK-STAT) vs. Receptor Serine/Threonine Kinase (TGF-β/Smad)\nTest: Contrast conventional RTKs with cytokine receptors in the JAK-STAT pathway (lacking intrinsic tyrosine kinase activity and relying on associated Janus kinases that trans-phosphorylate, dock, and phosphorylate STAT transcription factor dimers for direct nuclear translocation; roles in immunity, fetal bone development, and late mammary gland development). Contrast both with TGF-β/Activin/BMP receptor serine/threonine kinases (heteromeric cooperation of two type II and two type I subunits, where type II phosphorylates serine/threonine on type I to activate Smad transcription factors).\nTrap: Attributing intrinsic kinase activity to cytokine receptors themselves, assuming TGF-β receptors phosphorylate tyrosine residues or form homodimers like classic RTKs, or swapping STAT and Smad pathways.\nLevel: Second-order.\n\nObjective 5 — Intracellular Nuclear Receptors & ERα Gain-of-Function Resistance\nTest: Explain unliganded glucocorticoid receptor (GR) cytoplasmic sequestration by HSP90 masking the hinge-region nuclear localization signal (NLS), followed by ligand-induced conformational change, HSP90 release, nuclear entry, zinc-finger DNA binding (GRE), and co-activator/co-repressor recruitment. Contrast wild-type ERα inhibition by SERMs (allowing dimerization and chromatin binding while blocking co-activator recruitment) with the gain-of-function ERα Y537S mutation (constitutive estrogen-independent activity plus reduced SERM affinity causing endocrine therapy resistance).\nTrap: Claiming SERMs prevent ERα nuclear entry or DNA binding rather than co-activator recruitment, or attributing ERα Y537S resistance to receptor loss-of-function.\nLevel: Second-/Third-order.\n\nObjective 6 — GPCR Loss-of-Function Mechanisms & Multi-Level Therapeutics\nTest: Classify loss-of-function mutations in seven-pass GPCRs (FSHR, LHCGR causing reproductive dysfunction/hypogonadism) into three distinct mechanisms: misfolding/trafficking defects preventing plasma membrane localization, impaired ligand recognition, and defective downstream signal transduction despite intact ligand binding. Connect pathway dysregulation to multi-level therapeutic targeting: downstream small-molecule inhibitors (capivasertib inhibiting AKT in PI3K/mTOR; adagrasib switching constitutively active KRAS G12C off in MAPK), receptor degraders (elacestrant as a SERD degrading ERα), extracellular cytokine/receptor antibodies, and gene-level JAK-STAT strategies (siRNA/antisense oligonucleotides degrading STAT mRNA to reduce protein expression versus decoy oligonucleotides competing with target DNA binding).\nTrap: Treating all GPCR mutations as ligand-binding defects, confusing mRNA-degrading siRNA/antisense strategies with DNA-binding decoy oligonucleotides, or presenting unapproved JAK-STAT strategies as established clinical approvals.\nLevel: Second-/Third-order.\n\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped branches, or wrong molecular targets; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    },
    {
        "id": "builtin-ee4",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE4",
        "title": "EE4 — Physiology of the Hypothalamus and Pituitary",
        "source": "EE4 Physiology of the Hypothalamus and Pituitary.pdf",
        "settings": "Difficulty: Hard · Quantity: More · 6 objective clusters",
        "prompt": "Use ONLY the selected source \"EE4 Physiology of the Hypothalamus and Pituitary.pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school examinations and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all diagrams, tables, feedback loops, and secretion curves through precise verbal descriptions and mechanistic, quantitative, or clinical scenarios.\nEnsure broad, nonoverlapping coverage across all six objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 sentences with only decision-relevant clues), nonclinical physiological/mechanistic scenarios, laboratory pattern localization items, and pharmacologic/therapeutic reasoning questions.\nObjective 1 — Posterior Pituitary Synthesis vs. Release, Neurophysins & Reflexes\nTest: Emphasize that both ADH (vasopressin) and oxytocin are synthesized in hypothalamic neuronal cell bodies (supraoptic and paraventricular nuclei; ADH predominantly supraoptic, oxytocin predominantly paraventricular), transported axonally via carrier neurophysins (Neurophysin I from prepro-oxytocin-neurophysin I; Neurophysin II from prepro-vasopressin-neurophysin II), and released from posterior pituitary nerve terminals. Apply autosomal dominant neurogenic diabetes insipidus from Neurophysin II mutations, copeptin as an ADH surrogate, stalk disruption impairing release, ADH osmolality/volume-driven renal aquaporin water conservation (complementary to aldosterone), and oxytocin's positive-feedback neuroendocrine reflexes in parturition and milk letdown.\nTrap: Attributing ADH or oxytocin synthesis to the posterior pituitary itself, confusing Neurophysin I with Neurophysin II, or conflating renal water/sodium conservation with de novo electrolyte synthesis.\nLevel: Second-/Third-order.\nObjective 2 — Hypothalamo-Hypophyseal Portal Circulation, Pulsatility & Clearance\nTest: Explain why the two-capillary-bed portal circulation is essential: low-volume localized delivery avoids ~1000-fold systemic dilution, and single-pass clearance prevents recirculating hormones from obscuring subsequent bursts. Connect pulsatile amplitude/frequency coding to receptor sensitivity, explaining why continuous GnRH exposure causes receptor downregulation and pituitary desensitization (used therapeutically to delay puberty for catch-up growth). Contrast peptide granule storage/Ca2+-triggered exocytosis with hepatic plus renal clearance (GH 6–20 min half-life vs. ~1 hour renal-filtration half-life), predicting prolonged hormone half-life in hepatic or renal failure.\nTrap: Attributing GnRH desensitization to hypothalamic exhaustion rather than pituitary receptor downregulation, assuming hypothalamic hormones recirculate to sustain anterior pituitary stimulation, or misinterpreting prolonged hormone half-life in renal/liver failure as primary glandular hypersecretion.\nLevel: Second-/Third-order.\nObjective 3 — Anterior Pituitary Hormone Families & Biosynthetic Relationships\nTest: Contrast the three hormone families: (1) Glycoproteins (FSH, LH, TSH, placental hCG) sharing an identical excess alpha-subunit with a unique, rate-limiting beta-subunit conferring receptor specificity; (2) Somatomammotropins (GH, PRL, placental hCS) with structural overlap, species-dependent receptor cross-reactivity, GI digestion of ingested GH, and non-essentiality of hCS for term pregnancy; and (3) POMC derivatives (ACTH, alpha/beta-MSH, beta/gamma-LPH, beta-endorphin), explaining why loss of cortisol negative feedback increases POMC synthesis and produces hyperpigmentation via MSH/MSH-like activity.\nTrap: Treating the alpha-subunit as rate-limiting or receptor-specific, confusing TSH (thyroid-stimulating hormone) with thyroid hormone, or testing detailed endorphin/MSH mechanisms excluded by the lecturer.\nLevel: Second-order.\nObjective 4 — HPA Axes, Feedback Localization, Stalk Effect & Cross-Regulation\nTest: Localize primary (peripheral gland), secondary (pituitary), and tertiary (hypothalamus) disorders by evaluating stimulus-response appropriateness, recognizing why tertiary defects are harder to detect in peripheral blood and that parathyroid glands are NOT part of a hypothalamic-pituitary feedback axis. Contrast long-loop, short-loop, and feed-forward/central command regulation. Apply tonic hypothalamic stimulation of all anterior hormones EXCEPT prolactin (tonic dopamine/PIH inhibition) to distinguish the stalk effect (decreased FSH, LH, TSH, ACTH, GH with elevated PRL) from complete panhypopituitarism. Incorporate clinical vs. physiological roles of TRH (stimulates TSH and PRL) and somatostatin (inhibits GH and TSH), AVP potentiation of CRH during stress, and thyroid/adrenal hormone requirement for GH synthesis.\nTrap: Predicting decreased prolactin after pituitary stalk transection, placing parathyroid under hypothalamic feedback, or treating TRH as the primary physiological controller of prolactin.\nLevel: Second-/Third-order.\nObjective 5 — Growth Hormone Regulation, Metabolic Actions & Fed/Fasting Dissociation\nTest: Integrate GHRH (dominant stimulator), somatostatin/SRIF (inhibitor mediating IGF-1 feedback), and ghrelin (stimulates GHRH, suppresses SRIF), along with deep-sleep pulsing, hypoglycemia/arginine/leucine/stress stimulation, and pubertal estrogen/aromatization peaks. Contrast direct GH effects (adipose HSL lipolysis, decreased muscle/fat glucose utilization, diabetogenic effect) with indirect IGF-1/somatomedin-C actions (20-hour half-life bound to GH-dependent protein serving as a clinical index; epiphyseal cartilage proliferation). Apply fed vs. fasting dissociation: fed high insulin supports high IGF-1 and anabolic growth, whereas fasting low insulin causes high GH with LOW IGF-1 and catabolic lipid mobilization. Distinguish gigantism, acromegaly, pituitary dwarfism, and IGF-1 deficiency.\nTrap: Expecting IGF-1 to rise alongside GH during fasting, confusing direct diabetogenic GH actions with acute insulin-like IGF-1 effects, or using short-half-life random GH instead of IGF-1 as a stable index of secretory activity.\nLevel: Second-/Third-order.\nObjective 6 — Prolactin Open-Loop Control, Pregnancy/Lactation & Hyperprolactinemia\nTest: Explain open-loop peripheral control of prolactin (no mammary-product feedback) alongside tonic hypothalamic dopamine inhibition. Resolve the pregnancy-versus-postpartum paradox: high placental estrogen/progesterone raises prolactin and supports trophic breast growth during pregnancy while blocking prolactin's metabolic milk-synthesis action until postpartum steroid withdrawal. Contrast the two lactation neuroendocrine reflexes (suckling-induced PRL lowering PIH/dopamine to synthesize milk for the next feeding vs. oxytocin-mediated myoepithelial contraction for current milk letdown), pharmacologic modulation (dopamine antagonists/antipsychotics raising PRL vs. dopamine agonists/bromocriptine lowering PRL), and hyperprolactinemia/prolactinoma inhibition of hypothalamic kisspeptin/GnRH causing amenorrhea/anovulatory infertility in women and gynecomastia/erectile dysfunction/infertility in men.\nTrap: Attributing milk ejection to prolactin or milk synthesis to oxytocin, expecting high estrogen during pregnancy to trigger lactation, or overlooking GnRH/kisspeptin suppression in male hyperprolactinemia.\nLevel: Second-/Third-order.\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped hormones, or wrong anatomic levels; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    },
    {
        "id": "builtin-ee5",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE5",
        "title": "EE5 — Pathology of Hypothalamus and Pituitary",
        "source": "EE5 Pathology of Hypothalamus and Pituitary.pdf",
        "settings": "Difficulty: Hard · Quantity: More · 7 objective clusters",
        "prompt": "Use ONLY the selected source \"EE5 Pathology of Hypothalamus and Pituitary.pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school examinations and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all diagrams, tables, MRI/histology findings, and diagnostic algorithms through precise verbal descriptions and clinical or mechanistic scenarios.\nEnsure broad, nonoverlapping coverage across all seven objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 sentences with only decision-relevant clues), nonclinical mechanistic/localization scenarios, laboratory pattern interpretations, verbal histology comparisons, and management decisions.\nObjective 1 — Sellar Mass Effects, Pituitary Apoplexy & Incidentaloma Management\nTest: Link superior expansion of sellar masses to stretching/compression of crossing nasal retinal fibers at the optic chiasm causing bitemporal hemianopia (as well as scotoma, cranial nerve palsies, or increased intracranial pressure). Distinguish microadenoma (<1 cm) from macroadenoma (>1 cm) and apply the incidentaloma workup (assessing hormonal function first; surgical resection for optic chiasm compression vs. observation for nonfunctioning microincidentalomas). Recognize pituitary apoplexy (acute hemorrhage OR ischemic infarction, typically within a PitNET) from sudden severe thunderclap headache (\"worst headache of life\"), ophthalmoplegia/diplopia, decreased visual acuity, hypopituitarism, and altered consciousness, requiring urgent transsphenoidal decompression and IV glucocorticoids.\nTrap: Attributing bitemporal hemianopia to temporal retinal fiber compression, assuming pituitary apoplexy is exclusively hemorrhagic rather than ischemic or hemorrhagic, or testing giant adenoma (>4 cm) or detailed parasellar extension grading.\nLevel: Second-/Third-order.\nObjective 2 — Posterior Pituitary Syndromes (AVP Deficiency/DI vs. SIAD) & Receptor Pharmacology\nTest: Emphasize hypothalamic synthesis (supraoptic/paraventricular nuclei) and posterior pituitary storage/release of arginine vasopressin (AVP) and oxytocin, distinguishing renal V2 receptors (mediating aquaporin-2 water-channel insertion) from V1a receptors (vascular smooth muscle contraction). Differentiate central DI, nephrogenic DI, gestational DI (placental vasopressinase degrading circulating AVP), and primary polydipsia using supervised water deprivation testing, desmopressin response (increased urine osmolality and decreased urine volume in central DI vs. no response in nephrogenic DI), and equimolar copeptin levels. Contrast DI with SIAD (euvolemic dilutional hypotonic hyponatremia <130 mmol/L, plasma <270 mOsm/kg, urine >300 mOsm/kg, maintained euvolemic by compensatory natriuresis; caused by SCLC, CNS/pulmonary disease, drugs, or nephrogenic SIAD; treated with fluid restriction, vaptans, or hypertonic saline).\nTrap: Calling aquaporin-2 an ADH receptor rather than a water channel, predicting desmopressin responsiveness in nephrogenic DI, or expecting clinical hypervolemia/edema in SIAD.\nLevel: Second-/Third-order.\nObjective 3 — Congenital Hypothalamic-Pituitary Anomalies & Developmental Timing\nTest: Connect dual embryologic origin (Rathke's pouch oral ectoderm for anterior pituitary vs. neuroectoderm for posterior pituitary and hypothalamus) and developmental timing (congenital hypopituitarism manifests earliest as childhood growth failure from GH deficiency before adolescent delayed puberty). Differentiate Kallmann syndrome (defective GnRH neuron migration from olfactory placode causing hypogonadotropic hypogonadism plus anosmia/hyposmia), septo-optic dysplasia (>=2 of optic nerve hypoplasia, pituitary hypoplasia/GH deficiency, midline brain defects), holoprosencephaly (incomplete forebrain cleavage, maternal pregestational diabetes, craniofacial defects), pituitary stalk interruption syndrome/ectopic neurohypophysis (thin/absent stalk, ectopic T1 bright spot at median eminence, GH deficiency, hypoglycemia, micropenis/cryptorchidism), and Rathke's cleft cyst (benign simple cuboidal/columnar epithelium with +/- cilia and goblet cells, thick mucoid fluid; asymptomatic observation vs. drainage for mass effect).\nTrap: Expecting delayed puberty to present before growth failure in congenital hypopituitarism, testing specific congenital gene names (e.g., HESX1, ANOS1, SOX2), or treating a symptomatic Rathke's cleft cyst as a hormone-secreting neoplasm.\nLevel: Second-order.\nObjective 4 — Acquired Hypopituitarism: Sheehan Syndrome, Lymphocytic Hypophysitis & Empty Sella\nTest: Apply the >=75% anterior parenchymal loss threshold and classic sequence of hormone reserve loss (GH > FSH/LH > TSH > ACTH > PRL). Distinguish postpartum Sheehan syndrome (pregnancy lactotroph hypertrophy without increased hypophyseal portal venous blood supply, followed by obstetric hemorrhage/shock causing anterior ischemic necrosis while sparing arterial-supplied posterior pituitary; failure of lactation and vascular collapse) from lymphocytic hypophysitis (autoimmune, F:M 6:1, ~80% coexisting anti-thyroid antibodies/Hashimoto's, CTLA-4 checkpoint inhibitor trigger, inflammatory swelling mimicking PitNET with mass effect, DI, hyperprolactinemia, and hypopituitarism; treated with steroids and hormone replacement). Recognize empty sella syndrome (CSF extension flattening pituitary against fossa floor; primary [obesity, HTN, idiopathic intracranial HTN] vs. secondary; usually an asymptomatic radiological finding).\nTrap: Confusing Sheehan syndrome's ischemic mechanism and posterior sparing with autoimmune lymphocytic hypophysitis, or interpreting empty sella on MRI as anatomical absence of pituitary function.\nLevel: Second-/Third-order.\nObjective 5 — Anterior Pituitary Axis Localization, Pulsatility, Stalk Effect & Hormone Excess/Deficiency\nTest: Apply pulsatile vs. continuous GnRH administration (pulsatile stimulates LH/FSH; continuous desensitizes pituitary GnRH receptors) and paired pituitary-peripheral hormone feedback to localize central vs. primary hypogonadism, primary vs. central adrenal insufficiency (hyperpigmentation via POMC/MSH and hyperkalemia from aldosterone loss favor primary; RAAS preserves aldosterone in central), and primary vs. central hypothyroidism (myxedema/GAG accumulation; thyroid dysgenesis in iodine-sufficient regions vs. iodine deficiency; T4=thyroxine, T3=triiodothyronine). Contrast GH deficiency (proportionate short stature, delayed bone age, fasting hypoglycemia; insulin tolerance test) with GH excess (gigantism before epiphyseal closure vs. acromegaly after; IGF-1 screening and oral glucose tolerance test failure to suppress GH; surgery, somatostatin analogs, cabergoline, pegvisomant). Apply tonic dopamine inhibition to distinguish pituitary stalk compression (\"stalk effect\" elevating PRL) from autonomous lactotroph PitNET (PRL >200 ng/mL favors prolactinoma; correct for macroprolactin), link hyperprolactinemia to GnRH/LH/FSH suppression (amenorrhea/galactorrhea in women with microprolactinomas vs. macroadenomas/ED/gynecomastia in men), and manage with dopamine agonists (discontinued in pregnancy unless mass effect).\nTrap: Expecting hyperpigmentation or aldosterone deficiency in central adrenal insufficiency, using random GH instead of IGF-1/OGTT in acromegaly, or attributing PRL >200 ng/mL solely to stalk compression without favoring prolactinoma.\nLevel: Second-/Third-order.\nObjective 6 — PitNET Pathology, WHO 2022 Classification & Immunohistochemistry\nTest: Explain the WHO 2022 shift from pituitary adenoma/carcinoma to PitNET/metastatic PitNET (reflecting invasive/metastatic potential, where ~30% local invasion alone does not equal metastasis). Distinguish PitNET neoplasia (monomorphic cells in sheets/cords/papillae, rare mitoses, and LOSS/disruption of the type III collagen reticulin framework) from pituitary hyperplasia (intact reticulin). Explain why routine H&E is insufficient and immunohistochemistry is required (lineage transcription factors PIT1 [GH/PRL/TSH], TPIT [ACTH], SF1 [FSH/LH], hormone expression to guide postoperative somatostatin analog therapy, keratins, Ki67), recognize aggressive Crooke cell corticotroph tumors (hyaline cytoplasm), and contrast prolactinoma (most common functional PitNET) with gonadotroph tumors (most common nonfunctioning PitNET, causing mass effects).\nTrap: Equating local invasion with metastatic PitNET, relying on routine H&E instead of reticulin loss and IHC to distinguish hyperplasia or lineage, or testing GNAS/USP8 mutations or densely/sparsely granulated subtype memorization.\nLevel: Second-order.\nObjective 7 — Craniopharyngioma & Hypothalamic Tumors / Nuclear Localization\nTest: Contrast Rathke's-pouch-derived craniopharyngioma (histologically benign but locally infiltrative/malignant behavior, bimodal 5–15 y and 50–75 y, ~75% mass effect, GH deficiency, DI) subtypes: adamantinomatous (children, cystic \"machinery oil\" fluid, calcifications, wet keratin, peripheral epithelial palisading, CTNNB1/beta-catenin, hypothalamic infiltration, higher recurrence) versus papillary (adults, solid \"cauliflower-like\" nonkeratinizing squamous papillae, BRAF p.V600E, rare calcification/infiltration). Contrast pediatric hypothalamic gliomas (mimicking PitNETs) with adult hypothalamic metastases (breast, SCLC, RCC, melanoma) and rare neuronal tumors (gangliocytoma/neurocytoma causing GHRH/acromegaly or SIAD). Localize hypothalamic nuclei to lesion deficits (preoptic: GnRH/sleep/thermoregulation; PVN/SON: AVP/OXT/CRH/TRH; SCN: circadian; anterior: cooling/hyperthermia; posterior: heat conservation/poikilothermia; arcuate: GHRH/dopamine/hyperprolactinemia/appetite; ventromedial: satiety/hyperphagia; mammillary: memory; Frohlich syndrome: obesity + delayed puberty/hypogonadism).\nTrap: Confusing adamantinomatous and papillary craniopharyngioma histology/calcification/age profiles, reversing anterior (hyperthermia) vs. posterior (poikilothermia) hypothalamic temperature lesions, or testing excluded posterior pituitary lobe tumors.\nLevel: Second-/Third-order.\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped lesions, or wrong anatomic levels; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    },
    {
        "id": "builtin-ee6",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE6",
        "title": "EE6 — Medical Treatment of Pituitary Disorders",
        "source": "EE6 Medical Treatment of Pituitary Disorders.pdf",
        "settings": "Difficulty: Hard · Quantity: More · 7 objective clusters",
        "prompt": "Use ONLY the selected source \"EE6 Medical Treatment of Pituitary Disorders.pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school examinations and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all peptide sequences, receptor-selectivity tables, hormone-kinetics graphs, and IVF protocols through precise verbal descriptions and clinical or mechanistic scenarios.\nEnsure broad, nonoverlapping coverage across all seven objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 sentences with only decision-relevant clues), nonclinical structure-activity/pharmacokinetic scenarios, mechanism-of-action items, toxicity/adverse-effect predictions, and therapeutic selection questions.\nObjective 1 — Peptide, Polypeptide & Glycoprotein Hormone Chemistry, Stability & Signaling\nTest: Contrast short peptides (ACTH 39 aa, vasopressin/oxytocin 9 aa, hypothalamic releasing factors 3–44 aa; minimal secondary structure; GPCR signaling via cAMP; <7 min half-life) with polypeptides (GH 191 aa, PRL 198 aa; 4-alpha-helix Class I cytokine structure; JAK2/STAT and MAPK signaling via cytokine receptor dimers; ~30 min plasma half-life extended by slow s.c. absorption and sustained gene expression) and glycoprotein heterodimers (LH, FSH, TSH, placental hCG; identical 89-aa alpha subunit with unique 112–115-aa beta subunit conferring receptor specificity; large-ECD Class A GPCRs increasing cAMP and Ca2+; heavy glycosylation extending half-life >1 hr and 8 hr for hCG). Apply terminal modifications (C-terminal amidation resisting carboxypeptidases; N-terminal Gln-to-pyroGlu resisting aminopeptidases; D-amino acid substitutions retarding peptidase degradation and enhancing receptor affinity).\nTrap: Assigning GPCR signaling to GH/prolactin, treating the common alpha subunit as receptor-specific, or testing which gonadotropin preparations are recombinant versus urinary/natural.\nLevel: Second-/Third-order.\nObjective 2 — Posterior Pituitary Pharmacology: Vasopressin, Desmopressin, Vaptans & Oxytocin\nTest: Contrast vasopressin (equal V1 vasoconstriction and V2 renal collecting-tubule antidiuresis plus Factor VIII/vWF release; GI bleeding, hypotensive crisis) with desmopressin (DDAVP: 1-deamino and 8-D-arginine conferring >1000:1 V2:V1 selectivity; low-dose central DI and oral nocturnal enuresis; high-dose parenteral/intranasal hemophilia A and von Willebrand disease). Explain dilutional hyponatremia toxicity and differentiate conivaptan (i.v. V1/V2 antagonist for hyponatremia/severe heart failure fluid overload) from tolvaptan (oral selective V2 antagonist for hyponatremia). Apply oxytocin (Ile3, Leu8; i.v. titration for labor induction only when cervix is fully dilated, incomplete abortion, and postpartum hemorrhage; intranasal lactation letdown) and its toxicities (uterine rupture, cervical laceration, neonatal trauma, mild BP rise).\nTrap: Using desmopressin for nephrogenic DI or oral desmopressin for hemostasis, prescribing vaptans as routine heart failure therapy, or confusing oxytocin milk letdown with prolactin milk synthesis.\nLevel: Second-/Third-order.\nObjective 3 — Growth Hormone Axis Therapeutics: Somatropin, Mecasermin & Pegvisomant\nTest: Explain why GH therapy requires open cartilaginous epiphyseal growth plates (e.g., 12–13 y.o. vs. fused 16–17 y.o.) and distinguish IGF-1-dependent somatotropic/anabolic bone growth from IGF-1-independent direct diabetogenic effects (reduced glucose uptake, increased lipolysis). Apply recombinant GH indications (pituitary dwarfism, post-renal-transplant catch-up growth in chronic renal failure, Turner/Noonan/Prader-Willi syndromes, SGA, idiopathic short stature, short bowel syndrome) versus mecasermin (recombinant IGF-1 bypassing defective GH receptors in Laron dwarfism) versus pegvisomant (mutated, PEGylated GH receptor antagonist reducing renal/hepatic elimination for somatostatin-resistant acromegaly; blocks peripheral GH action without directly suppressing pituitary tumor growth or GH secretion).\nTrap: Expecting GH to increase height after epiphyseal fusion, treating Laron dwarfism with higher-dose GH, or claiming pegvisomant directly suppresses pituitary tumor GH secretion.\nLevel: Second-/Third-order.\nObjective 4 — Somatostatin Analogs & ACTH/Cosyntropin\nTest: Explain octreotide and lanreotide pharmacokinetics (D-amino acid resistance, depot formulations, greater potency inhibiting GH than insulin release) and apply their four therapeutic indications: acromegaly (incomplete surgical resection), carcinoid syndrome (palliative relief of flushing, diarrhea, bronchoconstriction by inhibiting serotonin/histamine/peptide release without halting tumor growth), WDHA/VIPoma syndrome, and sulfonylurea overdose (suppressing massive endogenous insulin secretion to reverse refractory hypoglycemia). Contrast ACTH (1–39) with cosyntropin (1–24, diagnostic adrenal cortisol stimulation test), explain why oral glucocorticoids replace ACTH in pituitary hypocortisolism, and recognize niche ACTH uses (infantile spasms/West syndrome, steroid-refractory MS/SLE).\nTrap: Claiming octreotide shrinks or cures carcinoid tumors, using cosyntropin for chronic replacement instead of oral glucocorticoids, or testing the commercial price of ACTH gel.\nLevel: Second-order.\nObjective 5 — Gonadotropins, Hypogonadism & Controlled Ovarian Stimulation (IVF)\nTest: Match FSH (granulosa aromatase/estradiol, Sertoli spermatogenesis) and LH/hCG (theca androgens, ovulation, granulosa luteinization/progesterone, Leydig testosterone) to clinical uses: hypogonadotropic women (FSH 7–12 days tracked by serum E2, then hCG for ovulation), hypogonadotropic men (testosterone/hCG plus FSH if needed), cryptorchidism (hCG to induce descent and reduce future malignancy risk), and IVF step sequencing (GnRH agonist OR antagonist to suppress endogenous LH/FSH → exogenous FSH ~2–3 days after menses → hCG trigger shot at 16–18 mm follicle size with oocyte retrieval ~36 hr later → progesterone after oocyte collection to prepare secretory endometrium for implantation). Predict adverse effects: ovarian hyperstimulation syndrome (capillary leak from ~15 hyperstimulated follicles causing ascites, intravascular volume depletion, thromboembolism, renal failure), multiple births (~20%), and male gynecomastia.\nTrap: Administering hCG before follicular maturation, omitting luteal progesterone support, or testing detailed clinical IVF protocol selection beyond the pharmacologic options.\nLevel: Second-/Third-order.\nObjective 6 — GnRH Agonists vs. Antagonists & Castration-Resistant Prostate Cancer\nTest: Contrast pulsatile gonadorelin (q30–60 min pump for hypothalamic infertility) with continuous GnRH superagonists (leuprolide [D-Leu6, ethylamide], nafarelin, goserelin, histrelin, triptorelin; receptor desensitization/downregulation → chemical castration; initial ~65% testosterone flare in first 3 days) and GnRH antagonists (degarelix, ganirelix, cetrorelix, abarelix; immediate competitive blockade with 96% day-3 testosterone drop and NO initial flare; both reach castrate <50 ng/dL by ~4 weeks). Apply indications (prostate cancer, endometriosis, central precocious puberty preventing premature epiphyseal closure, uterine fibroids, IVF) and chronic osteoporosis risk. Manage castration-resistant prostate cancer driven by adrenal androgens (DHEA, androstenedione) using abiraterone (17alpha-hydroxylase/CYP17A1 inhibitor blocking adrenal androgen AND cortisol synthesis, requiring glucocorticoid replacement) plus androgen receptor antagonists (bicalutamide, nilutamide, enzalutamide).\nTrap: Expecting continuous leuprolide to sustain LH/FSH elevation, attributing an initial testosterone flare to degarelix, or omitting glucocorticoid replacement with abiraterone.\nLevel: Second-/Third-order.\nObjective 7 — Tuberoinfundibular Dopamine, Antipsychotic Hyperprolactinemia & D2 Agonists\nTest: Explain why typical antipsychotics (e.g., haloperidol) cause infertility and amenorrhea: D2 receptor blockade removes tonic tuberoinfundibular dopamine inhibition, making increased prolactin release the initiating trigger that secondarily suppresses LH/FSH. Contrast ergot D2 agonists bromocriptine (8-hr duration, 2–3x daily) and cabergoline (14-day duration, 2x weekly, preferred with less nausea/vomiting), explaining why prolactinoma doses are much lower than Parkinson's disease doses (anterior pituitary lies outside the blood-brain barrier), high efficacy (85% tumor shrinkage/PRL reduction; ~75% ovulatory restoration), and paradoxical GH suppression in acromegaly ONLY when tumors co-secrete both GH and prolactin.\nTrap: Identifying decreased LH/FSH rather than increased prolactin as the initiating antipsychotic trigger, requiring CNS penetration/Parkinsonian doses for prolactinomas, or using cabergoline for pure GH-secreting acromegaly.\nLevel: Second-/Third-order.\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped drug classes, or wrong clinical timing; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    },
    {
        "id": "builtin-ee7",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE7",
        "title": "EE7 — Posterior Pituitary Hormones",
        "source": "EE7 Posterior Pituitary Hormones.pdf",
        "settings": "Difficulty: Hard · Quantity: More · 7 objective clusters",
        "prompt": "Use ONLY the selected source \"EE7 Posterior Pituitary Hormones.pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school examinations and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all osmotic-threshold graphs, fluid-deficit equations, water deprivation tables, and receptor diagrams through precise verbal descriptions and clinical, quantitative, or mechanistic scenarios.\nEnsure broad, nonoverlapping coverage across all seven objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 sentences with only decision-relevant clues), quantitative water-balance and deficit calculations, laboratory pattern interpretations, neurosurgical postoperative reasoning, and pharmacologic safety/mechanism items.\nObjective 1 — Plasma Osmolality, Cell Volume & Salt vs. Water Homeostasis\nTest: Contrast intravascular volume control (regulated via renal sodium output and intake) with plasma osmolality/tonicity control (tightly regulated within +/-2% around 280–290 mOsm/kg via AVP and thirst). Apply effective plasma osmolality (2[Na+] + 2[K+] + Glucose/18, versus measured osmolality which also includes urea/BUN/2.8) and the fact that cell membranes are far more permeable to water than to NaCl to predict cell swelling in hyponatremia versus cell shrinkage in hypernatremia or hyperglycemia.\nTrap: Attributing osmolality homeostasis primarily to sodium regulation rather than water balance, or treating urea as an effective solute driving transmembrane water shifts.\nLevel: Second-order.\nObjective 2 — Hypothalamic AVP Synthesis, Osmotic vs. Hemodynamic Control & Thirst Thresholds\nTest: Contrast magnocellular neurons (PVN/SON cell bodies projecting to the posterior pituitary for water balance, co-releasing equimolar copeptin and neurophysin) with parvocellular neurons (median eminence portal delivery to anterior pituitary corticotrophs for ACTH). Explain why AVP activates at a lower osmotic threshold (~280 mOsm/kg, achieving near-maximal urine concentration at AVP ~5 pg/mL and plasma osmolality ~290 mOsm/kg) than thirst (conserving water before replenishing losses). Contrast osmoreceptors (sensitive to 1–2% osmolality rises) with baroreceptors/volume receptors (requiring >=10% volume or BP drop but driving AVP >=20 pg/mL with vasoconstriction), plus non-osmotic stimuli (pain, severe nausea, stress, medications) and inhibitors (alcohol, corticosteroids, increased volume/pressure).\nTrap: Placing osmosensors inside the blood-brain barrier, predicting further urine concentration above maximal AVP levels (~5 pg/mL), or claiming baroreceptors are more sensitive than osmoreceptors to small physiological changes.\nLevel: Second-/Third-order.\nObjective 3 — Renal Collecting Duct Mechanism, AVP Receptors & Quantitative Solute Flexibility\nTest: Trace basolateral V2 receptor (Gs -> adenylyl cyclase -> cAMP -> PKA) signaling inserting homotetrameric aquaporin-2 water channels into the apical membrane so water moves passively down the medullary osmotic gradient (exiting via basolateral AQP3/AQP4). Contrast V1 (Gq; vascular smooth muscle vasoconstriction, platelet aggregation/hemostasis, hepatocyte glycogenolysis), V2 (Gs; distal tubule/collecting duct AQP2 water reabsorption), and V3/V1b (Gq; anterior pituitary corticotroph ACTH release). Calculate daily water intake flexibility from solute load and nonrenal losses (e.g., 500 mOsm/day solute + 0.5 L nonrenal loss requiring 10.5 L/day at 50 mOsm/L without AVP versus 1.0 L/day at 1000 mOsm/L with maximal AVP).\nTrap: Describing AVP as actively pumping water against a gradient, generalizing Gs signaling to V1/V3 receptors, or calling aquaporin-2 an ADH receptor rather than a water channel.\nLevel: Second-/Third-order.\nObjective 4 — Hypernatremia Evaluation, Free-Water Deficit & Chronic Correction Safety\nTest: Categorize hypernatremia by volume status (hypovolemic excessive free-water loss via skin/lungs/GI/kidneys or inadequate water intake/adipsia vs. euvolemic/hypervolemic salt overload, which is transient unless renal function is impaired or immature as in neonates). Apply the free-water deficit equation (Weight x 0.6 x [(Measured Na - Target Na) / Target Na], using an intermediate target like 145 mmol/L for severe hypernatremia and prioritizing isotonic resuscitation first if severe hypovolemia/shock is present). Explain why chronic or unknown-duration hypernatremia must be lowered no faster than 0.5 mmol/L/hr (10–12 mmol/L/day): accumulated intracellular idiogenic osmoles cannot exit rapidly, so overly rapid correction drives water into brain cells and causes cerebral edema.\nTrap: Assuming persistent hypernatremia from salt overload occurs with intact kidneys, forgetting isotonic resuscitation before free-water correction in shock, or attributing cerebral edema to overly rapid correction of acute rather than chronic hypernatremia.\nLevel: Second-/Third-order.\nObjective 5 — Etiologies of AVP Deficiency vs. Resistance & Postoperative Triple-Phase Response\nTest: Contrast AVP deficiency (congenital midline defects; autosomal dominant misfolded preprovasopressin ER accumulation causing neuronal apoptosis with preserved function during year 1 and presentation at ages 2–5; Wolfram/DIDMOAD; acquired neurosurgery as #1 inpatient cause; pituitary stalk vulnerability to germinoma, histiocytosis, sarcoidosis, craniopharyngioma) with AVP resistance (X-linked V2R 7-TM GPCR mutations vs. AD/AR AQP2 channel mutations; acquired hypercalcemia, hypokalemia, renal disease, chronic lithium, and medullary washout in primary polydipsia). Apply the post-neurosurgical triple-phase response: Phase 1 (0.5–2 d DI from edema/impaired release—distinguish from intraoperative fluid overload via serum Na/osmolality, and avoid early long-acting DDAVP), Phase 2 (1–10 d SIADH from uncontrolled release by necrotic neurons—longer duration predicts permanent deficit), and Phase 3 (permanent DI from >80–90% neuronal loss).\nTrap: Diagnosing primary AVP disorders before excluding hyperglycemia/glucosuria, hypercalcemia, and hypokalemia; giving long-acting DDAVP during Phase 1 post-neurosurgery; or mistaking intraoperative fluid overload diuresis for Phase 1 DI.\nLevel: Second-/Third-order.\nObjective 6 — Diagnostic Workup of Polyuria–Polydipsia (Water Deprivation, AVP Challenge & Copeptin)\nTest: Evaluate polyuria–polydipsia (>1.5–2 L/m2/day, nocturnal drinking/voiding, water preference) using simultaneous serum and urine osmolality: serum Osm >300 with urine Osm <300 confirms DI, whereas urine Osm >600 or serum Osm <270 excludes DI. Interpret supervised water deprivation testing (stop for tachycardia/hypovolemia rather than relying on body weight loss alone in heavy water drinkers; primary polydipsia causes reversible medullary washout mimicking partial DI) and exogenous aqueous vasopressin challenge (>=2-fold urine Osm rise indicates AVP deficiency vs. minimal/no rise indicating AVP resistance). Apply equimolar copeptin testing: baseline copeptin >21.4 pmol/L diagnoses nephrogenic DI without water deprivation, and hypertonic saline-stimulated copeptin (raising Na >150 mmol/L: <4.9 pmol/L central DI vs. >4.9 pmol/L primary polydipsia) outperforms indirect water deprivation.\nTrap: Stopping water deprivation solely for weight loss without hyperosmolarity/hypovolemia, misinterpreting primary polydipsia washout as complete DI, or swapping copeptin thresholds between central and nephrogenic DI.\nLevel: Third-order.\nObjective 7 — Pharmacologic Management of AVP Deficiency, Urine Breakthrough & Neonatal Challenges\nTest: Link desmopressin (DDAVP) structural modifications to pharmacology: N-terminal deamination of Cys1 resists enzymatic degradation (extending half-life from ~5 min to ~12 hr), while replacing L-Arg8 with D-Arg8 confers selective V2R agonism and minimizes V1 vasoconstriction. Explain why oral DDAVP dosing must allow daily urine breakthrough (preventing dose stacking, water retention, and dilutional hyponatremia alongside fluid restriction). Resolve the neonatal management dilemma: exclusively liquid milk nutrition makes fluid restriction incompatible with caloric/growth requirements, necessitating low-solute diet plus thiazide diuretics (chlorothiazide +/- amiloride) or carefully titrated intermittent low-dose DDAVP.\nTrap: Prescribing continuous maximal DDAVP without urine breakthrough or fluid restriction, treating neonates with standard fluid-restricted regimens, or testing granular unlectured perioperative infusion protocols.\nLevel: Second-/Third-order.\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped receptors/thresholds, or wrong clinical timing; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    },
    {
        "id": "builtin-ee8",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE8",
        "title": "EE8 — Physiology of Growth Hormone and Prolactin",
        "source": "EE8 Physiology of Growth Hormone and Prolactin .pdf",
        "settings": "Difficulty: Hard · Quantity: More · 6 objective clusters",
        "prompt": "Use ONLY the selected source \"EE8 Physiology of Growth Hormone and Prolactin .pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school examinations and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all secretion curves, fed/fasting diagrams, alveolar schematics, and mid-parental height formulas through precise verbal descriptions and clinical, quantitative, or mechanistic scenarios.\nEnsure broad, nonoverlapping coverage across all six objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 sentences with only decision-relevant clues), nonclinical physiological/mechanistic scenarios, quantitative calculations, and laboratory/hormone-profile interpretations.\nObjective 1 — GH Synthesis, Binding Proteins, Half-Life & Thyroid Hormone Permissiveness\nTest: Explain why growth hormone (90% 22 kDa, 10% 20 kDa; ~50% bound to specific plasma binding proteins; short 20–30 min half-life via active hepatic metabolism plus glomerular filtration/renal cell metabolism) exhibits altered clearance in hepatic or renal failure. Contrast tonic hypothalamic GHRH stimulation (stalk disruption lowers GH) and thyroid hormone's nuclear-receptor requirement for normal GH synthesis by differentiating isolated childhood GH deficiency (proportionate short stature with preserved neurodevelopment) from congenital hypothyroidism/cretinism (abnormal body proportions, impaired CNS development/intellectual disability, plus short stature partly due to reduced GH).\nTrap: Assuming GH circulates entirely free like most peptides, attributing GH's 20–30 min half-life solely to passive renal filtration, or attributing intellectual disability to isolated GH deficiency.\nLevel: Second-order.\nObjective 2 — GH Secretory Regulation, IGF-1 Feedback Integration & Diagnostic Testing\nTest: Integrate dual hypothalamic control (GHRH stimulation vs. somatostatin/SST inhibition) with IGF-1 (somatomedin-C) as the primary peripheral negative feedback regulator (bound to IGFBP-3 with a 12–15 hr half-life, integrating pulsatile GH bursts primarily by stimulating hypothalamic SST and reducing GHRH). Apply physiological stimuli (largest peak during early deep sleep, greater in males than females who have higher basal levels; fasting/hypoglycemia; alpha-adrenergic exercise; arginine; traumatic/psychogenic stress; ghrelin rising ~30 min before hunger; pubertal sex steroids) and explain why pulsatility prevents receptor desensitization and makes random GH sampling unreliable compared with arginine stimulation testing.\nTrap: Attributing IGF-1 negative feedback primarily to direct pituitary inhibition rather than hypothalamic SST/GHRH modulation, relying on random GH levels to diagnose deficiency, or testing unestablished cellular mechanisms of hypoglycemia-induced GH release or ghrelin's physiological role.\nLevel: Second-/Third-order.\nObjective 3 — GH Signaling (JAK2-STAT), Direct vs. Indirect Actions & Dual-Effector Bone Growth\nTest: Link GH receptor JAK2-STAT signaling to nuclear GHRE transcription/translation of IGF-1, IGFBP-3, and ALS. Contrast direct GH metabolic actions (stimulating adipose hormone-sensitive lipase/HSL and inhibiting LPL for lipolysis/FFA release; decreasing peripheral glucose uptake in skeletal muscle by interfering with insulin—a glucose-sparing, diabetogenic effect that limits athletic abuse despite increased lean body mass) with indirect IGF-1 anabolic actions (muscle amino acid uptake, protein synthesis, nitrogen retention). Apply the dual-effector theory (liver igf1-/- knockout reduces plasma IGF-1 ~75% yet growth persists via local bone IGF-1): GH differentiates growth-plate chondrocyte precursors and stimulates local IGF-1 for clonal expansion, requiring both GH and IGF-1 (plus nutrition and thyroid hormone) for normal linear growth.\nTrap: Attributing peripheral insulin resistance/lipolysis to IGF-1 rather than direct GH signaling, claiming hepatic IGF-1 alone is sufficient without direct GH chondrocyte action, or testing granular biochemical JAK-STAT intermediates.\nLevel: Second-/Third-order.\nObjective 4 — Lifespan Growth Trajectory, Genetic Potential & Clinical GH Disorders\nTest: Contrast intrauterine growth (largely GH-independent, ~22–24 in at birth) with postnatal GH/IGF-1-dependent growth, prepubertal childhood, the pubertal growth spurt (estrogen—including male testosterone aromatization—amplifying GH; earlier female puberty giving males ~2 extra prepubertal growth years), and post-epiphyseal closure (GH shifts to a predominantly metabolic role before declining into senescence; GH replacement does not prevent aging). Apply the mid-parental height formula (Boys: [Father + Mother + 5 in]/2 or +13 cm; Girls: [Father - 5 in + Mother]/2 or -13 cm) and differentiate pituitary dwarfism (low GH, low IGF-1, preserved reproduction if isolated), Laron dwarfism (GH receptor defect -> high GH, low IGF-1; exogenous IGF-1 partially restores growth), gigantism (childhood GH excess), and acromegaly (adult GH excess after epiphyseal closure).\nTrap: Attributing intrauterine growth restriction to fetal GH deficiency, predicting normal adult stature from IGF-1 monotherapy in Laron syndrome, or treating the +/-30% conceptual estimate as a validated clinical prediction rule.\nLevel: Second-/Third-order.\nObjective 5 — Fed vs. Fasting Metabolic Dissociation (\"Survival Over Growth\")\nTest: Contrast GH, insulin, and IGF-1 responses across nutritional states: (1) protein intake/fed state (increased insulin, GH, and IGF-1 -> protein synthesis and growth), (2) carbohydrate intake (increased insulin, decreased GH, unchanged IGF-1 -> caloric storage), and (3) ordinary postabsorptive fasting (decreased insulin, increased GH, and DECREASED IGF-1 -> decreased protein synthesis/growth and increased lipid mobilization). Explain \"survival over growth\" (preserving glucose/energy for brain function and physical activity during energy scarcity) and recognize that low insulin/nutrient scarcity—not direct GH inhibition—explains reduced hepatic IGF-1 during fasting.\nTrap: Assuming IGF-1 always rises when GH rises during fasting, interpreting the fasting diagram arrow as direct GH inhibition of hepatic IGF-1, or restricting fasting dissociation to prolonged multi-day starvation.\nLevel: Third-order.\nObjective 6 — Prolactin Control, Mammary Development, Lactation & Hyperprolactinemia\nTest: Explain tonic hypothalamic dopamine (PIH) inhibition (pituitary stalk disruption increases PRL while lowering all other anterior hormones), suckling-induced spinal-hypothalamic disinhibition (open-loop positive feedback suppressing dopamine), TRH pituitary reserve testing vs. physiological suckling, and dopamine agonist/antagonist modulation. Trace mammary development (estrogen -> ducts; progesterone -> alveoli; breast size from fat depots) and pregnancy-lactation dissociation (high placental estrogen/progesterone plus PRL/hGHv/hCS and permissive insulin/cortisol/thyroxine drive trophic maturation while blocking PRL's metabolic milk synthesis until postpartum sex-steroid withdrawal and incomplete epithelial tight junctions allow maternal Ig entry into colostrum, followed by transition and mature milk). Contrast PRL (secretory epithelial cells -> next feeding) vs. oxytocin (myoepithelial cells -> current milk ejection), explain why progestin-only contraception preserves milk volume better than estrogen pills, and link hyperprolactinemia/prolactinoma to GnRH pulse suppression (lactational amenorrhea, female anovulatory infertility, male gynecomastia/ED/infertility).\nTrap: Attributing milk ejection to prolactin or milk synthesis to oxytocin, predicting milk secretion during pregnancy from elevated PRL, or recommending estrogen-containing oral contraceptives during lactation.\nLevel: Second-/Third-order.\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped hormone pairs, or wrong physiologic states; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    },
    {
        "id": "builtin-ee9",
        "builtin": true,
        "group": "lecture",
        "lecture": "EE9",
        "title": "EE9 — Physiologist and Clinician Mini-Case Study",
        "source": "EE9 Physiologist and Clinician Mini-Case Study.pdf",
        "settings": "Difficulty: Hard · Quantity: More · 8 objective clusters",
        "prompt": "Use ONLY the selected source \"EE9 Physiologist and Clinician Mini-Case Study.pdf\" to generate NBME-style single-best-answer questions for medical students preparing for demanding school examinations and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all clinical cases, hormone feedback diagrams, diagnostic flowcharts, and metabolic profiles through precise verbal descriptions and mechanistic or quantitative scenarios.\nEnsure broad, nonoverlapping coverage across all eight objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 sentences with only decision-relevant clues), laboratory localization and suppression/stimulation interpretations, mechanism-of-disease questions, and pharmacologic/postoperative management decisions.\nObjective 1 — Prolactinoma, Hyperprolactinemia Differential & Pituitary Stalk Dynamics\nTest: Connect male (erectile dysfunction, decreased libido, gynecomastia, galactorrhea, low testosterone) and female (amenorrhea, galactorrhea) hyperprolactinemia to prolactin-mediated suppression of kisspeptin (Kiss-1) and pulsatile GnRH, lowering LH/FSH. Localize bilateral temporal/peripheral visual field loss to optic chiasm compression by a sellar mass, and select cabergoline (or bromocriptine) as first-line medical therapy rather than surgery, monitoring PRL fall (~4 wk), visual fields, and gonadal recovery. Apply the hyperprolactinemia differential: exclude dopamine-blocking medications (e.g., risperidone), pregnancy (estrogen-driven PRL rise and physiological pituitary enlargement), and primary hypothyroidism (high TRH cross-stimulating lactotrophs and reversible pituitary enlargement that resolves with thyroid replacement rather than neurosurgery). Contrast anterior pituitary hormone synthesis with hypothalamic synthesis of ADH/oxytocin, and explain how stalk/portal disruption lowers other anterior hormones while raising prolactin further.\nTrap: Recommending surgery first for prolactinoma, attributing bitemporal visual loss to the optic nerve rather than the optic chiasm, or sending a pregnant or severely hypothyroid patient with pituitary enlargement to neurosurgery.\nLevel: Second-/Third-order.\nObjective 2 — Acromegaly, GH/IGF-1 Dynamics & Postoperative Pituitary Management\nTest: Contrast adult GH excess after epiphyseal closure (thickened bone/cartilage, jaw protrusion, median/digital nerve compression, bitemporal hemianopia) with childhood GH excess before epiphyseal closure (tall stature crossing growth percentiles). Apply the diagnostic principle \"stimulate suspected deficiency, suppress suspected excess\": avoid random GH levels, screen with IGF-1 (longer half-life integrating pulsatile output), and confirm with oral glucose suppression testing (glucose fails to suppress GH). Integrate hypothalamic GHRH/somatostatin (octreotide/lanreotide) and IGF-1 feedback, direct GH metabolic actions (lipolysis/FFA release and insulin resistance limiting GLUT4 uptake while sparing GLUT1 in brain/RBCs, contributing to pubertal T1DM presentation), and neonatal hypopituitarism/septo-optic dysplasia (hypoglycemia, jaundice, nystagmus requiring GH). For pituitary surgery, emphasize baseline hormone assessment, postoperative ADH monitoring (polyuria), and checking cortisol and thyroid before discharge—always replacing glucocorticoids BEFORE thyroid hormone to prevent adrenal crisis (noting perioperative dexamethasone masks cortisol deficiency).\nTrap: Using random GH to diagnose excess/deficiency, replacing thyroid hormone before cortisol after pituitary surgery, or testing unemphasized acromegaly predisposition syndromes (MEN1, Carney complex) as primary recall items.\nLevel: Second-/Third-order.\nObjective 3 — Type 1 Diabetes, Glucose Transporters, DKA/HHS & Insulin Pumps\nTest: Interpret low C-peptide (1:1 proinsulin cleavage, longer half-life than insulin) as β-cell loss in Type 1 diabetes, and explain hyperglycemia and ketogenesis via loss of GLUT4 (muscle/fat) uptake, loss of paracrine α-cell glucagon suppression, and disinhibited hormone-sensitive lipase/reduced LPL supplying FFAs for hepatic β-oxidation. Contrast GLUT1 (insulin-independent: BBB/brain, RBCs, placenta) and GLUT2 (pancreas, liver, kidney) with GLUT4 (muscle, fat). Explain why glucose metabolism inside β-cells is the primary insulin regulator (amplified by GLP-1/GIP) and why sulfonylureas (binding the SUR subunit of K_ATP channels) fail without functioning β-cells. Apply electrolyte/osmolality reasoning: glucose-corrected sodium (hyperglycemia shifts water out of cells), hyperkalemia/K+ shifts, DKA bicarbonate consumption, hyperosmolar hyperglycemic state (>300 mOsm/kg with severe hyperglycemia), 75-g OGTT cutoffs (~100 fasting; 140 and 200 mg/dL 2-hr), and rapid DKA from kinked insulin-pump tubing (short-acting insulin only, no long-acting glargine/detemir depot).\nTrap: Expecting sulfonylureas or GLP-1 agents to work in β-cell-depleted T1DM, interpreting hyperglycemia-diluted sodium without glucose correction, or treating pump-delivered insulin as having a long-acting basal depot.\nLevel: Second-/Third-order.\nObjective 4 — Insulinoma, Counterregulatory Hormones & Permissive Cortisol\nTest: Differentiate endogenous hyperinsulinemic hypoglycemia (insulinoma: fasting glucose <50 mg/dL, elevated insulin AND elevated C-peptide, morning neuroglycopenic symptoms resolving with breakfast) from exogenous insulin overdose (elevated insulin with LOW C-peptide). Explain sympathetic counterregulation (catecholamines causing palpitations/tremor while stimulating islet glucagon and inhibiting insulin) and contrast rapid catecholamine/glucagon responses with cortisol's slower, permissive role (preserving basal diurnal rhythm with an overall rise during prolonged fasting so other counterregulatory hormones function effectively).\nTrap: Misidentifying exogenous insulin overdose as insulinoma when C-peptide is low, or expecting cortisol to act as the rapid first-responder hormone during acute hypoglycemia.\nLevel: Second-/Third-order.\nObjective 5 — Primary vs. Secondary Hyperparathyroidism & Calcium-Phosphate-Vitamin D-FGF23 Axis\nTest: Distinguish primary hyperparathyroidism (hypercalcemia, hypophosphatemia, inappropriately elevated PTH, fragility fracture) from secondary hyperparathyroidism (appropriate PTH rise due to renal failure, vitamin D deficiency, or malabsorption). Trace PTH mechanisms: indirect osteoclast activation via osteoblast RANKL signaling, inhibition of proximal tubule phosphate reabsorption (major ~30% shift from >90% to ~60%), fine-control distal tubule Ca2+ reabsorption (~5%), and renal 1α-hydroxylase activation (25-OH-D to 1,25-(OH)2D). Identify the three drivers of 1α-hydroxylase (increased PTH, decreased Ca2+, and decreased phosphate via decreased bone-derived FGF23 removing vitamin D inhibition independently of PTH; recognize FGF23 is elevated in one form of rickets), and note calcitonin's limited routine role in humans.\nTrap: Diagnosing secondary hyperparathyroidism in the setting of hypercalcemia, having PTH bind osteoclasts directly, measuring 1,25-(OH)2D instead of 25-OH-D for vitamin D stores, or testing excluded endocrine disease grid/rickets details.\nLevel: Second-/Third-order.\nObjective 6 — Primary Hypothyroidism (Hashimoto Thyroiditis), Deiodination & Levothyroxine Kinetics\nTest: Integrate clinical hypometabolism (fatigue, cold intolerance, weight gain from low BMR, constipation, dry skin, brittle hair, reduced-EPO anemia, bradycardia—after excluding endurance athlete physiology) with labs (elevated TSH, low T4/T3, negative TSH-R antibody ruling out Graves, positive thyroid antibodies reflecting lymphocytic exposure of TPO/thyroglobulin). Explain pituitary T4-to-T3 conversion for negative feedback, deiodination yielding active T3 or inactive reverse T3 depending on which iodine is removed, and why TSH rises before T4/T3 fall below reference intervals. Justify oral levothyroxine (T4) over T3 based on its ~7-day half-life requiring 4–5 half-lives (~4–5 weeks) to reach steady state before rechecking levels.\nTrap: Attributing bradycardia to hypothyroidism without checking athletic conditioning, rechecking levothyroxine labs after 1–2 days instead of 4–5 weeks, or testing excluded pituitary deiodinase subtypes or T3 psychiatric/cardiac uses.\nLevel: Second-order.\nObjective 7 — Cushing Syndrome Localization, Pediatric Growth Clue & Post-Adrenalectomy Recovery\nTest: Distinguish Cushing syndrome (exogenous glucocorticoids first, pituitary Cushing disease with high ACTH, ectopic ACTH with markedly elevated ACTH and POMC-mediated hyperpigmentation, and adrenal tumor with suppressed ACTH) using late-night salivary cortisol and suppression testing (noting intermittent secretion in PPNAD). Recognize the pediatric endocrine red flag of rising weight percentile coupled with falling height percentile. Manage unilateral adrenalectomy by discharging the patient on temporary glucocorticoid replacement with stress-dose teaching until the chronically suppressed contralateral adrenal gland recovers morning cortisol output.\nTrap: Failing to rule out exogenous glucocorticoids, omitting temporary glucocorticoid replacement and stress-dose teaching after unilateral adrenalectomy, or overlooking falling height percentile as an endocrine clue in an overweight child.\nLevel: Second-/Third-order.\nObjective 8 — Primary Adrenal Insufficiency (Addison Disease) & Autoimmune Polyglandular Syndromes\nTest: Differentiate primary adrenal insufficiency (loss of BOTH cortisol and aldosterone: hypotension/dizziness, nausea, hypoglycemia, salt craving/renal Na+ wasting, K+ retention, and POMC/ACTH/MSH-mediated hyperpigmentation in oral mucosa and non-sun-exposed skin) from secondary/pituitary hypoadrenocorticism (low ACTH, preserved aldosterone). Treat with glucocorticoid plus fludrocortisone (and supplemental salt in salt-wasting infants if craving recurs). Apply the etiologic flowchart (short ACTH/Synacthen test + plasma ACTH -> adrenal antibodies: positive + hypoparathyroidism/candidiasis = APS 1; positive + autoimmune thyroid/T1DM = APS 2; negative in males -> plasma VLCFA for adrenoleukodystrophy), and recognize associated clues: megaloblastic anemia (pernicious anemia/intrinsic factor deficiency) and unexpectedly falling glucose/A1c in Type 1 diabetes signaling emerging adrenal insufficiency.\nTrap: Expecting aldosterone deficiency or mucosal hyperpigmentation in secondary pituitary ACTH deficiency, missing adrenoleukodystrophy (VLCFA) in an antibody-negative male, or overlooking falling A1c in T1DM as a clue to emerging adrenal insufficiency.\nLevel: Second-/Third-order.\nEnforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped hormones/transporters, or wrong diagnostic/management steps; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails."
    }
];

export const DEFAULT_DECKS = [
    {
        "id": "builtin-ee1-ee9-comprehensive",
        "builtin": true,
        "title": "EE1–EE9 — Cross-Lecture Integration Review",
        "collection": "EE1–EE9",
        "created_at": "2026-11-29T18:00:00.000Z",
        "questions": [
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-1",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-1",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Amine secretory granules vs. steroid ultrastructure",
                "study_skill": "morphology",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "An endocrine biopsy shows cells packed with electron-dense secretory granules rather than abundant smooth ER or lipid droplets, yet the hormone secreted is a tyrosine-derived amine rather than a peptide. Which hormone and receptor pairing fits these cells?",
                "options": [
                    "Epinephrine activating rapid cell-surface adrenergic GPCRs",
                    "Thyroxine (T₄) activating intracellular nuclear transcription receptors",
                    "Cortisol diffusing across membranes to dissociate cytoplasmic HSP90",
                    "Aldosterone binding mineralocorticoid receptors inside collecting ducts"
                ],
                "correct_index": 0,
                "explanation": "Step 1. Adrenal medullary chromaffin cells store tyrosine-derived catecholamines (80% epinephrine, 20% norepinephrine) in electron-dense secretory granules and signal rapidly through plasma-membrane GPCRs. Step 2. By contrast, tyrosine-derived thyroid hormones (T₃/T₄) behave like lipophilic steroids via intracellular nuclear receptors, and steroid-producing cells lack secretory granules and show abundant smooth ER and lipid droplets.",
                "choice_rationales": [
                    "Correct: epinephrine is a tyrosine-derived amine stored in chromaffin secretory granules that acts rapidly on cell-surface GPCRs.",
                    "Incorrect: T₃ and T₄ are tyrosine-derived amino acid hormones, but they are stored extracellularly in follicular colloid rather than intracellular dense secretory granules and act on nuclear receptors.",
                    "Incorrect: cortisol is a cholesterol-derived steroid synthesized on demand in smooth ER/mitochondria without secretory granules.",
                    "Incorrect: aldosterone is a lipid-soluble steroid synthesized in zona glomerulosa cells rich in smooth ER and lipid droplets without dense secretory granules."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-2",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-2",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Spare-receptor downregulation: Kd vs. EC₅₀ vs. Eₘₐₓ",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "In a target tissue with spare receptors (such as insulin-responsive muscle needing only ~10% occupancy for maximal effect), chronic hyperinsulinemia downregulates surface receptor number by 50% without altering receptor structure. How do Kd, EC₅₀, and maximal biological response (Eₘₐₓ) change?",
                "options": [
                    "Kd increases, EC₅₀ stays unchanged, and Eₘₐₓ falls by 50%",
                    "Kd stays unchanged, EC₅₀ increases (lower sensitivity), and Eₘₐₓ stays preserved",
                    "Kd stays unchanged, EC₅₀ stays unchanged, and Eₘₐₓ falls by 50%",
                    "Kd decreases (higher affinity), EC₅₀ decreases, and Eₘₐₓ rises above baseline"
                ],
                "correct_index": 1,
                "explanation": "Step 1. Receptor affinity (Kd) is an intrinsic chemical property of the receptor-ligand interaction and does not change when receptor number falls. Step 2. When spare receptors are present (EC₅₀ ≤ Kd), moderate downregulation preserves maximal biological response (Eₘₐₓ) while shifting the curve rightward (higher EC₅₀, reduced sensitivity)—unlike non-spare steroid receptors where downregulation directly lowers Eₘₐₓ while keeping EC₅₀ = Kd.",
                "choice_rationales": [
                    "Incorrect: reducing receptor number does not alter intrinsic chemical binding affinity (Kd), and spare receptors protect Eₘₐₓ until the receptor reserve is exhausted.",
                    "Correct: with spare receptors, downregulation leaves intrinsic affinity (Kd) unchanged, raises EC₅₀ (shifting the curve right), and preserves maximal biological response (Eₘₐₓ).",
                    "Incorrect: falling Eₘₐₓ with unchanged Kd and EC₅₀ describes receptor downregulation in a tissue WITHOUT spare receptors (such as classic steroid hormone receptors).",
                    "Incorrect: downregulation reduces receptor density rather than strengthening binding affinity (lowering Kd) or increasing maximal response above baseline."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-3",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-3",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "PitNET reticulin loss and WHO 2022 transcription-factor IHC",
                "study_skill": "stain",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "A 56-year-old man undergoes resection of a pituitary mass. Routine H&E shows uniform monomorphic sheets of bland round cells, and a reticulin stain shows complete loss of the normal acinar meshwork. Which diagnosis and next diagnostic step are indicated?",
                "options": [
                    "Pituitary hyperplasia; observe clinically because lost reticulin excludes neoplasia",
                    "Metastatic PitNET; initiate systemic chemotherapy because reticulin loss defines metastasis",
                    "Pituitary neuroendocrine tumor (PitNET); perform lineage transcription-factor IHC",
                    "Rathke cleft cyst; perform simple cyst aspiration because monomorphic sheets represent mucin"
                ],
                "correct_index": 2,
                "explanation": "Step 1. Loss of the type III collagen reticulin acinar network distinguishes a monomorphic PitNET (neoplasia) from pituitary hyperplasia (which preserves an intact expanded reticulin framework). Step 2. Because routine H&E cannot reliably determine PitNET lineage, WHO 2022 classification requires immunohistochemistry for lineage transcription factors (PIT1, TPIT, SF1) and pituitary hormones to guide therapy (such as somatostatin analogs).",
                "choice_rationales": [
                    "Incorrect: pituitary hyperplasia preserves an intact, expanded reticulin network, whereas loss of reticulin confirms PitNET neoplasia.",
                    "Incorrect: under WHO 2022 criteria, local invasion or reticulin loss does not define metastatic PitNET; metastasis requires documented distant or craniospinal spread.",
                    "Correct: monomorphic sheets with disrupted reticulin establish a PitNET, and immunohistochemistry for PIT1, TPIT, SF1, and hormones is required to assign lineage and guide therapy.",
                    "Incorrect: Rathke cleft cysts are lined by benign simple ciliated cuboidal/columnar epithelium with goblet cells and mucoid fluid, not solid monomorphic sheets with reticulin loss."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-4",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-4",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Adamantinomatous vs. papillary craniopharyngioma",
                "study_skill": "morphology",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 9-year-old boy has growth failure, polyuria, and bitemporal hemianopia from a calcified cystic suprasellar mass filled with dark 'machinery-oil' fluid and wet keratin nodules on histology. Which embryonic origin and driver mutation characterize this neoplasm?",
                "options": [
                    "Olfactory placode ectoderm; arrested GnRH neuron migration causing Kallmann syndrome",
                    "Rathke pouch oral ectoderm; BRAF p.V600E mutation in papillary craniopharyngioma",
                    "Diencephalic neuroectoderm; loss of reticulin framework in a gonadotroph PitNET",
                    "Rathke pouch oral ectoderm; CTNNB1 mutation in adamantinomatous craniopharyngioma"
                ],
                "correct_index": 3,
                "explanation": "Step 1. Pediatric calcified cystic suprasellar masses with 'machinery-oil' cholesterol fluid and wet keratin nodules are classic adamantinomatous craniopharyngiomas arising from Rathke pouch (oral ectoderm) remnants and driven by CTNNB1 (β-catenin) mutations. Step 2. By contrast, papillary craniopharyngiomas occur primarily in adults as solid nonkeratinizing squamous papillary masses driven by BRAF p.V600E mutations.",
                "choice_rationales": [
                    "Incorrect: Kallmann syndrome is failed GnRH neuron migration from the olfactory placode causing anosmia and hypogonadotropic hypogonadism without a calcified suprasellar mass.",
                    "Incorrect: papillary craniopharyngioma (BRAF p.V600E) typically affects adults and forms solid, nonkeratinizing masses with rare calcification rather than pediatric machinery-oil cysts.",
                    "Incorrect: PitNETs derive from anterior pituitary Rathke pouch cells (not neuroectoderm) and do not produce calcified machinery-oil cysts with wet keratin.",
                    "Correct: adamantinomatous craniopharyngioma arises from Rathke pouch remnants in children, showing calcifications, machinery-oil cyst fluid, wet keratin, and CTNNB1 mutations."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-5",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-5",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "GnRH antagonist (degarelix) vs. agonist (leuprolide) flare",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 68-year-old man with painful vertebral bone metastases from prostate cancer requires immediate chemical castration without risking a transient testosterone surge that could worsen spinal cord compression. Which GnRH analog and mechanism should be chosen?",
                "options": [
                    "Degarelix: competitive GnRH antagonism drops testosterone ~96% by day 3 without flare",
                    "Depot leuprolide because continuous GnRH superagonism blocks LH/FSH within 24 hours without any surge",
                    "Pulsatile gonadorelin pump because rhythmic hourly GnRH administration desensitizes pituitary gonadotropes",
                    "Oral abiraterone monotherapy because blocking adrenal CYP17A1 eliminates testicular testosterone without GnRH blockade"
                ],
                "correct_index": 0,
                "explanation": "Step 1. Continuous GnRH superagonists (such as leuprolide) initially overstimulate pituitary gonadotropes, causing a ~65% testosterone flare during the first 3 days before receptor downregulation achieves castration by ~4 weeks. Step 2. GnRH antagonists (such as degarelix) competitively block pituitary GnRH receptors immediately, dropping testosterone ~96% by day 3 with zero initial flare—protecting against spinal cord compression.",
                "choice_rationales": [
                    "Correct: degarelix is a competitive GnRH antagonist that lowers serum testosterone ~96% by day 3 without an initial flare.",
                    "Incorrect: continuous leuprolide causes an initial ~65% testosterone flare over the first 3 days before receptor desensitization occurs, risking cord compression in spinal metastases.",
                    "Incorrect: pulsatile gonadorelin mimics physiologic hypothalamic pulses to stimulate (not suppress) LH/FSH and is used for hypothalamic infertility.",
                    "Incorrect: abiraterone inhibits CYP17A1 (requiring glucocorticoid replacement) to block residual adrenal androgens in castration-resistant prostate cancer alongside GnRH suppression."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-6",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-6",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Sheehan syndrome portal ischemia vs. posterior arterial sparing",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "A 31-year-old woman who sustained massive postpartum hemorrhage and hypotension cannot initiate breastfeeding and develops secondary amenorrhea and fatigue, while maintaining normal urine concentration without polyuria. Which anatomic distinction explains why her anterior pituitary failed while ADH secretion remained intact?",
                "options": [
                    "The anterior lobe receives direct neuroectodermal axons from the hypothalamus, while the posterior lobe relies on portal veins",
                    "Anterior lobe relies on vulnerable portal veins while posterior lobe has arterial supply",
                    "Pregnancy shrinks anterior pituitary lactotrophs by 50%, making them intolerant of postpartum estrogen withdrawal",
                    "Autoimmune anti-thyroid antibodies selectively spare posterior magnocellular axons in Sheehan syndrome"
                ],
                "correct_index": 1,
                "explanation": "Step 1. During pregnancy, estrogen drives marked anterior pituitary lactotroph hypertrophy without a proportional increase in low-pressure hypophyseal portal venous blood supply, making the anterior lobe exquisitely vulnerable to ischemic necrosis during postpartum obstetric hemorrhage (Sheehan syndrome). Step 2. Because the posterior pituitary receives direct arterial perfusion (inferior hypophyseal arteries), ADH release is typically spared—distinguishing Sheehan syndrome from lymphocytic hypophysitis, which often causes diabetes insipidus.",
                "choice_rationales": [
                    "Incorrect: this reverses pituitary anatomy—the anterior lobe relies on portal veins, whereas the posterior lobe contains direct hypothalamic magnocellular axons.",
                    "Correct: pregnancy enlarges the anterior pituitary without increasing its portal venous blood supply, predisposing it to ischemic necrosis in hemorrhage while direct arterial supply protects the posterior lobe.",
                    "Incorrect: pregnancy causes marked lactotroph hypertrophy (not shrinkage), increasing metabolic demand and ischemic vulnerability during hypotension.",
                    "Incorrect: Sheehan syndrome is ischemic necrosis after obstetric hemorrhage, whereas autoimmune lymphocytic hypophysitis is associated with Hashimoto antibodies and frequently causes DI."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-7",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-7",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Chronic hypernatremia idiogenic osmoles and ≤0.5 mmol/L/hr cap",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 4-year-old child with chronic hypernatremia of unknown duration presents with serum Na⁺ 164 mmol/L and normal blood pressure. Why must serum Na⁺ be lowered no faster than 0.5 mmol/L/hr (10–12 mmol/L/day)?",
                "options": [
                    "Rapid correction blocks renal V₂ receptors and triggers acute nephrogenic diabetes insipidus",
                    "Rapid water replacement raises serum urea (BUN) enough to shrink hypothalamic osmoreceptors permanently",
                    "Brain idiogenic osmoles exit slowly, so rapid dilution causes cerebral edema",
                    "Fast sodium lowering causes abrupt pituicyte retraction and uncontrolled ADH surge into fenestrated capillaries"
                ],
                "correct_index": 2,
                "explanation": "Step 1. In chronic hypernatremia (>48 hours or unknown duration), brain cells synthesize intracellular idiogenic osmoles to restore cell volume against extracellular hypertonicity. Step 2. Because these intracellular osmoles dissipate slowly, lowering plasma Na⁺ faster than 0.5 mmol/L/hr creates an osmotic gradient driving water into brain cells and causing life-threatening cerebral edema.",
                "choice_rationales": [
                    "Incorrect: free-water replacement does not block renal V₂ receptors or induce nephrogenic diabetes insipidus.",
                    "Incorrect: urea is an ineffective osmole that freely equilibrates across cell membranes and does not drive transmembrane water shrinkage.",
                    "Correct: intracellular idiogenic osmoles accumulated during chronic hypernatremia clear slowly, so lowering serum Na⁺ faster than 0.5 mmol/L/hr draws water into brain cells and precipitates cerebral edema.",
                    "Incorrect: cerebral edema from rapid correction is driven by brain-cell idiogenic osmoles, not pituicyte retraction or ADH surges."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-8",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-8",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Postoperative triphasic DI/SIADH response and DDAVP safety",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "Two days after transsphenoidal resection of a craniopharyngioma, a boy develops dilute polyuria and rising serum Na⁺ (150 mmol/L). Why should clinicians avoid giving long-acting desmopressin (DDAVP) during this early postoperative phase?",
                "options": [
                    "Long-acting DDAVP causes severe V₁a-mediated coronary and cerebral vasospasm",
                    "Intraoperative corticosteroids block renal aquaporin-2 channels so DDAVP has zero antidiuretic effect",
                    "Long-acting DDAVP permanently prevents hypothalamic magnocellular regeneration in Phase 3",
                    "Abrupt Phase 2 SIADH from necrotic neuron AVP leak risks severe hyponatremia"
                ],
                "correct_index": 3,
                "explanation": "Step 1. Pituitary stalk manipulation classically produces a triphasic response: Phase 1 (0.5–2 d DI from edema), Phase 2 (1–10 d SIADH from uncontrolled AVP release by degenerating necrotic neurons), and Phase 3 (permanent DI if >80–90% of neurons are lost). Step 2. Administering long-acting DDAVP during Phase 1 risks overlapping with abrupt endogenous AVP release in Phase 2, causing dangerous dilutional hyponatremia.",
                "choice_rationales": [
                    "Incorrect: desmopressin's D-Arg⁸ substitution confers >1000:1 V₂ selectivity with minimal V₁ vasoconstriction.",
                    "Incorrect: DDAVP robustly activates V₂/AQP2 channels postoperatively—its hazard in Phase 1 is excessive antidiuresis if Phase 2 SIADH begins abruptly.",
                    "Incorrect: DDAVP acts on renal collecting-duct V₂ receptors and does not prevent hypothalamic neuron survival.",
                    "Correct: early long-acting DDAVP can overlap with Phase 2 SIADH (uncontrolled AVP release from necrotic neurons), precipitating severe hyponatremia."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-9",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-9",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Laron syndrome GH receptor resistance and mecasermin",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "An 8-year-old boy with severe proportionate short stature has markedly elevated serum GH, undetectable serum IGF-1, and zero growth response to recombinant human GH (somatropin) injections. Which diagnosis and targeted therapy best fit his laboratory profile?",
                "options": [
                    "Laron syndrome (GH receptor defect); treat with recombinant IGF-1 (mecasermin)",
                    "Pituitary dwarfism; increase recombinant somatropin dose while monitoring random GH",
                    "Congenital hypothyroidism; treat with pegvisomant to unblock hepatic IGF-1 synthesis",
                    "Acromegaly; treat with depot octreotide to normalize circulating IGF-1 levels"
                ],
                "correct_index": 0,
                "explanation": "Step 1. High circulating GH coupled with very low IGF-1 and failure to respond to exogenous GH defines target-tissue GH receptor resistance (Laron dwarfism), where loss of IGF-1 removes negative feedback on hypothalamic somatostatin/GHRH. Step 2. Bypassing the defective GH receptor with recombinant IGF-1 (mecasermin) partially restores linear growth (though incomplete without GH's direct dual-effector recruitment of prechondrocytes).",
                "choice_rationales": [
                    "Correct: high GH with very low IGF-1 and GH resistance defines Laron syndrome, treated by bypassing the receptor with recombinant IGF-1 (mecasermin).",
                    "Incorrect: pituitary dwarfism presents with LOW GH and low IGF-1 and responds briskly to somatropin, whereas this boy has elevated GH and GH resistance.",
                    "Incorrect: pegvisomant is a GH receptor antagonist used to treat GH excess (acromegaly), which would worsen growth failure in a child.",
                    "Incorrect: acromegaly causes GH and IGF-1 excess after epiphyseal closure rather than childhood short stature with undetectable IGF-1."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-10",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-10",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Pegvisomant GHR antagonist mechanism and tumor surveillance",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 55-year-old man with acromegaly who failed surgery and somatostatin analogs is started on pegvisomant, normalizing his serum IGF-1 and improving soft-tissue swelling. Which monitoring caveat reflects pegvisomant's exact mechanism of action?",
                "options": [
                    "Pegvisomant permanently shrinks somatotroph adenomas by binding pituitary D₂ receptors outside the blood-brain barrier",
                    "Pegvisomant blocks peripheral GH receptors without shrinking tumors; continue MRI monitoring",
                    "Pegvisomant suppresses pancreatic insulin secretion more potently than GH, causing immediate ketoacidosis",
                    "Pegvisomant lowers both circulating GH and IGF-1 to zero by inhibiting hypothalamic GHRH synthesis"
                ],
                "correct_index": 1,
                "explanation": "Step 1. Pegvisomant is a mutated, PEGylated GH receptor antagonist that blocks peripheral GH signaling (lowering hepatic IGF-1) while prolonging its own half-life by reducing renal/hepatic clearance. Step 2. Because it blocks peripheral receptors rather than directly shrinking the pituitary adenoma (and reduced IGF-1 removes negative feedback), clinicians must follow IGF-1 and monitor pituitary tumor size on MRI.",
                "choice_rationales": [
                    "Incorrect: D₂ receptor agonism outside the blood-brain barrier describes cabergoline/bromocriptine for prolactinomas, not pegvisomant.",
                    "Correct: pegvisomant blocks peripheral GH receptors to normalize IGF-1 without directly suppressing pituitary tumor growth or GH secretion, so MRI surveillance continues.",
                    "Incorrect: somatostatin analogs (octreotide/lanreotide) inhibit GH more potently than insulin; pegvisomant is a selective GH receptor antagonist.",
                    "Incorrect: pegvisomant blocks peripheral GH receptors and actually removes IGF-1 feedback rather than suppressing hypothalamic GHRH or pituitary GH secretion."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-11",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-11",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Ectopic midline thyroid management with levothyroxine",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 4-year-old child has a painless midline mass at the base of the tongue; radioisotope imaging confirms it is the child's only functional thyroid tissue, with elevated TSH and borderline low free T₄. What is the preferred initial management?",
                "options": [
                    "Immediate surgical excision to prevent medullary carcinoma from neural crest arrest",
                    "Radioactive iodine ablation followed by calcitonin replacement to protect serum calcium",
                    "Oral levothyroxine to suppress TSH stimulation and shrink the ectopic mass",
                    "Surgical biopsy of the 3rd pharyngeal pouch to rule out ectopic parathyroid chief cells"
                ],
                "correct_index": 2,
                "explanation": "Step 1. Arrested midline thyroid migration from the foramen cecum produces an ectopic lingual thyroid that is often the patient's sole thyroid tissue; elevated TSH stimulates hypertrophy of the mass. Step 2. Oral levothyroxine treats hypothyroidism and suppresses TSH-driven hypertrophy, avoiding premature surgical excision that would render the child permanently athyreotic.",
                "choice_rationales": [
                    "Incorrect: premature excision removes the child's only thyroid tissue, and updated embryology assigns thyroid follicular and C cells to endoderm rather than neural crest.",
                    "Incorrect: radioactive iodine destroys the patient's only thyroid tissue, and calcitonin is physiologically non-essential for calcium homeostasis in humans.",
                    "Correct: oral levothyroxine treats hypothyroidism and lowers TSH stimulation to reduce hypertrophy of an ectopic midline thyroid without premature excision.",
                    "Incorrect: lingual midline masses along the foramen cecum tract reflect thyroid descent arrest rather than 3rd-pouch inferior parathyroid tissue."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-12",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-12",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "PTH indirect osteoblast RANKL/OPG activation and anabolic paradox",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "A patient with primary hyperparathyroidism has sustained markedly elevated PTH causing cortical bone loss, whereas a patient with osteoporosis receives once-daily intermittent low-dose PTH analog injections and gains trabecular bone density. How does PTH act on bone cells to drive resorption in sustained excess?",
                "options": [
                    "PTH binds osteoclast surface receptors directly to increase acid secretion",
                    "PTH stimulates thyroid C cells to release calcitonin, which recruits multinucleated osteoclasts",
                    "PTH inhibits osteoblast RANKL expression while elevating osteoprotegerin (OPG) to trigger osteolysis",
                    "PTH acts on osteoblasts to raise RANKL and lower OPG, activating osteoclasts"
                ],
                "correct_index": 3,
                "explanation": "Step 1. Osteoclasts lack direct PTH receptors; PTH acts on osteoblasts to increase RANKL expression and decrease decoy receptor osteoprotegerin (OPG), enabling RANKL-RANK activation of osteoclast maturation and bone resorption. Step 2. Sustained PTH elevation favors net osteoclastic resorption, whereas brief intermittent PTH dosing produces the anabolic paradox of net osteoblastic bone formation.",
                "choice_rationales": [
                    "Incorrect: osteoclasts do not express direct PTH receptors; PTH signals indirectly through osteoblasts.",
                    "Incorrect: calcitonin inhibits osteoclasts rather than recruiting them, and PTH acts via osteoblast RANKL/OPG rather than thyroid C cells.",
                    "Incorrect: this reverses the directional changes—PTH raises RANKL and suppresses OPG to promote osteoclast activation.",
                    "Correct: PTH binds osteoblasts to raise RANKL and lower OPG, indirectly activating osteoclasts (producing resorption when sustained vs. anabolic formation when intermittent)."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-13",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-13",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Adrenal dual blood supply and cortisol induction of PNMT",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A patient with long-standing ACTH-dependent Cushing disease undergoes bilateral adrenal vascular profiling. How does the adrenal gland's dual blood supply physiologically link the zona fasciculata to catecholamine synthesis in the adrenal medulla?",
                "options": [
                    "Cortical venous sinusoids carry cortisol to induce medullary PNMT for epinephrine",
                    "Medullary veins carry epinephrine outward to the zona glomerulosa to stimulate aldosterone synthase",
                    "Direct medullary arteries deliver ACTH to chromaffin cells to convert dopamine into cortisol",
                    "Sympathetic preganglionic fibers bypass the medulla and directly stimulate zona fasciculata cortisol granules"
                ],
                "correct_index": 0,
                "explanation": "Step 1. Blood enters the adrenal capsule and perfuses the cortex via fenestrated sinusoids before draining centrally into the adrenal medulla, bathing chromaffin cells in high local cortisol concentrations. Step 2. This cortical cortisol induces phenylethanolamine N-methyltransferase (PNMT), methylating norepinephrine into epinephrine (~80% of medullary catecholamine output).",
                "choice_rationales": [
                    "Correct: cortical sinusoids deliver cortisol-rich blood into the medulla, inducing PNMT to methylate norepinephrine into epinephrine.",
                    "Incorrect: blood flows centripetally from cortex to medulla (not outward), and zona glomerulosa aldosterone is regulated primarily by angiotensin II and K⁺.",
                    "Incorrect: chromaffin cells synthesize catecholamines (not cortisol) under sympathetic ACh stimulation, while cortisol induces PNMT via cortical sinusoids.",
                    "Incorrect: sympathetic preganglionic ACh fibers innervate adrenal medullary chromaffin cells (not zona fasciculata), and cortical cells do not store cortisol in granules."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-14",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-14",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Pediatric Cushing growth-chart red flag (↑weight, ↓height)",
                "study_skill": "interpretation",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 10-year-old child has gained 14 kg over the past year while crossing downward from the 60th to the 15th percentile for height. Which endocrine disorder should this growth-chart divergence immediately prompt clinicians to evaluate?",
                "options": [
                    "Simple exogenous nutritional obesity, which characteristically suppresses linear height velocity",
                    "Pediatric Cushing syndrome causing weight gain paired with linear growth arrest",
                    "Pituitary gigantism, which accelerates weight gain while arresting epiphyseal bone lengthening",
                    "Primary hyperparathyroidism, which drives rapid truncal obesity with preserved linear growth"
                ],
                "correct_index": 1,
                "explanation": "Step 1. Rising weight percentile coupled with a falling height percentile is the classic pediatric red flag distinguishing pathologic hypercortisolism (Cushing syndrome) from simple nutritional obesity (where children are typically tall or normal-tall for age). Step 2. Always exclude exogenous glucocorticoids first before testing late-night salivary cortisol and plasma ACTH to localize pituitary, ectopic, or adrenal sources.",
                "choice_rationales": [
                    "Incorrect: simple nutritional obesity typically maintains normal or accelerated linear height velocity rather than causing a sharp downward crossing of height percentiles.",
                    "Correct: rising weight percentile combined with falling height percentile is a classic pediatric endocrine clue to Cushing syndrome (glucocorticoid-induced growth arrest).",
                    "Incorrect: pituitary gigantism causes excessive linear height acceleration before epiphyseal closure rather than falling height percentiles.",
                    "Incorrect: primary hyperparathyroidism causes hypercalcemia and bone fragility rather than truncal weight gain with falling height percentiles."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-15",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-15",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Insulin pump tubing occlusion rapid DKA (no basal depot)",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "A 16-year-old girl with type 1 diabetes uses a continuous subcutaneous insulin pump delivering rapid-acting insulin analog only. If her infusion tubing kinks overnight while sleeping, why can diabetic ketoacidosis develop within hours?",
                "options": [
                    "Pump insulin is bound to plasma albumin with a 7-day half-life, triggering delayed rebound glucagon surges",
                    "Interrupted insulin shuts down insulin-dependent GLUT1 transporters in the brain, driving cerebral ketogenesis",
                    "Pump delivers short-acting insulin without a basal depot, unleashing glucagon and HSL",
                    "Kinked tubing stimulates pancreatic β-cell K_ATP channels to dump unopposed proinsulin into portal blood"
                ],
                "correct_index": 2,
                "explanation": "Step 1. Continuous insulin pumps infuse small basal pulses of rapid-acting insulin without any long-acting subcutaneous depot (unlike glargine or detemir, which last ~24 hours). Step 2. When tubing kinks or dislodges, circulating insulin disappears rapidly, disinhibiting α-cell glucagon and adipose hormone-sensitive lipase so free fatty acids flood hepatic β-oxidation into ketoacids within hours.",
                "choice_rationales": [
                    "Incorrect: rapid-acting insulin analogs clear quickly rather than having a 7-day albumin-bound half-life (which describes levothyroxine).",
                    "Incorrect: brain GLUT1 is insulin-independent, and ketone bodies are synthesized by hepatic β-oxidation rather than cerebral ketogenesis.",
                    "Correct: because insulin pumps deliver only short-acting insulin without a 24-hour basal depot, tubing occlusion quickly removes insulin and unleashes glucagon/HSL ketogenesis.",
                    "Incorrect: patients with established type 1 diabetes have autoimmune β-cell destruction and cannot secrete endogenous insulin or proinsulin."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-comprehensive-16",
                "source_group_id": "g-nb-builtin-ee1-ee9-comprehensive-16",
                "deck_id": "builtin-ee1-ee9-comprehensive",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Human islet intermixed composition and paracrine insulin-glucagon control",
                "study_skill": "morphology",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "Within normal human pancreatic islets of Langerhans, which cytoarchitecture and local intercellular signaling interaction regulate postprandial glucagon output?",
                "options": [
                    "Strict rodent-like central β-cell core surrounded by an outer α-cell mantle; glucagon reaches β-cells strictly via systemic arterial blood",
                    "Intermixed β-cells and chromaffin cells; epinephrine suppresses glucagon via gap junctions",
                    "Equal 50% α-cells and 50% δ-cells lacking β-cells; somatostatin stimulates α-cells through exocrine pancreatic ducts",
                    "Intermixed ~60% β, ~30% α, ~10% δ cells with paracrine insulin suppressing glucagon"
                ],
                "correct_index": 3,
                "explanation": "Step 1. Human islets consist of roughly 60% β-cells, 30% α-cells, and 10% δ-cells that are intermixed throughout the islet rather than segregated into the strict core-mantle arrangement seen in rodents. Step 2. Insulin secreted by β-cells acts locally via paracrine interstitial diffusion to inhibit glucagon release from adjacent α-cells—so loss of β-cells in T1DM leaves glucagon unopposed.",
                "choice_rationales": [
                    "Incorrect: core-mantle segregation is characteristic of rodent islets (not intermixed human islets), and β-cell suppression of α-cell glucagon occurs locally via paracrine signaling.",
                    "Incorrect: chromaffin cells reside in the adrenal medulla (not pancreatic islets), and catecholamines stimulate rather than suppress α-cell glucagon.",
                    "Incorrect: β-cells make up the majority (~60%) of islet cells, and islet hormones signal through interstitial/vascular routes rather than exocrine ducts.",
                    "Correct: human islets have intermixed ~60% β, ~30% α, and ~10% δ cells where β-cell insulin locally inhibits neighboring α-cell glucagon via paracrine signaling."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Cross-Lecture Integration Review (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            }
        ]
    },
    {
        "id": "builtin-ee1-ee9-clinical-vignettes",
        "builtin": true,
        "title": "EE1–EE9 — Clinical Vignette & Lab Localization Drill",
        "collection": "EE1–EE9",
        "created_at": "2026-11-29T18:00:00.000Z",
        "questions": [
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-1",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-1",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Pituitary apoplexy emergency IV steroids and decompression",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 58-year-old man with a known nonfunctioning pituitary macroadenoma develops an abrupt thunderclap headache, right-sided ptosis with impaired eye adduction (CN III palsy), hypotension, and blurred vision. Brain MRI shows acute sellar hemorrhage and infarction. What is the most urgent immediate management?",
                "options": [
                    "Urgent intravenous glucocorticoids plus emergent transsphenoidal decompression",
                    "Start oral cabergoline and schedule routine outpatient visual field testing in 4 weeks",
                    "Observe conservatively for 72 hours because pituitary apoplexy resolves spontaneously once bleeding stops",
                    "Initiate high-dose oral levothyroxine first to restore basal metabolic rate before addressing steroids"
                ],
                "correct_index": 0,
                "explanation": "Step 1. Sudden thunderclap headache, cavernous sinus cranial neuropathies (ophthalmoplegia/diplopia), visual loss, and hypotension in a PitNET define pituitary apoplexy (acute hemorrhage and/or ischemic infarction). Step 2. Immediate IV glucocorticoids treat life-threatening acute secondary adrenal crisis alongside urgent transsphenoidal decompression to preserve vision and cranial nerve function.",
                "choice_rationales": [
                    "Correct: pituitary apoplexy with visual deficits, ophthalmoplegia, and hypotension requires urgent IV glucocorticoids and emergent transsphenoidal decompression.",
                    "Incorrect: cabergoline is first-line medical therapy for stable prolactinomas, not an acute neurosurgical emergency with apoplexy and hypotension.",
                    "Incorrect: waiting 72 hours risks permanent blindness and fatal adrenal crisis from acute corticotroph infarction.",
                    "Incorrect: starting thyroid hormone before glucocorticoids accelerates cortisol clearance and precipitates refractory adrenal crisis."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-2",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-2",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Post-op hypopituitarism: replace glucocorticoids before T₄",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "Three days after transsphenoidal resection of a large somatotroph PitNET, a patient is found to have both low morning cortisol (after perioperative dexamethasone wears off) and low free T₄. Which replacement sequence is mandatory before discharge?",
                "options": [
                    "Replace thyroid hormone first for 4 weeks, then add hydrocortisone once TSH normalizes",
                    "Replace glucocorticoids before starting thyroid hormone to prevent adrenal crisis",
                    "Start both recombinant GH and fludrocortisone immediately while holding glucocorticoids",
                    "Avoid both hormones until an outpatient oral glucose suppression test confirms remission"
                ],
                "correct_index": 1,
                "explanation": "Step 1. Post-pituitary surgery hypopituitarism can affect both ACTH (cortisol) and TSH (T₄), and perioperative dexamethasone can temporarily mask endogenous cortisol deficiency until cleared. Step 2. Glucocorticoids must always be replaced BEFORE thyroid hormone because levothyroxine increases cortisol metabolism and metabolic demand, precipitating acute adrenal crisis if cortisol is deficient.",
                "choice_rationales": [
                    "Incorrect: replacing thyroid hormone first for 4 weeks accelerates cortisol clearance and triggers acute adrenal crisis before TSH can safely normalize.",
                    "Correct: always replace glucocorticoids before starting thyroid hormone in hypopituitarism to prevent adrenal crisis.",
                    "Incorrect: post-pituitary hypopituitarism preserves RAAS-driven aldosterone (no routine fludrocortisone needed) and requires immediate glucocorticoid coverage.",
                    "Incorrect: delaying glucocorticoids for an outpatient oral glucose suppression test risks acute adrenal collapse after pituitary surgery."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-3",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-3",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Antipsychotic D₂ blockade hyperprolactinemia and GnRH suppression",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "A 28-year-old woman taking risperidone for schizoaffective disorder develops galactorrhea, 6 months of amenorrhea, serum prolactin of 95 ng/mL, normal TSH, and a normal pituitary MRI. What is the initiating mechanism behind her amenorrhea?",
                "options": [
                    "Direct risperidone blockade of ovarian FSH receptors halting follicular estradiol synthesis",
                    "Risperidone stimulates hypothalamic TRH excess, enlarging the pituitary stalk and ablating gonadotropes",
                    "Pituitary D₂ blockade elevates prolactin, which suppresses kisspeptin and GnRH",
                    "Risperidone directly destroys hypothalamic magnocellular neurons, eliminating pulsatile oxytocin"
                ],
                "correct_index": 2,
                "explanation": "Step 1. Dopamine-blocking antipsychotics (risperidone, haloperidol) block anterior pituitary D₂ receptors, removing tonic tuberoinfundibular dopamine (PIH) inhibition so lactotrophs hypersecrete prolactin. Step 2. Elevated prolactin is the initiating trigger that inhibits hypothalamic Kiss1/kisspeptin and pulsatile GnRH release, secondarily suppressing LH/FSH and causing amenorrhea.",
                "choice_rationales": [
                    "Incorrect: antipsychotics act on dopamine D₂ receptors rather than directly antagonizing ovarian FSH receptors.",
                    "Incorrect: her TSH and pituitary MRI are normal, excluding primary hypothyroidism-driven TRH excess or stalk ablation.",
                    "Correct: D₂ blockade disinhibits prolactin secretion, and elevated prolactin suppresses hypothalamic kisspeptin/GnRH to lower LH/FSH and cause amenorrhea.",
                    "Incorrect: oxytocin drives milk ejection rather than regulating ovulatory menstrual cycles, and antipsychotics do not destroy magnocellular neurons."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-4",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-4",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Lymphocytic hypophysitis pregnancy/Hashimoto link and DI",
                "study_skill": "interpretation",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 30-year-old woman in her third trimester develops severe headaches, hypocortisolism, and diabetes insipidus; MRI shows a symmetrically thickened pituitary stalk and diffusely enlarged gland mimicking a PitNET, and labs reveal high anti-TPO antibodies. What is the most likely diagnosis?",
                "options": [
                    "Primary empty sella syndrome, characterized by CSF herniation flattening the pituitary gland",
                    "Sheehan syndrome, which characteristically presents before delivery with diabetes insipidus",
                    "Nonfunctioning gonadotroph microadenoma, which routinely causes third-trimester diabetes insipidus",
                    "Autoimmune lymphocytic hypophysitis managed with steroids and hormone replacement"
                ],
                "correct_index": 3,
                "explanation": "Step 1. Lymphocytic hypophysitis is an autoimmune pituitary infiltration strongly linked to late pregnancy/postpartum, coexisting Hashimoto thyroiditis (~80% anti-thyroid antibodies), and CTLA-4 checkpoint blockade; it mimics a PitNET on MRI with symmetric stalk thickening, hypopituitarism, and often diabetes insipidus. Step 2. Unlike PitNETs requiring surgery, lymphocytic hypophysitis is treated medically with glucocorticoids and targeted hormone replacement.",
                "choice_rationales": [
                    "Incorrect: empty sella shows CSF filling the sella and flattening the pituitary rim rather than a diffusely enlarged gland and thickened stalk.",
                    "Incorrect: Sheehan syndrome occurs AFTER massive postpartum hemorrhage/shock and typically spares the posterior pituitary (no DI).",
                    "Incorrect: gonadotroph microadenomas (<1 cm) rarely cause mass effects or diabetes insipidus and are not linked to diffuse symmetric stalk thickening in pregnancy.",
                    "Correct: late-pregnancy symmetric stalk thickening, hypopituitarism, DI, and positive anti-thyroid antibodies are classic for autoimmune lymphocytic hypophysitis."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-5",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-5",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Gestational DI placental vasopressinase and DDAVP resistance",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 29-year-old woman in week 34 of pregnancy develops abrupt polyuria (6 L/day) and intense thirst. Simultaneous labs show serum osmolality 304 mOsm/kg and urine osmolality 140 mOsm/kg. Urine concentrates markedly after intranasal desmopressin (DDAVP). Which mechanism explains her condition and why does DDAVP work?",
                "options": [
                    "Placental vasopressinase degrades AVP; Cys¹-deaminated DDAVP resists cleavage",
                    "Placental estrogen blocks renal aquaporin-2 transcription; DDAVP forces water across impermeable collecting ducts",
                    "Pregnancy-induced lithium toxicity causes nephrogenic DI; DDAVP overcomes V₂ receptor resistance",
                    "Primary polydipsia washes out medullary tonicity; DDAVP immediately restores medullary NaCl"
                ],
                "correct_index": 0,
                "explanation": "Step 1. Gestational diabetes insipidus results from excess placental vasopressinase rapidly degrading circulating endogenous arginine vasopressin during late pregnancy. Step 2. Desmopressin (DDAVP) carries an N-terminal deamination of Cys¹ that resists enzymatic cleavage by vasopressinase (and D-Arg⁸ for V₂ selectivity), restoring renal water reabsorption.",
                "choice_rationales": [
                    "Correct: placental vasopressinase degrades native AVP in gestational DI, whereas deaminated DDAVP resists enzymatic breakdown and activates intact renal V₂ receptors.",
                    "Incorrect: if renal AQP2 channels were absent or unresponsive, DDAVP would fail to concentrate the urine.",
                    "Incorrect: nephrogenic DI (such as lithium toxicity) shows minimal or no urine concentration after desmopressin.",
                    "Incorrect: serum osmolality >300 with urine osmolality <300 confirms true DI rather than primary polydipsia, and DDAVP acts on AQP2 insertion rather than directly rebuilding medullary NaCl."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-6",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-6",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Neonatal AVP deficiency liquid-nutrition dilemma and thiazides",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "A 4-month-old exclusively breastfed infant with congenital central AVP deficiency cannot be placed on standard strict fluid restriction because liquid milk provides all calories needed for growth. Which management strategy resolves this neonatal dilemma?",
                "options": [
                    "Prescribe continuous high-dose oral DDAVP without allowing urine breakthrough so milk intake stays unrestricted",
                    "Low-solute diet plus thiazide diuretic or carefully titrated intermittent low-dose DDAVP",
                    "Switch immediately to concentrated high-protein formula to raise urinary solute excretion and thirst",
                    "Treat with oral tolvaptan to increase free-water clearance and prevent hyponatremia"
                ],
                "correct_index": 1,
                "explanation": "Step 1. In young infants on exclusively liquid milk feeds, pairing continuous DDAVP with obligate fluid intake for calories creates extreme risk of water intoxication and severe dilutional hyponatremia. Step 2. Neonatal AVP deficiency is managed safely with a low-solute diet plus thiazide diuretics (chlorothiazide ± amiloride, reducing distal free-water delivery) or carefully titrated intermittent low-dose DDAVP allowing daily urine breakthrough.",
                "choice_rationales": [
                    "Incorrect: continuous maximal DDAVP without daily urine breakthrough during obligate milk feeding causes dangerous water retention and dilutional hyponatremia.",
                    "Correct: low-solute nutrition plus thiazide diuretics (or carefully titrated intermittent low-dose DDAVP with breakthrough) balances caloric growth against hyponatremia risk.",
                    "Incorrect: increasing dietary solute load raises obligatory urine volume and worsens hypernatremic dehydration in DI.",
                    "Incorrect: tolvaptan is a V₂ receptor antagonist used for SIAD/hyponatremia and would worsen polyuria in DI."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-7",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-7",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "GH plasma binding proteins and hepatic/renal clearance",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 38-year-old man with severe hepatic cirrhosis and stage 4 chronic kidney disease receives an identical standard dose of recombinant growth hormone as a healthy control. How is his circulating GH half-life altered, and how does GH normally travel in plasma?",
                "options": [
                    "Shortened half-life because GH circulates 100% unbound and clears via skeletal muscle",
                    "Unchanged 20-hour half-life because GH binds thyroxine-binding globulin and avoids hepatic clearance",
                    "Prolonged half-life from impaired hepatic metabolism and renal GH clearance",
                    "Shortened half-life because cirrhosis accelerates hepatic IGF-1 feedback onto hypothalamic somatostatin"
                ],
                "correct_index": 2,
                "explanation": "Step 1. Unlike most free short peptides, roughly 50% of circulating GH travels bound to specific plasma GH-binding proteins and normally has a 20–30 minute half-life maintained by active hepatic metabolism plus glomerular filtration and renal tubular degradation. Step 2. Consequently, combined hepatic and renal failure impairs clearance and prolongs circulating GH half-life.",
                "choice_rationales": [
                    "Incorrect: GH circulates ~50% protein-bound (not 100% free) and relies on hepatic and renal clearance rather than skeletal muscle degradation.",
                    "Incorrect: ~20 hours is the half-life of IGF-1 (bound to IGFBP-3), not GH (20–30 min), and GH does not bind TBG.",
                    "Correct: hepatic and renal dysfunction impair both active liver metabolism and renal clearance of GH (~50% protein-bound), prolonging its half-life.",
                    "Incorrect: liver dysfunction reduces hepatic clearance (prolonging half-life) and impairs rather than accelerates hepatic IGF-1 production."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-8",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-8",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Octreotide palliative mechanism in carcinoid syndrome",
                "study_skill": "management",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 61-year-old man with metastatic midgut carcinoid tumor experiences severe facial flushing, watery diarrhea, and bronchospasm and is started on depot octreotide. Which counseling point accurately reflects octreotide's clinical effect in carcinoid syndrome?",
                "options": [
                    "Octreotide cures metastatic carcinoid by inducing immediate apoptosis of hepatic tumor deposits",
                    "Octreotide acts as a GH receptor antagonist that eliminates flushing by blocking hepatic IGF-1",
                    "Octreotide blocks peripheral H₁ histamine receptors while raising portal serotonin secretion",
                    "Palliative symptom relief by suppressing serotonin release without curing tumor"
                ],
                "correct_index": 3,
                "explanation": "Step 1. Octreotide is a peptidase-resistant (D-amino acid) somatostatin analog used in acromegaly, carcinoid syndrome, WDHA/VIPoma, and refractory sulfonylurea overdose. Step 2. In carcinoid syndrome, it inhibits tumor release of serotonin, histamine, and vasoactive peptides to relieve flushing, diarrhea, and wheezing palliatively without eradicating the neoplasm.",
                "choice_rationales": [
                    "Incorrect: octreotide relieves secretory symptoms palliatively rather than curing metastatic carcinoid tumors.",
                    "Incorrect: pegvisomant (not octreotide) is a GH receptor antagonist, and carcinoid flushing is driven by serotonin/vasoactive peptides rather than IGF-1.",
                    "Incorrect: octreotide is a somatostatin analog inhibiting mediator release rather than an H₁ blocker that raises serotonin.",
                    "Correct: octreotide suppresses carcinoid release of serotonin and vasoactive peptides for palliative control of flushing, diarrhea, and bronchospasm."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-9",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-9",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Pregnancy estrogen raising hepatic CBG/total cortisol with normal free cortisol",
                "study_skill": "interpretation",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "A 29-year-old woman in her second trimester of pregnancy has routine laboratory testing showing elevated total serum cortisol alongside normal free cortisol, no cushingoid stigmata, and normal overnight dexamethasone suppression. Which physiological mechanism explains these values?",
                "options": [
                    "Pregnancy estrogen raises hepatic CBG and total cortisol while free cortisol stays normal",
                    "Placental ACTH causes autonomous Cushing disease that masks clinical striae until delivery",
                    "Pregnancy reduces glomerular filtration of free cortisol while suppressing hepatic binding-protein synthesis",
                    "Uterine hypertrophy increases adrenal zona glomerulosa cortisol output independently of negative feedback"
                ],
                "correct_index": 0,
                "explanation": "Step 1. Elevated estrogen during pregnancy (or oral estrogen contraceptive use) stimulates hepatic synthesis of hormone-binding globulins (CBG, TBG, SHBG), raising bound total hormone concentrations. Step 2. Because only unbound free hormone is biologically active and sensed by hypothalamic-pituitary negative feedback, free cortisol stays normal and the patient remains clinically eucortisolemic.",
                "choice_rationales": [
                    "Correct: pregnancy estrogen raises hepatic CBG synthesis, increasing bound total cortisol while intact negative feedback keeps free cortisol normal.",
                    "Incorrect: normal free cortisol, normal suppression, and absent cushingoid features rule out true pathologic Cushing syndrome.",
                    "Incorrect: pregnancy elevates rather than suppresses hepatic binding-protein synthesis, and free cortisol remains normal.",
                    "Incorrect: cortisol is produced by the zona fasciculata (not zona glomerulosa) under HPA feedback, which remains intact here."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-10",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-10",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Secondary hyperparathyroidism in CKD (low Ca²⁺, high PO₄³⁻, low calcitriol)",
                "study_skill": "interpretation",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 64-year-old woman with stage 5 chronic kidney disease has serum Ca²⁺ 7.8 mg/dL, serum PO₄³⁻ 6.2 mg/dL, low 1,25-(OH)₂ vitamin D, and PTH 310 pg/mL. Which classification and renal mechanism best explain her elevated PTH?",
                "options": [
                    "Primary hyperparathyroidism from an autonomous adenoma ignoring low serum calcium",
                    "Secondary hyperparathyroidism from hypocalcemia, hyperphosphatemia, and low calcitriol",
                    "Tertiary hypoparathyroidism from excess pituitary TSH suppressing chief cell CaSR signaling",
                    "Humoral hypercalcemia from excess thyroid calcitonin activating osteoblast RANKL"
                ],
                "correct_index": 1,
                "explanation": "Step 1. Appropriate parathyroid hormone elevation in response to hypocalcemia (caused by phosphate retention and failed renal 1α-hydroxylase synthesis of active 1,25-(OH)₂ vitamin D in CKD) defines secondary hyperparathyroidism. Step 2. By contrast, primary hyperparathyroidism presents with hypercalcemia and hypophosphatemia from an autonomous parathyroid lesion ignoring normal CaSR feedback.",
                "choice_rationales": [
                    "Incorrect: primary hyperparathyroidism causes hypercalcemia and hypophosphatemia from autonomous PTH excess rather than hypocalcemia and hyperphosphatemia.",
                    "Correct: impaired renal 1α-hydroxylase and phosphate retention in CKD lower ionized Ca²⁺, appropriately driving compensatory secondary hyperparathyroidism.",
                    "Incorrect: parathyroid chief cells sense ionized Ca²⁺ directly via CaSR outside the hypothalamic-pituitary-TSH axis, and PTH is elevated rather than deficient.",
                    "Incorrect: her serum Ca²⁺ is low (7.8 mg/dL), and calcitonin lowers rather than raises calcium and does not activate RANKL."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-11",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-11",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "APS 2 clue: falling HbA1c/insulin need signaling Addison disease in T1DM",
                "study_skill": "interpretation",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 34-year-old woman with well-controlled type 1 diabetes (stable HbA1c 7.1% for 5 years) presents with unexplained recurrent hypoglycemia, a sudden drop in HbA1c to 5.6% despite lowering her insulin dose, fatigue, and buccal mucosal darkening. Which emerging condition should be evaluated immediately?",
                "options": [
                    "Somatotroph PitNET causing early acromegaly and enhanced insulin sensitivity",
                    "ACTH-independent adrenal adenoma causing subclinical Cushing syndrome",
                    "Autoimmune primary adrenal insufficiency (Addison disease) as part of APS 2",
                    "Medullary thyroid carcinoma as part of MEN 2B"
                ],
                "correct_index": 2,
                "explanation": "Step 1. Autoimmune Polyglandular Syndrome type 2 (APS 2) classically clusters autoimmune primary adrenal insufficiency (Addison disease) with type 1 diabetes and/or autoimmune thyroid disease. Step 2. Loss of cortisol removes permissive gluconeogenic and counterregulatory support, so an unexplained drop in insulin requirements and HbA1c in a T1DM patient—especially with mucosal hyperpigmentation from high POMC/ACTH/MSH—is a classic clue to emerging Addison disease.",
                "choice_rationales": [
                    "Incorrect: acromegaly causes GH-mediated insulin resistance and worsening hyperglycemia rather than unexplained hypoglycemia and mucosal darkening.",
                    "Incorrect: Cushing syndrome causes excess cortisol, insulin resistance, and rising (not falling) HbA1c without elevated POMC/MSH hyperpigmentation.",
                    "Correct: APS 2 pairs T1DM with autoimmune Addison disease; falling insulin requirements/HbA1c and mucosal hyperpigmentation signal emerging primary adrenal insufficiency.",
                    "Incorrect: MEN 2B features medullary thyroid carcinoma, pheochromocytoma, and mucosal neuromas rather than falling A1C and autoimmune adrenal insufficiency."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-12",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-12",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "Secondary adrenal insufficiency sparing RAAS-driven aldosterone",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 3,
                "stem": "A 52-year-old woman taking chronic oral prednisone for rheumatoid arthritis abruptly stops her medication during a viral gastroenteritis and develops dizziness, nausea, hyponatremia, low morning cortisol, and low plasma ACTH—yet normal serum potassium and no mucosal hyperpigmentation. Why is her serum potassium preserved?",
                "options": [
                    "Exogenous prednisone selectively destroyed the adrenal medulla while sparing the cortex",
                    "Low POMC levels upregulate cortical aldosterone synthase to prevent hyperkalemia",
                    "Suppressed ACTH stimulates compensatory pancreatic insulin release that blocks renal potassium excretion",
                    "Zona glomerulosa aldosterone is driven mainly by RAAS rather than pituitary ACTH"
                ],
                "correct_index": 3,
                "explanation": "Step 1. Abruptly stopping chronic exogenous glucocorticoids causes secondary (central) adrenal insufficiency due to prolonged HPA suppression (low CRH/ACTH and low cortisol), which lacks POMC/MSH mucosal hyperpigmentation. Step 2. Because zona glomerulosa aldosterone is regulated mainly by angiotensin II and serum K⁺ (RAAS) rather than ACTH, mineralocorticoid function and serum K⁺ remain preserved.",
                "choice_rationales": [
                    "Incorrect: exogenous glucocorticoids suppress hypothalamic CRH and pituitary ACTH (causing zona fasciculata atrophy) rather than destroying the adrenal medulla.",
                    "Incorrect: aldosterone preservation in central adrenal insufficiency is driven by intact RAAS/angiotensin II signaling, not low POMC.",
                    "Incorrect: insulin shifts K⁺ into cells (lowering serum K⁺) rather than blocking renal excretion, and suppressed ACTH does not stimulate insulin.",
                    "Correct: secondary adrenal insufficiency spares RAAS-regulated zona glomerulosa aldosterone secretion, preserving normal serum potassium without salt craving."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-13",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-13",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "DKA electrolyte triad: extracellular K⁺ shift and glucose-corrected Na⁺",
                "study_skill": "interpretation",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 14-year-old boy admitted in diabetic ketoacidosis has blood glucose 640 mg/dL, arterial pH 7.18, serum K⁺ 5.6 mEq/L, and measured serum Na⁺ 127 mEq/L. Which mechanism explains both his elevated serum K⁺ and low measured serum Na⁺ prior to insulin therapy?",
                "options": [
                    "Lost insulin/acidosis shifts K⁺ outward; hyperglycemia dilutes measured Na⁺",
                    "Excess insulin drives K⁺ out of cells while renal aldosterone excess causes hyponatremia",
                    "Hyperglycemia directly blocks renal Na⁺/K⁺-ATPase, causing true total-body potassium excess and sodium retention",
                    "Elevated C-peptide binds plasma sodium ions while ketoacids block cellular potassium uptake"
                ],
                "correct_index": 0,
                "explanation": "Step 1. In DKA, loss of insulin-stimulated Na⁺/K⁺-ATPase uptake and metabolic acidosis shift intracellular K⁺ into extracellular fluid, raising measured serum K⁺ even though osmotic diuresis causes a total-body K⁺ deficit. Step 2. Simultaneously, severe extracellular hyperglycemia creates an effective osmotic gradient pulling water out of cells, diluting measured serum Na⁺ (requiring glucose-corrected Na⁺ calculation).",
                "choice_rationales": [
                    "Correct: lost insulin/acidosis shifts K⁺ extracellularly, and effective hyperglycemia pulls intracellular water into plasma to produce dilutional hyponatremia requiring glucose correction.",
                    "Incorrect: DKA reflects absolute insulin deficiency (not excess), and insulin normally drives K⁺ INTO cells while aldosterone raises Na⁺ and lowers K⁺.",
                    "Incorrect: DKA patients have total-body potassium depletion from osmotic diuresis despite high initial serum K⁺, not true total-body K⁺ excess.",
                    "Incorrect: C-peptide is very low in T1DM/DKA and does not chelate plasma sodium ions."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            },
            {
                "question_id": "q-nb-builtin-ee1-ee9-clinical-vignettes-14",
                "source_group_id": "g-nb-builtin-ee1-ee9-clinical-vignettes-14",
                "deck_id": "builtin-ee1-ee9-clinical-vignettes",
                "collection": "EE1–EE9",
                "category": "Questions",
                "visual_kind": "text",
                "source_origin": "lecture",
                "question_type": "NotebookLM Integration",
                "tested_concept": "HHS vs. DKA: residual insulin suppressing ketogenesis despite >300 mOsm/kg",
                "study_skill": "mechanism",
                "format_type": "vignette",
                "reasoning_order": 2,
                "stem": "A 69-year-old man with type 2 diabetes presents obtunded with severe dehydration, blood glucose 940 mg/dL, effective plasma osmolality 346 mOsm/kg, arterial pH 7.37, and minimal urine ketones. Why does he lack severe ketoacidosis despite extreme hyperglycemia?",
                "options": [
                    "Complete autoimmune destruction of pancreatic β-cells blocks hepatic ketogenesis",
                    "Residual endogenous insulin restrains HSL ketogenesis despite severe hyperosmolality",
                    "Brain GLUT1 transporters consume all circulating ketone bodies before arterial pH can fall",
                    "High plasma urea (BUN) buffers arterial ketoacids and keeps serum osmolality above 300 mOsm/kg"
                ],
                "correct_index": 1,
                "explanation": "Step 1. Extreme hyperglycemia with effective osmolality >300 mOsm/kg, mental status change, and absent/minimal ketosis defines hyperosmolar hyperglycemic state (HHS). Step 2. Unlike T1DM DKA, patients with T2DM retain enough residual endogenous insulin to restrain adipose hormone-sensitive lipase and hepatic β-oxidation ketogenesis, even though insulin resistance allows massive hyperglycemia and osmotic dehydration.",
                "choice_rationales": [
                    "Incorrect: complete autoimmune β-cell loss causes DKA (unrestrained lipolysis and ketogenesis), not HHS.",
                    "Correct: residual endogenous insulin in T2DM restrains adipose lipolysis/ketogenesis enough to prevent severe ketoacidosis while severe hyperglycemia drives hyperosmolality >300 mOsm/kg.",
                    "Incorrect: brain ketone utilization does not prevent DKA when hepatic β-oxidation runs unrestrained in absolute insulin deficiency.",
                    "Incorrect: urea is an ineffective osmole that does not buffer arterial ketoacids or drive effective hypertonicity."
                ],
                "citations": [
                    {
                        "document": "EE1–EE9 — Clinical Vignette & Lab Localization Drill (EE1–EE9 Prompt Synthesis)",
                        "page": null
                    }
                ]
            }
        ]
    }
];

export const PROMPT_ARCHITECT_TEMPLATE = `Act as an expert medical educator, NBME-style item writer, source auditor, and NotebookLM Studio Quiz prompt architect. Analyze ONLY the selected primary lecture source(s) and supplemental transcript(s) in this notebook to produce a copy-ready NotebookLM Studio Quiz customization prompt. Do not directly write quiz questions.

Return five concise sections:
1. SOURCE AND COVERAGE CHECK — exact displayed source titles, scope, conflicts, and explicit transcript exclusions.
2. OBJECTIVE MAP — priority-ordered distinct reasoning objectives (key discriminators, closest trap, reasoning level).
3. PROMPT ALLOCATION — one or two nonoverlapping prompts if the lecture is dense.
4. RECOMMENDED STUDIO SETTINGS — verified lecture title, Difficulty (Hard), Quantity (Standard/More), and exact selected sources.
5. COPY-READY STUDIO PROMPT — exact verbatim text ready to paste into NotebookLM Studio Quiz using compact "Objective N — Topic / Test: ... / Trap: ... / Level: ..." clusters. Enforce positive single-best-answer NBME questions (no dual-statement matrices, no "Which is INCORRECT?" stems, no "all/none of the above"), balanced option lengths, zero outside facts, and zero image dependencies.`;

export function buildJsonImportPrompt(studioPrompt, count = 10) {
    const clean = String(studioPrompt || '').trim();
    const n = Math.max(3, Math.min(30, Number(count) || 10));
    return `${clean}

---
OUTPUT FORMAT FOR ENDOCRINE QUIZ APP IMPORT (RETURN ONLY VALID JSON):
Now generate ${n} nonoverlapping NBME-style single-best-answer questions strictly following the objectives and quality rules above. Avoid dual-statement ("Statement 1 / Statement 2") items and avoid "Which of the following is INCORRECT?" stems.
CRITICAL JSON RULES: Output ONLY a valid JSON array inside a \`\`\`json code block. Do NOT include citation numbers or brackets (like [1], [2]) anywhere inside or after JSON values. Use standard straight double quotes (") only and no trailing commas.

Each object in the JSON array must contain:
- "stem": string (complete self-contained clinical vignette or mechanistic question)
- "options": array of exactly 4 parallel, balanced-length answer choices (strings, no leading A/B/C/D labels)
- "correct_index": integer 0, 1, 2, or 3 (vary evenly across questions)
- "explanation": string ("Step 1. ... Step 2. ..." mechanistic explanation grounded strictly in the selected source)
- "choice_rationales": array of exactly 4 distinct strings (>20 chars each), index-aligned with "options", explaining why the keyed option is right and why each distractor fails
- "tested_concept": short topic label (3–8 words)
- "study_skill": one of "mechanism", "interpretation", "management", "morphology", "stain"`;
}

function cleanOptionText(text) {
    return String(text || '').replace(/^\s*(?:\(?[A-E]\)|[A-E][.):-])\s+/i, '').trim();
}

function sanitizeJsonString(raw) {
    let s = String(raw || '')
        .replace(/^\uFEFF/, '')
        .replace(/[\u200B-\u200D\u2060]/g, '')
        .replace(/^\s*json\s*\n/i, '')
        .trim();

    // State-aware pass: escape raw control characters inside JSON strings and strip
    // NotebookLM citation pills/numbers (e.g. [1], [1, 2], or stray digits) sitting outside strings.
    let out = '';
    let inStr = false;
    let esc = false;
    let lastNonWsOutside = '';
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (inStr) {
            if (esc) {
                out += ch;
                esc = false;
            } else if (ch === '\\') {
                out += ch;
                esc = true;
            } else if (ch === '"') {
                out += ch;
                inStr = false;
                lastNonWsOutside = '"';
            } else if (ch === '\n') {
                out += '\\n';
            } else if (ch === '\r') {
                // drop bare CR inside string
            } else if (ch === '\t') {
                out += '\\t';
            } else {
                out += ch;
            }
            continue;
        }
        if (ch === '"' || ch === '\u201C' || ch === '\u201D') {
            out += '"';
            inStr = true;
            continue;
        }
        // Strip NotebookLM citation brackets like [1] or [1, 2] immediately following a closed value
        if (ch === '[' && (lastNonWsOutside === '"' || lastNonWsOutside === '}' || lastNonWsOutside === ']')) {
            const rest = s.slice(i);
            const citeMatch = rest.match(/^\[\s*\d+(?:\s*[-,–]\s*\d+)*\s*\]/);
            if (citeMatch) {
                i += citeMatch[0].length - 1;
                continue;
            }
        }
        // Strip bare NotebookLM superscript citation digits glued after a closed string/brace/bracket before comma/close
        if (/\d/.test(ch) && (lastNonWsOutside === '"' || lastNonWsOutside === '}' || lastNonWsOutside === ']')) {
            const rest = s.slice(i);
            const bareCite = rest.match(/^\d+(?:\s*,\s*\d+)*(?=\s*[,}\]\r\n])/);
            if (bareCite) {
                i += bareCite[0].length - 1;
                continue;
            }
        }
        out += ch;
        if (!/\s/.test(ch)) lastNonWsOutside = ch;
    }
    // Remove trailing commas before ] or }
    out = out.replace(/,\s*([}\]])/g, '$1');
    return out;
}

function extractBalancedObjects(sanitized) {
    // Recover complete top-level {...} objects even if NotebookLM truncated the final item.
    const objs = [];
    let inStr = false;
    let esc = false;
    let depth = 0;
    let start = -1;
    for (let i = 0; i < sanitized.length; i++) {
        const ch = sanitized[i];
        if (inStr) {
            if (esc) esc = false;
            else if (ch === '\\') esc = true;
            else if (ch === '"') inStr = false;
            continue;
        }
        if (ch === '"') {
            inStr = true;
            continue;
        }
        if (ch === '{') {
            if (depth === 0) start = i;
            depth++;
        } else if (ch === '}') {
            depth--;
            if (depth === 0 && start >= 0) {
                const slice = sanitized.slice(start, i + 1);
                try {
                    const obj = JSON.parse(slice);
                    if (obj && typeof obj === 'object' && (obj.stem || obj.question || obj.prompt)) {
                        objs.push(obj);
                    }
                } catch {
                    // skip broken object
                }
                start = -1;
            } else if (depth < 0) {
                depth = 0;
            }
        }
    }
    return objs;
}

function extractJsonCandidates(raw) {
    const candidates = [];
    const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi;
    let match;
    while ((match = fenceRegex.exec(raw)) !== null) {
        candidates.push(match[1].trim());
    }
    // Also handle unclosed ```json fence (when NotebookLM truncates mid-response)
    const openFence = raw.match(/```(?:json)?\s*([\s\S]+)$/i);
    if (openFence && !candidates.length) {
        candidates.push(openFence[1].trim());
    }
    const trimmed = raw.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{') || /^json\s*\n/i.test(trimmed)) {
        candidates.push(trimmed);
    } else {
        const firstBracket = trimmed.indexOf('[');
        const lastBracket = trimmed.lastIndexOf(']');
        if (firstBracket >= 0 && lastBracket > firstBracket) {
            candidates.push(trimmed.slice(firstBracket, lastBracket + 1));
        } else if (firstBracket >= 0) {
            candidates.push(trimmed.slice(firstBracket));
        }
        const firstBrace = trimmed.indexOf('{');
        const lastBrace = trimmed.lastIndexOf('}');
        if (firstBrace >= 0 && lastBrace > firstBrace) {
            candidates.push(trimmed.slice(firstBrace, lastBrace + 1));
        }
    }
    return candidates;
}

function resolveCorrectIndex(rawItem, options, rawOpts = []) {
    for (const key of ['correct_index', 'answer_index', 'correctIndex', 'answerIndex']) {
        const val = rawItem[key];
        if (Number.isInteger(val) && val >= 0 && val < options.length) return val;
        if (typeof val === 'string' && /^\d+$/.test(val.trim())) {
            const n = Number(val.trim());
            if (n >= 0 && n < options.length) return n;
        }
    }
    const flaggedIdx = rawOpts.findIndex(o => o && typeof o === 'object' && (o.isCorrect === true || o.is_correct === true || o.correct === true));
    if (flaggedIdx >= 0 && flaggedIdx < options.length) return flaggedIdx;

    const ans = String(rawItem.correct_answer ?? rawItem.correctAnswer ?? rawItem.correct_option ?? rawItem.correctOption ?? rawItem.answer ?? rawItem.correct ?? '').trim();
    if (!ans) return -1;
    const letterMatch = ans.match(/^\(?([A-E])\)?(?:[.):-\s]|$)/i);
    if (letterMatch) {
        const idx = letterMatch[1].toUpperCase().charCodeAt(0) - 65;
        if (idx >= 0 && idx < options.length) return idx;
    }
    const numMatch = ans.match(/^([1-5])(?:[.):-\s]|$)/);
    if (numMatch) {
        const idx = Number(numMatch[1]) - 1;
        if (idx >= 0 && idx < options.length) return idx;
    }
    const cleanAns = cleanOptionText(ans).toLowerCase();
    const exact = options.findIndex(o => o.toLowerCase() === cleanAns);
    if (exact >= 0) return exact;
    return options.findIndex(o => cleanAns.length >= 8 && (o.toLowerCase().includes(cleanAns) || cleanAns.includes(o.toLowerCase())));
}

function normalizeParsedItem(rawItem, idx, warnings) {
    const stem = String(rawItem.stem || rawItem.question || rawItem.prompt || '').trim();
    const rawSource = rawItem.options ?? rawItem.choices ?? rawItem.answerOptions;
    const rawOpts = Array.isArray(rawSource)
        ? rawSource
        : (rawSource && typeof rawSource === 'object')
            ? Object.values(rawSource)
            : [];
    const options = rawOpts.map(o => cleanOptionText(typeof o === 'string' ? o : (o?.text || o?.label || o?.option || ''))).filter(Boolean);
    if (!stem) {
        warnings.push(`Skipped item #${idx + 1}: missing question stem.`);
        return null;
    }
    if (options.length < 2 || options.length > 5) {
        warnings.push(`Skipped item #${idx + 1}: expected 2–5 options, found ${options.length}.`);
        return null;
    }
    const correctIndex = resolveCorrectIndex(rawItem, options, rawOpts);
    if (correctIndex < 0) {
        warnings.push(`Skipped item #${idx + 1}: could not determine correct answer.`);
        return null;
    }
    const explanation = String(rawItem.explanation || rawItem.rationale || rawItem.hint || '').trim()
        || `The keyed answer is ${options[correctIndex]}. Review the NotebookLM source for the full mechanistic breakdown.`;
    const rawRats = Array.isArray(rawItem.choice_rationales)
        ? rawItem.choice_rationales
        : Array.isArray(rawItem.rationales)
            ? rawItem.rationales
            : rawOpts.map(o => (o && typeof o === 'object' ? (o.rationale || o.explanation || '') : ''));
    const choiceRationales = options.map((opt, i) => {
        const candidate = String(rawRats[i] || '').trim();
        if (candidate.length >= 20 && candidate !== explanation) return candidate;
        return i === correctIndex
            ? `Correct: "${opt}" best matches the clinical and physiological evidence in the stem.`
            : `Incorrect: "${opt}" does not match the mechanism or findings described in this question.`;
    });
    const skill = VALID_SKILLS.has(rawItem.study_skill) ? rawItem.study_skill : 'mechanism';
    return {
        stem,
        case_context: String(rawItem.case_context || '').trim() || undefined,
        options,
        correct_index: correctIndex,
        explanation,
        choice_rationales: choiceRationales,
        tested_concept: String(rawItem.tested_concept || rawItem.topic || `Notebook question ${idx + 1}`).trim(),
        study_skill: skill,
        citation: String(rawItem.citation || '').trim() || undefined,
    };
}

function parsePlainTextMcqs(raw, warnings) {
    const normalized = raw.replace(/\r\n?/g, '\n').trim();
    // Split on numbered questions like "1.", "1)", "Q1.", "Question 1:"
    const blocks = normalized
        .split(/(?:^|\n)(?=(?:\*{0,2}(?:Question\s+\d+|Q\d+|\d+)[.):\-]\*{0,2}\s+))/i)
        .map(b => b.trim())
        .filter(Boolean);

    const parsed = [];
    for (let bi = 0; bi < blocks.length; bi++) {
        const block = blocks[bi];
        const lines = block.split('\n');
        const stemLines = [];
        const options = [];
        let answerRaw = '';
        const explanationLines = [];
        let mode = 'stem';

        for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line) continue;
            const ansMatch = line.match(/^\*{0,2}(?:Correct\s+Answer|Answer|Key)\*{0,2}\s*[:\-]\s*(.+)$/i);
            if (ansMatch) {
                answerRaw = ansMatch[1].replace(/\*{1,2}/g, '').trim();
                mode = 'answer';
                continue;
            }
            const expMatch = line.match(/^\*{0,2}(?:Explanation|Rationale)\*{0,2}\s*[:\-]\s*(.*)$/i);
            if (expMatch) {
                if (expMatch[1].trim()) explanationLines.push(expMatch[1].trim());
                mode = 'explanation';
                continue;
            }
            const optMatch = line.match(/^(?:\*{0,2})?(?:\(([A-E])\)|([A-E])[.):\-])(?:\*{0,2})?\s+(.+)$/);
            if (optMatch && mode !== 'explanation') {
                options.push(optMatch[3].replace(/\*{1,2}/g, '').trim());
                mode = 'options';
                continue;
            }
            if (mode === 'stem') {
                stemLines.push(line.replace(/^\*{0,2}(?:Question\s+\d+|Q\d+|\d+)[.):\-]\*{0,2}\s*/i, ''));
            } else if (mode === 'options' && options.length) {
                options[options.length - 1] += ' ' + line;
            } else if (mode === 'explanation' || mode === 'answer') {
                explanationLines.push(line);
            }
        }
        if (!options.length) continue;
        const item = normalizeParsedItem({
            stem: stemLines.join(' ').trim(),
            options,
            answer: answerRaw,
            explanation: explanationLines.join(' ').trim(),
        }, parsed.length, warnings);
        if (item) parsed.push(item);
    }
    return parsed;
}

export function parseNotebookQuizInput(raw) {
    const text = String(raw || '').trim();
    if (!text) throw Error('Paste NotebookLM JSON or multiple-choice questions first.');

    const warnings = [];
    for (const candidate of extractJsonCandidates(text)) {
        const cleaned = sanitizeJsonString(candidate);
        for (const attempt of [candidate, cleaned]) {
            try {
                const data = JSON.parse(attempt);
                const list = Array.isArray(data)
                    ? data
                    : Array.isArray(data?.questions)
                        ? data.questions
                        : Array.isArray(data?.items)
                            ? data.items
                            : (data && typeof data === 'object' && (data.stem || data.question))
                                ? [data]
                                : null;
                if (list && list.length) {
                    const questions = list
                        .map((entry, idx) => normalizeParsedItem(entry, idx, warnings))
                        .filter(Boolean);
                    if (questions.length) return { format: 'json', questions, warnings };
                }
            } catch {
                // Try repaired candidate or object recovery
            }
        }
        // Fallback: recover complete question objects from partially truncated or noisy JSON
        const recovered = extractBalancedObjects(cleaned);
        if (recovered.length) {
            const questions = recovered
                .map((entry, idx) => normalizeParsedItem(entry, idx, warnings))
                .filter(Boolean);
            if (questions.length) {
                warnings.push(`Recovered ${questions.length} complete question(s) from repaired/partial JSON.`);
                return { format: 'json', questions, warnings };
            }
        }
    }

    const plain = parsePlainTextMcqs(text, warnings);
    if (plain.length) return { format: 'text', questions: plain, warnings };

    if (/^Use ONLY the selected source|OUTPUT FORMAT FOR ENDOCRINE QUIZ APP IMPORT/i.test(text)) {
        throw Error('That looks like a NotebookLM prompt rather than generated questions. Paste that prompt into NotebookLM Chat first, then paste NotebookLM\u2019s JSON answer here (or study the pre-loaded EE1\u2013EE9 decks above!).');
    }
    throw Error('Could not parse any valid questions. Paste either NotebookLM JSON (from "Copy JSON Import Prompt") or numbered A–D questions with an "Answer:" line.');
}

export function toAppQuestions(parsedQuestions, { deckId, title, collection = 'Notebook' }) {
    const cleanCollection = String(collection || 'Notebook').trim() || 'Notebook';
    const docLabel = String(title || 'NotebookLM Import').trim() || 'NotebookLM Import';
    return parsedQuestions.map((q, idx) => {
        const qid = `q-nb-${deckId}-${idx + 1}`;
        return {
            question_id: qid,
            source_group_id: `g-nb-${deckId}-${idx + 1}`,
            deck_id: deckId,
            collection: cleanCollection,
            category: 'Questions',
            visual_kind: 'text',
            source_origin: 'lecture',
            question_type: 'NotebookLM Practice',
            tested_concept: q.tested_concept || `${docLabel} · Q${idx + 1}`,
            study_skill: VALID_SKILLS.has(q.study_skill) ? q.study_skill : 'mechanism',
            format_type: 'vignette',
            reasoning_order: 2,
            ...(q.case_context ? { case_context: q.case_context } : {}),
            stem: q.stem,
            options: q.options,
            correct_index: q.correct_index,
            explanation: q.explanation,
            choice_rationales: q.choice_rationales,
            citations: [{ document: q.citation || `${docLabel} (NotebookLM)`, page: null }],
        };
    });
}
