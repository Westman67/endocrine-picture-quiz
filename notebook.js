import {inferExamBlock} from './bank-config.js';

export const VALID_SKILLS = new Set(['morphology', 'interpretation', 'stain', 'mechanism', 'management']);
export const VALID_FORMATS = new Set(['vignette', 'except', 'two_statement', 'incorrect_statement', 'matching', 'comparison']);

export function normalizeNotebookQuestion(raw, {deckId, collection = 'Notebook', examBlock = null, index = 0} = {}) {
    const qid = String(raw.question_id || `nb-${deckId || 'deck'}-${index + 1}`).trim();
    const options = Array.isArray(raw.options) ? raw.options.map(o => String(o).trim()) : [];
    const correctIndex = Number.isInteger(raw.correct_index) ? raw.correct_index : 0;
    const explanation = String(raw.explanation || '').trim();
    const choiceRationales = Array.isArray(raw.choice_rationales) && raw.choice_rationales.length === options.length
        ? raw.choice_rationales.map(r => String(r).trim())
        : options.map((_, i) => i === correctIndex
            ? (explanation || 'Matches the single best answer supported by the stem.')
            : 'Does not match the mechanism or clinical presentation described in the stem.');
    const skill = VALID_SKILLS.has(raw.study_skill) ? raw.study_skill : 'mechanism';
    const format = VALID_FORMATS.has(raw.format_type) ? raw.format_type : 'vignette';
    const order = [1, 2, 3].includes(Number(raw.reasoning_order)) ? Number(raw.reasoning_order) : 2;
    const col = String(raw.collection || collection || 'Notebook').trim() || 'Notebook';
    return {
        question_id: qid,
        source_id: raw.source_id || `nb-src-${deckId || 'deck'}`,
        source_group_id: raw.source_group_id || `nb-grp-${qid}`,
        variant_id: raw.variant_id || 'text',
        collection: col,
        exam_block: inferExamBlock(raw.exam_block ? raw : (examBlock ? {exam_block: examBlock} : col)),
        source_origin: 'lecture',
        category: raw.category || 'Questions',
        visual_kind: raw.visual_kind || 'text',
        format_type: format,
        reasoning_order: order,
        study_skill: skill,
        question_type: raw.question_type || 'Cross-Lecture Integration',
        tested_concept: raw.tested_concept || raw.condition_name || 'Notebook Review',
        stem: String(raw.stem || '').trim(),
        options,
        correct_index: correctIndex,
        explanation,
        choice_rationales: choiceRationales,
        visual_clues: raw.visual_clues || null,
        visual_target: raw.visual_target || null,
        joint_panels: Boolean(raw.joint_panels),
        image: raw.image || null,
        zoom_image: raw.zoom_image || null,
        original_image: raw.original_image || null,
        original_filename: raw.original_filename || null,
        citations: Array.isArray(raw.citations) ? raw.citations : [],
        ground_truth_confidence: 'high',
        ground_truth_basis: raw.ground_truth_basis || 'built-in notebook review deck',
        accepted_synonyms: Array.isArray(raw.accepted_synonyms) ? raw.accepted_synonyms : [],
        review_status: 'APPROVED',
        case_context: raw.case_context || null,
        condition_name: raw.condition_name || null,
        condition_overview: raw.condition_overview || null,
    };
}

export function normalizeNotebookDecks(payload) {
    const rawDecks = Array.isArray(payload?.decks) ? payload.decks : (Array.isArray(payload) ? payload : []);
    return rawDecks
        .filter(d => d && Array.isArray(d.questions) && d.questions.length > 0)
        .map((deck, dIdx) => {
            const id = String(deck.id || `deck-${dIdx + 1}`).trim();
            const collection = String(deck.collection || 'Notebook').trim() || 'Notebook';
            const examBlock = inferExamBlock(deck);
            return {
                id,
                title: String(deck.title || `Notebook Deck ${dIdx + 1}`).trim(),
                collection,
                exam_block: examBlock,
                description: String(deck.description || '').trim(),
                created_at: deck.created_at || null,
                questions: deck.questions.map((q, qIdx) => normalizeNotebookQuestion(q, {deckId: id, collection, examBlock, index: qIdx})),
            };
        });
}

export function flattenNotebookDecks(decks) {
    return (Array.isArray(decks) ? decks : []).flatMap(d => Array.isArray(d.questions) ? d.questions : []);
}
