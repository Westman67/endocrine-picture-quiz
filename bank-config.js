export const BANK_OPTIONS = [
    { id: 'physiology', label: 'Physiology', href: '?bank=physiology' },
    { id: 'pathology', label: 'Pathology', href: '?bank=pathology' },
];

export const BANKS = Object.fromEntries(BANK_OPTIONS.map(({ id, label, href }) => [id, {
    id,
    dataRoot: `./data/${id}`,
    progressKey: `endocrine-${id}-picture-quiz-v1`,
    preferencesKey: `endocrine-${id}-picture-quiz-preferences-v1`,
    exportName: `endocrine-${id}-progress.json`,
    title: `Endocrine ${label} · Picture Quiz`,
    brand: `${label.toUpperCase()} PICTURE QUIZ`,
    eyebrow: `Endocrine · ${label}`,
    description: id === 'physiology'
        ? 'Practice E1–E4, E7–E9, and E16 lectures plus EX RxBricks (EX.1–EX.5, EX.7, EX.11) covering embryology, histology, hormone physiology, receptor signaling, hypothalamic-pituitary axes, posterior pituitary water balance, calcium/CaSR/FHH, vitamin D, appetite control, GH/prolactin, and E9 integrated endocrine case review.'
        : 'Practice E5 pituitary pathology plus EX RxBricks (EX.4–EX.6, EX.8, EX.9, EX.12) covering pituitary syndromes, water balance/SIADH, thyroid, adrenal/CAH, MEN syndromes, and diabetes.',
    footer: `Endocrine · ${label} · Local picture quiz`,
    homeUrl: href,
}]));

export const CLINICAL_CASES = {
    id: 'clinical-cases',
    dataRoot: './data/clinical-cases',
    progressKey: 'endocrine-clinical-cases-progress-v1',
    preferencesKey: 'endocrine-clinical-cases-preferences-v1',
    exportName: 'endocrine-clinical-cases-progress.json',
    title: 'Endocrine · Clinical Cases',
    brand: 'CLINICAL CASES',
    eyebrow: 'Endocrine · Clinical Cases',
    description: 'Dedicated multi-question endocrine clinical case sets will appear here as small-group case sessions are added. E9 integrated mini-case review now lives in Physiology (after E8).',
    footer: 'Endocrine · Clinical Cases',
    homeUrl: '?bank=clinical-cases',
};

export const PHARMACOLOGY = {
    id: 'pharmacology',
    dataRoot: './data/pharmacology',
    progressKey: 'endocrine-pharmacology-quiz-v1',
    preferencesKey: 'endocrine-pharmacology-quiz-preferences-v1',
    exportName: 'endocrine-pharmacology-progress.json',
    title: 'Endocrine · Pharmacology Quiz',
    brand: 'PHARMACOLOGY QUIZ',
    eyebrow: 'Endocrine · Pharmacology',
    description: 'Practice E6 pituitary pharmacology plus EX RxBricks (EX.4, EX.5, EX.10) covering dopamine agonists, GnRH analogs, octreotide, pegvisomant, desmopressin, abiraterone, biotin, amiodarone, lithium, steroids, and checkpoint inhibitors.',
    footer: 'Endocrine · Pharmacology · Local quiz',
    homeUrl: '?bank=pharmacology',
};

export const STUDY_SECTIONS = [
    ...BANK_OPTIONS.map(option => ({ ...option, dataRoot: BANKS[option.id].dataRoot })),
    { id: PHARMACOLOGY.id, label: 'Pharmacology', href: PHARMACOLOGY.homeUrl, dataRoot: PHARMACOLOGY.dataRoot },
    { id: CLINICAL_CASES.id, label: 'Clinical Cases', href: CLINICAL_CASES.homeUrl, dataRoot: CLINICAL_CASES.dataRoot },
];

export const COMBINED = {
    id: 'combined',
    progressKey: 'endocrine-combined-practice-v1',
    preferencesKey: 'endocrine-combined-practice-preferences-v1',
    exportName: 'endocrine-combined-practice-progress.json',
    title: 'Endocrine · Combined Practice',
    brand: 'COMBINED PRACTICE',
    footer: 'Endocrine · Combined Practice',
    homeUrl: '?bank=combined',
};

export const NOTEBOOK = {
    id: 'notebook',
    dataRoot: './data/notebook',
    progressKey: 'endocrine-notebook-quiz-v1',
    preferencesKey: 'endocrine-notebook-preferences-v1',
    exportName: 'endocrine-notebook-progress.json',
    title: 'Endocrine · Notebook',
    brand: 'NOTEBOOK REVIEW',
    eyebrow: 'Endocrine · Notebook',
    description: 'Built-in cross-lecture review decks generated from your Endocrine study prompts. Practice individual decks or combine them in Learn or Exam mode.',
    footer: 'Endocrine · Notebook · Built-in review decks',
    homeUrl: '?bank=notebook',
};

export const EXAM_SCOPE_KEY = 'endocrine-exam-scope-v1';
export const DEFAULT_EXAM_SCOPE = 'quiz1';
export const EXAM_SCOPES = [
    { id: 'quiz1', label: 'Quiz 1', detail: 'E1–E9 · EX.1–EX.5' },
    { id: 'quiz2', label: 'Quiz 2', detail: 'E10+ · EX.6–EX.12' },
    { id: 'all', label: 'All', detail: 'Cumulative' },
];

export function inferExamBlock(itemOrCollection) {
    const explicit = typeof itemOrCollection === 'object' ? itemOrCollection?.exam_block : null;
    if (explicit === 'quiz1' || explicit === 'quiz2') return explicit;
    const col = String(typeof itemOrCollection === 'object' ? (itemOrCollection?.collection ?? '') : (itemOrCollection ?? '')).trim().toUpperCase();
    const ex = col.match(/^EX\.(\d+)$/);
    if (ex) return Number(ex[1]) <= 5 ? 'quiz1' : 'quiz2';
    const lec = col.match(/^E(\d+)$/);
    if (lec) return Number(lec[1]) <= 9 ? 'quiz1' : 'quiz2';
    if (col.includes('EE1') || col.includes('E1')) return 'quiz1';
    return 'quiz2';
}

export function resolveExamScope(search = '', saved = null) {
    const params = new URLSearchParams(search);
    const fromUrl = params.get('exam');
    if (EXAM_SCOPES.some(s => s.id === fromUrl)) return fromUrl;
    if (EXAM_SCOPES.some(s => s.id === saved)) return saved;
    return DEFAULT_EXAM_SCOPE;
}

export function matchesExamScope(itemOrCollection, scope = DEFAULT_EXAM_SCOPE) {
    if (scope === 'all') return true;
    return inferExamBlock(itemOrCollection) === scope;
}

export function resolveBankConfig(search = '') {
    const params = new URLSearchParams(search);
    const bank = params.get('bank');
    if (bank === NOTEBOOK.id) return NOTEBOOK;
    if (bank === CLINICAL_CASES.id || (bank === 'pathology' && params.get('mode') === 'cases')) return CLINICAL_CASES;
    if (bank === COMBINED.id) return COMBINED;
    if (bank === PHARMACOLOGY.id) return PHARMACOLOGY;
    if (bank === 'supplementary') return BANKS.pathology;
    return Object.hasOwn(BANKS, bank) ? BANKS[bank] : BANKS.physiology;
}
