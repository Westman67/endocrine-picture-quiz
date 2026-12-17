import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { FINAL_WEIGHTS, finalWeightedSelect, empty, filtered, session, see, answer, override, totals, canReveal, validateImport, ordered, caseSession, allCasesSession, combinedSession, selectCombinedQuestions, CONTENT_CATEGORIES, VISUAL_FILTERS, DIFFICULTY_FILTERS, defaultSettings, normalizeSettings } from '../engine.js';
import { BANKS, CLINICAL_CASES, PHARMACOLOGY, LECTURE_SUPPLIED, KATHRYN_JANO, COMBINED, STUDY_SECTIONS, lectureSuppliedGroup, studySectionForQuestion, studySectionCounts, studySectionUnseenCounts, EXAM_SCOPES, DEFAULT_EXAM_SCOPE, inferExamBlock, resolveExamScope, matchesExamScope, resolveBankConfig } from '../bank-config.js';

const base = path.resolve(import.meta.dirname, '..');
const physBankPayload = JSON.parse(fs.readFileSync(path.join(base, 'data/physiology/question-bank.json'), 'utf8'));
const bank = physBankPayload.questions;
const sources = JSON.parse(fs.readFileSync(path.join(base, 'data/physiology/source-manifest.json'), 'utf8')).sources;

const pathBankPayload = JSON.parse(fs.readFileSync(path.join(base, 'data/pathology/question-bank.json'), 'utf8'));
const pathBank = pathBankPayload.questions;
const pathSources = JSON.parse(fs.readFileSync(path.join(base, 'data/pathology/source-manifest.json'), 'utf8')).sources;

const pharmBankPayload = JSON.parse(fs.readFileSync(path.join(base, 'data/pharmacology/question-bank.json'), 'utf8'));
const pharmBank = pharmBankPayload.questions;
const pharmSources = JSON.parse(fs.readFileSync(path.join(base, 'data/pharmacology/source-manifest.json'), 'utf8')).sources;

const casesBankPayload = JSON.parse(fs.readFileSync(path.join(base, 'data/clinical-cases/question-bank.json'), 'utf8'));
const casesBank = casesBankPayload.questions;
const casesList = casesBankPayload.cases || [];
const casesSources = JSON.parse(fs.readFileSync(path.join(base, 'data/clinical-cases/source-manifest.json'), 'utf8')).sources;

test('resuming an older Physiology session keeps its draft and retired attempt history', () => {
    const retiredId = 'q-e1-3p-bitemporal-hemianopia';
    const active = bank.find(q => q.question_id === 'q-e1-3p-thyroid-descent');
    const prior = { question_id: retiredId, options: Array(4).fill(''), correct_index: 2 };
    const progress = empty();
    progress.session = session([prior, active], 'exam', 'all');
    const retired = progress.session.items.find(attempt => attempt.id === retiredId);
    retired.draft = prior.correct_index;
    answer(progress, prior, retired);
    const draft = progress.session.items.find(attempt => attempt.id === active.question_id);
    draft.draft = active.correct_index;
    progress.session.index = progress.session.items.indexOf(retired);
    progress.parkedSession = structuredClone(progress.session);

    const restored = validateImport(progress, bank, [], physBankPayload.retired_questions);
    for (const session of [restored.session, restored.parkedSession]) {
        assert.deepEqual(session.items, [draft]);
        assert.deepEqual(session.pool, [active.question_id]);
        assert.equal(session.index, 0);
    }
    assert.deepEqual(restored.questions[retiredId], progress.questions[retiredId]);
    assert.equal(restored.questions[retiredId].times_answered, 1);
});

test('loading saved progress merges earlier wording into the revised concept total', () => {
    const edited = [...pathBank, ...casesBank].filter(q => q.previous_tested_concept);
    assert.equal(edited.length, 5);
    assert(edited.some(q => q.question_id === 'q-e25-primary-hyperaldosteronism-arr-workup'));
    const progress = empty();
    for (const q of edited) {
        progress.concepts[q.previous_tested_concept] = { correct: 2, incorrect: 3 };
        progress.concepts[q.tested_concept] = { correct: 1, incorrect: 1 };
    }
    const saved = validateImport(progress, edited);
    for (const q of edited) {
        assert.deepEqual(saved.concepts[q.tested_concept], { correct: 3, incorrect: 4 });
        assert.equal(Object.hasOwn(saved.concepts, q.previous_tested_concept), false);
        assert.deepEqual(progress.concepts[q.previous_tested_concept], { correct: 2, incorrect: 3 });
    }
    assert.deepEqual(validateImport(saved, edited), saved);
});

test('5-section Endocrine bank config resolves cleanly with isolated storage keys', () => {
    assert.equal(STUDY_SECTIONS.length, 5);
    assert.equal(resolveBankConfig('').id, 'physiology');
    assert.equal(resolveBankConfig('?bank=pathology').id, 'pathology');
    assert.equal(resolveBankConfig('?bank=pharmacology').id, 'pharmacology');
    assert.equal(resolveBankConfig('?bank=clinical-cases').id, 'clinical-cases');
    assert.equal(resolveBankConfig('?bank=combined').id, 'combined');
    assert.equal(resolveBankConfig('?bank=lecture-supplied').id, 'lecture-supplied');
    assert.equal(resolveBankConfig('?bank=notebook').id, 'combined');
    const keys = new Set([
        BANKS.physiology.progressKey,
        BANKS.pathology.progressKey,
        PHARMACOLOGY.progressKey,
        CLINICAL_CASES.progressKey,
        COMBINED.progressKey,
        LECTURE_SUPPLIED.progressKey,
    ]);
    assert.equal(keys.size, 6);
    for (const k of keys) assert.match(k, /^endocrine-/);
});

function validateBankIntegrity(questions, manifestSources, label) {
    const ids = new Set();
    const validFormats = new Set(['vignette', 'except', 'two_statement', 'incorrect_statement', 'matching', 'comparison']);
    const allowedCategories = new Set(CONTENT_CATEGORIES);
    for (const q of questions) {
        assert(!ids.has(q.question_id), `${label}: duplicate id ${q.question_id}`);
        ids.add(q.question_id);
        assert.ok(allowedCategories.has(q.category), `${label} ${q.question_id}: unexpected category ${q.category}`);
        assert.ok(validFormats.has(q.format_type), `${label} ${q.question_id}: invalid format_type ${q.format_type}`);
        assert.ok([1, 2, 3].includes(q.reasoning_order), `${label} ${q.question_id}: invalid reasoning_order ${q.reasoning_order}`);
        assert.ok(q.citations?.length > 0, `${label} ${q.question_id}: missing citations`);
        const sourceReview = q.format_version === 'source-review-v1';
        const choices = q.options.map(option => option.trim().toLowerCase());
        if (sourceReview) {
            assert.ok(choices.length >= 3 && choices.length <= 6);
            assert.equal(choices.filter(option => option === choices[q.correct_index]).length, 1);
            assert.equal(q.source_review.answer_letter, 'ABCDEF'[q.correct_index]);
            assert.equal(q.exam_block, q.collection === 'E24' ? 'postquiz' : 'quiz2');
            for (const picture of q.about_images || []) {
                assert.equal(fs.readFileSync(path.join(base, picture.image)).subarray(8, 12).toString(), 'WEBP');
            }
        } else {
            assert.equal(choices.length, 4);
            assert.equal(new Set(choices).size, 4);
        }
        if (!sourceReview || q.choice_rationales) {
            assert.equal(q.choice_rationales.length, choices.length);
            assert.ok(q.choice_rationales.every(s => s.trim().length > 20));
            assert.notEqual(q.choice_rationales[q.correct_index].trim(), q.explanation.trim());
        }

        if (q.visual_kind !== 'table' && q.visual_kind !== 'text') {
            const s = manifestSources.find(x => x.source_id === q.source_id);
            assert.ok(s, `${label} ${q.question_id}: source ${q.source_id} missing`);
            assert.equal(s.status, 'USABLE');
            assert.equal(s.source_group_id, q.source_group_id);
            assert.ok(s.variants.some(v => v.variant_id === q.variant_id));
            assert.ok(q.visual_target);
            for (const key of ['image', 'original_image', 'zoom_image']) {
                assert.match(q[key], /^assets\/(display|originals|zoom)\/[a-z0-9]+(?:-[a-z0-9-]+)?\.(png|webp)$/);
                const data = fs.readFileSync(path.join(base, q[key]));
                assert.ok(data.length > 100);
                if (q[key].endsWith('.webp')) assert.equal(data.subarray(8, 12).toString(), 'WEBP');
                else assert.equal(data.subarray(1, 4).toString(), 'PNG');
            }
        }
    }
}

test('all endocrine banks pass full lineage, asset, and schema v2 checks', () => {
    assert.ok(bank.length >= 139, `expected >= 139 physiology questions, got ${bank.length}`);
    assert.ok(bank.filter(q => q.collection === 'E9').length >= 20, 'expected >= 20 E9 questions in physiology');
    assert.equal(bank.filter(q => q.collection === 'E9' && q.visual_kind === 'image').length, 6, 'expected all 6 E9 visual questions in physiology');
    assert.ok(pathBank.length >= 44, `expected >= 44 pathology questions, got ${pathBank.length}`);
    assert.ok(pharmBank.length >= 17, `expected >= 17 pharmacology questions, got ${pharmBank.length}`);
    const brickRqs = [...bank, ...pathBank, ...pharmBank].filter(q => q.question_id.includes('-rq-'));
    assert.equal(brickRqs.length, 132, `expected all 132 EX.1-EX.12 Brick practice questions per E0 scope, got ${brickRqs.length}`);
    assert.ok(Array.isArray(casesBank) && Array.isArray(casesList), 'clinical-cases ready stub must expose arrays');
    validateBankIntegrity(bank, sources, 'physiology');
    validateBankIntegrity(pathBank, pathSources, 'pathology');
    validateBankIntegrity(pharmBank, pharmSources, 'pharmacology');
    validateBankIntegrity(casesBank, casesSources, 'clinical-cases');
});

test('all E1-E9 lectures and all 12 EX.1-EX.12 RxBricks plus labeled third-party support are represented', () => {
    const allQs = [...bank, ...pathBank, ...pharmBank, ...casesBank];
    for (const id of ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9']) {
        assert.ok(allQs.some(q => q.collection === id), `missing lecture ${id}`);
    }
    for (let i = 1; i <= 12; i++) {
        const exId = `EX.${i}`;
        assert.ok(allQs.some(q => q.collection === exId), `missing RxBrick ${exId}`);
    }
    assert.ok(bank.some(q => q.source_origin === 'third_party'), 'missing physiology third_party items');
    assert.ok(pathBank.some(q => q.source_origin === 'third_party'), 'missing pathology third_party items');
});

test('option length parity stays within protocol ceilings across all four sections', () => {
    for (const [label, qs] of [['physiology', bank], ['pathology', pathBank], ['pharmacology', pharmBank], ['clinical-cases', casesBank]]) {
        const lectureQs = qs.filter(q => q.source_origin !== 'third_party');
        if (!lectureQs.length) continue;
        let longest = 0;
        const flagged = [];
        for (const q of lectureQs) {
            const L = q.options.map(o => o.length);
            const c = L[q.correct_index];
            const maxOther = Math.max(...L.filter((_, i) => i !== q.correct_index));
            if (c > maxOther) longest++;
            if (c >= 1.2 * maxOther && c - maxOther >= 10) flagged.push(q.question_id);
        }
        assert.ok(longest / lectureQs.length <= 0.45, `${label} correct-is-longest ${Math.round(100 * longest / lectureQs.length)}% > 45%`);
        assert.ok(flagged.length / lectureQs.length <= 0.03, `${label} length-flagged: ${flagged.join(', ')}`);
    }
});

test('locked scoring and Keanne Button correction preserve selection and attempt count', () => {
    const p = empty(), q = bank[0], s = session([q]), it = s.items[0];
    see(p, q, it);
    see(p, q, it);
    it.draft = (q.correct_index + 1) % 4;
    assert.ok(answer(p, q, it));
    assert.ok(!answer(p, q, it));
    assert.equal(p.questions[q.question_id].times_seen, 1);
    assert.equal(filtered(bank, p, { filter: 'incorrect' }).length, 1);
    const choice = it.draft;
    assert.ok(override(p, q, it));
    assert.equal(it.draft, choice);
    assert.equal(p.questions[q.question_id].times_answered, 1);
    assert.equal(filtered(bank, p, { filter: 'incorrect' }).length, 0);
    assert.equal(totals(s).correct, 1);
    assert.ok(!override(p, q, it));
});

test('Learn and Exam reveal timing, skips, saved drafts and shuffled rationales', () => {
    const p = empty();
    for (const mode of ['learn', 'exam']) {
        const s = session(bank.slice(0, 3), mode), it = s.items[0], q = bank[0];
        assert.ok(!canReveal(s, it));
        it.draft = q.correct_index;
        answer(p, q, it);
        assert.equal(canReveal(s, it), mode === 'learn');
        s.index = 1;
        s.index = 0;
        assert.equal(s.items[0].draft, q.correct_index);
        assert.equal(s.items[0].locked, true);
        assert.equal(totals(s).unanswered, 2);
        for (const oi of it.order) assert.ok(q.choice_rationales[oi]);
        s.complete = true;
        assert.ok(canReveal(s, it));
        p.session = s;
        assert.deepEqual(validateImport(JSON.parse(JSON.stringify(p)), bank), p);
    }
});

test('source groups rotate before repeat and filters respect origin and EX collection selection', () => {
    const p = empty(), q = bank[0];
    see(p, q, session([q]).items[0]);
    assert.ok(filtered(bank, p, { filter: 'unseen' }).every(x => x.source_group_id !== q.source_group_id));
    assert.ok(filtered(bank, p, { origin: 'third_party' }).every(x => x.source_origin === 'third_party'));
    assert.ok(filtered(bank, p, { collection: ['E7'] }).length >= 10);
    assert.ok(filtered(bank, p, { collection: ['E8'] }).length === 10);
    assert.ok(filtered(bank, p, { collection: ['E9'] }).length >= 20);
    assert.ok(filtered(bank, p, { collection: ['EX.7'] }).every(x => x.collection === 'EX.7'));
    assert.ok(filtered(pathBank, p, { collection: ['EX.6'] }).every(x => x.collection === 'EX.6'));
    assert.ok(filtered(pharmBank, p, { collection: ['E6'] }).length >= 10);
    assert.ok(filtered(pharmBank, p, { collection: ['EX.10'] }).every(x => x.collection === 'EX.10'));
    const pool = [
        { question_id: 'a', source_group_id: '1' },
        { question_id: 'b', source_group_id: '1' },
        { question_id: 'c', source_group_id: '2' },
        { question_id: 'd', source_group_id: '2' },
    ];
    const out = ordered(pool, () => 0.4);
    for (let i = 1; i < out.length; i++) assert.notEqual(out[i].source_group_id, out[i - 1].source_group_id);
});

test('canonical 3-bucket content categories support multi-select filtering across sections', () => {
    const p = empty();
    for (const qs of [bank, pathBank, pharmBank]) {
        const imgOnly = filtered(qs, p, { category: ['Imaging'] });
        const dgtOnly = filtered(qs, p, { category: ['Diagrams/Graphs/Tables'] });
        const qOnly = filtered(qs, p, { category: ['Questions'] });
        const combinedTwo = filtered(qs, p, { category: ['Imaging', 'Questions'] });
        assert.ok(imgOnly.length > 0 && dgtOnly.length > 0 && qOnly.length > 0);
        assert.equal(imgOnly.length + dgtOnly.length + qOnly.length, qs.length);
        assert.equal(combinedTwo.length, imgOnly.length + qOnly.length);
    }
});

test('clinical cases support Learn/Exam modes and Practice All Cases session validation', () => {
    const activeCases = casesList.length
        ? casesList
        : [{ case_id: 'case-fixture-1', lecture: 'Fixture', title: 'Fixture Case', question_ids: bank.slice(0, 2).map(q => q.question_id) }];
    const activeQuestions = casesList.length
        ? casesBank
        : bank.slice(0, 2).map(q => ({ ...q, case_id: 'case-fixture-1' }));
    const byId = Object.fromEntries(activeQuestions.map(q => [q.question_id, q]));
    for (const mode of ['learn', 'exam']) {
        const s = caseSession(activeCases[0], byId, mode);
        assert.equal(s.mode, mode);
        assert.equal(s.items.length, activeCases[0].question_ids.length);
        const p = empty();
        p.session = s;
        assert.deepEqual(validateImport(JSON.parse(JSON.stringify(p)), activeQuestions, activeCases), p);
    }
    const allS = allCasesSession(activeCases, byId, 'learn');
    assert.equal(allS.case_id, 'all');
    assert.equal(allS.mode, 'learn');
    assert.equal(allS.items.length, activeQuestions.length);
    const pAll = empty();
    pAll.session = allS;
    assert.deepEqual(validateImport(JSON.parse(JSON.stringify(pAll)), activeQuestions, activeCases), pAll);
});

test('Combined Practice selects complete linked cases for format and question filters', () => {
    const byId = new Map(casesBank.map(q => [q.question_id, q]));
    const members = (predicate) => casesList.filter(c => c.question_ids.map(id => byId.get(id)).some(predicate));
    const ids = items => items.map(q => q.question_id);
    const pick = (predicate, format) => ids(selectCombinedQuestions(casesBank, casesList, predicate, format));
    const mixed = casesList.find(c => c.case_id === 'case-e11-4');
    const pictured = q => q.visual_kind !== 'text';
    const focus = q => q.final_focus;
    assert.equal(mixed.question_ids.map(id => byId.get(id)).filter(pictured).length, 1);
    assert.deepEqual(pick(() => true, 'pictures'), members(pictured).flatMap(c => c.question_ids));
    assert.deepEqual(pick(() => true, 'text'), casesList
        .filter(c => c.question_ids.every(id => !pictured(byId.get(id))))
        .flatMap(c => c.question_ids));
    assert.deepEqual(pick(focus, 'all'), members(focus).flatMap(c => c.question_ids));
    assert.deepEqual(pick(q => q.question_id === mixed.question_ids[1], 'pictures'), mixed.question_ids);
    assert.deepEqual(selectCombinedQuestions(casesBank.filter(q => q.question_id !== mixed.question_ids[0]),
        [mixed], () => true), []);
});

test('combinedSession keeps every multi-question clinical case contiguous and never truncates mid-case', () => {
    const mkCase = (cid, n) => Array.from({ length: n }, (_, i) => ({
        ...bank[i],
        question_id: `${cid}-q${i + 1}`,
        case_id: cid,
        source_group_id: `${cid}-g${i + 1}`,
        studySection: 'clinical-cases',
    }));
    const caseA = mkCase('case-a', 3);
    const caseB = mkCase('case-b', 2);
    const caseC = mkCase('case-c', 3);
    const physPool = bank.slice(0, 6).map(q => ({ ...q, studySection: 'physiology' }));
    const pathPool = pathBank.slice(0, 4).map(q => ({ ...q, studySection: 'pathology' }));
    const allCasesPool = [...caseA, ...caseB, ...caseC];
    const mixedPool = [...physPool.slice(0, 3), ...caseA, ...physPool.slice(3, 6), ...caseB];
    const byId = Object.fromEntries([...physPool, ...pathPool, ...allCasesPool].map(q => [q.question_id, q]));

    for (const [pools, length] of [
        [[physPool, pathPool, allCasesPool], 'all'],
        [[physPool, pathPool, allCasesPool], '10'],
        [[physPool, pathPool, allCasesPool], '5'],
        [[mixedPool, pathPool], 'all'],
        [[mixedPool, pathPool], '7'],
    ]) {
        const s = combinedSession(pools, 'learn', length, () => 0.37, { progress: empty() });
        const ids = s.items.map(it => it.id);
        for (const [cid, expected] of [['case-a', caseA], ['case-b', caseB], ['case-c', caseC]]) {
            const positions = ids.map((id, idx) => (byId[id]?.case_id === cid ? idx : -1)).filter(idx => idx >= 0);
            if (!positions.length) continue;
            assert.equal(positions.length, expected.length, `length=${length}: ${cid} truncated (${positions.length}/${expected.length})`);
            for (let i = 1; i < positions.length; i++) {
                assert.equal(positions[i], positions[i - 1] + 1, `length=${length}: ${cid} split across positions ${positions}`);
            }
            assert.deepEqual(
                positions.map(idx => ids[idx]),
                expected.map(q => q.question_id),
                `length=${length}: ${cid} out of original case order`
            );
        }
    }
});

test('Quiz 1 (E1-E9 + EX.1-EX.5), Quiz 2 (E10-E23 + EX.6-EX.12), and Post Quiz (E24+) exam_block scoping stay consistent', () => {
    assert.equal(DEFAULT_EXAM_SCOPE, 'final');
    assert.deepEqual(EXAM_SCOPES.map(s => s.id), ['quiz1', 'quiz2', 'postquiz', 'final', 'all']);
    assert.equal(resolveExamScope(''), 'final');
    assert.equal(resolveExamScope('', 'quiz1'), 'quiz1');
    assert.equal(resolveExamScope('?bank=pathology&exam=all', 'quiz2'), 'all');
    assert.equal(resolveExamScope('?exam=invalid', 'quiz1'), 'quiz1');
    assert.equal(inferExamBlock('E1'), 'quiz1');
    assert.equal(inferExamBlock('E9'), 'quiz1');
    assert.equal(inferExamBlock('Q1'), 'quiz1');
    assert.equal(inferExamBlock('E10'), 'quiz2');
    assert.equal(inferExamBlock('E20'), 'quiz2');
    assert.equal(inferExamBlock('E21'), 'postquiz');
    assert.equal(inferExamBlock('E22'), 'postquiz');
    assert.equal(inferExamBlock('E23'), 'quiz2');
    assert.equal(inferExamBlock('E24'), 'postquiz');
    assert.equal(inferExamBlock('EX.5'), 'quiz1');
    assert.equal(inferExamBlock('EX.6'), 'quiz2');
    assert.equal(inferExamBlock('EX.8'), 'postquiz');
    assert.equal(inferExamBlock('EX.11'), 'postquiz');
    assert.equal(inferExamBlock('EX.12'), 'postquiz');

    const allCore = [...bank, ...pathBank, ...pharmBank, ...casesBank];
    for (const q of allCore) {
        assert.ok(q.exam_block === 'quiz1' || q.exam_block === 'quiz2' || q.exam_block === 'postquiz', `missing valid exam_block on ${q.question_id}`);
        assert.equal(q.exam_block, inferExamBlock(q.collection), `exam_block mismatch on ${q.question_id} (${q.collection})`);
    }
    const q1Core = allCore.filter(q => matchesExamScope(q, 'quiz1'));
    const q2Core = allCore.filter(q => matchesExamScope(q, 'quiz2'));
    assert.ok(q1Core.length >= 255, `expected at least 255 Quiz 1 questions (including 30 integrated cross-lecture + 30 Q1 + 6 E13 + E6 Powers drug gate), got ${q1Core.length}`);
    const groupQ1 = allCore.filter(q => q.collection === 'Q1');
    assert.equal(groupQ1.length, 30, `expected all 30 Q1 Group Quiz 1 items, got ${groupQ1.length}`);
    assert.ok(groupQ1.every(q => q.exam_block === 'quiz1'), 'every Q1 item must be tagged quiz1');
    assert.ok(q2Core.length >= 194, `expected at least 194 Quiz 2 questions (E10-E20, E22 + EX.6-EX.12 + cross-lecture synthesis), got ${q2Core.length}`);
    for (const [lec, expectedCount, expectedBlock] of [
        ['E10', 14, 'quiz2'],
        ['E11', 14, 'quiz2'],
        ['E12', 19, 'quiz2'],
        ['E13', 6, 'quiz1'],
        ['E14', 13, 'quiz2'],
        ['E15', 27, 'quiz2'],
        ['E16', 21, 'quiz2'],
        ['E17', 24, 'quiz2'],
        ['E18', 16, 'quiz2'],
        ['E19', 21, 'quiz2'],
        ['E20', 19, 'quiz2'],
        ['E21', 20, 'postquiz'],
        ['E22', 21, 'postquiz'],
        ['E24', 30, 'postquiz'],
        ['E25', 22, 'postquiz'],
        ['E27', 24, 'postquiz'],
        ['E28', 14, 'postquiz'],
        ['E29', 31, 'postquiz'],
        ['E30', 26, 'postquiz'],
        ['E31', 19, 'postquiz'],
        ['E32', 11, 'postquiz'],
        ['E34', 12, 'postquiz'],
        ['E35', 21, 'postquiz'],
    ]) {
        const qs = allCore.filter(q => q.collection === lec);
        assert.equal(qs.length, expectedCount, `expected ${expectedCount} ${lec} questions, got ${qs.length}`);
        assert.ok(qs.every(q => q.exam_block === expectedBlock), `every ${lec} question must be tagged ${expectedBlock}`);
    }
    assert.equal(casesList.length, 25, `expected 25 clinical cases (4 E11 + 2 Quiz 2 cross-lecture + 2 E24 Post Quiz + 1 E23 hypocalcemia lab differential + 6 E30 adrenal (incl. 1 E30+E35 cross-lecture) + 1 E32 diabetes/HHS + 2 E34 prolactinoma/gigantism + 6 E35 diabetes/DKA cases), got ${casesList.length}`);
    const crossLectureQs = allCore.filter(q => /Cross-Lecture/i.test(q.question_type || ''));
    assert.ok(crossLectureQs.length >= 46, `expected at least 46 integrated cross-lecture items across Physio/Patho/Pharm, got ${crossLectureQs.length}`);
    assert.equal(allCore.filter(q => matchesExamScope(q, 'all')).length, allCore.length);
});

test('visual format filter cleanly separates With pictures vs Text-only questions', () => {
    assert.equal(defaultSettings().visual, 'all');
    assert.deepEqual(VISUAL_FILTERS.map(([id]) => id), ['all', 'pictures', 'text']);
    assert.equal(normalizeSettings({ visual: 'pictures' }, bank).visual, 'pictures');
    assert.equal(normalizeSettings({ visual: 'text' }, bank).visual, 'text');
    assert.equal(normalizeSettings({ visual: 'bogus' }, bank).visual, 'all');
    const pics = filtered(bank, empty(), { visual: 'pictures' });
    const texts = filtered(bank, empty(), { visual: 'text' });
    assert.ok(pics.length > 0 && texts.length > 0);
    assert.ok(pics.every(q => q.visual_kind !== 'text'));
    assert.ok(texts.every(q => q.visual_kind === 'text'));
    assert.equal(pics.length + texts.length, bank.length);
});

test('Lecture Supplied uses original IDs and groups every EX item in one block', () => {
    const suppliedBank = JSON.parse(fs.readFileSync(path.join(base, 'data/lecture-supplied/question-bank.json'), 'utf8'));
    const supplied = suppliedBank.questions;
    const stored = {
        physiology: bank, pathology: pathBank, pharmacology: pharmBank, 'clinical-cases': casesBank,
        'lecture-supplied': supplied,
    };
    validateBankIntegrity(supplied, [], 'supplied');
    const grouped = Object.entries(stored).flatMap(([section, qs]) =>
        qs.map(q => [q, lectureSuppliedGroup(q, section)]).filter(([, group]) => group)
    );
    const expected = { E13: 6, E17: 9, E24: 39, E36: 27, EX: 150 };
    for (const [group, count] of Object.entries(expected)) {
        assert.equal(grouped.filter(([, found]) => found === group).length, count);
    }
    assert.equal(new Set(grouped.map(([q]) => q.question_id)).size, 231);
    const counts = studySectionCounts(stored);
    assert.equal(counts['lecture-supplied'], 231);
    const combined = Object.entries(stored).flatMap(([section, questions]) =>
        questions.map(question => [question, studySectionForQuestion(question, section)])
    );
    for (const [scope, scopeCounts] of Object.entries(counts.by_scope)) {
        const scoped = combined.filter(([question]) => matchesExamScope(question, scope));
        assert.equal(scopeCounts.total, scoped.length);
        for (const section of STUDY_SECTIONS) {
            assert.equal(scopeCounts[section.id], scoped.filter(([, destination]) => destination === section.id).length);
        }
        assert.equal(scopeCounts.total, STUDY_SECTIONS.reduce((sum, { id }) => sum + scopeCounts[id], 0));
    }
    assert.equal(new Set(combined.map(([q]) => q.question_id)).size, counts.total);
    assert.ok(combined.some(([q, section]) => q.collection === 'E17' && section === 'pathology'));
    assert.ok(combined.some(([q, section]) => q.collection === 'E24' && section === 'physiology'));
    for (const q of supplied) {
        const sessionItem = session([q], 'learn', 'all').items[0];
        assert.deepEqual(sessionItem.order, q.options.map((_, i) => i));
    }
    assert.equal(supplied.filter(q => q.visual_kind === 'table').length, 3);

    const archived = suppliedBank.retired_questions.find(q => q.question_id === 'q-e24-supplied-hard-10');
    assert.ok(archived);
    const replacement = supplied.find(q => q.question_id === archived.replacement_question_id);
    assert.ok(replacement);
    assert.ok(!combined.some(([q]) => q.question_id === archived.question_id));
    const progress = empty();
    progress.session = session([archived.original_question, replacement], 'learn', 'all');
    const attempt = progress.session.items.find(entry => entry.id === archived.question_id);
    see(progress, archived.original_question, attempt);
    attempt.draft = archived.original_question.correct_index;
    assert.equal(answer(progress, archived.original_question, attempt), true);
    const restored = validateImport(progress, supplied, [], suppliedBank.retired_questions);
    assert.deepEqual(restored.questions[archived.question_id], progress.questions[archived.question_id]);
    assert.deepEqual(restored.session.items.map(entry => entry.id), [replacement.question_id]);
    assert.deepEqual(restored.session.pool, [replacement.question_id]);
});

test('Final Exam scope tags every question and weights sessions toward diabetes/adrenal', () => {
    const banks = ['physiology', 'pathology', 'pharmacology', 'clinical-cases', 'lecture-supplied']
        .flatMap(s => JSON.parse(fs.readFileSync(path.join(base, 'data', s, 'question-bank.json'), 'utf8')).questions);
    for (const q of banks) {
        assert.ok(Object.hasOwn(FINAL_WEIGHTS, q.final_topic), q.question_id);
        assert.equal(typeof q.final_focus, 'boolean');
        assert.ok(matchesExamScope(q, 'final'));
    }
    const picked = finalWeightedSelect(banks, 40, () => 0.5);
    assert.equal(picked.length, 40);
    const share = picked.filter(q => q.final_topic === 'diabetes_adrenal').length / 40;
    assert.ok(share >= 0.5 && share <= 0.56, String(share));
    assert.ok(picked.filter(q => q.final_topic === 'embryo_signaling').length <= 2);
    const focused = filtered(banks, empty(), { focusOnly: true });
    assert.ok(focused.length >= 250 && focused.every(q => q.final_focus === true));
    const pools = ['physiology', 'pathology', 'pharmacology'].map(s =>
        JSON.parse(fs.readFileSync(path.join(base, 'data', s, 'question-bank.json'), 'utf8')).questions
    );
    const comb = combinedSession(pools, 'learn', '40', () => 0.5, { finalWeights: true });
    assert.equal(comb.items.length, 40);
});

test('studySectionUnseenCounts tracks unseen counts across sections and exam scopes', () => {
    const supplied = JSON.parse(fs.readFileSync(path.join(base, 'data/lecture-supplied/question-bank.json'), 'utf8')).questions;
    const stored = {
        physiology: bank,
        pathology: pathBank,
        pharmacology: pharmBank,
        'clinical-cases': casesBank,
        'lecture-supplied': supplied,
    };
    const total = studySectionCounts(stored);
    const initialUnseen = studySectionUnseenCounts(stored, empty());
    assert.deepEqual(initialUnseen, total);

    const sample = bank.find(q => q.collection === 'E1' && studySectionForQuestion(q, 'physiology') === 'physiology');
    const sameGroupCount = Object.entries(stored)
        .flatMap(([, qs]) => qs)
        .filter(q => q.source_group_id === sample.source_group_id).length;
    const seenProgress = {
        questions: { [sample.question_id]: { times_seen: 1 } },
        groups: {},
    };
    const afterSeen = studySectionUnseenCounts(stored, seenProgress);
    assert.equal(afterSeen.total, total.total - sameGroupCount);
    assert.equal(afterSeen.by_scope.quiz1.physiology, total.by_scope.quiz1.physiology - sameGroupCount);
    assert.equal(afterSeen.by_scope.quiz2.physiology, total.by_scope.quiz2.physiology);

    const allSeen = {
        questions: Object.fromEntries(
            Object.values(stored).flat().map(q => [q.question_id, { times_seen: 1 }])
        ),
        groups: {},
    };
    const zeroUnseen = studySectionUnseenCounts(stored, allSeen);
    assert.equal(zeroUnseen.total, 0);
    assert.equal(zeroUnseen.by_scope.final.total, 0);

    const textOnlyUnseen = studySectionUnseenCounts(stored, empty(), { visual: 'text' });
    const pictureUnseen = studySectionUnseenCounts(stored, empty(), { visual: 'pictures' });
    assert.equal(textOnlyUnseen.total + pictureUnseen.total, total.total);

    const focusUnseen = studySectionUnseenCounts(stored, empty(), { focusOnly: true });
    assert.ok(focusUnseen.total > 0 && focusUnseen.total < total.total);

    const incorrectOnly = studySectionUnseenCounts(
        stored,
        { questions: { [sample.question_id]: { times_seen: 1, last_result: 'incorrect' } }, groups: {} },
        { filter: 'incorrect' }
    );
    assert.equal(incorrectOnly.total, 1);
    assert.equal(incorrectOnly.by_scope.quiz1.physiology, 1);
});

test('Kathryn Jano is a Nerd standalone Final Exam section has 120 third-order questions matching blueprint', () => {
    assert.equal(resolveBankConfig('?bank=kathryn-jano').id, 'kathryn-jano');
    const kj = JSON.parse(fs.readFileSync(path.join(base, 'data/kathryn-jano/question-bank.json'), 'utf8')).questions;
    assert.equal(kj.length, 120);
    assert.ok(kj.filter(q => q.reasoning_order === 3).length >= 110, 'expected >= 110 third-order items');
    assert.ok(kj.filter(q => String(q.collection || '').startsWith('EX.')).length >= 12, 'expected >= 12 Scholar Rx Brick EX items');
    const byTopic = Object.fromEntries(['diabetes_adrenal','calcium_bone','pituitary','thyroid','energy_obesity','embryo_signaling'].map(
        topic => [topic, kj.filter(q => q.final_topic === topic).length]
    ));
    assert.deepEqual(byTopic, {
        diabetes_adrenal: 64,
        calcium_bone: 17,
        pituitary: 12,
        thyroid: 12,
        energy_obesity: 12,
        embryo_signaling: 3,
    });
});

test('difficulty filter maps easy, medium and hard to reasoning order 1, 2 and 3', () => {
    assert.equal(defaultSettings().difficulty, 'all');
    assert.deepEqual(DIFFICULTY_FILTERS.map(([id]) => id), ['all', 'easy', 'medium', 'hard']);
    assert.equal(normalizeSettings({ difficulty: 'hard' }, bank).difficulty, 'hard');
    assert.equal(normalizeSettings({ difficulty: 'bogus' }, bank).difficulty, 'all');
    const easy = filtered(bank, empty(), { difficulty: 'easy' });
    const medium = filtered(bank, empty(), { difficulty: 'medium' });
    const hard = filtered(bank, empty(), { difficulty: 'hard' });
    assert.ok(easy.every(q => q.reasoning_order === 1));
    assert.ok(medium.every(q => q.reasoning_order === 2));
    assert.ok(hard.every(q => q.reasoning_order === 3));
    assert.equal(easy.length + medium.length + hard.length, bank.filter(q => [1, 2, 3].includes(q.reasoning_order)).length);
});

test('seen filter returns only questions whose source group has been seen', () => {
    assert.equal(normalizeSettings({ filter: 'seen' }, bank).filter, 'seen');
    const p = empty();
    assert.equal(filtered(bank, p, { filter: 'seen' }).length, 0);
    const target = bank[0];
    p.groups[target.source_group_id] = { times_seen: 1 };
    const seen = filtered(bank, p, { filter: 'seen' });
    const unseen = filtered(bank, p, { filter: 'unseen' });
    assert.ok(seen.length > 0 && seen.every(q => q.source_group_id === target.source_group_id));
    assert.equal(seen.length + unseen.length, bank.length);
});
