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
        id: 'builtin-e7-posterior-pituitary',
        builtin: true,
        lecture: 'E7',
        title: 'E7 — Posterior Pituitary Hormones',
        source: 'EE7 Posterior Pituitary Hormones.pdf',
        settings: 'Difficulty: Hard · Quantity: Standard or More',
        prompt: `Use ONLY the selected source "EE7 Posterior Pituitary Hormones.pdf" to generate NBME-style single-best-answer questions for medical students preparing for demanding school examinations and USMLE-style clinical reasoning. Do not introduce outside facts, unstated thresholds, or images; test all osmotic-threshold graphs, fluid-deficit equations, water deprivation tables, and receptor diagrams through precise verbal descriptions and clinical, quantitative, or mechanistic scenarios.

Ensure broad, nonoverlapping coverage across all seven objective clusters below, prioritizing second-order application and third-order integration over simple recall. Use a balanced mix of focused clinical vignettes (2–6 sentences with only decision-relevant clues), quantitative water-balance and deficit calculations, laboratory pattern interpretations, neurosurgical postoperative reasoning, and pharmacologic safety/mechanism items.

Objective 1 — Plasma Osmolality, Cell Volume & Salt vs. Water Homeostasis
Test: Contrast intravascular volume control (regulated via renal sodium output and intake) with plasma osmolality/tonicity control (tightly regulated within +/-2% around 280–290 mOsm/kg via AVP and thirst). Apply effective plasma osmolality (2[Na+] + 2[K+] + Glucose/18, versus measured osmolality which also includes urea/BUN/2.8) and the fact that cell membranes are far more permeable to water than to NaCl to predict cell swelling in hyponatremia versus cell shrinkage in hypernatremia or hyperglycemia.
Trap: Attributing osmolality homeostasis primarily to sodium regulation rather than water balance, or treating urea as an effective solute driving transmembrane water shifts.
Level: Second-order.

Objective 2 — Hypothalamic AVP Synthesis, Osmotic vs. Hemodynamic Control & Thirst Thresholds
Test: Contrast magnocellular neurons (PVN/SON cell bodies projecting to the posterior pituitary for water balance, co-releasing equimolar copeptin and neurophysin) with parvocellular neurons (median eminence portal delivery to anterior pituitary corticotrophs for ACTH). Explain why AVP activates at a lower osmotic threshold (~280 mOsm/kg, achieving near-maximal urine concentration at AVP ~5 pg/mL and plasma osmolality ~290 mOsm/kg) than thirst (conserving water before replenishing losses). Contrast osmoreceptors (sensitive to 1–2% osmolality rises) with baroreceptors/volume receptors (requiring >=10% volume or BP drop but driving AVP >=20 pg/mL with vasoconstriction), plus non-osmotic stimuli (pain, severe nausea, stress, medications) and inhibitors (alcohol, corticosteroids, increased volume/pressure).
Trap: Placing osmosensors inside the blood-brain barrier, predicting further urine concentration above maximal AVP levels (~5 pg/mL), or claiming baroreceptors are more sensitive than osmoreceptors to small physiological changes.
Level: Second-/Third-order.

Objective 3 — Renal Collecting Duct Mechanism, AVP Receptors & Quantitative Solute Flexibility
Test: Trace basolateral V2 receptor (Gs -> adenylyl cyclase -> cAMP -> PKA) signaling inserting homotetrameric aquaporin-2 water channels into the apical membrane so water moves passively down the medullary osmotic gradient (exiting via basolateral AQP3/AQP4). Contrast V1 (Gq; vascular smooth muscle vasoconstriction, platelet aggregation/hemostasis, hepatocyte glycogenolysis), V2 (Gs; distal tubule/collecting duct AQP2 water reabsorption), and V3/V1b (Gq; anterior pituitary corticotroph ACTH release). Calculate daily water intake flexibility from solute load and nonrenal losses (e.g., 500 mOsm/day solute + 0.5 L nonrenal loss requiring 10.5 L/day at 50 mOsm/L without AVP versus 1.0 L/day at 1000 mOsm/L with maximal AVP).
Trap: Describing AVP as actively pumping water against a gradient, generalizing Gs signaling to V1/V3 receptors, or calling aquaporin-2 an ADH receptor rather than a water channel.
Level: Second-/Third-order.

Objective 4 — Hypernatremia Evaluation, Free-Water Deficit & Chronic Correction Safety
Test: Categorize hypernatremia by volume status (hypovolemic excessive free-water loss via skin/lungs/GI/kidneys or inadequate water intake/adipsia vs. euvolemic/hypervolemic salt overload, which is transient unless renal function is impaired or immature as in neonates). Apply the free-water deficit equation (Weight x 0.6 x [(Measured Na - Target Na) / Target Na], using an intermediate target like 145 mmol/L for severe hypernatremia and prioritizing isotonic resuscitation first if severe hypovolemia/shock is present). Explain why chronic or unknown-duration hypernatremia must be lowered no faster than 0.5 mmol/L/hr (10–12 mmol/L/day): accumulated intracellular idiogenic osmoles cannot exit rapidly, so overly rapid correction drives water into brain cells and causes cerebral edema.
Trap: Assuming persistent hypernatremia from salt overload occurs with intact kidneys, forgetting isotonic resuscitation before free-water correction in shock, or attributing cerebral edema to overly rapid correction of acute rather than chronic hypernatremia.
Level: Second-/Third-order.

Objective 5 — Etiologies of AVP Deficiency vs. Resistance & Postoperative Triple-Phase Response
Test: Contrast AVP deficiency (congenital midline defects; autosomal dominant misfolded preprovasopressin ER accumulation causing neuronal apoptosis with preserved function during year 1 and presentation at ages 2–5; Wolfram/DIDMOAD; acquired neurosurgery as #1 inpatient cause; pituitary stalk vulnerability to germinoma, histiocytosis, sarcoidosis, craniopharyngioma) with AVP resistance (X-linked V2R 7-TM GPCR mutations vs. AD/AR AQP2 channel mutations; acquired hypercalcemia, hypokalemia, renal disease, chronic lithium, and medullary washout in primary polydipsia). Apply the post-neurosurgical triple-phase response: Phase 1 (0.5–2 d DI from edema/impaired release—distinguish from intraoperative fluid overload via serum Na/osmolality, and avoid early long-acting DDAVP), Phase 2 (1–10 d SIADH from uncontrolled release by necrotic neurons—longer duration predicts permanent deficit), and Phase 3 (permanent DI from >80–90% neuronal loss).
Trap: Diagnosing primary AVP disorders before excluding hyperglycemia/glucosuria, hypercalcemia, and hypokalemia; giving long-acting DDAVP during Phase 1 post-neurosurgery; or mistaking intraoperative fluid overload diuresis for Phase 1 DI.
Level: Second-/Third-order.

Objective 6 — Diagnostic Workup of Polyuria–Polydipsia (Water Deprivation, AVP Challenge & Copeptin)
Test: Evaluate polyuria–polydipsia (>1.5–2 L/m2/day, nocturnal drinking/voiding, water preference) using simultaneous serum and urine osmolality: serum Osm >300 with urine Osm <300 confirms DI, whereas urine Osm >600 or serum Osm <270 excludes DI. Interpret supervised water deprivation testing (stop for tachycardia/hypovolemia rather than relying on body weight loss alone in heavy water drinkers; primary polydipsia causes reversible medullary washout mimicking partial DI) and exogenous aqueous vasopressin challenge (>=2-fold urine Osm rise indicates AVP deficiency vs. minimal/no rise indicating AVP resistance). Apply equimolar copeptin testing: baseline copeptin >21.4 pmol/L diagnoses nephrogenic DI without water deprivation, and hypertonic saline-stimulated copeptin (raising Na >150 mmol/L: <4.9 pmol/L central DI vs. >4.9 pmol/L primary polydipsia) outperforms indirect water deprivation.
Trap: Stopping water deprivation solely for weight loss without hyperosmolarity/hypovolemia, misinterpreting primary polydipsia washout as complete DI, or swapping copeptin thresholds between central and nephrogenic DI.
Level: Third-order.

Objective 7 — Pharmacologic Management of AVP Deficiency, Urine Breakthrough & Neonatal Challenges
Test: Link desmopressin (DDAVP) structural modifications to pharmacology: N-terminal deamination of Cys1 resists enzymatic degradation (extending half-life from ~5 min to ~12 hr), while replacing L-Arg8 with D-Arg8 confers selective V2R agonism and minimizes V1 vasoconstriction. Explain why oral DDAVP dosing must allow daily urine breakthrough (preventing dose stacking, water retention, and dilutional hyponatremia alongside fluid restriction). Resolve the neonatal management dilemma: exclusively liquid milk nutrition makes fluid restriction incompatible with caloric/growth requirements, necessitating low-solute diet plus thiazide diuretics (chlorothiazide +/- amiloride) or carefully titrated intermittent low-dose DDAVP.
Trap: Prescribing continuous maximal DDAVP without urine breakthrough or fluid restriction, treating neonates with standard fluid-restricted regimens, or testing granular unlectured perioperative infusion protocols.
Level: Second-/Third-order.

Enforce strict item quality: one clearly defensible single best answer per question; plausible, parallel distractors representing near-miss mechanisms, swapped receptors/thresholds, or wrong clinical timing; no all/none of the above or combined-letter choices; balanced option lengths across questions; zero stem-to-option wording leaks; and no repeated testing of the same reasoning task. Ensure explanations trace key stem clues to the mechanism and explain why the closest competing option fails.`,
    },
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

Return ONLY a valid JSON array inside a \`\`\`json code block, with each object containing:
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

function extractJsonCandidates(raw) {
    const candidates = [];
    const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi;
    let match;
    while ((match = fenceRegex.exec(raw)) !== null) {
        candidates.push(match[1].trim());
    }
    const trimmed = raw.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
        candidates.push(trimmed);
    } else {
        const firstBracket = trimmed.indexOf('[');
        const lastBracket = trimmed.lastIndexOf(']');
        if (firstBracket >= 0 && lastBracket > firstBracket) {
            candidates.push(trimmed.slice(firstBracket, lastBracket + 1));
        }
        const firstBrace = trimmed.indexOf('{');
        const lastBrace = trimmed.lastIndexOf('}');
        if (firstBrace >= 0 && lastBrace > firstBrace) {
            candidates.push(trimmed.slice(firstBrace, lastBrace + 1));
        }
    }
    return candidates;
}

function resolveCorrectIndex(rawItem, options) {
    if (Number.isInteger(rawItem.correct_index) && rawItem.correct_index >= 0 && rawItem.correct_index < options.length) {
        return rawItem.correct_index;
    }
    if (Number.isInteger(rawItem.answer_index) && rawItem.answer_index >= 0 && rawItem.answer_index < options.length) {
        return rawItem.answer_index;
    }
    const ans = String(rawItem.correct_answer ?? rawItem.answer ?? rawItem.correct ?? '').trim();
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
    const rawOpts = Array.isArray(rawItem.options)
        ? rawItem.options
        : Array.isArray(rawItem.choices)
            ? rawItem.choices
            : [];
    const options = rawOpts.map(o => cleanOptionText(typeof o === 'string' ? o : (o?.text || o?.label || ''))).filter(Boolean);
    if (!stem) {
        warnings.push(`Skipped item #${idx + 1}: missing question stem.`);
        return null;
    }
    if (options.length < 2 || options.length > 5) {
        warnings.push(`Skipped item #${idx + 1}: expected 2–5 options, found ${options.length}.`);
        return null;
    }
    const correctIndex = resolveCorrectIndex(rawItem, options);
    if (correctIndex < 0) {
        warnings.push(`Skipped item #${idx + 1}: could not determine correct answer.`);
        return null;
    }
    const explanation = String(rawItem.explanation || rawItem.rationale || '').trim()
        || `The keyed answer is ${options[correctIndex]}. Review the NotebookLM source for the full mechanistic breakdown.`;
    const rawRats = Array.isArray(rawItem.choice_rationales)
        ? rawItem.choice_rationales
        : Array.isArray(rawItem.rationales)
            ? rawItem.rationales
            : [];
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
        try {
            const data = JSON.parse(candidate);
            const list = Array.isArray(data)
                ? data
                : Array.isArray(data?.questions)
                    ? data.questions
                    : Array.isArray(data?.items)
                        ? data.items
                        : null;
            if (list && list.length) {
                const questions = list
                    .map((entry, idx) => normalizeParsedItem(entry, idx, warnings))
                    .filter(Boolean);
                if (questions.length) return { format: 'json', questions, warnings };
            }
        } catch {
            // Try next candidate or plain-text parser
        }
    }

    const plain = parsePlainTextMcqs(text, warnings);
    if (plain.length) return { format: 'text', questions: plain, warnings };

    throw Error('Could not parse any valid questions. Paste either a JSON array (from "Copy JSON Import Prompt") or numbered A–D questions with an "Answer:" line.');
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
