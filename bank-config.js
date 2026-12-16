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
        ? 'Practice E1–E4, E7–E10, E14, E16, E20–E24, E28, E31, E32, and E34 lectures covering embryology, histology, hormone physiology, receptor signaling, hypothalamic-pituitary axes, posterior pituitary water balance, thyroid physiology, PTH/calcium/vitamin D/CaSR/FHH, appetite & body weight control, GH/prolactin, energy homeostasis & integration of metabolism, adrenal gland physiology, endocrine pancreas physiology, clinical diabetes, hyperprolactinemia/osteoporosis mechanisms, and E9 mini-case review.'
        : 'Practice E5 pituitary pathology, E12 non-neoplastic thyroid pathology, E17 parathyroid pathology & MEN syndromes, E18 thyroid neoplasms & molecular genetics, E23, E25 adrenal pathology, E34 pituitary macroadenoma MRI, and supplementary Dr. Lento review (EL, reframing core lectures only).',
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
    description: 'Practice linked multi-question clinical cases covering E11 pituitary diseases (Sheehan syndrome, nonfunctioning macroadenoma & post-op AVP-D, prolactinoma, acromegaly), cross-lecture Quiz 2 cases on Graves thyroid storm (E10/E12/E15) and hypercalcemia/metabolic bone therapy (E14/E16/E17/E19), E23 hypocalcemia lab differential, Post Quiz E24 adrenal cases (Addison disease & Cushing syndrome), Post Quiz E30 adrenal disorder cases, Post Quiz E32 longitudinal diabetes & HHS case, Post Quiz E34 prolactinoma & gigantism cases, and Post Quiz E35 pediatric DKA, T1DM basal-bolus, and T2DM cardiorenal cases.',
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
    description: 'Practice E6 pituitary pharmacology, E15 thyroid pharmacology, E19 metabolic bone disease pharmacology, E23, E27 corticosteroids & medical treatment of hypercortisolism, and E29 medical treatment of diabetes.',
    footer: 'Endocrine · Pharmacology · Local quiz',
    homeUrl: '?bank=pharmacology',
};

export const LECTURE_SUPPLIED = {
    id: 'lecture-supplied',
    dataRoot: './data/lecture-supplied',
    progressKey: 'endocrine-lecture-supplied-progress-v1',
    preferencesKey: 'endocrine-lecture-supplied-preferences-v1',
    exportName: 'endocrine-lecture-supplied-progress.json',
    title: 'Endocrine · Lecture Supplied',
    brand: 'LECTURE SUPPLIED',
    eyebrow: 'Endocrine',
    description: 'Practice the supplied E17 and E24 questions, E13 and E36 reviews, and EX RxBricks.',
    footer: 'Endocrine · Lecture Supplied',
    homeUrl: '?bank=lecture-supplied',
};

export const KATHRYN_JANO = {
    id: 'kathryn-jano',
    label: 'Kathryn Jano is a Nerd',
    dataRoot: './data/kathryn-jano',
    progressKey: 'endocrine-kathryn-jano-progress-v1',
    preferencesKey: 'endocrine-kathryn-jano-preferences-v1',
    exportName: 'endocrine-kathryn-jano-progress.json',
    title: 'Kathryn Jano is a Nerd · Endocrine Final Sim',
    brand: 'KATHRYN JANO IS A NERD',
    eyebrow: 'Endocrine · Final Exam Hard Mode (120 Qs)',
    description: '120-question Final Exam simulation weighted to the official topic blueprint (53% Diabetes/Adrenal/Pancreas, 14% Calcium/Bone, 10% Pituitary, 10% Thyroid, 10% Energy/Obesity, 3% Embryology/Signaling) combining the 75 hardest curated items with 45 new high-difficulty questions modeled on Dr. Viswanathan (E13, E36, E37), E24 Hard PQs, E17 PQs, and the High Yield Diabetes & Adrenal review.',
    footer: 'Kathryn Jano is a Nerd · Final Exam Simulation',
    homeUrl: '?bank=kathryn-jano',
};

export const STUDY_SECTIONS = [
    ...BANK_OPTIONS.map(option => ({ ...option, dataRoot: BANKS[option.id].dataRoot })),
    { id: PHARMACOLOGY.id, label: 'Pharmacology', href: PHARMACOLOGY.homeUrl, dataRoot: PHARMACOLOGY.dataRoot },
    { id: CLINICAL_CASES.id, label: 'Clinical Cases', href: CLINICAL_CASES.homeUrl, dataRoot: CLINICAL_CASES.dataRoot },
    { id: LECTURE_SUPPLIED.id, label: 'Lecture Supplied', href: LECTURE_SUPPLIED.homeUrl, dataRoot: LECTURE_SUPPLIED.dataRoot },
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

export const EXAM_SCOPE_KEY = 'endocrine-exam-scope-v1';
export const DEFAULT_EXAM_SCOPE = 'final';
export const EXAM_SCOPES = [
    { id: 'quiz1', label: 'Quiz 1', detail: 'E1–E9 · EX.1–EX.5 · Q1' },
    { id: 'quiz2', label: 'Quiz 2', detail: 'E10–E20 · E23 · E36 · EL · EX.6,7,9,10' },
    { id: 'postquiz', label: 'Post Quiz', detail: 'E21–E22 · E24+ · EX.8,11,12' },
    { id: 'final', label: 'Final Exam', detail: 'All lectures · weighted 50–55% diabetes/adrenal' },
    { id: 'all', label: 'All', detail: 'Cumulative' },
];

export function inferExamBlock(itemOrCollection) {
    const explicit = typeof itemOrCollection === 'object' ? itemOrCollection?.exam_block : null;
    if (explicit === 'quiz1' || explicit === 'quiz2' || explicit === 'postquiz') return explicit;
    const col = String(typeof itemOrCollection === 'object' ? (itemOrCollection?.collection ?? '') : (itemOrCollection ?? '')).trim().toUpperCase();
    if (col === 'Q1' || col === 'E13') return 'quiz1';
    if (col === 'Q2' || col === 'E36') return 'quiz2';
    if (col === 'HIGH YIELD' || col === 'HY') return 'postquiz';
    const ex = col.match(/^EX\.(\d+)$/);
    if (ex) {
        const n = Number(ex[1]);
        if (n <= 5) return 'quiz1';
        if (n === 8 || n === 11 || n === 12) return 'postquiz';
        return 'quiz2';
    }
    const lec = col.match(/^E(\d+)$/);
    if (lec) {
        const n = Number(lec[1]);
        if (n <= 9) return 'quiz1';
        if (n <= 20 || n === 23) return 'quiz2';
        return 'postquiz';
    }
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
    if (scope === 'all' || scope === 'final') return true;
    return inferExamBlock(itemOrCollection) === scope;
}

export function lectureSuppliedGroup(question, storedSection) {
    const collection = question.collection;
    if (/^EX\.\d+$/.test(collection)) return 'EX';
    if (collection === 'E13' || collection === 'E36' || storedSection === LECTURE_SUPPLIED.id) {
        return collection;
    }
    return null;
}

export function studySectionForQuestion(question, storedSection) {
    return lectureSuppliedGroup(question, storedSection) ? LECTURE_SUPPLIED.id : storedSection;
}

export function studySectionCounts(storedQuestions, includeQuestion = null) {
    const byScope = Object.fromEntries(EXAM_SCOPES.map(({ id }) => [
        id, { total: 0, ...Object.fromEntries(STUDY_SECTIONS.map(section => [section.id, 0])) },
    ]));
    for (const section of STUDY_SECTIONS) {
        for (const question of storedQuestions[section.id] || []) {
            if (includeQuestion && !includeQuestion(question, section.id)) continue;
            const destination = studySectionForQuestion(question, section.id);
            for (const id of new Set(['all', 'final', inferExamBlock(question)])) {
                const counts = byScope[id];
                counts.total++;
                counts[destination]++;
            }
        }
    }
    return { ...byScope.all, by_scope: byScope };
}

export function studySectionUnseenCounts(storedQuestions, progress, options = {}) {
    const questions = progress?.questions || {};
    const groups = progress?.groups || {};
    const seenGroups = new Set(
        Object.entries(groups).filter(([, entry]) => entry?.times_seen > 0).map(([gid]) => gid)
    );
    for (const section of STUDY_SECTIONS) {
        for (const question of storedQuestions[section.id] || []) {
            if (questions[question.question_id]?.times_seen > 0 && question.source_group_id) {
                seenGroups.add(question.source_group_id);
            }
        }
    }
    const {
        visual = 'all',
        skill = 'all',
        origin = 'all',
        category = 'all',
        focusOnly = false,
        collection = 'all',
        filter = 'unseen',
        caseVisualById = null,
    } = options || {};
    const rawKinds = Array.isArray(filter) ? filter : [filter];
    const kinds = !rawKinds.length || rawKinds.includes('all') ? ['unseen'] : rawKinds;
    const isUnseen = question =>
        !(questions[question.question_id]?.times_seen > 0) &&
        !(question.source_group_id && seenGroups.has(question.source_group_id));

    return studySectionCounts(storedQuestions, (question, storedSection) => {
        if (focusOnly && !question.final_focus) return false;
        if (skill !== 'all' && question.study_skill !== skill) return false;
        if (visual !== 'all') {
            if (question.case_id && caseVisualById?.has(question.case_id)) {
                const cv = caseVisualById.get(question.case_id);
                if (visual === 'pictures' ? !cv.hasPictures : !cv.allText) return false;
            } else if (visual === 'pictures' ? question.visual_kind === 'text' : question.visual_kind !== 'text') {
                return false;
            }
        }
        if (origin !== 'all' && question.source_origin !== origin && !(origin === 'lecture' && question.source_origin === 'lecture-table')) {
            return false;
        }
        if (category !== 'all' && (Array.isArray(category) ? !category.includes(question.category) : question.category !== category)) {
            return false;
        }
        if (origin !== 'third_party' && collection !== 'all') {
            const cols = Array.isArray(collection) ? collection : [collection];
            const groupCol = lectureSuppliedGroup(question, storedSection);
            if (!cols.includes(question.collection) && !(groupCol && cols.includes(groupCol))) {
                return false;
            }
        }
        const stat = questions[question.question_id] || {};
        return kinds.some(kind =>
            (kind === 'unseen' && isUnseen(question)) ||
            (kind === 'incorrect' && stat.last_result === 'incorrect') ||
            (kind === 'marked' && Boolean(stat.marked))
        );
    });
}

export function resolveBankConfig(search = '') {
    const params = new URLSearchParams(search);
    const bank = params.get('bank');
    if (bank === 'notebook') return COMBINED;
    if (bank === CLINICAL_CASES.id || (bank === 'pathology' && params.get('mode') === 'cases')) return CLINICAL_CASES;
    if (bank === COMBINED.id) return COMBINED;
    if (bank === PHARMACOLOGY.id) return PHARMACOLOGY;
    if (bank === LECTURE_SUPPLIED.id) return LECTURE_SUPPLIED;
    if (bank === KATHRYN_JANO.id) return KATHRYN_JANO;
    if (bank === 'supplementary') return BANKS.pathology;
    return Object.hasOwn(BANKS, bank) ? BANKS[bank] : BANKS.physiology;
}
