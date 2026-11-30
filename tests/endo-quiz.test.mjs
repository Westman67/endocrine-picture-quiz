import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { empty, filtered, session, see, answer, override, totals, canReveal, validateImport, ordered, caseSession, allCasesSession, combinedSession, CONTENT_CATEGORIES } from '../engine.js';
import { BANKS, CLINICAL_CASES, PHARMACOLOGY, COMBINED, NOTEBOOK, STUDY_SECTIONS, EXAM_SCOPES, DEFAULT_EXAM_SCOPE, inferExamBlock, resolveExamScope, matchesExamScope, resolveBankConfig } from '../bank-config.js';
import { normalizeNotebookDecks, flattenNotebookDecks } from '../notebook.js';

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

test('4-section Endocrine bank config resolves cleanly with isolated storage keys', () => {
    assert.equal(STUDY_SECTIONS.length, 4);
    assert.equal(resolveBankConfig('').id, 'physiology');
    assert.equal(resolveBankConfig('?bank=pathology').id, 'pathology');
    assert.equal(resolveBankConfig('?bank=pharmacology').id, 'pharmacology');
    assert.equal(resolveBankConfig('?bank=clinical-cases').id, 'clinical-cases');
    assert.equal(resolveBankConfig('?bank=combined').id, 'combined');
    assert.equal(resolveBankConfig('?bank=notebook').id, 'notebook');
    const keys = new Set([
        BANKS.physiology.progressKey,
        BANKS.pathology.progressKey,
        PHARMACOLOGY.progressKey,
        CLINICAL_CASES.progressKey,
        COMBINED.progressKey,
        NOTEBOOK.progressKey,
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
        assert.equal(q.options.length, 4);
        assert.equal(new Set(q.options.map(s => s.trim().toLowerCase())).size, 4);
        assert.equal(q.choice_rationales.length, 4);
        assert.ok(q.choice_rationales.every(s => s.trim().length > 20));
        assert.notEqual(q.choice_rationales[q.correct_index].trim(), q.explanation.trim());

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

test('all four endocrine banks pass full lineage, asset, and schema v2 checks', () => {
    assert.ok(bank.length >= 139, `expected >= 139 physiology questions, got ${bank.length}`);
    assert.equal(bank.filter(q => q.collection === 'E9').length, 20, 'expected 20 E9 questions in physiology');
    assert.equal(bank.filter(q => q.collection === 'E9' && q.visual_kind === 'image').length, 7, 'expected all 7 E9 visual questions in physiology');
    assert.ok(pathBank.length >= 44, `expected >= 44 pathology questions, got ${pathBank.length}`);
    assert.ok(pharmBank.length >= 17, `expected >= 17 pharmacology questions, got ${pharmBank.length}`);
    const brickRqs = [...bank, ...pathBank, ...pharmBank].filter(q => q.question_id.includes('-rq-'));
    assert.equal(brickRqs.length, 43, `expected all 43 EX.1-EX.5 Brick practice questions per E0 scope, got ${brickRqs.length}`);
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
    assert.ok(filtered(bank, p, { collection: ['E7'] }).length === 10);
    assert.ok(filtered(bank, p, { collection: ['E8'] }).length === 10);
    assert.ok(filtered(bank, p, { collection: ['E9'] }).length === 20);
    assert.ok(filtered(bank, p, { collection: ['EX.7'] }).every(x => x.collection === 'EX.7'));
    assert.ok(filtered(pathBank, p, { collection: ['EX.6'] }).every(x => x.collection === 'EX.6'));
    assert.ok(filtered(pharmBank, p, { collection: ['E6'] }).length === 10);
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

test('Built-in Notebook decks load cleanly from data/notebook/decks.json with full engine & quality integrity', () => {
    const rawPayload = JSON.parse(fs.readFileSync(path.join(base, 'data/notebook/decks.json'), 'utf8'));
    assert.equal(rawPayload.schema_version, 1);
    const decks = normalizeNotebookDecks(rawPayload);
    assert.ok(decks.length >= 2, `expected at least 2 built-in Notebook decks, got ${decks.length}`);
    const deckIds = new Set(decks.map(d => d.id));
    assert.equal(deckIds.size, decks.length, 'duplicate Notebook deck id found');
    const builtInQs = flattenNotebookDecks(decks);
    assert.ok(builtInQs.length >= 30, `expected at least 30 built-in Notebook questions, got ${builtInQs.length}`);
    validateBankIntegrity(builtInQs, [], 'notebook-builtin');

    // Enforce option-length parity across built-in Notebook decks too
    let longest = 0, flagged = 0;
    for (const q of builtInQs) {
        const correctLen = q.options[q.correct_index].length;
        const maxOther = Math.max(...q.options.filter((_, idx) => idx !== q.correct_index).map(o => o.length));
        if (correctLen > maxOther) longest++;
        if (correctLen >= maxOther * 1.2 && correctLen - maxOther >= 10) flagged++;
    }
    assert.ok(longest / builtInQs.length <= 0.45, `notebook correct-longest too high: ${longest}/${builtInQs.length}`);
    assert.ok(flagged / builtInQs.length <= 0.03, `notebook length-flagged too high: ${flagged}/${builtInQs.length}`);

    // Verify full quiz session + scoring + progress round-trip on normalized Notebook questions
    const p = empty();
    const s = session(builtInQs, 'learn', '10');
    assert.equal(s.items.length, 10);
    const q0 = builtInQs.find(q => q.question_id === s.items[0].id);
    s.items[0].draft = q0.correct_index;
    assert.ok(answer(p, q0, s.items[0]));
    p.session = s;
    assert.deepEqual(validateImport(JSON.parse(JSON.stringify(p)), builtInQs), p);
});

test('Quiz 1 (E1-E9 + EX.1-EX.5) and Quiz 2 (E10+ + EX.6-EX.12) exam_block scoping stays consistent across all sections', () => {
    assert.equal(DEFAULT_EXAM_SCOPE, 'quiz1');
    assert.deepEqual(EXAM_SCOPES.map(s => s.id), ['quiz1', 'quiz2', 'all']);
    assert.equal(resolveExamScope(''), 'quiz1');
    assert.equal(resolveExamScope('', 'quiz2'), 'quiz2');
    assert.equal(resolveExamScope('?bank=pathology&exam=all', 'quiz1'), 'all');
    assert.equal(resolveExamScope('?exam=invalid', 'quiz2'), 'quiz2');
    assert.equal(inferExamBlock('E1'), 'quiz1');
    assert.equal(inferExamBlock('E9'), 'quiz1');
    assert.equal(inferExamBlock('E10'), 'quiz2');
    assert.equal(inferExamBlock('EX.5'), 'quiz1');
    assert.equal(inferExamBlock('EX.6'), 'quiz2');

    const allCore = [...bank, ...pathBank, ...pharmBank, ...casesBank];
    for (const q of allCore) {
        assert.ok(q.exam_block === 'quiz1' || q.exam_block === 'quiz2', `missing valid exam_block on ${q.question_id}`);
        assert.equal(q.exam_block, inferExamBlock(q.collection), `exam_block mismatch on ${q.question_id} (${q.collection})`);
    }
    const q1Core = allCore.filter(q => matchesExamScope(q, 'quiz1'));
    const q2Core = allCore.filter(q => matchesExamScope(q, 'quiz2'));
    assert.equal(q1Core.length, 177, `expected 177 Quiz 1 core/EX questions, got ${q1Core.length}`);
    assert.ok(q2Core.length >= 36, `expected at least 36 Quiz 2 questions (E16 + EX.6-EX.12), got ${q2Core.length}`);
    const e16Qs = bank.filter(q => q.collection === 'E16');
    assert.equal(e16Qs.length, 13, `expected 13 E16 questions in Physiology, got ${e16Qs.length}`);
    assert.ok(e16Qs.every(q => q.exam_block === 'quiz2'), 'every E16 question must be tagged quiz2');
    assert.equal(allCore.filter(q => matchesExamScope(q, 'all')).length, allCore.length);

    const nbPayload = JSON.parse(fs.readFileSync(path.join(base, 'data/notebook/decks.json'), 'utf8'));
    const nbDecks = normalizeNotebookDecks(nbPayload);
    assert.equal(nbDecks.filter(d => matchesExamScope(d, 'quiz1')).reduce((s, d) => s + d.questions.length, 0), 30);
});
