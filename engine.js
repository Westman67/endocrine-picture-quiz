export const VERSION=1;
export const CONTENT_CATEGORIES = ['Imaging', 'Diagrams/Graphs/Tables', 'Questions'];
export const DIFFICULTY_FILTERS = [['all', 'All', 'Every level'], ['easy', 'Easy', '1st order recall'], ['medium', 'Medium', '2nd order reasoning'], ['hard', 'Hard', '3rd order reasoning']];
export const DIFFICULTY_ORDER = {easy: 1, medium: 2, hard: 3};
export const VISUAL_FILTERS = [['all', 'All'], ['pictures', 'With pictures'], ['text', 'Text-only']];
export const STUDY_SKILLS = {
    morphology: 'Morphology and identification',
    interpretation: 'Visual and data interpretation',
    stain: 'Stain selection and interpretation',
    mechanism: 'Mechanism',
    management: 'Diagnosis and management',
};
export function sortLectureIds(ids){return [...new Set(ids)].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true,sensitivity:'base'}));}
export function defaultSettings(){return {category:'all',skill:'all',origin:'all',collection:'all',filter:'all',visual:'all',difficulty:'all',mode:'learn',length:'all',resurface:true,focusOnly:false};}
export function normalizeSettings(raw,bank){const s=defaultSettings();if(!raw||typeof raw!=='object')return s;for(const [key,allowed] of Object.entries({skill:['all',...Object.keys(STUDY_SKILLS)],origin:['all','lecture','third_party'],visual:['all','pictures','text'],difficulty:['all','easy','medium','hard'],mode:['learn','exam'],length:['10','20','40','all','endless'],filter:['all','unseen','seen','incorrect','marked']}))if(allowed.includes(raw[key]))s[key]=raw[key];const cats=new Set([...CONTENT_CATEGORIES,...bank.map(q=>q.category)]);if(Array.isArray(raw.category)){const valid=[...new Set(raw.category.filter(x=>cats.has(x)))];s.category=raw.category.length&&!valid.length?'all':valid;}else if(raw.category==='all')s.category='all';else if(cats.has(raw.category))s.category=[raw.category];s.resurface=raw.resurface!==false;s.focusOnly=Boolean(raw.focusOnly);const lectures=new Set(bank.map(q=>q.collection));if(Array.isArray(raw.collection)){const valid=[...new Set(raw.collection.filter(x=>lectures.has(x)))];s.collection=raw.collection.length&&!valid.length?'all':valid;}else if(lectures.has(raw.collection))s.collection=[raw.collection];return s;}
export function sessionSize(available,length){return ['all','endless'].includes(length)?available:Math.min(available,Number(length));}
export function empty(){return {schema_version:VERSION,questions:{},groups:{},concepts:{},flags:{},decisions:{},exams:[],session:null,applied_remediation_batches:[]};}
export function reconcileFlags(p,batch){
 if(!batch?.batch_id||!Array.isArray(batch.flagged_question_ids))return 0;
 p.applied_remediation_batches??=[];
 if(p.applied_remediation_batches.includes(batch.batch_id))return 0;
 let resolved=0;
 for(const id of batch.flagged_question_ids){
  const flag=p.flags[id];
  if(flag?.status==='open'&&(!flag.date||(Number.isFinite(Date.parse(flag.date))&&Date.parse(flag.date)<=Date.parse(batch.created_at)))){
   flag.status='resolved';flag.remediation_batch=batch.batch_id;flag.resolved_at=batch.created_at;resolved++;
  }
 }
 p.applied_remediation_batches.push(batch.batch_id);
 return resolved;
}
export function shuffle(a,rng=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export const FILTER_KINDS=['unseen','seen','incorrect','marked'];
export function normalizeFilterList(raw){const list=Array.isArray(raw)?raw:typeof raw==='string'?[raw]:[];return FILTER_KINDS.filter(kind=>list.includes(kind));}
export function effectiveFilters(settings,sectionId){const own=settings?.sectionFilters;return own&&Object.hasOwn(own,sectionId)?own[sectionId]:settings?.filters??[];}
export function filtered(bank,p,{category='all',origin='all',collection='all',filter='all',skill='all',visual='all',difficulty='all',focusOnly=false}={}){
 const kinds=Array.isArray(filter)?filter:[filter],everything=!kinds.length||kinds.includes('all');
 return bank.filter(q=>(!focusOnly||Boolean(q.final_focus))&&(skill==='all'||q.study_skill===skill)&&(difficulty==='all'||q.reasoning_order===DIFFICULTY_ORDER[difficulty])&&(visual==='all'||(visual==='pictures'?q.visual_kind!=='text':q.visual_kind==='text'))&&(origin==='all'||q.source_origin===origin||origin==='lecture'&&q.source_origin==='lecture-table')&&(category==='all'||(Array.isArray(category)?category.includes(q.category):q.category===category))&&(origin==='third_party'||collection==='all'||(Array.isArray(collection)?collection.includes(q.collection):q.collection===collection))).filter(q=>{
 const x=p.questions[q.question_id]||{};return everything||kinds.some(kind=>kind==='unseen'&&!p.groups[q.source_group_id]?.times_seen||kind==='seen'&&Boolean(p.groups[q.source_group_id]?.times_seen)||kind==='incorrect'&&x.last_result==='incorrect'||kind==='marked'&&x.marked);});
}
export function ordered(pool,rng=Math.random,previous=null){const groups=new Map(),used=new Map(),out=[];for(const q of shuffle(pool,rng)){const id=q.source_group_id;if(!groups.has(id)){groups.set(id,[]);used.set(id,0);}groups.get(id).push(q);}while(groups.size){const eligible=[...groups.keys()].filter(id=>id!==previous),choices=eligible.length?eligible:[...groups.keys()],minimum=Math.min(...choices.map(id=>used.get(id))),tied=choices.filter(id=>used.get(id)===minimum),id=tied[Math.floor(rng()*tied.length)],q=groups.get(id).shift();out.push(q);used.set(id,used.get(id)+1);if(!groups.get(id).length)groups.delete(id);previous=id;}return out;}
export function item(q,rng=Math.random){
    const positions=q.options.map((_,index)=>index);
    return {id:q.question_id,attempt_id:globalThis.crypto?.randomUUID?.()||`${Date.now()}-${rng()}`,order:q.source_review?.fixed_order?positions:shuffle(positions,rng),draft:null,struck:[],locked:false,overridden:false,seen:false};
}
export function resurfaceWeight(p,q,now=Date.now()){
    const row=p?.questions?.[q.question_id];
    if(!row||!(row.times_seen||row.times_answered))return 1.5;
    let weight=row.last_result==='correct'&&row.correct_count>=2?.6:1;
    if(row.last_result==='incorrect'){
        const when=Date.parse(row.last_date);
        const days=Number.isFinite(when)?Math.max(0,(now-when)/864e5):7;
        weight+=4*Math.pow(.5,days/14);
    }
    if(row.marked)weight+=1;
    return weight;
}
export function weightedOrder(items,weight,rng=Math.random){
    return items.map(entry=>({entry,key:Math.pow(Math.max(rng(),1e-12),1/weight(entry))}))
        .sort((a,b)=>b.key-a.key).map(({entry})=>entry);
}
export function resurfaceSelect(pool,count,p,rng=Math.random,now=Date.now()){
    if(pool.length<=count)return pool;
    return weightedOrder(pool,q=>resurfaceWeight(p,q,now),rng).slice(0,count);
}
export const FINAL_WEIGHTS={diabetes_adrenal:0.525,calcium_bone:0.135,pituitary:0.10,thyroid:0.10,energy_obesity:0.10,embryo_signaling:0.025};
export function finalWeightedSelect(pool,count,rng=Math.random,progress=null,now=Date.now(),weights=FINAL_WEIGHTS){
    if(pool.length<=count)return pool;
    const groups=new Map();for(const q of pool){const k=Object.hasOwn(weights,q.final_topic)?q.final_topic:'embryo_signaling';if(!groups.has(k))groups.set(k,[]);groups.get(k).push(q);}
    const total=[...groups.keys()].reduce((a,k)=>a+weights[k],0),quota=new Map();let given=0;
    for(const [k,g] of groups){const n=Math.min(g.length,Math.floor(count*weights[k]/total));quota.set(k,n);given+=n;}
    const order=[...groups.keys()].sort((a,b)=>weights[b]-weights[a]);
    while(given<count){let moved=false;for(const k of order){if(given>=count)break;if(quota.get(k)<groups.get(k).length){quota.set(k,quota.get(k)+1);given++;moved=true;}}if(!moved)break;}
    const out=[];for(const [k,g] of groups){const n=quota.get(k);out.push(...(progress?resurfaceSelect(g,n,progress,rng,now):shuffle(g,rng).slice(0,n)));}
    return out;
}
export function session(pool,mode='learn',length='all',rng=Math.random,options={}){const limited=length!=='all'&&length!=='endless';const chosen=limited&&options.finalWeights?finalWeightedSelect(pool,Number(length),rng,options.progress,options.now):limited&&options.progress?resurfaceSelect(pool,Number(length),options.progress,rng,options.now):pool;let qs=ordered(chosen,rng);if(limited)qs=qs.slice(0,Number(length));return {mode,items:qs.map(q=>item(q,rng)),index:0,complete:false,endless:length==='endless',pool:pool.map(q=>q.question_id)};}
function visualKeys(question) {
    return [question.source_group_id, question.image].filter(Boolean);
}

export function studySkillStats(questions, getCounts) {
    const counts = {};
    for (const question of questions) {
        const skill = question.study_skill;
        if (!Object.hasOwn(STUDY_SKILLS, skill)) continue;
        const totals = counts[skill] ??= { correct: 0, answered: 0 };
        const attempt = getCounts(question);
        totals.correct += attempt?.correct ?? 0;
        totals.answered += attempt?.answered ?? 0;
    }
    return counts;
}

export function matchesCaseFormat(questions, visual) {
    if (visual === 'pictures') return questions.some(q => q.visual_kind !== 'text');
    if (visual === 'text') return questions.every(q => q.visual_kind === 'text');
    return true;
}

export function selectCombinedQuestions(bank, cases, matches, visual = 'all') {
    const byId = new Map(bank.map(q => [q.question_id, q]));
    const selectedCases = new Set();
    for (const definition of cases) {
        const members = definition.question_ids.map(id => byId.get(id));
        if (members.every(Boolean) && matchesCaseFormat(members, visual) && members.some(matches)) {
            selectedCases.add(definition.case_id);
        }
    }
    return bank.filter(q => q.case_id
        ? selectedCases.has(q.case_id)
        : matches(q) && matchesCaseFormat([q], visual));
}

export function combinedSession(sectionPools, mode, length, rng = Math.random, options = {}) {
    const limit = length === 'all' || length === 'endless' ? Infinity : Number(length);
    const progress = limit !== Infinity ? options.progress : null;
    const queues = sectionPools.map(questions => {
        const standalone = [];
        const caseBlocks = new Map();
        for (const question of questions) {
            if (question.case_id) {
                if (!caseBlocks.has(question.case_id)) caseBlocks.set(question.case_id, []);
                caseBlocks.get(question.case_id).push(question);
            } else {
                standalone.push(question);
            }
        }
        const chosenStandalone = options.finalWeights && limit !== Infinity && standalone.length
            ? finalWeightedSelect(standalone, limit, rng, progress, options.now)
            : progress && standalone.length
                ? resurfaceSelect(standalone, limit, progress, rng, options.now)
                : standalone;
        const singleBlocks = chosenStandalone.length ? ordered(chosenStandalone, rng).map(q => [q]) : [];
        const groupedCases = [...caseBlocks.values()];
        const orderedCases = groupedCases.length
            ? (progress
                ? weightedOrder(groupedCases, block => Math.max(...block.map(q => resurfaceWeight(progress, q, options.now))), rng)
                : shuffle(groupedCases, rng))
            : [];
        if (!singleBlocks.length) return orderedCases;
        if (!orderedCases.length) return singleBlocks;
        return shuffle([...singleBlocks, ...orderedCases], rng);
    });
    const caseVisuals = new Set(sectionPools.flat().filter(q => q.case_id).flatMap(visualKeys));
    const questions = [];
    const lastSeen = new Map();
    let advanced = true;
    while (advanced && questions.length < limit) {
        advanced = false;
        for (const queue of queues) {
            const candidates = queue.filter(block => block.length <= limit - questions.length);
            if (!candidates.length) continue;
            let best = candidates[0];
            let bestScore = -Infinity;
            for (const block of candidates) {
                const keys = block.flatMap(visualKeys);
                const repeated = keys.some(key => lastSeen.has(key));
                const reserved = limit !== Infinity && !block[0].case_id &&
                    keys.some(key => caseVisuals.has(key));
                const age = repeated
                    ? questions.length - Math.max(...keys.map(key => lastSeen.get(key) ?? -Infinity))
                    : Infinity;
                const score = Math.min(age, 8) - (reserved ? 9 : 0);
                if (score > bestScore) {
                    best = block;
                    bestScore = score;
                }
                if (bestScore === 8) break;
            }
            queue.splice(queue.indexOf(best), 1);
            for (const question of best) {
                for (const key of visualKeys(question)) lastSeen.set(key, questions.length);
                questions.push(question);
            }
            advanced = true;
        }
    }
    return {
        mode,
        items: questions.map(question => item(question, rng)),
        index: 0,
        complete: false,
        endless: length === 'endless',
        ...(length === 'endless' ? { pool: sectionPools.flat().map(q => q.question_id) } : {}),
    };
}

export function caseSession(caseDefinition, byId, mode = 'exam') {
    return {
        case_id: caseDefinition.case_id,
        mode: mode === 'learn' ? 'learn' : 'exam',
        items: caseDefinition.question_ids.map(id => item(byId[id])),
        index: 0,
        complete: false,
        endless: false,
    };
}

export function allCasesSession(caseList, byId, mode = 'exam') {
    return {
        case_id: 'all',
        mode: mode === 'learn' ? 'learn' : 'exam',
        items: caseList.flatMap(c => c.question_ids.map(id => item(byId[id]))),
        index: 0,
        complete: false,
        endless: false,
    };
}

function stat(p,q){return p.questions[q.question_id]??=( {times_seen:0,times_answered:0,correct_count:0,incorrect_count:0,last_result:null,marked:false});}
export function see(p,q,it){if(it.seen)return;it.seen=true;stat(p,q).times_seen++;let g=p.groups[q.source_group_id]??={times_seen:0};g.times_seen++;}
export function answer(p,q,it){if(it.locked||it.draft===null)return false;it.locked=true;it.correct=it.draft===q.correct_index;const s=stat(p,q);s.times_answered++;s[it.correct?'correct_count':'incorrect_count']++;s.last_result=it.correct?'correct':'incorrect';s.last_attempt=it.attempt_id;s.last_date=new Date().toISOString();let c=p.concepts[q.tested_concept]??={correct:0,incorrect:0};c[it.correct?'correct':'incorrect']++;const g=p.groups[q.source_group_id]??={times_seen:0};g.times_answered=(g.times_answered||0)+1;const field=it.correct?'correct_count':'incorrect_count';g[field]=(g[field]||0)+1;g.last_result=s.last_result;g.last_attempt=it.attempt_id;return true;}
export function override(p,q,it){if(!it.locked||it.correct)return false;it.correct=true;it.overridden=true;const s=stat(p,q);s.incorrect_count=Math.max(0,s.incorrect_count-1);s.correct_count++;if(s.last_attempt===it.attempt_id)s.last_result='correct';const c=p.concepts[q.tested_concept]??={correct:0,incorrect:0};c.incorrect=Math.max(0,c.incorrect-1);c.correct++;const g=p.groups[q.source_group_id];if(g?.times_answered){g.incorrect_count=Math.max(0,g.incorrect_count-1);g.correct_count=(g.correct_count||0)+1;if(g.last_attempt===it.attempt_id)g.last_result='correct';}return true;}
export function totals(s){let answered=s.items.filter(i=>i.locked);let correct=answered.filter(i=>i.correct).length;return {correct,incorrect:answered.length-correct,unanswered:s.items.length-answered.length,total:s.items.length};}
export function canReveal(s,it){return s.mode==='learn'&&it.locked||s.complete;}
export function validateImport(p,bank,cases=[],retired=[]){
 // Retired items remain valid historical attempts, but cannot be resumed or repeated.
 const retiredById=new Map(retired.map(q=>[q.question_id,q]));
 if(retiredById.size&&p?.schema_version===VERSION)p=structuredClone(p);
 if(!p||p.schema_version!==VERSION)throw Error('Unsupported progress format.');
 for(const key of ['questions','groups','concepts','flags','decisions'])if(!p[key]||typeof p[key]!=='object'||Array.isArray(p[key]))throw Error('Invalid progress data.');
 const byId=new Map(bank.map(q=>[q.question_id,q]));
 for(const [id,s] of Object.entries(p.questions)){if(!byId.has(id)&&!retiredById.has(id))throw Error('This export contains a different question bank.');for(const k of ['times_seen','times_answered','correct_count','incorrect_count'])if(!Number.isInteger(s[k])||s[k]<0)throw Error('Invalid progress counts.');if(s.correct_count+s.incorrect_count!==s.times_answered)throw Error('Inconsistent progress counts.');if(![null,'correct','incorrect'].includes(s.last_result))throw Error('Invalid result.');}
 for(const g of Object.values(p.groups))if(!Number.isInteger(g.times_seen)||g.times_seen<0)throw Error('Invalid group progress.');
 for(const c of Object.values(p.concepts))if(!Number.isInteger(c.correct)||!Number.isInteger(c.incorrect)||c.correct<0||c.incorrect<0)throw Error('Invalid concept progress.');
 if(!Array.isArray(p.exams))throw Error('Invalid exam history.');
 if(p.applied_remediation_batches!==undefined&&(!Array.isArray(p.applied_remediation_batches)||p.applied_remediation_batches.some(x=>typeof x!=='string')))throw Error('Invalid remediation history.');
 for(const field of ['session','parkedSession']){
  const s=p[field];if(!s)continue;
  if(!['learn','exam'].includes(s.mode)||!Array.isArray(s.items)||s.items.length>10000||!Number.isInteger(s.index)||s.index<0||s.index>=s.items.length)throw Error('Invalid saved session.');
  for(const i of s.items){
    const current=byId.get(i.id);
    const archived=retiredById.get(i.id);
    const count=current?.options.length??archived?.option_count;
    if(!count||!Array.isArray(i.order)||i.order.length!==count||
        new Set(i.order).size!==i.order.length||i.order.some(k=>!Number.isInteger(k)||k<0||k>=count)||
        (i.draft!==null&&!i.order.includes(i.draft))||typeof i.locked!=='boolean'||
        (i.locked&&i.draft===null))throw Error('Invalid session item.');
    if(cases.length&&archived&&archived.case_id!==s.case_id)throw Error('Invalid saved case order.');
  }
  if(s.items.some(i=>retiredById.has(i.id))){
    const retainedBefore=s.items.slice(0,s.index).filter(i=>byId.has(i.id)).length;
    s.items=s.items.filter(i=>byId.has(i.id));
    if(!s.items.length){p[field]=null;continue;}
    s.index=Math.min(retainedBefore,s.items.length-1);
    if(s.complete)delete s.result_index;
  }
  if(retiredById.size&&Array.isArray(s.pool))s.pool=s.pool.filter(id=>byId.has(id));
  if(cases.length){
    if(s.endless)throw Error('Invalid saved case order.');
    if(s.case_id==='all'){
      const validIds=new Set(cases.flatMap(c=>c.question_ids));
      if(!s.items.length||s.items.some(entry=>!validIds.has(entry.id)))throw Error('Invalid saved case order.');
    }else{
      const selected=cases.find(c=>c.case_id===s.case_id);
      if(!selected)throw Error('Invalid saved case order.');
      const allowedLengths = [selected.question_ids.length, ...(selected.previous_question_counts ?? [])];
      if(!allowedLengths.includes(s.items.length) ||
          s.items.some((entry,index)=>entry.id!==selected.question_ids[index]))throw Error('Invalid saved case order.');
    }
  }
 }
 const renamed = bank.filter(q => q.previous_tested_concept &&
    q.previous_tested_concept !== q.tested_concept && Object.hasOwn(p.concepts,q.previous_tested_concept));
 if(renamed.length){
  const concepts={...p.concepts};
  for(const {previous_tested_concept:previous,tested_concept:current} of renamed){
   const prior=concepts[previous],latest=concepts[current];
   concepts[current]={
    correct:prior.correct+(latest?.correct??0),
    incorrect:prior.incorrect+(latest?.incorrect??0),
   };
   delete concepts[previous];
  }
  p={...p,concepts};
 }
 return p;
}

const normalizeText=v=>String(v??'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
export function distinctClues(q){
 const whole=normalizeText(q.explanation);
 const sentences=String(q.explanation??'').split(/(?<=[.!?])\s+/).map(normalizeText).filter(Boolean);
 return (q.visual_clues||[]).filter(clue=>{const n=normalizeText(clue);return n&&!sentences.includes(n)&&!whole.includes(n);});
}
