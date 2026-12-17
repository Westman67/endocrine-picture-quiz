import {LEGACY_KEY,SUPPLEMENTARY_KEY,splitLegacyProgress,mergeSupplementaryProgress} from './progress-migration.js';
import {DIFFICULTY_FILTERS,empty,filtered,session,item,ordered,see,answer,override,totals,canReveal,validateImport,reconcileFlags,defaultSettings,normalizeSettings,sessionSize,sortLectureIds,caseSession,allCasesSession,combinedSession,matchesCaseFormat,selectCombinedQuestions,CONTENT_CATEGORIES,VISUAL_FILTERS,STUDY_SKILLS,FILTER_KINDS,normalizeFilterList,effectiveFilters,studySkillStats,distinctClues} from './engine.js';
import {BANKS,PHARMACOLOGY,STUDY_SECTIONS,CLINICAL_CASES,LECTURE_SUPPLIED,KATHRYN_JANO,COMBINED,EXAM_SCOPE_KEY,EXAM_SCOPES,inferExamBlock,resolveExamScope,matchesExamScope,resolveBankConfig,lectureSuppliedGroup,studySectionForQuestion,studySectionCounts,studySectionUnseenCounts} from './bank-config.js';
const query=new URLSearchParams(window.location.search);
const CONFIG=resolveBankConfig(window.location.search);
const thirdPartyLink=CONFIG.id==='pathology'&&(query.get('bank')==='supplementary'||query.get('origin')==='third_party');
const sourceTypes=[['all','All sources'],['lecture','Lecture'],['third_party','3rd Party']];
const caseMode=CONFIG===CLINICAL_CASES;
const combinedMode=CONFIG===COMBINED;
const lectureSuppliedMode=CONFIG===LECTURE_SUPPLIED;const kathrynMode=CONFIG===KATHRYN_JANO;
const sectionLabels=Object.fromEntries(STUDY_SECTIONS.map(section=>[section.id,section.label]));
const combinedLengths=['10','20','40','all','endless'];
const combinedFilters=[['unseen','Unseen sources'],['seen','Seen sources'],['incorrect','Previously incorrect'],['marked','Marked for review']];
let allBank=[],allCases=[],allStoredQuestions=null,allCaseVisualById=null,allCountsPayload=null,unseenCountsPayload=null,cases=[],retired=[],progressArchive=[];
let movedQuestionIds=new Set(),movedSourceIds=new Set();
let examScope=resolveExamScope(window.location.search,(()=>{try{return localStorage.getItem(EXAM_SCOPE_KEY);}catch{return null;}})());
const KEY=CONFIG.progressKey, PREF_KEY=CONFIG.preferencesKey, $=s=>document.querySelector(s), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let bank=[],bankVersion,manifest,manifestRequest,coverageRequest,remediation=null,coverage={lectures:{}},p=empty(),screen='home',zoom=1,original=false,imageTone='normal',settings=defaultSettings();
let storageLocked=false,lecturesOpen=false,exLecturesOpen=false,moreFiltersOpen=false,sectionFiltersOpen=false,reviewFilter='all',triageMode=false,triageIndex=0;
const EX_TITLES={'EL':'Lento review (supplementary)','EX.1':'Development','EX.2':'Histology','EX.3':'Receptors','EX.4':'Hypothal-Pit','EX.5':'AVP & SIADH','EX.6':'Thyroid','EX.7':'Ca²⁺ & PO₄³⁻','EX.8':'Adrenal & CAH','EX.9':'MEN & NETs','EX.10':'Meds & Labs','EX.11':'Appetite','EX.12':'Diabetes','Q1':'Group Quiz 1'};let byId={};const root=$('#app');let timer;

const IMAGE_TONES=[['normal','Tone: Normal'],['contrast','Tone: High Contrast'],['brighten','Tone: Brighten']];
const THEME_KEY='endo-quiz-color-scheme';

function applyStoredTheme(){
    const meta=document.querySelector('meta[name="color-scheme"]');
    if(!meta)return;
    let saved=null;
    try{saved=localStorage.getItem(THEME_KEY);}catch{}
    meta.content=(saved==='light'||saved==='dark')?saved:'light dark';
}
function toggleTheme(){
    const meta=document.querySelector('meta[name="color-scheme"]');
    if(!meta)return;
    const systemDark=window.matchMedia('(prefers-color-scheme: dark)').matches;
    const systemScheme=systemDark?'dark':'light';
    const current=meta.content==='dark'?'dark':meta.content==='light'?'light':systemScheme;
    const target=current==='dark'?'light':'dark';
    if(target===systemScheme){
        try{localStorage.removeItem(THEME_KEY);}catch{}
        meta.content='light dark';
    }else{
        try{localStorage.setItem(THEME_KEY,target);}catch{}
        meta.content=target;
    }
}
window.addEventListener('storage',event=>{if(event.key===THEME_KEY)applyStoredTheme();if(!event.key||event.key.startsWith('endocrine-'))refreshNavCounts();});
window.addEventListener('pageshow',()=>{if(allStoredQuestions)refreshNavCounts();});

function confirmDialog(title,message,confirmLabel='Continue',cancelLabel='Cancel'){
    return new Promise(resolve=>{
        const dialog=document.createElement('dialog');
        dialog.className='confirm-dialog';
        dialog.setAttribute('aria-labelledby','confirm-dialog-title');
        dialog.setAttribute('closedby','any');
        dialog.innerHTML=`<h1 id="confirm-dialog-title">${esc(title)}</h1>
            <p class="muted">${esc(message)}</p>
            <div class="row mt" style="justify-content:flex-end">
                <button type="button" id="confirm-cancel" autofocus>${esc(cancelLabel)}</button>
                <button type="button" id="confirm-ok" class="primary">${esc(confirmLabel)}</button>
            </div>`;
        let decided=false;
        dialog.querySelector('#confirm-cancel').onclick=()=>{decided=true;dialog.close();resolve(false);};
        dialog.querySelector('#confirm-ok').onclick=()=>{decided=true;dialog.close();resolve(true);};
        dialog.addEventListener('close',()=>{dialog.remove();if(!decided)resolve(false);});
        document.body.append(dialog);
        dialog.showModal();
    });
}
function setPageTitle(prefix){
    document.title=prefix?`${prefix} · ${CONFIG.title}`:CONFIG.title;
}

if('serviceWorker' in navigator && window.location.protocol.startsWith('http')){
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
}

function markNav(){
    const current={home:'home',quiz:'home',results:'home',review:'review',progress:'progress'}[screen];
    document.querySelectorAll('.view-nav button').forEach(button=>{
        if(button.id===current)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
    });
}
new MutationObserver(markNav).observe(root,{childList:true});
function withExamParam(href,scope=examScope){
    const sep=href.includes('?')?'&':'?';
    return `${href}${sep}exam=${encodeURIComponent(scope)}`;
}
const navigation=[...STUDY_SECTIONS,{id:COMBINED.id,label:'Combined',href:COMBINED.homeUrl},{id:KATHRYN_JANO.id,label:KATHRYN_JANO.label,href:KATHRYN_JANO.homeUrl}];
const bankSwitch=$('#bank-switch');
bankSwitch.innerHTML=navigation.map(option=>`<a href="${withExamParam(option.href)}" data-nav-bank="${option.id}" data-base-href="${option.href}" ${option.id===CONFIG.id?'aria-current="page"':''}>${option.label}</a>`).join('');
function syncNavExamLinks(){
    bankSwitch.querySelectorAll('a[data-base-href]').forEach(a=>{a.href=withExamParam(a.dataset.baseHref,examScope);});
    const brand=$('.brand');
    if(brand)brand.href=withExamParam(CONFIG.homeUrl,examScope);
}
function renderExamScopeBar(){
    const bar=$('#exam-scope-bar');
    if(!bar)return;
    bar.hidden=lectureSuppliedMode||kathrynMode;
    if(lectureSuppliedMode||kathrynMode)return;
    const activeMeta=EXAM_SCOPES.find(s=>s.id===examScope)||EXAM_SCOPES[0];
    bar.innerHTML=`<div class="exam-scope-inner">
        <span class="exam-scope-label">Exam</span>
        <div class="exam-scope-pills" role="group" aria-label="Filter by exam">
            ${EXAM_SCOPES.map(sc=>`<button type="button" data-exam-scope="${sc.id}" aria-pressed="${sc.id===examScope}">${esc(sc.label)}</button>`).join('')}
        </div>
        ${combinedMode?`<span class="exam-scope-detail">${esc(activeMeta.detail)}</span>`:''}
    </div>`;
    bar.querySelectorAll('[data-exam-scope]').forEach(btn=>btn.onclick=()=>applyExamScope(btn.dataset.examScope));
}
function activeNavFilterOptions(){
    return {
        visual:settings.visual||'all',
        difficulty:settings.difficulty||'all',
        skill:settings.skill||'all',
        origin:settings.origin||'all',
        category:settings.category||'all',
        focusOnly:Boolean(settings.focusOnly),
        collection:settings.collection||'all',
        filter:combinedMode?(settings.filters||[]):(settings.filter||'all'),
        caseVisualById:allCaseVisualById,
    };
}
function refreshNavCounts(){
    if(allStoredQuestions){
        unseenCountsPayload=studySectionUnseenCounts(allStoredQuestions,withGlobalSeen(p),activeNavFilterOptions());
    }
    renderNavCounts();
}
function renderNavCounts(){
    if(!allCountsPayload)return;
    const totalMap=allCountsPayload.by_scope?.[examScope]||allCountsPayload;
    const displayPayload=unseenCountsPayload||allCountsPayload;
    const displayMap=displayPayload.by_scope?.[examScope]||displayPayload;
    const totalAll=totalMap.total;
    const selectedSections=combinedMode&&Array.isArray(settings.sections)?new Set(settings.sections):null;
    const unseenAll=selectedSections
        ? STUDY_SECTIONS.reduce((sum,sec)=>sum+(selectedSections.has(sec.id)?(sec.id===LECTURE_SUPPLIED.id?displayPayload[sec.id]:displayMap[sec.id])||0:0),0)
        : displayMap.total;
    for(const sec of STUDY_SECTIONS){
        const total=sec.id===LECTURE_SUPPLIED.id?allCountsPayload[sec.id]:totalMap[sec.id];
        const unseen=sec.id===LECTURE_SUPPLIED.id?displayPayload[sec.id]:displayMap[sec.id];
        const link=document.querySelector(`#bank-switch a[data-nav-bank="${sec.id}"]`);
        if(!link||typeof total!=='number'||typeof unseen!=='number')continue;
        link.querySelector('.tab-count')?.remove();
        if(total>0){
            link.classList.remove('tab-empty');
            link.title=unseenCountsPayload?`${unseen} unseen of ${total}`:`${total} questions`;
            link.insertAdjacentHTML('beforeend',` <span class="tab-count">${unseen}</span>`);
        }else{
            link.classList.add('tab-empty');
            link.title=`No ${EXAM_SCOPES.find(s=>s.id===examScope)?.label||'active'} questions loaded yet`;
        }
    }
    const combLink=document.querySelector('#bank-switch a[data-nav-bank="combined"]');
    if(combLink&&typeof totalAll==='number'&&typeof unseenAll==='number'){
        combLink.querySelector('.tab-count')?.remove();
        if(totalAll>0){
            combLink.classList.remove('tab-empty');
            combLink.title=unseenCountsPayload?`${unseenAll} unseen of ${totalAll}`:`${totalAll} questions`;
            combLink.insertAdjacentHTML('beforeend',` <span class="tab-count">${unseenAll}</span>`);
        }else{
            combLink.classList.add('tab-empty');
            combLink.removeAttribute('title');
        }
    }
    const kjLink=document.querySelector(`#bank-switch a[data-nav-bank="${KATHRYN_JANO.id}"]`);
    if(kjLink){
        kjLink.querySelector('.tab-count')?.remove();
        let kjCount=120;
        if(kathrynMode&&allBank.length){
            kjCount=allBank.filter(q=>!p.groups[q.source_group_id]?.times_seen).length;
        }
        kjLink.title=kathrynMode?`${kjCount} unseen of ${allBank.length||120}`:'120-question Final Exam hard mode';
        kjLink.insertAdjacentHTML('beforeend',` <span class="tab-count">${kjCount}</span>`);
    }
    requestAnimationFrame(revealActiveBankTab);
}
function applyExamScope(nextScope,{reRender=true,updateUrl=true}={}){
    if(!EXAM_SCOPES.some(s=>s.id===nextScope))return;
    examScope=nextScope;
    try{localStorage.setItem(EXAM_SCOPE_KEY,examScope);}catch{}
    if(updateUrl&&window.history?.replaceState){
        const url=new URL(window.location.href);
        url.searchParams.set('exam',examScope);
        window.history.replaceState(null,'',url);
    }
    bank=lectureSuppliedMode||kathrynMode?allBank:allBank.filter(q=>matchesExamScope(q,examScope));
    const scopedIds=new Set(bank.map(q=>q.question_id));
    cases=allCases.filter(c=>c.question_ids.every(id=>scopedIds.has(id)));
    if(Array.isArray(settings.collection)){
        const kept=settings.collection.filter(id=>bank.some(q=>q.collection===id));
        settings.collection=kept.length?kept:'all';
    }
    syncNavExamLinks();
    renderExamScopeBar();
    refreshNavCounts();
    if(!reRender)return;
    if(screen==='progress')progress();
    else if(screen==='review')review(0);
    else home();
}
renderExamScopeBar();
function revealActiveBankTab(){
    const active=bankSwitch.querySelector('a[aria-current="page"]');
    if(!active)return;
    try{active.scrollIntoView({block:'nearest',inline:'nearest',container:'nearest'});}
    catch{active.scrollIntoView({block:'nearest',inline:'nearest'});}
}
revealActiveBankTab();
if(typeof IntersectionObserver!=='undefined'&&!(typeof CSS!=='undefined'&&CSS.supports?.('animation-timeline','scroll()'))){
    const first=bankSwitch.firstElementChild,last=bankSwitch.lastElementChild;
    if(first&&last){
        const edgeObserver=new IntersectionObserver(entries=>{
            for(const {target,intersectionRatio} of entries){
                bankSwitch.classList.toggle(target===first?'more-start':'more-end',intersectionRatio<1);
            }
        },{root:bankSwitch,threshold:1,rootMargin:'1px'});
        edgeObserver.observe(first);
        edgeObserver.observe(last);
    }
}
if(caseMode)$('#home').textContent='Cases';
function toast(t){$('#toast').textContent=t;$('#toast').style.display='block';clearTimeout(timer);timer=setTimeout(()=>$('#toast').style.display='none',4500);}
const RETIRE_KEY='endo-quiz-retire-queue';
function retireIds(){try{const v=JSON.parse(localStorage.getItem(RETIRE_KEY)||'[]');return Array.isArray(v)?v:[];}catch{return [];}}
function saveRetireIds(ids){try{if(ids.length)localStorage.setItem(RETIRE_KEY,JSON.stringify(ids));else localStorage.removeItem(RETIRE_KEY);}catch{toast('Retire list could not be saved.');}}
function pruneRetiredQueue(){const retiredSet=new Set((retired||[]).map(q=>q.question_id));if(!retiredSet.size)return;const ids=retireIds(),kept=ids.filter(id=>!retiredSet.has(id));if(kept.length!==ids.length)saveRetireIds(kept);}
async function copyRetireList(){const ids=retireIds();if(!ids.length){toast('No questions marked to retire.');return;}try{await navigator.clipboard.writeText(ids.join('\n'));toast(`Copied ${ids.length} question ID${ids.length===1?'':'s'}.`);}catch{window.prompt('Copy these question IDs:',ids.join('\n'));}}
function retireQueueMarkup(){const ids=retireIds();const byAll=Object.fromEntries((allBank||[]).map(q=>[q.question_id,q]));return `<section class="mt"><h3>Marked to retire (${ids.length})</h3>${ids.length?`<div class="row mt"><button id="retire-copy-panel" class="pill-btn">Copy retire list (${ids.length})</button><button id="retire-clear-panel" class="pill-btn">Clear retire list</button></div><div class="mt">${ids.map(id=>{const q=byAll[id];const label=q?`${q.source_collection||q.collection} · ${q.tested_concept}`:id;return `<p class="row spread"><span><code>${esc(id)}</code>${q?` · ${esc(label)}`:''}</span><button data-unretire="${esc(id)}" class="pill-btn">Remove</button></p>`;}).join('')}</div>`:'<p class="fine">No questions marked to retire. Use 🗑 Mark to retire (or press R) during any quiz to queue questions for removal.</p>'}</section>`;}
function save(){if(storageLocked)return;try{localStorage.setItem(KEY,JSON.stringify(p));}catch{toast('Progress could not be saved. Export it before leaving.');}if(allStoredQuestions)refreshNavCounts();}
function saveSettings(){try{localStorage.setItem(PREF_KEY,JSON.stringify({schema_version:1,...settings}));}catch{toast('Menu preferences could not be saved.');}if(allStoredQuestions)refreshNavCounts();}
function bind(id,fn){const el=$('#'+id);if(el)el.onclick=fn;}
function download(name,value){const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);}
function option(value,text,current){return `<option value="${esc(value)}" ${value===current?'selected':''}>${esc(text)}</option>`;}
function skillPicker(id,pool){
    const choices=Object.entries(STUDY_SKILLS).map(([value,label])=>{
        const text=pool?`${label} (${pool.filter(q=>q.study_skill===value).length})`:label;
        return option(value,text,settings.skill);
    }).join('');
    const allLabel=pool?`All skills (${pool.length})`:'All skills';
    return `<div><label for="${id}">Study skill</label><select id="${id}">
        ${option('all',allLabel,settings.skill)}${choices}</select></div>`;
}
function weakestSkillInfo(){
    const gp=withGlobalSeen(p);
    const stats=studySkillStats(bank,q=>{
        const row=gp.questions[q.question_id];
        return row?{correct:row.correct_count,answered:row.times_answered}:null;
    });
    let weakest=null;
    for(const [key,label] of Object.entries(STUDY_SKILLS)){
        const s=stats[key];
        if(!s||s.answered<5)continue;
        const accuracy=s.correct/s.answered;
        if(accuracy>=0.85)continue;
        const pool=bank.filter(q=>q.study_skill===key);
        if(!pool.length)continue;
        if(!weakest||accuracy<weakest.accuracy){
            weakest={key,label,accuracy,pct:Math.round(accuracy*100),pool};
        }
    }
    return weakest;
}
function weakestLectureInfo(){
    const gp=withGlobalSeen(p);
    const lectures=sortLectureIds(bank.filter(q=>q.collection).map(q=>q.collection));
    let weakest=null;
    for(const id of lectures){
        const pool=bank.filter(q=>q.collection===id);
        const answered=pool.reduce((sum,q)=>sum+(gp.questions[q.question_id]?.times_answered||0),0);
        if(answered<3)continue;
        const correct=pool.reduce((sum,q)=>sum+(gp.questions[q.question_id]?.correct_count||0),0);
        const accuracy=correct/answered;
        if(accuracy>=0.85)continue;
        if(!weakest||accuracy<weakest.accuracy){
            weakest={id,accuracy,pct:Math.round(accuracy*100),pool};
        }
    }
    return weakest;
}
function skillReport(stats){
    const rows=Object.entries(STUDY_SKILLS).filter(([key])=>stats[key]).map(([key,label])=>{
        const {correct,answered}=stats[key];
        return `<tr><th scope="row">${label}</th><td>${correct}</td><td>${answered}</td></tr>`;
    }).join('');
    return `<section class="skill-report"><h3>Performance by study skill</h3>
        <table><thead><tr><th scope="col">Skill</th><th scope="col">Correct</th>
        <th scope="col">Answered</th></tr></thead><tbody>${rows}</tbody></table></section>`;
}
function lectureReport(){
    const lectures=sortLectureIds(bank.filter(q=>q.collection).map(q=>q.collection));
    if(!lectures.length)return '';
    const rows=lectures.map(id=>{
        const qs=bank.filter(q=>q.collection===id);
        const seen=qs.filter(q=>p.questions[q.question_id]?.times_seen>0).length;
        const correct=qs.reduce((sum,q)=>sum+(p.questions[q.question_id]?.correct_count||0),0);
        const answered=qs.reduce((sum,q)=>sum+(p.questions[q.question_id]?.times_answered||0),0);
        const pct=answered?`${Math.round(100*correct/answered)}%`:'—';
        return `<tr>
            <th scope="row">${esc(id)}</th>
            <td>${seen} / ${qs.length}</td>
            <td>${correct} / ${answered} (${pct})</td>
            <td><button class="pill-btn" data-drill-lecture="${esc(id)}">Practice</button></td>
        </tr>`;
    }).join('');
    return `<section class="skill-report mt"><h3>Performance by lecture</h3>
        <table><thead><tr><th scope="col">Lecture</th><th scope="col">Seen</th><th scope="col">Accuracy</th><th scope="col">Action</th></tr></thead>
        <tbody>${rows}</tbody></table></section>`;
}
function visualFeedback(q){
    if(!q.feedback_focus?.length)return '';
    const markers=q.feedback_focus.map(({x,y},i)=>
        `<span class="focus-pin" style="--x:${Number(x)}%;--y:${Number(y)}%" aria-hidden="true"><span>${i+1}</span></span>`).join('');
    return `<figure class="feedback-visual"><div class="feedback-field">
        <img src="${esc(q.image)}" alt="Quiz image with numbered features" loading="lazy">
        ${markers}</div><figcaption><ol>${q.feedback_focus.map(({label})=>`<li>${esc(label)}</li>`).join('')}</ol></figcaption></figure>`;
}
function resetZoom(){zoom=1;original=false;imageTone='normal';}
function coverageMarkup(){const lectures=sortLectureIds([...manifest.sources.filter(s=>s.source_origin==='lecture').map(s=>s.lecture_id),...bank.filter(q=>q.source_origin==='lecture').map(q=>q.collection)]);return `<section class="coverage-section"><div class="row spread"><div><p class="eyebrow">Know what is covered</p><h2>Lecture coverage</h2></div><span class="fine">Coverage is not a mastery score</span></div><div class="grid">${lectures.map(id=>{const qs=bank.filter(q=>q.collection===id),info=coverage.lectures?.[id],sources=manifest.sources.filter(s=>s.lecture_id===id),gaps=Array.isArray(info?.gaps)?info.gaps:[],unscored=sources.filter(s=>s.status!=='USABLE').length;return `<article class="card coverage-card"><div class="row spread"><h3>${esc(id)}</h3><span class="tag">${esc(info?.status||'Reviewed and integrated')}</span></div><p class="fine">${qs.length} ${qs.length===1?'question':'questions'} · ${new Set(qs.map(q=>q.source_group_id)).size} scored ${new Set(qs.map(q=>q.source_group_id)).size===1?'source':'sources'} · ${unscored} unscored ${unscored===1?'capture':'captures'}</p><details><summary>Tested topics and remaining gaps</summary><h4>Tested in this bank</h4><ul>${(info?.tested_summary||[...new Set(qs.map(q=>q.tested_concept))]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>Still missing or incomplete</h4>${gaps.length?`<ul>${gaps.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:'<p class="fine">No open high-yield gaps recorded for this lecture.</p>'}${info?.next_capture?`<p class="fine">${esc(info.next_capture)}</p>`:''}<p class="fine">${esc(info?.basis||'Tested concepts are derived from the current scored question bank.')}</p></details></article>`;}).join('')}</div></section>`;}
async function openCase(definition) {
    if(p.session&&!p.session.complete&&!(await confirmDialog('Start a different case?','This replaces your unfinished case session.','Start case')))return;
    p.session=caseSession(definition,byId,settings.mode);
    save();
    resetZoom();
    quiz();
    window.scrollTo(0,0);
}
async function openAllCases(caseList) {
    if(!caseList.length)return;
    if(p.session&&!p.session.complete&&!(await confirmDialog('Start all matching cases?','This replaces your unfinished session.','Start all cases')))return;
    p.session=allCasesSession(caseList,byId,settings.mode);
    save();
    resetZoom();
    quiz();
    window.scrollTo(0,0);
}

function caseHome() {
    screen='home';
    setPageTitle('');
    const current=p.session?(p.session.case_id==='all'?{title:'All clinical cases'}:allCases.find(c=>c.case_id===p.session.case_id)):null;
    if(!cases.length&&!current){
        root.innerHTML=`<section class="summary"><p class="eyebrow">${esc(CONFIG.eyebrow)}</p><h1>Clinical Cases</h1><div class="card mt"><h2>Coming soon</h2><p class="muted">${esc(CONFIG.description)}</p><p class="mt"><a href="?bank=physiology" class="button primary">Practice Physiology</a> <a href="?bank=pathology" class="button">Practice Pathology</a></p></div></section>`;
        return;
    }
    const gp=withGlobalSeen(p);
    const matchesCase=(c,visual)=>{
        const members=c.question_ids.map(id=>byId[id]);
        return matchesCaseFormat(members,visual)&&
            (settings.skill==='all'||members.some(q=>q.study_skill===settings.skill));
    };
    const matchingCases=cases.filter(c=>matchesCase(c,settings.visual));
    const totalMatchingQs=matchingCases.reduce((sum,c)=>sum+c.question_ids.length,0);
    const caseVisualCount=v=>cases.filter(c=>matchesCase(c,v)).length;
    const caseStatus=c=>{
        const answered=c.question_ids.filter(id=>gp.questions[id]?.times_answered>0);
        if(!answered.length)return '<span class="tag">Unseen</span>';
        const correct=c.question_ids.filter(id=>gp.questions[id]?.last_result==='correct').length;
        if(answered.length<c.question_ids.length)return `<span class="tag">${answered.length}/${c.question_ids.length} tried</span>`;
        return `<span class="tag ${correct===c.question_ids.length?'tag-done':''}">${correct}/${c.question_ids.length} correct</span>`;
    };
    root.innerHTML=`<section class="summary">
        <div class="home-header">
            <div>
                <p class="eyebrow">${esc(CONFIG.eyebrow)}</p>
                <h1>Clinical Cases</h1>
                <p class="muted">${cases.length} linked cases · Learn mode gives immediate feedback, Exam mode reviews at the end.</p>
            </div>
        </div>
        <div class="card mt practice-panel">
            <fieldset class="box-group">
                <legend>Question format</legend>
                <div class="format-boxes">${VISUAL_FILTERS.map(([value,label])=>{const n=caseVisualCount(value);return `<label class="select-box"><input type="radio" name="case-visual" value="${value}" ${settings.visual===value?'checked':''}><span class="box-face"><strong>${label}</strong><small>${n} ${n===1?'case':'cases'}</small></span></label>`;}).join('')}</div>
            </fieldset>
            <div class="form-grid">
                <div><label for="case-mode-select">Feedback mode</label>
                    <select id="case-mode-select">${option('learn','Learn (immediate feedback)',settings.mode)}${option('exam','Exam (feedback at end)',settings.mode)}</select></div>
                ${skillPicker('case-skill')}
            </div>
            <div class="row mt">
                <button id="practice-all-cases" class="primary" ${!matchingCases.length?'disabled':''}>Practice all ${matchingCases.length===cases.length?'cases':`${matchingCases.length} matching cases`} (${totalMatchingQs} questions)</button>
                ${current?`<button id="resume">${p.session.complete?'Review':'Resume'} ${esc(current.title)}</button>`:''}
            </div>
        </div>
        ${matchingCases.length?'':'<p class="muted mt">No cases match these filters.</p>'}
        <div class="grid case-grid mt">
            ${matchingCases.map(c=>{const vis=c.question_ids.filter(id=>byId[id]?.visual_kind==='image').length;return `<article class="card">
                <div class="case-card-head"><p class="eyebrow">${esc(c.lecture)}</p>${caseStatus(c)}</div>
                <h2>${esc(c.title)}</h2>
                <p class="fine">${c.question_ids.length} ${c.question_ids.length===1?'question':'questions'}${vis?` · ${vis} ${vis===1?'picture':'pictures'}`:' · Text-only'}</p>
                <button data-case="${esc(c.case_id)}">Start case<span class="sr-only">: ${esc(c.title)}</span></button>
            </article>`;}).join('')}
        </div>
    </section>`;
    bind('practice-all-cases',()=>openAllCases(matchingCases));
    bind('resume',()=>{
        resetZoom();
        if(p.session.complete)results();else quiz();
        window.scrollTo(0,0);
    });
    $('#case-mode-select').onchange=event=>{
        settings.mode=event.target.value;
        saveSettings();
    };
    root.querySelectorAll('input[name="case-visual"]').forEach(el=>el.onchange=()=>{
        settings.visual=el.value;
        saveSettings();
        caseHome();
        root.querySelector(`input[name="case-visual"][value="${el.value}"]`)?.focus({preventScroll:true});
    });
    $('#case-skill').onchange=event=>{
        settings.skill=event.target.value;
        saveSettings();
        caseHome();
        $('#case-skill').focus({preventScroll:true});
    };
    for(const button of root.querySelectorAll('[data-case]')){
        button.onclick=()=>openCase(cases.find(c=>c.case_id===button.dataset.case));
    }
}

function withGlobalSeen(progress){
    const questions={...(progress?.questions||{})};
    const groups={...(progress?.groups||{})};
    if(kathrynMode)return {...progress,questions,groups};
    const keys=[...Object.values(BANKS).map(b=>b.progressKey),PHARMACOLOGY.progressKey,CLINICAL_CASES.progressKey,LECTURE_SUPPLIED.progressKey,COMBINED.progressKey,LEGACY_KEY];
    for(const key of keys){
        try{
            const raw=localStorage.getItem(key);
            if(!raw)continue;
            const parsed=JSON.parse(raw);
            for(const [qid,qstat] of Object.entries(parsed?.questions||{})){
                const cur=questions[qid];
                if(!cur){
                    questions[qid]={...qstat};
                }else{
                    const curDate=Date.parse(cur.last_date)||0;
                    const newDate=Date.parse(qstat.last_date)||0;
                    const best=(qstat.times_answered||0)>(cur.times_answered||0)||((qstat.times_answered||0)===(cur.times_answered||0)&&newDate>curDate)?qstat:cur;
                    questions[qid]={
                        ...cur,
                        times_seen:Math.max(cur.times_seen||0,qstat.times_seen||0),
                        times_answered:best.times_answered||0,
                        correct_count:best.correct_count||0,
                        incorrect_count:best.incorrect_count||0,
                        last_result:newDate>curDate?(qstat.last_result??cur.last_result):(cur.last_result??qstat.last_result),
                        last_date:newDate>curDate?qstat.last_date:cur.last_date,
                        marked:Boolean(cur.marked||qstat.marked),
                    };
                }
            }
            for(const [gid,entry] of Object.entries(parsed?.groups||{})){
                const seen=entry?.times_seen||0;
                if(seen>(groups[gid]?.times_seen||0))groups[gid]={...(groups[gid]||{}),times_seen:seen};
            }
        }catch{}
    }
    for(const q of bank||[]){
        if(questions[q.question_id]?.times_seen>0){
            const gid=q.source_group_id;
            if(gid&&!(groups[gid]?.times_seen>0)){
                groups[gid]={...(groups[gid]||{}),times_seen:questions[q.question_id].times_seen};
            }
        }
    }
    return {...progress,questions,groups};
}
function combinedPool(s,progress=withGlobalSeen(p)){
    const candidates=filtered(bank,progress,{
        origin:s.origin,collection:s.collection,focusOnly:s.focusOnly,skill:s.skill,category:s.category,difficulty:s.difficulty||'all',
    });
    const matches=new Set(candidates
        .filter(q=>filtered([q],progress,{filter:effectiveFilters(s,q.studySection)}).length)
        .map(q=>q.question_id));
    return selectCombinedQuestions(bank,cases,q=>matches.has(q.question_id),s.visual);
}

function combinedHome() {
    screen='home';
    setPageTitle('');
    const selected=new Set(settings.sections);
    const categories=CONTENT_CATEGORIES;
    const chosenCategories=settings.category==='all'||!settings.category?categories:(Array.isArray(settings.category)?settings.category:[settings.category]);
    const skillPool=combinedPool(settings);
    const total=skillPool.filter(q=>selected.has(q.studySection)).length;
    const limited=settings.length!=='all'&&settings.length!=='endless';
    const startCount=limited?Math.min(total,Number(settings.length)):total;
    const sectionPool=selected.size?bank.filter(q=>selected.has(q.studySection)):bank;
    const lectures=sortLectureIds(sectionPool.map(q=>q.collection));
    const chosenLectures=settings.collection==='all'?lectures:settings.collection.filter(id=>lectures.includes(id));
    const lectureFiltered=settings.origin!=='all'||settings.skill!=='all'||settings.visual!=='all'||(settings.difficulty||'all')!=='all'||(settings.category&&settings.category!=='all'&&chosenCategories.length<categories.length)||settings.filters.length>0||Object.keys(settings.sectionFilters).length>0;
    const combinedSkillPool=combinedPool({...settings,skill:'all'}).filter(q=>selected.has(q.studySection));
    const weakest=weakestSkillInfo();
    const weakestLec=weakestLectureInfo();
    const activeMore=(settings.filters.length>0||Object.keys(settings.sectionFilters).length>0?1:0)+(settings.category!=='all'&&chosenCategories.length<categories.length?1:0)+(settings.origin!=='all'?1:0)+(settings.skill!=='all'?1:0)+(settings.focusOnly?1:0)+(!settings.resurface?1:0);
    root.innerHTML=`<section class="summary combined-summary">
        <div class="home-header">
            <div>
                <p class="eyebrow">Endocrine · Combined</p>
                <h1>Combined Practice</h1>
                <p class="muted">Linked clinical cases stay together. With pictures includes cases with a picture. Text-only includes cases made entirely of text.</p>
            </div>
        </div>
        <div class="card practice-panel">
            <fieldset class="box-group">
                <legend>Study sections</legend>
                <div class="combined-sections">
                    ${STUDY_SECTIONS.map(section=>{
                        const count=skillPool.filter(q=>q.studySection===section.id).length;
                        return `<label class="select-box">
                            <input type="checkbox" name="study-section" value="${section.id}" ${selected.has(section.id)?'checked':''}>
                            <span class="box-face"><strong>${section.label}</strong><small>${count} ${count===1?'Q':'Qs'}</small></span>
                        </label>`;
                    }).join('')}
                </div>
                <div class="row mt">
                    <button id="select-sections" class="quiet" ${selected.size===STUDY_SECTIONS.length?'disabled':''}>Select all</button>
                    <button id="clear-sections" class="quiet" ${!selected.size?'disabled':''}>Clear</button>
                </div>
            </fieldset>
            <fieldset class="box-group">
                <legend>Question format</legend>
                <div class="format-boxes">
                    ${VISUAL_FILTERS.map(([value,label])=>{const n=combinedPool({...settings,visual:value}).filter(q=>selected.has(q.studySection)).length;return `<label class="select-box"><input type="radio" name="combined-visual" value="${value}" ${settings.visual===value?'checked':''}><span class="box-face"><strong>${label}</strong><small>${n} ${n===1?'Q':'Qs'}</small></span></label>`;}).join('')}
                </div>
            </fieldset>
            <fieldset class="box-group">
                <legend>Difficulty</legend>
                <div class="format-boxes difficulty-boxes">
                    ${DIFFICULTY_FILTERS.map(([value,label,hint])=>{const n=combinedPool({...settings,difficulty:value}).filter(q=>selected.has(q.studySection)).length;return `<label class="select-box"><input type="radio" name="combined-difficulty" value="${value}" aria-label="${label}" ${(settings.difficulty||'all')===value?'checked':''}><span class="box-face"><strong>${label}</strong><small>${n} ${n===1?'Q':'Qs'} · ${hint}</small></span></label>`;}).join('')}
                </div>
            </fieldset>
            <div class="form-grid">
                <div><label for="combined-mode">Feedback mode</label>
                    <select id="combined-mode">${option('learn','Learn (immediate)',settings.mode)}${option('exam','Exam (at end)',settings.mode)}</select></div>
                <div><label for="combined-length">Session length</label>
                    <select id="combined-length">${combinedLengths.map(length=>option(length,length==='all'?'All available':length==='endless'?'Endless practice':`Up to ${length} questions`,settings.length)).join('')}</select></div>
            </div>
            <details class="lecture-picker mt" id="combined-lectures" ${lecturesOpen?'open':''}>
                <summary>Lectures &amp; EX RxBricks · ${settings.collection==='all'?'all selected':`${chosenLectures.length} of ${lectures.length} selected`}${settings.origin==='third_party'?' (not used for 3rd Party)':''}</summary>
                <div class="lecture-boxes mt">${lectures.map(id=>{const tot=sectionPool.filter(q=>q.collection===id).length;const n=lectureFiltered?combinedPool({...settings,collection:[id]}).filter(q=>!selected.size||selected.has(q.studySection)).length:tot;const sub=EX_TITLES[id]?`${EX_TITLES[id]} · `:'';return `<label class="select-box"><input type="checkbox" name="lecture" value="${esc(id)}" aria-label="${esc(id)}" ${chosenLectures.includes(id)?'checked':''}><span class="box-face"><strong>${esc(id)}</strong><small>${esc(sub)}${lectureFiltered?`${n}/${tot}`:`${tot} ${tot===1?'Q':'Qs'}`}</small></span></label>`;}).join('')}</div>
                <div class="row mt">
                    <button id="all-lectures" class="quiet" ${settings.collection==='all'||chosenLectures.length===lectures.length?'disabled':''}>Select all</button>
                    ${(()=>{const core=lectures.filter(id=>!id.startsWith('EX.')&&id!=='Q1'&&id!=='EL');if(!core.length)return '';const label=core.length===1?`Core ${core[0]} only`:`Core ${core[0]}–${core[core.length-1]} only`;return `<button id="core-only-lectures" class="quiet">${esc(label)}</button>`;})()}
                    ${lectures.includes('Q1')?'<button id="q1-only-lectures" class="quiet">Group Quiz 1 only</button>':''}
                    ${lectures.some(id=>id.startsWith('EX.'))?'<button id="ex-only-lectures" class="quiet">EX RxBricks only</button>':''}
                    <button id="clear-lectures" class="quiet" ${!chosenLectures.length?'disabled':''}>Clear</button>
                </div>
            </details>
            <details class="more-filters mt" id="combined-more-filters" ${moreFiltersOpen?'open':''}>
                <summary>More filters${activeMore?` <span class="filter-badge">${activeMore} active</span>`:''}</summary>
                <div class="more-filters-body">
                    <fieldset class="box-group">
                        <legend>Question selection</legend>
                        <div class="filter-boxes">
                            ${combinedFilters.map(([value,label])=>`<label class="select-box"><input type="checkbox" name="global-filter" value="${value}" ${settings.filters.includes(value)?'checked':''}><span class="box-face"><strong>${label}</strong><small>${combinedPool({...settings,filters:[value],sectionFilters:{}}).filter(q=>selected.has(q.studySection)).length} Qs</small></span></label>`).join('')}
                        </div>
                        <p class="fine mt">${settings.filters.length?'Questions matching any selected type are included.':'None selected — mixed practice across all questions.'}</p>
                        <details class="mt" id="section-filters" ${sectionFiltersOpen?'open':''}>
                            <summary>Per-section selection${Object.keys(settings.sectionFilters).length?` · ${Object.keys(settings.sectionFilters).length} customized`:''}</summary>
                            ${STUDY_SECTIONS.map(section=>{
                                const custom=Object.hasOwn(settings.sectionFilters,section.id),list=effectiveFilters(settings,section.id);
                                return `<div class="section-filter"><strong>${section.label}</strong>
                                    <label class="check-row"><input type="checkbox" name="section-filter-global" value="${section.id}" ${custom?'':'checked'}>Use global selection</label>
                                    <div class="filter-boxes">${combinedFilters.map(([value,label])=>`<label class="select-box"><input type="checkbox" name="section-filter" data-section="${section.id}" value="${value}" ${list.includes(value)?'checked':''} ${custom?'':'disabled'}><span class="box-face"><strong>${label}</strong><small>${combinedPool({...settings,filters:[value],sectionFilters:{}}).filter(q=>q.studySection===section.id).length} Qs</small></span></label>`).join('')}</div>
                                </div>`;
                            }).join('')}
                        </details>
                    </fieldset>
                    <fieldset class="box-group category-picker">
                        <legend>Content type</legend>
                        <div class="category-boxes">
                            ${categories.map(cat=>{const n=combinedPool({...settings,category:[cat]}).filter(q=>selected.has(q.studySection)).length;return `<label class="select-box"><input type="checkbox" name="combined-category" value="${esc(cat)}" aria-label="${esc(cat)}" ${chosenCategories.includes(cat)?'checked':''}><span class="box-face"><strong>${esc(cat).replaceAll('/','/<wbr>')}</strong><small>${n} ${n===1?'item':'items'}</small></span></label>`;}).join('')}
                        </div>
                    </fieldset>
                    <div class="form-grid">
                        <div><label for="combined-origin">Source type</label>
                            <select id="combined-origin">${sourceTypes.map(([value,label])=>option(value,`${label} (${combinedPool({...settings,origin:value}).filter(q=>selected.has(q.studySection)).length})`,settings.origin)).join('')}</select></div>
                        ${skillPicker('combined-skill',combinedSkillPool)}
                    </div>
                    <label class="check-row mt"><input type="checkbox" id="combined-focus-only" ${settings.focusOnly?'checked':''}>High-Yield Final Focus only (${combinedPool({...settings,focusOnly:true}).filter(q=>selected.has(q.studySection)).length})</label>
                    <label class="check-row mt"><input type="checkbox" id="combined-resurface" ${settings.resurface?'checked':''}>Favor recently missed and marked questions in shorter sessions</label>
                </div>
            </details>
            <p class="fine mt session-availability" id="combined-count" role="status">${total?`${total} questions available`:'No questions match the selected sections and filters.'}</p>
            <button id="start" class="primary full" ${!total?'disabled':''}>${total?`Start practice (${limited?'up to ':''}${startCount} ${startCount===1?'question':'questions'})`:'Start practice'}</button>
            ${p.session?`<button id="resume" class="full mt">${p.session.complete?'Review last session':'Resume saved session'}</button>`:''}
            ${weakest||weakestLec?`<div class="row mt">${weakest?`<button id="drill-weakest" class="quiet">Drill weakest skill: ${esc(weakest.label)} (${weakest.pct}%)</button>`:''}${weakestLec?`<button id="drill-weakest-lecture" class="quiet">Drill weakest lecture: ${esc(weakestLec.id)} (${weakestLec.pct}%)</button>`:''}</div>`:''}
        </div>
    </section>`;

    $('#combined-more-filters').addEventListener('toggle',event=>{moreFiltersOpen=event.target.open;});
    root.querySelectorAll('input[name="combined-visual"]').forEach(el=>el.onchange=()=>{
        settings.visual=el.value;
        if(el.value==='text'&&Array.isArray(settings.category)&&!settings.category.includes('Questions'))settings.category='all';
        if(el.value==='pictures'&&Array.isArray(settings.category)&&settings.category.every(c=>c==='Questions'))settings.category='all';
        saveSettings();
        combinedHome();
        root.querySelector(`input[name="combined-visual"][value="${el.value}"]`)?.focus({preventScroll:true});
    });
    root.querySelectorAll('input[name="combined-difficulty"]').forEach(el=>el.onchange=()=>{
        settings.difficulty=el.value;
        saveSettings();
        combinedHome();
        root.querySelector(`input[name="combined-difficulty"][value="${el.value}"]`)?.focus({preventScroll:true});
    });

    for(const input of root.querySelectorAll('[name=study-section]')){
        input.onchange=()=>{
            if(input.checked)selected.add(input.value);else selected.delete(input.value);
            settings.sections=[...selected];
            saveSettings();
            combinedHome();
            root.querySelector(`[value="${input.value}"][name=study-section]`).focus({preventScroll:true});
        };
    }
    for(const [id,sections] of [['select-sections',STUDY_SECTIONS.map(s=>s.id)],['clear-sections',[]]]){
        bind(id,()=>{
            settings.sections=sections;
            saveSettings();
            combinedHome();
            root.querySelector('[name=study-section]').focus({preventScroll:true});
        });
    }
    root.querySelectorAll('input[name=combined-category]').forEach((input,index)=>input.onchange=()=>{
        const chosen=new Set(settings.category==='all'||!settings.category?categories:(Array.isArray(settings.category)?settings.category:[settings.category]));
        input.checked?chosen.add(input.value):chosen.delete(input.value);
        settings.category=chosen.size===categories.length?'all':[...chosen];
        saveSettings();
        combinedHome();
        root.querySelectorAll('input[name=combined-category]')[index].focus({preventScroll:true});
    });
    $('#combined-origin').onchange=event=>{
        settings.origin=event.target.value;
        saveSettings();
        combinedHome();
        $('#combined-origin').focus({preventScroll:true});
    };
    $('#combined-skill').onchange=event=>{
        settings.skill=event.target.value;
        saveSettings();
        combinedHome();
        $('#combined-skill').focus({preventScroll:true});
    };
    root.querySelectorAll('input[name=global-filter]').forEach((input,index)=>input.onchange=()=>{
        settings.filters=FILTER_KINDS.filter(kind=>root.querySelector(`input[name=global-filter][value="${kind}"]`).checked);
        saveSettings();
        combinedHome();
        root.querySelectorAll('input[name=global-filter]')[index].focus({preventScroll:true});
    });
    $('#section-filters').addEventListener('toggle',event=>{sectionFiltersOpen=event.target.open;});
    root.querySelectorAll('input[name=section-filter-global]').forEach(input=>input.onchange=()=>{
        if(input.checked)delete settings.sectionFilters[input.value];else settings.sectionFilters[input.value]=[...settings.filters];
        sectionFiltersOpen=true;
        saveSettings();
        combinedHome();
        root.querySelector(`input[name=section-filter-global][value="${input.value}"]`).focus({preventScroll:true});
    });
    root.querySelectorAll('input[name=section-filter]').forEach(input=>input.onchange=()=>{
        const id=input.dataset.section;
        settings.sectionFilters[id]=FILTER_KINDS.filter(kind=>root.querySelector(`input[name=section-filter][data-section="${id}"][value="${kind}"]`).checked);
        sectionFiltersOpen=true;
        saveSettings();
        combinedHome();
        root.querySelector(`input[name=section-filter][data-section="${id}"][value="${input.value}"]`).focus({preventScroll:true});
    });
    $('#combined-focus-only').onchange=event=>{settings.focusOnly=event.target.checked;saveSettings();combinedHome();};
    $('#combined-resurface').onchange=event=>{settings.resurface=event.target.checked;saveSettings();};
    $('#combined-lectures').addEventListener('toggle',event=>{lecturesOpen=event.target.open;});
    root.querySelectorAll('input[name=lecture]').forEach((input,index)=>input.onchange=()=>{
        const chosen=new Set(settings.collection==='all'?lectures:settings.collection);
        if(input.checked)chosen.add(input.value);else chosen.delete(input.value);
        settings.collection=[...chosen];
        saveSettings();
        combinedHome();
        root.querySelectorAll('input[name=lecture]')[index].focus({preventScroll:true});
    });
    bind('core-only-lectures',()=>{settings.collection=lectures.filter(id=>!id.startsWith('EX.')&&id!=='Q1'&&id!=='EL');saveSettings();combinedHome();$('#combined-lectures summary').focus({preventScroll:true});});
    bind('q1-only-lectures',()=>{settings.collection=['Q1'];saveSettings();combinedHome();$('#combined-lectures summary').focus({preventScroll:true});});
    bind('ex-only-lectures',()=>{settings.collection=lectures.filter(id=>id.startsWith('EX.'));saveSettings();combinedHome();$('#combined-lectures summary').focus({preventScroll:true});});
    bind('all-lectures',()=>{
        settings.collection='all';
        saveSettings();
        combinedHome();
        $('#combined-lectures summary').focus({preventScroll:true});
    });
    bind('clear-lectures',()=>{
        settings.collection=[];
        saveSettings();
        combinedHome();
        $('#combined-lectures summary').focus({preventScroll:true});
    });
    $('#combined-mode').onchange=event=>{settings.mode=event.target.value;saveSettings();};
    $('#combined-length').onchange=event=>{settings.length=event.target.value;saveSettings();};
    bind('start',async ()=>{
        if(p.session&&!p.session.complete&&!(await confirmDialog('Start a new session?','Your scored progress is kept, but the unfinished session will be replaced.','Start session')))return;
        const pools=STUDY_SECTIONS.filter(section=>selected.has(section.id))
            .map(section=>skillPool.filter(q=>q.studySection===section.id));
        p.session=combinedSession(pools,settings.mode,settings.length,Math.random,{...(settings.resurface?{progress:withGlobalSeen(p)}:{}),...(examScope==='final'?{finalWeights:true}:{})});
        save();
        resetZoom();
        quiz();
        window.scrollTo(0,0);
    });
    if(weakest){
        bind('drill-weakest',async ()=>{
            if(p.session&&!p.session.complete&&!(await confirmDialog('Start a new session?','Your scored progress is kept, but the unfinished session will be replaced.','Start drill')))return;
            const pool=selectCombinedQuestions(bank,cases,q=>q.study_skill===weakest.key);
            const pools=STUDY_SECTIONS.map(section=>pool.filter(q=>q.studySection===section.id));
            p.session=combinedSession(pools,'learn','10',Math.random,{progress:withGlobalSeen(p)});
            save();resetZoom();quiz();window.scrollTo(0,0);
        });
    }
    if(weakestLec){
        bind('drill-weakest-lecture',async ()=>{
            if(p.session&&!p.session.complete&&!(await confirmDialog('Start a new session?','Your scored progress is kept, but the unfinished session will be replaced.','Start drill')))return;
            const pool=selectCombinedQuestions(bank,cases,q=>q.collection===weakestLec.id);
            const pools=STUDY_SECTIONS.map(section=>pool.filter(q=>q.studySection===section.id));
            p.session=combinedSession(pools,'learn','10',Math.random,{progress:withGlobalSeen(p)});
            save();resetZoom();quiz();window.scrollTo(0,0);
        });
    }
    bind('resume',()=>{
        resetZoom();
        if(p.session.complete)results();else quiz();
        window.scrollTo(0,0);
    });
}

function home(){
 if(caseMode)return caseHome();
 if(combinedMode)return combinedHome();
 screen='home';setPageTitle('');
 if(!bank.length){root.innerHTML=`<section class="summary"><p class="eyebrow">${esc(CONFIG.eyebrow)}</p><h1>${esc(CONFIG.title)}</h1><div class="card mt"><h2>Coming soon</h2><p class="muted">${esc(CONFIG.description)}</p><p class="mt"><a href="?bank=physiology" class="button primary">Practice Physiology</a> <a href="?bank=pathology" class="button">Practice Pathology</a></p></div></section>`;return;}
 const gp=withGlobalSeen(p),pool=filtered(bank,gp,settings),scopePool=filtered(bank,gp,{...settings,filter:'all'}),seen=scopePool.filter(q=>gp.groups[q.source_group_id]?.times_seen).length,unseen=filtered(bank,gp,{...settings,filter:'unseen'}).length,missed=filtered(bank,gp,{...settings,filter:'incorrect'}).length;
 const lectures=sortLectureIds(bank.filter(q=>q.source_origin==='lecture').map(q=>q.collection)),chosenLectures=settings.collection==='all'?lectures:settings.collection;
 const categories=CONTENT_CATEGORIES,chosenCategories=settings.category==='all'?categories:(Array.isArray(settings.category)?settings.category:[settings.category]);
 const lectureFiltered=settings.filter!=='all'||settings.origin!=='all'||settings.visual!=='all'||settings.difficulty!=='all'||(settings.category!=='all'&&chosenCategories.length<categories.length)||settings.skill!=='all';
 const count=sessionSize(pool.length,settings.length),weakest=weakestSkillInfo(),weakestLec=weakestLectureInfo();
 const sectionTitle=sectionLabels[CONFIG.id]||CONFIG.title;
 const activeMore=(settings.filter!=='all'?1:0)+(settings.category!=='all'&&chosenCategories.length<categories.length?1:0)+(settings.origin!=='all'?1:0)+(settings.skill!=='all'?1:0)+(settings.focusOnly?1:0)+(!settings.resurface?1:0);
 const exLectures=lectures.filter(id=>id==='EX'||id.startsWith('EX.'));
 const coreLectures=lectures.filter(id=>!exLectures.includes(id));
 const renderLectureBox=id=>{const tot=bank.filter(q=>q.collection===id).length;const n=lectureFiltered?filtered(bank,gp,{...settings,collection:[id]}).length:tot;const label=id==='EX'?'EX RxBricks':id;const sub=EX_TITLES[id]?`${EX_TITLES[id]} · `:'';return `<label class="select-box"><input type="checkbox" name="lecture" value="${esc(id)}" aria-label="${esc(label)}" ${chosenLectures.includes(id)?'checked':''}><span class="box-face"><strong>${esc(label)}</strong><small>${esc(sub)}${lectureFiltered?`${n}/${tot}`:`${tot} ${tot===1?'Q':'Qs'}`}</small></span></label>`;};
 root.innerHTML=`<section class="summary home-summary">
  <div class="home-header">
   <div>
    <p class="eyebrow">${esc(CONFIG.eyebrow)}</p>
    <h1>${esc(sectionTitle)}</h1>
    <div class="compact-stats">
     <span><strong>${scopePool.length}</strong> questions</span>
     <span aria-hidden="true">·</span>
     <span><strong>${seen}</strong> seen (${unseen} unseen)</span>
     <span aria-hidden="true">·</span>
     <span><strong>${missed}</strong> to revisit</span>
    </div>
   </div>
  </div>
  <div class="card practice-panel">
   <fieldset class="box-group">
    <legend>Question format</legend>
    <div class="format-boxes">${VISUAL_FILTERS.map(([value,label])=>{const n=filtered(bank,gp,{...settings,visual:value}).length;return `<label class="select-box"><input type="radio" name="visual" value="${value}" aria-label="${label}" ${settings.visual===value?'checked':''}><span class="box-face"><strong>${label}</strong><small>${n} ${n===1?'Q':'Qs'}</small></span></label>`;}).join('')}</div>
   </fieldset>
   <fieldset class="box-group">
    <legend>Difficulty</legend>
    <div class="format-boxes difficulty-boxes">${DIFFICULTY_FILTERS.map(([value,label,hint])=>{const n=filtered(bank,gp,{...settings,difficulty:value}).length;return `<label class="select-box"><input type="radio" name="difficulty" value="${value}" aria-label="${label}" ${settings.difficulty===value?'checked':''}><span class="box-face"><strong>${label}</strong><small>${n} ${n===1?'Q':'Qs'} · ${hint}</small></span></label>`;}).join('')}</div>
   </fieldset>
   <div class="setup-row">
    <fieldset class="box-group">
     <legend>Mode</legend>
     <div class="mode-boxes">${[['learn','Learn','Instant feedback'],['exam','Exam','End feedback']].map(([value,title,description])=>`<label class="select-box"><input type="radio" name="mode" value="${value}" aria-label="${title}" ${settings.mode===value?'checked':''}><span class="box-face"><strong>${title}</strong><small>${description}</small></span></label>`).join('')}</div>
    </fieldset>
    <fieldset class="box-group">
     <legend>Length</legend>
     <div class="length-boxes">${[['10','10','10 questions'],['20','20','20 questions'],['40','40','40 questions'],['all','All','All available'],['endless','∞','Endless practice']].map(([value,title,label])=>`<label class="select-box"><input type="radio" name="length" value="${value}" aria-label="${label}" ${settings.length===value?'checked':''}><span class="box-face"><strong>${title}</strong></span></label>`).join('')}</div>
    </fieldset>
   </div>
   ${lectures.length?`<details class="lecture-picker mt" id="home-lectures" ${lecturesOpen?'open':''}>
    <summary>${lectureSuppliedMode?'Question sets':exLectures.length?'Lectures &amp; EX RxBricks':'Lectures'} · ${settings.collection==='all'||chosenLectures.length===lectures.length?'all selected':`${chosenLectures.length} of ${lectures.length} selected`}</summary>
    <div class="lecture-boxes mt">${lectures.map(renderLectureBox).join('')}</div>
    <div class="row mt">
     <button id="all-lectures-home" class="quiet" ${settings.collection==='all'||chosenLectures.length===lectures.length?'disabled':''}>Select all</button>
     ${coreLectures.length&&exLectures.length?`<button id="core-only-home" class="quiet">Core only</button><button id="ex-only-home" class="quiet">EX RxBricks only</button>`:''}
     <button id="clear-lectures-home" class="quiet" ${!chosenLectures.length?'disabled':''}>Clear</button>
    </div>
   </details>`:''}
   <details class="more-filters mt" id="home-more-filters" ${moreFiltersOpen?'open':''}>
    <summary>More filters${activeMore?` <span class="filter-badge">${activeMore} active</span>`:''}</summary>
    <div class="more-filters-body">
     <div class="form-grid">
      <div><label for="filter">Question selection</label><select id="filter">${[['all','Mixed practice'],['unseen','Unseen sources'],['seen','Seen sources'],['incorrect','Previously incorrect'],['marked','Marked for review']].map(([v,t])=>option(v,`${t} (${filtered(bank,gp,{...settings,filter:v}).length})`,settings.filter)).join('')}</select></div>
      ${skillPicker('skill',filtered(bank,gp,{...settings,skill:'all'}))}
      <div><label for="origin">Source type</label><select id="origin">${sourceTypes.filter(([v])=>v!=='third_party'||bank.some(q=>q.source_origin==='third_party')).map(([v,t])=>option(v,`${t} (${filtered(bank,gp,{...settings,origin:v}).length})`,settings.origin)).join('')}</select></div>
     </div>
     <fieldset class="box-group category-picker mt">
      <legend>Content type</legend>
      <div class="category-boxes">${categories.map(cat=>{const n=filtered(bank,gp,{...settings,category:[cat]}).length;return `<label class="select-box"><input type="checkbox" name="category" value="${esc(cat)}" aria-label="${esc(cat)}" ${chosenCategories.includes(cat)?'checked':''}><span class="box-face"><strong>${esc(cat).replaceAll('/','/<wbr>')}</strong><small>${n} ${n===1?'item':'items'}</small></span></label>`;}).join('')}</div>
     </fieldset>
     <label class="check-row mt"><input type="checkbox" id="focus-only" ${settings.focusOnly?'checked':''}>High-Yield Final Focus only (${filtered(bank,gp,{...settings,focusOnly:true}).length})</label>
     <label class="check-row mt"><input type="checkbox" id="resurface" ${settings.resurface?'checked':''}>Favor recently missed and marked questions in shorter sessions</label>
    </div>
   </details>
   <p class="fine mt session-availability">${pool.length?`${pool.length} available · ${settings.length==='endless'?'Repeats selected pool':`${count} in this session`}`:'No questions match. Adjust your filters or lectures.'}</p>
   <button id="start" class="primary full" ${!pool.length?'disabled':''}>${settings.length==='endless'?`Start endless (${count} questions)`:`Start ${count} ${count===1?'question':'questions'}`}</button>
   ${p.session&&!p.session.complete?'<button id="resume" class="full mt">Resume saved session</button>':''}
   ${p.parkedSession?`<button id="resume-parked" class="full mt">${p.parkedSession.items.every(entry=>byId[entry.id].source_origin==='third_party')?'Resume saved 3rd Party session':'Resume other saved session'}</button>`:''}
   ${weakest||weakestLec?`<div class="row mt">${weakest?`<button id="drill-weakest" class="quiet">Drill weakest skill: ${esc(weakest.label)} (${weakest.pct}%)</button>`:''}${weakestLec?`<button id="drill-weakest-lecture" class="quiet">Drill weakest lecture: ${esc(weakestLec.id)} (${weakestLec.pct}%)</button>`:''}</div>`:''}
  </div>
  <details class="mt" id="lecture-coverage"><summary>Lecture coverage</summary><div id="coverage-content"></div></details>
 </section>`;
 const coveragePanel=$('#lecture-coverage');
 coveragePanel.ontoggle=async ()=>{
    const content=coveragePanel.querySelector('#coverage-content');
    if(!coveragePanel.open||content.dataset.loaded)return;
    content.textContent='Loading lecture coverage…';
    try{
        await Promise.all([getManifest(),getCoverage()]);
        content.innerHTML=coverageMarkup();
        content.dataset.loaded='true';
    }catch{content.textContent='Lecture coverage could not load. Close and reopen to retry.';}
 };
 if(weakest){
    bind('drill-weakest',async ()=>{
        if(p.session&&!p.session.complete&&!(await confirmDialog('Start a new session?','Your scored progress is kept, but the unfinished session will be replaced.','Start drill')))return;
        p.session=session(weakest.pool,'learn','10',Math.random,{progress:withGlobalSeen(p)});
        save();resetZoom();quiz();window.scrollTo(0,0);
    });
 }
 if(weakestLec){
    bind('drill-weakest-lecture',async ()=>{
        if(p.session&&!p.session.complete&&!(await confirmDialog('Start a new session?','Your scored progress is kept, but the unfinished session will be replaced.','Start drill')))return;
        p.session=session(weakestLec.pool,'learn','10',Math.random,{progress:withGlobalSeen(p)});
        save();resetZoom();quiz();window.scrollTo(0,0);
    });
 }
 $('#home-more-filters')?.addEventListener('toggle',event=>{moreFiltersOpen=event.target.open;});
 $('#home-lectures')?.addEventListener('toggle',event=>{lecturesOpen=event.target.open;});
 $('#focus-only').onchange=event=>{settings.focusOnly=event.target.checked;saveSettings();home();};
 $('#resurface').onchange=event=>{settings.resurface=event.target.checked;saveSettings();home();};
 for(const id of ['filter','origin','skill'])$('#'+id).onchange=e=>{settings[id]=e.target.value;saveSettings();home();$('#'+id).focus({preventScroll:true});};
 document.querySelectorAll('input[name=category]').forEach((el,index)=>el.onchange=()=>{const chosen=new Set(settings.category==='all'?categories:(Array.isArray(settings.category)?settings.category:[settings.category]));el.checked?chosen.add(el.value):chosen.delete(el.value);settings.category=chosen.size===categories.length?'all':[...chosen];saveSettings();home();document.querySelectorAll('input[name=category]')[index].focus({preventScroll:true});});
 document.querySelectorAll('.select-box input[type=radio]').forEach(el=>el.onchange=()=>{const {name,value}=el;settings[name]=value;if(name==='visual'){if(value==='text'&&Array.isArray(settings.category)&&!settings.category.includes('Questions'))settings.category='all';if(value==='pictures'&&Array.isArray(settings.category)&&settings.category.every(c=>c==='Questions'))settings.category='all';}saveSettings();home();document.querySelector(`input[name="${name}"][value="${value}"]`)?.focus({preventScroll:true});});
 document.querySelectorAll('input[name=lecture]').forEach((el,index)=>el.onchange=()=>{const chosen=new Set(settings.collection==='all'?lectures:settings.collection);el.checked?chosen.add(el.value):chosen.delete(el.value);settings.collection=chosen.size===lectures.length?'all':[...chosen];saveSettings();home();document.querySelectorAll('input[name=lecture]')[index]?.focus({preventScroll:true});});
 bind('all-lectures-home',()=>{settings.collection='all';saveSettings();home();$('#home-lectures summary')?.focus({preventScroll:true});});
 bind('core-only-home',()=>{settings.collection=coreLectures;saveSettings();home();$('#home-lectures summary')?.focus({preventScroll:true});});
 bind('ex-only-home',()=>{settings.collection=exLectures;saveSettings();home();$('#home-lectures summary')?.focus({preventScroll:true});});
 bind('clear-lectures-home',()=>{settings.collection=[];saveSettings();home();$('#home-lectures summary')?.focus({preventScroll:true});});
 bind('start',async ()=>{if(p.session&&!p.session.complete&&!(await confirmDialog('Start a new session?','Your scored progress is kept, but the unfinished session will be replaced.','Start session')))return;p.session=session(pool,settings.mode,settings.length,Math.random,{...(settings.resurface?{progress:withGlobalSeen(p)}:{}),...(examScope==='final'?{finalWeights:true}:{})});save();resetZoom();quiz();window.scrollTo(0,0);});
 bind('resume',()=>{resetZoom();quiz();window.scrollTo(0,0);});
 bind('resume-parked',()=>{
    const active=p.session&&!p.session.complete?p.session:null;
    p.session=p.parkedSession;
    p.parkedSession=active;
    save();resetZoom();quiz();window.scrollTo(0,0);
 });
}
function formatRichText(text){
    const lines=String(text||'').split('\n').map(l=>l.trim()).filter(Boolean);
    if(!lines.length)return '';
    const out=[];let bullets=[];
    const flush=()=>{if(bullets.length){out.push(`<ul class="scenario-list">${bullets.map(item=>{const m=item.match(/^([^—:]{2,48})(?:\s+—\s+|:\s*)(.+)$/);return m?`<li><strong>${esc(m[1])}</strong> — ${esc(m[2])}</li>`:`<li>${esc(item)}</li>`;}).join('')}</ul>`);bullets=[];}};
    for(const line of lines){
        if(line.startsWith('• ')){bullets.push(line.slice(2).trim());}
        else{flush();const m=line.match(/^(Exam|Labs|Vitals|Imaging|MRI|History|Presentation|Post-op|Workup)(?:\s+—\s+|:\s*)(.+)$/);out.push(m?`<p><strong>${esc(m[1])}</strong> — ${esc(m[2])}</p>`:`<p>${esc(line)}</p>`);}
    }
    flush();
    return out.join('');
}
function tableMarkup(table,reveal){
    const hidden=new Set((table.hidden_cells||[]).map(([row,column])=>row+':'+column));
    return `<div class="visual question-table"><table>
        <caption>${esc(table.title)}</caption>
        <thead><tr>${table.columns.map(column=>`<th scope="col">${esc(column)}</th>`).join('')}</tr></thead>
        <tbody>${table.rows.map((row,i)=>`<tr>${row.map((cell,j)=>{
            const value=!reveal&&hidden.has(i+':'+j)
                ?'<span class="table-mask"><span class="sr-only">Answer hidden</span></span>'
                :esc(cell);
            return j===0?`<th scope="row">${value}</th>`:`<td>${value}</td>`;
        }).join('')}</tr>`).join('')}</tbody>
    </table></div>`;
}
function imagePanel(id,imgId,description,priority=''){
    const fp=priority?` fetchpriority="${priority}"`:'';
    return `<div class="image-view"><div class="image-frame" id="${id}"><img id="${imgId}" alt="${description}" decoding="async"${fp}></div>
        <div class="image-message" role="status" hidden><span></span> <button class="quiet image-retry" hidden>Retry image</button></div></div>`;
}
function loadImage(frame,source){
    const img=frame.querySelector('img');
    const message=frame.nextElementSibling;
    const text=message.querySelector('span');
    const retry=message.querySelector('button');
    if(img.getAttribute('src')===source)return;
    const ready=()=>{message.hidden=true;frame.setAttribute('aria-busy','false');};
    img.onload=ready;
    img.onerror=()=>{
        message.hidden=false;
        text.textContent='Image could not load.';
        frame.setAttribute('aria-busy','false');
        retry.hidden=false;
        retry.onclick=()=>{img.removeAttribute('src');loadImage(frame,source);};
    };
    img.src=source;
    if(img.complete&&img.naturalWidth){ready();return;}
    message.hidden=false;
    text.textContent='Loading image…';
    retry.hidden=true;
    frame.setAttribute('aria-busy','true');
}
function applyTone(frame){
    if(!frame)return;
    frame.classList.toggle('filter-contrast',imageTone==='contrast');
    frame.classList.toggle('filter-brighten',imageTone==='brighten');
}
function imageMarkup(q,reveal){
    const toneLabel=IMAGE_TONES.find(([id])=>id===imageTone)?.[1]||'Tone: Normal';
    return `<div class="visual${q.case_id&&q.joint_panels?' case-paired':''}">${imagePanel('frame','quiz-image','Quiz source image','high')}<div class="image-toolbar"><div class="row"><button id="zoom-out" aria-label="Zoom out">−</button><button id="zoom-in" aria-label="Zoom in">+</button><button id="fit">Fit image</button></div><span class="fine" id="zoom-label">100%</span></div><div class="image-toolbar">${reveal?`<button id="original" class="${q.slide_image||q.image!==q.original_image?'original-hint':''}">Show teaching original</button>`:'<span class="fine">Quiz image only</span>'}<div class="row"><button id="image-tone" class="pill-btn">${toneLabel}</button><button id="fullscreen">Full image</button></div></div></div>`;
}
function setZoom(frame,scale){
    frame.classList.toggle('zoomed',scale>1);
    frame.style.setProperty('--zoom-width',`${frame.clientWidth*scale}px`);
    if(scale===1){frame.scrollTop=0;frame.scrollLeft=0;}
}
function applyZoom(q){
    const frame=$('#frame');
    if(!frame)return;
    setZoom(frame,zoom);
    applyTone(frame);
    const source=original?q.slide_image||q.original_image:zoom>1?q.zoom_image:q.image;
    frame.querySelector('img').alt=original?'Teaching original':'Quiz source image';
    loadImage(frame,source);
    $('#zoom-label').textContent=`${Math.round(zoom*100)}%`;
    if($('#original'))$('#original').textContent=original?'Show quiz image':'Show teaching original';
}
function enablePan(frame,isZoomed){
    let drag=null;
    frame.onpointerdown=event=>{
        if(!isZoomed())return;
        drag={x:event.clientX,y:event.clientY,left:frame.scrollLeft,top:frame.scrollTop};
        frame.setPointerCapture(event.pointerId);
    };
    frame.onpointermove=event=>{
        if(!drag)return;
        frame.scrollLeft=drag.left-event.clientX+drag.x;
        frame.scrollTop=drag.top-event.clientY+drag.y;
    };
    frame.onpointerup=frame.onpointercancel=()=>{drag=null;};
}
function wireImage(q,reveal){
    bind('zoom-in',()=>{zoom=Math.min(4,zoom+.5);applyZoom(q);});
    bind('zoom-out',()=>{zoom=Math.max(1,zoom-.5);applyZoom(q);});
    bind('fit',()=>{zoom=1;applyZoom(q);});
    bind('image-tone',()=>{
        const idx=IMAGE_TONES.findIndex(([id])=>id===imageTone);
        const [nextId,nextLabel]=IMAGE_TONES[(idx+1)%IMAGE_TONES.length];
        imageTone=nextId;
        applyTone($('#frame'));
        const btn=$('#image-tone');
        if(btn)btn.textContent=nextLabel;
    });
    if(reveal)bind('original',()=>{original=!original;applyZoom(q);});
    bind('fullscreen',()=>{
        const dialog=document.createElement('dialog');
        const showOriginal=reveal&&original;
        dialog.className='full-image-viewer';
        dialog.setAttribute('aria-labelledby','full-img-title');
        dialog.setAttribute('closedby','any');
        dialog.innerHTML=`<div class="row spread"><h1 id="full-img-title" class="no-margin">Full image</h1><button id="close-dialog" autofocus>Close</button></div><div class="row full-image-tools"><button id="full-out" aria-label="Zoom full image out">−</button><button id="full-in" aria-label="Zoom full image in">+</button><button id="full-fit">Fit image</button><span class="fine" id="full-scale">100%</span></div>${imagePanel('full-frame','full-image',showOriginal?'Teaching original':'Quiz source image')}`;
        document.body.append(dialog);
        dialog.showModal();
        let scale=1;
        const frame=dialog.querySelector('#full-frame');
        applyTone(frame);
        const apply=()=>{setZoom(frame,scale);dialog.querySelector('#full-scale').textContent=`${Math.round(scale*100)}%`;};
        dialog.querySelector('#close-dialog').onclick=()=>dialog.close();
        dialog.querySelector('#full-in').onclick=()=>{scale=Math.min(4,scale+.5);apply();};
        dialog.querySelector('#full-out').onclick=()=>{scale=Math.max(1,scale-.5);apply();};
        dialog.querySelector('#full-fit').onclick=()=>{scale=1;apply();};
        enablePan(frame,()=>scale>1);
        dialog.onclose=()=>dialog.remove();
        loadImage(frame,showOriginal?q.slide_image||q.original_image:q.zoom_image);
    });
    if(!$('#frame'))return;
    enablePan($('#frame'),()=>zoom>1);
    applyZoom(q);
}
function openImageLightbox(src, title, source=''){
    const dialog=document.createElement('dialog');
    dialog.className='full-image-viewer';
    dialog.setAttribute('aria-labelledby','full-img-title');
    dialog.setAttribute('closedby','any');
    dialog.innerHTML=`<div class="row spread"><h1 id="full-img-title" class="no-margin">${esc(title||'Full image')}</h1><button id="close-dialog" autofocus>Close</button></div><div class="row full-image-tools"><button id="full-out" aria-label="Zoom full image out">−</button><button id="full-in" aria-label="Zoom full image in">+</button><button id="full-fit">Fit image</button><span class="fine" id="full-scale">100%</span>${source?`<span class="fine">· ${esc(source)}</span>`:''}</div>${imagePanel('full-frame','full-image',title||'Full image')}`;
    document.body.append(dialog);
    dialog.showModal();
    let scale=1;
    const frame=dialog.querySelector('#full-frame');
    applyTone(frame);
    const apply=()=>{setZoom(frame,scale);dialog.querySelector('#full-scale').textContent=`${Math.round(scale*100)}%`;};
    dialog.querySelector('#close-dialog').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
    dialog.querySelector('#full-in').onclick=()=>{scale=Math.min(4,scale+.5);apply();};
    dialog.querySelector('#full-out').onclick=()=>{scale=Math.max(1,scale-.5);apply();};
    dialog.querySelector('#full-fit').onclick=()=>{scale=1;apply();};
    enablePan(frame,()=>scale>1);
    dialog.onclose=()=>dialog.remove();
    loadImage(frame,src);
}
root.addEventListener('click',e=>{
    const trigger=e.target.closest('a.choice-image-trigger');
    if(!trigger||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    openImageLightbox(trigger.dataset.lightboxSrc||trigger.href,trigger.dataset.lightboxTitle||'Teaching visual',trigger.dataset.lightboxSource||'');
});
function choiceImageFigure({image:figure,slide_image,caption,source,source_url,license,license_url,adaptation}){
    const image=slide_image||figure;
    const creditLink=(label,url)=>/^https:\/\//i.test(url||'')
        ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`
        : esc(label);
    const credit=[creditLink(source,source_url),license&&creditLink(license,license_url),adaptation&&esc(adaptation)]
        .filter(Boolean).join(' · ');
    return `<figure class="choice-image"><a href="${esc(image)}" class="choice-image-trigger" data-lightbox-src="${esc(image)}" data-lightbox-title="${esc(caption)}" data-lightbox-source="${esc(source)}" title="Click to zoom"><img src="${esc(image)}" alt="${esc(caption)}" loading="lazy" onerror="this.closest('figure').hidden=true"></a><figcaption>${esc(caption)}<span class="fine"> · ${credit}</span></figcaption></figure>`;
}
function choiceImages(q,k){
 const pics=q.choice_images?.[k];
 if(!pics?.length)return '';
 return `<div class="choice-images">${pics.map(choiceImageFigure).join('')}</div>`;
}
function aboutImages(q){
 const pics=q.about_images;
 if(!pics?.length)return '';
 return `<div class="choice-images">${pics.map(choiceImageFigure).join('')}</div>`;
}
function distractorCompareMarkup(q,it){
 if(!q.image||q.visual_kind==='table')return '';
 const optionsWithImages=it.order
    .map((k,pos)=>({k,pos,pics:q.choice_images?.[k]||[]}))
    .filter(entry=>entry.pics.length>0);
 if(!optionsWithImages.length)return '';
 const hasDistractorImage=optionsWithImages.some(entry=>entry.k!==q.correct_index);
 const compareOpenLabel=hasDistractorImage?'Compare distractor side-by-side':'Compare with teaching visual';
 const compareCloseLabel=hasDistractorImage?'Hide side-by-side comparison':'Hide teaching comparison';
 const preferred=optionsWithImages.find(entry=>entry.k===it.draft&&entry.k!==q.correct_index)||optionsWithImages[0];
 const firstPic=preferred.pics[0];
 return `<div class="mt">
    <button id="toggle-compare" class="pill-btn" aria-expanded="false" data-open-label="${esc(compareOpenLabel)}" data-close-label="${esc(compareCloseLabel)}">${esc(compareOpenLabel)}</button>
    <div id="compare-panel" class="compare-panel" hidden>
        <div class="row spread">
            <strong>Side-by-side visual comparison</strong>
            ${optionsWithImages.length>1?`<label class="fine">Compare with: <select id="compare-select">${optionsWithImages.map(entry=>`<option value="${entry.k}" ${entry.k===preferred.k?'selected':''}>${q.case_id?'ABCDE'[entry.pos]:entry.pos+1}. ${esc(q.options[entry.k])}</option>`).join('')}</select></label>`:''}
        </div>
        <div class="compare-grid">
            <figure class="compare-pane">
                <img src="${esc(q.image)}" alt="Current question image" fetchpriority="low" loading="lazy">
                <figcaption><strong>Question image</strong> · ${esc(q.options[q.correct_index])}</figcaption>
            </figure>
            <figure class="compare-pane" id="compare-target">
                <img src="${esc(firstPic.slide_image||firstPic.image)}" alt="${esc(firstPic.caption||q.options[preferred.k])}" fetchpriority="low" loading="lazy">
                <figcaption><strong>${esc(q.options[preferred.k])}</strong>${firstPic.caption?` · ${esc(firstPic.caption)}`:''}</figcaption>
            </figure>
        </div>
    </div>
 </div>`;
}
function choiceFeedback(q,it){
 return it.order.map((k,position)=>{
  const correct=k===q.correct_index;
  const status=correct?'Correct':'Incorrect';
  return `<div class="rationale"><p class="rationale-status ${correct?'correct-text':'wrong-text'}">${status}${k===it.draft?' · Your choice':''}</p><strong>${q.case_id||q.source_review?.fixed_order?'ABCDEF'[position]:position+1}. ${esc(q.options[k])}</strong>${q.choice_rationales?.[k]?`<p>${esc(q.choice_rationales[k])}</p>`:''}${choiceImages(q,k)}</div>`;
 }).join('');
}
function explainHtml(t){const parts=String(t||'').split(/\n{2,}|\s(?=Step \d+\.\s)/).filter(Boolean);return parts.map(x=>`<p>${esc(x)}</p>`).join('');}
function citationMarkup(citations){
 const lines=citations.map(citation=>{
    if(typeof citation==='string')return esc(citation);
    const document=esc(citation.document);
    return citation.page==null?document:`${document}, p. ${esc(citation.page)}`;
 });
 return `<p class="citation mt">${lines.join('<br>')}</p>`;
}
function feedback(q,it){const clues=distinctClues(q),result=!it.locked?'Unanswered':it.overridden?'Corrected with Keanne Button':it.correct?'Correct':'Not quite',keanneCtrl=it.locked&&!it.correct?'<button id="keanne" class="keanne-btn" title="Count this locked answer as correct without changing your selected option or adding an attempt.">Keanne Button</button>':'';return `<section class="feedback" id="feedback"><div class="row spread feedback-head"><p class="result ${it.overridden?'override-text':it.locked&&!it.correct?'wrong-text':''}">${result}</p>${keanneCtrl}</div>${explainHtml(q.explanation)}${q.condition_overview?`<h3>About ${esc(q.condition_name)}</h3><p class="condition-overview">${esc(q.condition_overview)}</p>${aboutImages(q)}`:aboutImages(q)}${clues.length?`<h3>What to notice</h3><ul>${clues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>`:''}${visualFeedback(q)}${distractorCompareMarkup(q,it)}<h3>${q.choice_rationales?.length?'Every option explained':'Answer choices'}</h3>${choiceFeedback(q,it)}${q.related_lectures?.length?`<p class="fine">Related lectures · ${esc(q.related_lectures.join(', '))}</p>`: ''}${citationMarkup(q.citations)}${q.visual_kind==='table'||q.visual_kind==='text'?'':`<details><summary>Image provenance</summary><p class="citation">${esc(q.original_filename)}<br>${esc(q.source_id)}<br>${esc(q.source_origin==='lecture'?'Lecture':'Third party')} · ${esc(q.collection)}</p></details>`}</section>`;}
const mobileLayout=window.matchMedia('(max-width:850px)');
function positionQuestion(){const heading=$('#question-heading');if(!heading)return;if(mobileLayout.matches)document.querySelector('.quiz-layout').prepend(heading);else document.querySelector('.question').prepend(heading);}
mobileLayout.addEventListener('change',positionQuestion);
function openFlagDialog(q) {
    const dialog=document.createElement('dialog');
    dialog.className='case-flag-dialog';
    dialog.setAttribute('aria-labelledby','flag-dialog-title');
    dialog.setAttribute('closedby','any');
    dialog.innerHTML=`<form>
        <h1 id="flag-dialog-title">Flag image</h1>
        <label for="flag-note">What needs attention in this image?</label>
        <textarea id="flag-note" name="note" required rows="4" autofocus></textarea>
        <div class="row"><button type="button" id="cancel-flag">Cancel</button><button class="primary">Save flag</button></div>
    </form>`;
    const form=dialog.querySelector('form');
    const note=form.elements.note;
    note.value=p.flags[q.question_id]?.note||'';
    form.onsubmit=event=>{
        event.preventDefault();
        if(!note.value.trim()){
            note.setCustomValidity('Enter an issue with the image.');
            note.reportValidity();
            return;
        }
        p.flags[q.question_id]={question_id:q.question_id,source_id:q.source_id,variant_id:q.variant_id,status:'open',note:note.value.trim(),date:new Date().toISOString()};
        save();
        dialog.close();
        const flagBtn=$('#flag');
        if(flagBtn)flagBtn.textContent='Image flagged';
        toast('Image flagged for review.');
    };
    note.oninput=()=>note.setCustomValidity('');
    dialog.querySelector('#cancel-flag').onclick=()=>dialog.close();
    dialog.addEventListener('close',()=>dialog.remove());
    document.body.append(dialog);
    dialog.showModal();
}

function toggleChoiceStrike(it, choiceIndex){
    it.struck??=[];
    const idx=it.struck.indexOf(choiceIndex);
    if(idx>=0)it.struck.splice(idx,1);
    else it.struck.push(choiceIndex);
    save();
    document.querySelectorAll('[data-choice]').forEach(btn=>{
        const k=Number(btn.dataset.choice);
        btn.classList.toggle('struck',it.struck.includes(k));
    });
}

function quiz(){screen='quiz';const s=p.session;if(!s?.items.length)return home();const it=s.items[s.index],q=byId[it.id];if(!q)return home();it.struck??=[];see(p,q,it);save();setPageTitle(`Q${s.index+1}/${s.items.length}`);const caseQuestion=Boolean(q.case_id),tableQuestion=q.visual_kind==='table',textQuestion=q.visual_kind==='text';
 const reveal=canReveal(s,it);
 const scenario=caseQuestion?q.scenario:q.case_context;
 const section=combinedMode?(caseQuestion?cases.find(c=>c.case_id===q.case_id)?.title:sectionLabels[q.studySection]):(caseMode&&s.case_id==='all'?cases.find(c=>c.case_id===q.case_id)?.title:'');
 const answered=Boolean(it.locked||s.complete);const isMarked=Boolean(p.questions[q.question_id]?.marked);const isRetiredQueued=retireIds().includes(q.question_id);const retireCount=retireIds().length;const actionRow=[answered?`<button id="mark" class="pill-btn" aria-pressed="${isMarked}">${isMarked?'★ Marked':'☆ Mark for review'}</button><button id="retire" class="pill-btn" aria-pressed="${isRetiredQueued}">${isRetiredQueued?'🗑 Marked to retire':'🗑 Mark to retire'}</button><button id="retire-copy" class="pill-btn" ${retireCount?'':'hidden'}>Copy retire list (${retireCount})</button>`:'',tableQuestion||textQuestion?'':`<button id="flag" class="pill-btn">${p.flags[q.question_id]?.status==='open'?'Image flagged':'Flag image'}</button>`].filter(Boolean).join('');
 const lettered=caseQuestion||q.source_review?.fixed_order;
 const keyRange=lettered?`A–${'ABCDEF'[it.order.length-1]}`:`1–${it.order.length}`;
 root.innerHTML=`<div class="quiz-meta"><span>${s.complete?'Session review':caseMode?`Clinical Cases · ${s.mode==='learn'?'Learn':'Exam'}`:s.mode==='learn'?'Learn mode':'Exam mode'} · ${section?esc(section)+' · ':''}${esc(q.source_collection||q.collection)}</span><span>${s.index+1} / ${s.items.length} ${s.endless?'· Endless':''}</span><progress max="${s.items.length}" value="${s.index+1}"></progress><button id="finish" class="pill-btn">${s.complete?'Back to results':caseMode&&s.case_id!=='all'?'Finish case':'Finish session'}</button></div><section class="quiz-layout${textQuestion?' text-only':''}">${tableQuestion?tableMarkup(q.context_table,reveal):textQuestion?'':imageMarkup(q,reveal)}<div class="card question"><div class="question-heading" id="question-heading"><p class="eyebrow">${esc(q.category)} · ${caseQuestion?(textQuestion?'Clinical Case':'Clinical Case · Visual'):textQuestion?(CONFIG.id==='pharmacology'?'Pharmacology':'Concept question'):'Visual practical'}</p>${scenario?`<div class="case-scenario">${formatRichText(scenario)}</div>`:''}<h1 class="quiz-stem">${(caseQuestion?q.lead_in:q.stem).includes('\n')?formatRichText(caseQuestion?q.lead_in:q.stem):esc(caseQuestion?q.lead_in:q.stem)}</h1></div><div class="choices">${it.order.map((k,pos)=>`<button class="choice ${it.draft===k?'selected':''} ${it.struck.includes(k)?'struck':''} ${reveal&&k===q.correct_index?'correct':''} ${reveal&&it.draft===k&&!it.correct?'wrong':''} ${reveal&&it.draft===k&&it.overridden?'overridden':''}" data-choice="${k}" aria-pressed="${it.draft===k}" ${it.locked||s.complete?'disabled':''}><span class="letter">${lettered?'ABCDEF'[pos]:pos+1}</span><span class="choice-text">${esc(q.options[k])}</span></button>`).join('')}</div><div class="controls"><button id="back" ${s.index===0?'disabled':''} aria-keyshortcuts="ArrowLeft">← Back</button><button id="submit" class="primary" ${it.draft===null||it.locked||s.complete?'disabled':''}>${it.locked?'Answer locked':'Submit answer'}</button><button id="next" aria-keyshortcuts="ArrowRight">${s.index===s.items.length-1&&!s.endless?'Finish':'Next'} →</button></div>${actionRow?`<div class="row mt">${actionRow}</div>`:''}<p class="fine">${keyRange} choose · Right-click or Shift+${keyRange} strike out · Enter submit/next · ←/→ navigate${answered?' · M mark · R retire':''}${tableQuestion||textQuestion?'':' · F flag · Z zoom'}${reveal&&!tableQuestion&&!textQuestion?' · O original':''}<br>You can skip and return without losing a draft.</p>${!reveal&&it.locked?`<p class="notice">Answer saved. Feedback appears after ${caseMode&&s.case_id!=='all'?'the case':combinedMode?'the session':'the exam'}.</p>`:''}${reveal?feedback(q,it):''}</div></section>`;
 document.querySelectorAll('[data-choice]').forEach(el=>{
    el.onclick=()=>{
        if(it.locked||s.complete)return;
        it.draft=Number(el.dataset.choice);
        save();
        document.querySelectorAll('[data-choice]').forEach(btn=>{
            const active=Number(btn.dataset.choice)===it.draft;
            btn.classList.toggle('selected',active);
            btn.setAttribute('aria-pressed',String(active));
        });
        const submitBtn=$('#submit');
        if(submitBtn)submitBtn.disabled=false;
    };
    el.oncontextmenu=event=>{
        if(it.locked||s.complete)return;
        event.preventDefault();
        toggleChoiceStrike(it,Number(el.dataset.choice));
    };
 });
 const restoreScroll=y=>{window.scrollTo({top:y,left:0,behavior:'instant'});requestAnimationFrame(()=>window.scrollTo({top:y,left:0,behavior:'instant'}));};
 bind('submit',()=>{if(answer(p,q,it)){const y=window.scrollY;save();quiz();restoreScroll(y);}});bind('back',()=>move(-1));bind('next',()=>move(1));bind('finish',async ()=>{if(s.complete)results();else if(await confirmDialog(caseMode&&s.case_id!=='all'?'Finish this case?':'Finish this session?','Unanswered questions will be reported separately.','Finish'))finish();});
 bind('mark',()=>{
    const st=p.questions[q.question_id]??={times_seen:0,times_answered:0,correct_count:0,incorrect_count:0,last_result:null,marked:false};
    st.marked=!st.marked;
    save();
    const btn=$('#mark');
    if(btn){
        btn.textContent=st.marked?'★ Marked':'☆ Mark for review';
        btn.setAttribute('aria-pressed',String(st.marked));
    }
 });
 bind('retire',()=>{
    const ids=retireIds(),i=ids.indexOf(q.question_id);
    if(i>=0)ids.splice(i,1);else ids.push(q.question_id);
    saveRetireIds(ids);
    const on=ids.includes(q.question_id),btn=$('#retire'),cp=$('#retire-copy');
    if(btn){btn.textContent=on?'🗑 Marked to retire':'🗑 Mark to retire';btn.setAttribute('aria-pressed',String(on));}
    if(cp){cp.hidden=!ids.length;cp.textContent=`Copy retire list (${ids.length})`;}
 });
 bind('retire-copy',copyRetireList);
 bind('flag',()=>openFlagDialog(q));
 bind('keanne',()=>{if(override(p,q,it)){const y=window.scrollY;if(s.complete&&Number.isInteger(s.result_index))p.exams[s.result_index]={...p.exams[s.result_index],...totals(s)};save();quiz();restoreScroll(y);}});
 bind('toggle-compare',()=>{
    const panel=$('#compare-panel');
    const btn=$('#toggle-compare');
    if(!panel||!btn)return;
    const open=panel.hidden;
    panel.hidden=!open;
    btn.setAttribute('aria-expanded',String(open));
    btn.textContent=open?(btn.dataset.closeLabel||'Hide side-by-side comparison'):(btn.dataset.openLabel||'Compare distractor side-by-side');
 });
 const compareSelect=$('#compare-select');
 if(compareSelect){
    compareSelect.onchange=()=>{
        const k=Number(compareSelect.value);
        const pic=q.choice_images?.[k]?.[0];
        const target=$('#compare-target');
        if(!pic||!target)return;
        target.querySelector('img').src=pic.slide_image||pic.image;
        target.querySelector('img').alt=pic.caption||q.options[k];
        target.querySelector('figcaption').innerHTML=`<strong>${esc(q.options[k])}</strong>${pic.caption?` · ${esc(pic.caption)}`:''}`;
    };
 }
 positionQuestion();
 if(!tableQuestion&&!textQuestion)wireImage(q,reveal);
 const nextItem=s.items[s.index+1];
 const nextQ=nextItem?byId[nextItem.id]:null;
 if(nextQ?.image&&nextQ.visual_kind!=='table'&&nextQ.visual_kind!=='text'){const pre=new Image();pre.src=nextQ.image;}
}
function move(delta){
    const s=p.session;
    const next=s.index+delta;
    if(next<0)return;
    if(next>=s.items.length){
        if(!s.endless||s.complete)return s.complete?results():finish();
        if(combinedMode){
            const wanted=new Set(s.pool);
            const pool=selectCombinedQuestions(allBank,allCases,q=>wanted.has(q.question_id));
            const pools=STUDY_SECTIONS.map(section=>pool.filter(q=>q.studySection===section.id));
            s.items.push(...combinedSession(pools,s.mode,'all').items);
        }else{
            const prior=byId[s.items.at(-1).id].source_group_id;
            s.items.push(...ordered(bank.filter(q=>s.pool.includes(q.question_id)),Math.random,prior).map(q=>item(q)));
        }
    }
    s.index=next;
    resetZoom();
    save();
    window.scrollTo({top:0,left:0,behavior:'instant'});
    quiz();
    window.scrollTo({top:0,left:0,behavior:'instant'});
}
function finish(){const s=p.session;if(!s.complete){s.complete=true;s.result_index=p.exams.length;p.exams.push({date:new Date().toISOString(),mode:s.mode,...(caseMode?{case_id:s.case_id}:{}),...totals(s)});save();}results();}
function scoreBreakdown(s,keyFor){const out={};s.items.filter(it=>byId[it.id]).forEach(it=>{const q=byId[it.id],key=keyFor(q);let b=out[key]??={correct:0,answered:0};if(it.locked){b.answered++;if(it.correct)b.correct++;}});return out;}
function results(){screen='results';setPageTitle('Results');const s=p.session,validItems=s.items.filter(it=>byId[it.id]),t=totals(s),categories=scoreBreakdown(s,q=>q.category),concepts=scoreBreakdown(s,q=>q.tested_concept),
skills=studySkillStats(validItems.map(it=>({...it,study_skill:byId[it.id].study_skill})),it=>({
    correct:Number(it.locked&&!!it.correct),answered:Number(it.locked),
})),focus=s.items.map((it,i)=>({it,i,q:byId[it.id]})).filter(({it,q})=>q&&(it.locked&&!it.correct||p.questions[q.question_id]?.marked));
const caseTitle=s.case_id==='all'?'All clinical cases':allCases.find(c=>c.case_id===s.case_id)?.title;
const answeredCount=t.total-t.unanswered;
root.innerHTML=`<section class="summary"><p class="eyebrow">${caseMode&&s.case_id!=='all'?'Case complete':'Session complete'}</p><h1>${caseMode?esc(caseTitle):'A closer look,<br>a stronger memory.'}</h1><p class="muted">${answeredCount?Math.round((t.correct/answeredCount)*100):0}% of answered questions correct (${t.correct}/${answeredCount}). Unanswered questions are not scored.</p><div class="stats"><div class="card stat"><strong>${t.correct}</strong><span>Correct</span></div><div class="card stat"><strong>${t.incorrect}</strong><span>Incorrect</span></div><div class="card stat"><strong>${t.unanswered}</strong><span>Unanswered</span></div></div><div class="card"><h2>${caseMode&&s.case_id!=='all'?'Review your case':'Review your session'}</h2>${skillReport(skills)}<h3>Performance by content category</h3><p class="fine">${Object.entries(categories).map(([k,v])=>`${esc(k)}: ${v.correct}/${v.answered} correct`).join(' · ')}</p><details><summary>Performance by tested concept · ${Object.keys(concepts).length} concepts</summary>${Object.entries(concepts).map(([k,v])=>`<p class="fine">${esc(k)} · ${v.correct}/${v.answered} correct</p>`).join('')}</details><div class="row mt">${caseMode?'':`<button id="retry" ${!t.incorrect?'disabled':''}>${combinedMode?'Retry missed questions and cases':'Retry missed questions'}</button>`}<button id="again" class="primary">${caseMode?'All cases':'New practice'}</button>${retireIds().length?`<button id="retire-copy-results" class="pill-btn">Copy retire list (${retireIds().length})</button><button id="retire-clear-results" class="pill-btn">Clear retire list</button>`:''}</div><h3 class="mt">Missed and marked questions</h3>${focus.length?focus.map(({it,i,q})=>`<p class="row spread"><span>${i+1}. ${esc(q.tested_concept)}${p.questions[q.question_id]?.marked?' ★':''}</span><button data-review="${i}" class="pill-btn">${it.overridden?'Corrected':it.correct?'Marked':'Incorrect'} · Review</button></p>`).join(''):'<p class="fine">No missed or marked questions in this session.</p>'}<details class="mt" ${caseMode?'open':''}><summary>Review every question</summary>${s.items.map((it,i)=>byId[it.id]?`<p class="row spread"><span>${i+1}. ${esc(byId[it.id].tested_concept)}${p.questions[it.id]?.marked?' ★':''}</span><button data-review="${i}" class="pill-btn">${!it.locked?'Unanswered':it.overridden?'Corrected':it.correct?'Correct':'Incorrect'} · Review</button></p>`:'').join('')}</details></div></section>`;
 document.querySelectorAll('[data-review]').forEach(el=>el.onclick=()=>{s.index=Number(el.dataset.review);resetZoom();quiz();});bind('again',home);bind('retire-copy-results',copyRetireList);bind('retire-clear-results',async ()=>{if(await confirmDialog('Clear retire list?','Remove all questions from your local retire list?','Clear list')){saveRetireIds([]);results();toast('Retire list cleared.');}});bind('retry',()=>{
    const missed=s.items.filter(i=>i.locked&&!i.correct&&byId[i.id]).map(i=>byId[i.id]);
    const ids=new Set(missed.map(q=>q.question_id));
    if(combinedMode){
        const pool=selectCombinedQuestions(allBank,allCases,q=>ids.has(q.question_id));
        const pools=STUDY_SECTIONS.map(section=>pool.filter(q=>q.studySection===section.id));
        p.session=combinedSession(pools,'learn','all');
    }else{
        p.session=session(bank.filter(q=>ids.has(q.question_id)),'learn','all');
    }
    save();resetZoom();quiz();
 });}
function sessionHistory(){
    const recent=p.exams.filter(entry=>entry&&Number.isInteger(entry.correct)&&Number.isInteger(entry.incorrect)
        &&Number.isInteger(entry.unanswered)&&entry.correct>=0&&entry.incorrect>=0&&entry.unanswered>=0)
        .slice().sort((a,b)=>(Date.parse(b.date)||0)-(Date.parse(a.date)||0));
    if(!recent.length)return '<h3>Session history</h3><p class="fine">Your completed sessions will appear here.</p>';
    const view=([offset,count])=>recent.slice(offset,offset+count).map(entry=>{
        const answered=entry.correct+entry.incorrect;
        const score=answered?100*entry.correct/answered:null;
        const date=new Date(entry.date);
        const when=Number.isNaN(date.getTime())?'Date unavailable':date.toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
        const title=entry.case_id==='all'?'All clinical cases':cases.find(c=>c.case_id===entry.case_id)?.title||(entry.mode==='exam'?'Exam':'Learn');
        return `<li class="history-row"><div><strong>${esc(title)}</strong><br><span class="fine">${esc(when)}</span></div>
            <div>${entry.correct} of ${answered} correct · ${entry.unanswered} skipped</div>
            <div>${score===null?'Unscored':`<meter min="0" max="100" value="${score}" aria-label="Session accuracy"></meter> ${Math.round(score)}%`}</div></li>`;
    }).join('');
    return `<section class="mt"><h3>Session history</h3><ol class="history-list">${view([0,10])}</ol>
        ${recent.length>10?`<details><summary>Earlier sessions (${recent.length-10})</summary><ol class="history-list">${view([10,recent.length-10])}</ol></details>`:''}</section>`;
}
function progress(){screen='progress';setPageTitle('Your progress');const scopedIds=new Set(bank.map(q=>q.question_id));const stats=Object.entries(p.questions).filter(([qid])=>scopedIds.has(qid)).map(([,s])=>s),n=stats.reduce((a,s)=>a+s.times_answered,0),c=stats.reduce((a,s)=>a+s.correct_count,0),scopeLabel=EXAM_SCOPES.find(s=>s.id===examScope)?.label||'All';root.innerHTML=`<section class="summary"><p class="eyebrow">Your local record · ${esc(scopeLabel)}</p><h1>Keep your progress.</h1><p class="muted">${n} answered attempts in ${esc(scopeLabel)} · ${n?Math.round(100*c/n):0}% correct. Export includes all Quiz 1, Quiz 2 &amp; Post Quiz history; browser data does not sync across devices.</p><div class="card"><div class="row"><button id="export">Export progress</button>${localStorage.getItem(LEGACY_KEY)?'<button id="legacy-export">Export previous combined progress</button>':''}<label class="file-label">Import progress<input id="import" type="file" accept=".json,application/json"></label><button id="reset">Reset progress</button></div><p class="fine mt">Export before changing browsers, moving to a hosted URL, or clearing browser storage. Import replaces this browser’s progress only after confirmation.</p>${skillReport(studySkillStats(bank,q=>{
    const row=p.questions[q.question_id];
    return row?{correct:row.correct_count,answered:row.times_answered}:null;
}))}${lectureReport()}${retireQueueMarkup()}${sessionHistory()}<h3 class="mt">Concept practice</h3>${Object.entries(p.concepts).map(([k,v])=>`<p class="fine">${esc(k)} · ${v.correct} correct / ${v.correct+v.incorrect} answered</p>`).join('')||'<p class="fine">Your first session will appear here.</p>'}</div></section>`;
 document.querySelectorAll('[data-drill-lecture]').forEach(btn=>btn.onclick=async ()=>{
    const lectureId=btn.dataset.drillLecture;
    const pool=bank.filter(q=>q.collection===lectureId);
    if(!pool.length)return;
    if(p.session&&!p.session.complete&&!(await confirmDialog('Start a new session?','Your scored progress is kept, but the unfinished session will be replaced.','Start session')))return;
    if(combinedMode){
        const combined=selectCombinedQuestions(bank,cases,q=>q.collection===lectureId);
        const pools=STUDY_SECTIONS.map(section=>combined.filter(q=>q.studySection===section.id));
        p.session=combinedSession(pools,'learn','10',Math.random,{progress:withGlobalSeen(p)});
    }else{
        p.session=session(pool,'learn','10',Math.random,{progress:withGlobalSeen(p)});
    }
    save();resetZoom();quiz();window.scrollTo(0,0);
 });
 bind('retire-copy-panel',copyRetireList);bind('retire-clear-panel',async ()=>{if(await confirmDialog('Clear retire list?','Remove all questions from your local retire list?','Clear list')){saveRetireIds([]);progress();toast('Retire list cleared.');}});document.querySelectorAll('[data-unretire]').forEach(btn=>btn.onclick=()=>{saveRetireIds(retireIds().filter(id=>id!==btn.dataset.unretire));progress();});bind('legacy-export',()=>{try{download('endocrine-previous-combined-progress.json',JSON.parse(localStorage.getItem(LEGACY_KEY)));}catch{toast('Previous progress could not be read.');}});bind('export',()=>download(CONFIG.exportName,p));bind('reset',async ()=>{if(await confirmDialog('Reset local progress?','Reset all local progress, sessions, flags, and review decisions? Source images and questions will not change.','Reset progress')){storageLocked=false;p=empty();if(CONFIG.id==='pathology')p.supplementaryProgressImported=true;save();progress();}});$('#import').onchange=async e=>{try{let f=e.target.files[0];if(!f)return;if(f.size>5e6)throw Error('File is too large.');let incoming=validateImport(JSON.parse(await f.text()),allBank,caseMode?allCases:[],progressArchive);if(await confirmDialog('Import progress file?','Replace this browser’s progress with this export?','Import progress')){storageLocked=false;p=incoming;reconcileFlags(p,remediation);save();progress();toast('Progress imported.');}}catch(e){toast(e.message);}finally{e.target.value='';}};
}

const reviewPageSize=48;
const reviewActions=[['approve','approve transformation','A'],['retain','retain','R'],['crop','crop','C'],['exclude','exclude','E'],['needs_review','needs review','N']];

function applyReviewDecision(sourceId,action){
    const answerEl=document.getElementById('answer-'+sourceId);
    const noteEl=document.getElementById('note-'+sourceId);
    const statusEl=document.getElementById('decision-'+sourceId);
    p.decisions[sourceId]={
        action,
        proposed_answer:answerEl?answerEl.value.trim():'',
        note:noteEl?noteEl.value:'',
        date:new Date().toISOString()
    };
    save();
    if(statusEl)statusEl.textContent='Saved · '+action;
    toast(`Saved · ${action}`);
}

async function review(page=0){
 screen='review';
 setPageTitle('Source review');
 root.innerHTML='<p class="notice">Loading source review…</p>';
 const loading=root.firstElementChild;
 try{await getManifest();}
 catch{
    if(screen!=='review'||root.firstElementChild!==loading)return;
    root.innerHTML='<p class="notice warning">Source review could not load.</p><button id="retry-sources">Retry</button>';
    bind('retry-sources',()=>review(page));
    return;
 }
 if(screen!=='review'||root.firstElementChild!==loading)return;

 const flags=Object.values(p.flags).filter(f=>!movedQuestionIds.has(f.question_id));
 const openFlagSourceIds=new Set(flags.filter(f=>f.status==='open').map(f=>f.source_id));
 const sourceQuestions=new Map(bank.map(q=>[q.source_id,q]));

 const filteredSources=manifest.sources.filter(s=>{
    const linkedQ=sourceQuestions.get(s.source_id);
    if(!lectureSuppliedMode&&!kathrynMode&&examScope!=='all'&&!matchesExamScope(linkedQ||s,examScope))return false;
    if(reviewFilter==='flagged')return openFlagSourceIds.has(s.source_id);
    if(reviewFilter==='unusable')return s.status!=='USABLE';
    if(reviewFilter==='undecided')return !p.decisions[s.source_id];
    return true;
 });

 const count=filteredSources.length;
 const maxPage=Math.max(0,Math.ceil(count/reviewPageSize)-1);
 page=Math.min(Math.max(0,page),maxPage);
 triageIndex=Math.min(Math.max(0,triageIndex),Math.max(0,count-1));

 const visibleSources=triageMode
    ?(count?[filteredSources[triageIndex]]:[])
    :filteredSources.slice(page*reviewPageSize,(page+1)*reviewPageSize);

 const start=page*reviewPageSize;
 const sourceNav=triageMode
    ?(count?`<div class="row mt" aria-label="Triage navigation">
        <button id="triage-prev" ${triageIndex===0?'disabled':''}>← Previous</button>
        <span class="fine" role="status">Card ${triageIndex+1} of ${count}</span>
        <button id="triage-next" ${triageIndex>=count-1?'disabled':''}>Next →</button>
      </div>`:'')
    :(count<=reviewPageSize?'':`<div class="row mt" aria-label="Source pages"><button id="source-prev" ${page?'':'disabled'}>Previous sources</button><span class="fine" role="status">${count?start+1:0}–${Math.min(start+reviewPageSize,count)} of ${count}</span><button id="source-next" ${start+reviewPageSize<count?'':'disabled'}>Next sources</button></div>`);

 const referenceCount=manifest.sources.filter(s=>s.status!=='USABLE').length;
 const openFlagCount=flags.filter(f=>f.status==='open').length;
 const undecidedCount=manifest.sources.filter(s=>!p.decisions[s.source_id]).length;

 const filterOptions=[
    ['all',`All (${manifest.sources.length})`],
    ['flagged',`Open flags (${openFlagCount})`],
    ['unusable',`Reference / non-USABLE (${referenceCount})`],
    ['undecided',`No decision yet (${undecidedCount})`]
 ];

 root.innerHTML=`<p class="eyebrow">Reviewer workspace · Answers visible</p><h1>Sources, not shortcuts.</h1><p class="muted">${manifest.sources.length} source files inventoried. ${new Set(bank.map(q=>q.source_group_id)).size} distinct visual source groups support scored tasks. ${referenceCount} ${referenceCount===1?'remains a teaching reference or alternate annotated view':'remain teaching references or alternate annotated views'}.</p>
 <div class="row">
    <button id="export-flags">Export flags & decisions</button>
    <button id="open-flags">${openFlagCount} open image ${openFlagCount===1?'flag':'flags'}</button>
    <button id="toggle-triage" class="pill-btn" aria-pressed="${triageMode}">${triageMode?'Exit single-card triage (T)':'Single-card triage mode (T)'}</button>
 </div>
 ${triageMode?'<p class="fine mt">Triage shortcuts (when not typing in a field): <strong>A</strong> approve · <strong>R</strong> retain · <strong>C</strong> crop · <strong>E</strong> exclude · <strong>N</strong> needs review (auto-advances) · <strong>←/→</strong> step</p>':''}
 <div class="filter-pills" role="group" aria-label="Filter review sources">
    ${filterOptions.map(([id,label])=>`<button data-review-filter="${id}" aria-pressed="${reviewFilter===id}">${label}</button>`).join('')}
 </div>
 <div class="card mt"><h3>Learner image flags</h3>${flags.length?flags.map(f=>`<div class="rationale"><p>${esc(byId[f.question_id]?.tested_concept||retired.find(q=>q.question_id===f.question_id)?.tested_concept||f.question_id)} · ${esc(f.status)}${retired.some(q=>q.question_id===f.question_id)?' · Reference only':''}</p><p>${esc(f.note)}</p><button data-flag="${esc(f.question_id)}">${f.status==='open'?'Mark resolved':'Reopen flag'}</button></div>`).join(''):'<p class="fine">No image flags yet. Use Flag image during a quiz to record a problem.</p>'}</div>
 ${sourceNav}
 ${count?`<div class="grid ${triageMode?'triage-grid':''} mt">${visibleSources.map(s=>{const citation=s.source_citation||{},q=sourceQuestions.get(s.source_id),decision=p.decisions[s.source_id],variant=q?s.variants?.find(v=>v.variant_id===q.variant_id):null,proposed=decision?.proposed_answer||q?.options?.[q.correct_index]||s.tested_concept||'';return `<article class="card review-item" data-active-source="${esc(s.source_id)}"><span class="tag">${esc(s.status)}</span><h3 class="mt">${esc(s.tested_concept)}</h3><img class="review-img" src="${esc(s.display_asset||s.original_asset)}" alt="Teaching source for review" loading="lazy" decoding="async"><p>${esc(s.study_status_note||s.review_reason)}</p><p class="fine"><strong>Ground truth</strong><br>${esc(q?.ground_truth_confidence||'Not scored')} confidence · ${esc(q?.ground_truth_basis||s.ground_truth_basis||'No basis recorded')}</p><p class="fine"><strong>Accepted synonyms</strong><br>${q?.accepted_synonyms?.length?q.accepted_synonyms.map(esc).join(', '):'None recorded'}</p><p class="fine"><strong>Source group and transform</strong><br>${esc(s.source_group_id)} · ${esc(variant?.transform?.type||s.transform?.type||'No scored transform')} · ${esc(variant?.transform?.reason||s.transform?.reason||'')}</p><details><summary>Source and full image</summary><a href="${esc(s.original_asset||s.display_asset)}" target="_blank" rel="noopener">Open review image at full size</a><p>${esc(s.relative_path)}<br>${esc(citation.document||'Source not recorded')}${citation.page==null?' (page not verified)':`, p. ${citation.page}`}</p><p>${esc(s.source_id)}</p></details><label for="answer-${esc(s.source_id)}">Proposed correct answer</label><input id="answer-${esc(s.source_id)}" value="${esc(proposed)}"><label for="note-${esc(s.source_id)}" class="mt">Review note or correction rationale</label><textarea id="note-${esc(s.source_id)}">${esc(decision?.note||'')}</textarea><div class="pill-actions mt">${reviewActions.map(([a,label,shortcut])=>`<button data-decision="${esc(s.source_id)}" data-action="${a}">${label}${triageMode?` (${shortcut})`:''}</button>`).join('')}</div><p class="fine" id="decision-${esc(s.source_id)}">${esc(decision?.action||'No local decision')}</p></article>`;}).join('')}</div>`:'<p class="muted mt">No sources match the active filter.</p>'}
 <p class="notice mt">Review decisions are saved locally and exportable. They do not silently alter the scored bank. Approved corrections need a rebuilt and validated bank before activation.</p>`;

 bind('source-prev',()=>{review(page-1);window.scrollTo(0,0);});
 bind('source-next',()=>{review(page+1);window.scrollTo(0,0);});
 bind('triage-prev',()=>{if(triageIndex>0){triageIndex--;review(page);window.scrollTo(0,0);}});
 bind('triage-next',()=>{if(triageIndex<count-1){triageIndex++;review(page);window.scrollTo(0,0);}});
 bind('toggle-triage',()=>{triageMode=!triageMode;triageIndex=page*reviewPageSize;review(page);});
 document.querySelectorAll('[data-review-filter]').forEach(btn=>btn.onclick=()=>{
    reviewFilter=btn.dataset.reviewFilter;
    triageIndex=0;
    review(0);
 });
 bind('export-flags',()=>download('endocrine-image-review.json',{schema_version:1,bank_version:bankVersion,flags:p.flags,decisions:p.decisions}));
 bind('open-flags',()=>document.querySelector('.card.mt').scrollIntoView());
 document.querySelectorAll('[data-flag]').forEach(el=>el.onclick=()=>{const f=p.flags[el.dataset.flag];f.status=f.status==='open'?'resolved':'open';f.date=new Date().toISOString();save();review(page);});
 document.querySelectorAll('[data-decision]').forEach(el=>el.onclick=()=>{
    applyReviewDecision(el.dataset.decision,el.dataset.action);
    if(triageMode&&triageIndex<count-1){triageIndex++;review(page);window.scrollTo(0,0);}
 });
}

const shiftDigits={'!':1,'@':2,'#':3,'$':4,'%':5,'^':6};

document.addEventListener('keydown', event => {
    const { key, target } = event;
    if (event.altKey || event.ctrlKey || event.metaKey ||
        target.isContentEditable || target.closest?.('input, textarea, select') || $('dialog[open]')) return;

    if (screen === 'review') {
        if (event.shiftKey) return;
        const lower = key.toLowerCase();
        if (lower === 't') {
            event.preventDefault();
            $('#toggle-triage')?.click();
            return;
        }
        if (triageMode) {
            if (key === 'ArrowLeft') { event.preventDefault(); $('#triage-prev')?.click(); return; }
            if (key === 'ArrowRight') { event.preventDefault(); $('#triage-next')?.click(); return; }
            const matched = reviewActions.find(([,, shortcut]) => shortcut.toLowerCase() === lower);
            const activeCard = document.querySelector('[data-active-source]');
            if (matched && activeCard) {
                event.preventDefault();
                applyReviewDecision(activeCard.dataset.activeSource, matched[0]);
                const nextBtn = $('#triage-next');
                if (nextBtn && !nextBtn.disabled) nextBtn.click();
                return;
            }
        }
        return;
    }

    if (screen !== 'quiz') return;

    const activeSession = p.session;
    const activeItem = activeSession?.items[activeSession.index];
    const activeQuestion = activeItem ? byId[activeItem.id] : null;
    const lettered = Boolean(activeQuestion?.case_id || activeQuestion?.source_review?.fixed_order);
    const requestedLetter = /^[a-f]$/i.test(key) ? key.toLowerCase().charCodeAt(0) - 97 : -1;
    const letterPos = requestedLetter < (activeItem?.order.length || 0) ? requestedLetter : -1;

    if (event.shiftKey && (/^[1-6]$/.test(key) || Object.hasOwn(shiftDigits, key) || (lettered && letterPos >= 0))) {
        if (!activeItem || activeItem.locked || activeSession.complete) return;
        event.preventDefault();
        const pos = /^[1-6]$/.test(key) ? Number(key) - 1 : Object.hasOwn(shiftDigits, key) ? shiftDigits[key] - 1 : letterPos;
        if (pos >= 0 && pos < activeItem.order.length) toggleChoiceStrike(activeItem, activeItem.order[pos]);
        return;
    }

    if (event.shiftKey) return;

    if (key === 'ArrowLeft' || key === 'ArrowRight') {
        event.preventDefault();
        $(key === 'ArrowLeft' ? '#back' : '#next')?.click();
        return;
    }

    if (/^[1-6]$/.test(key)) {
        document.querySelectorAll('[data-choice]')[Number(key) - 1]?.click();
    } else if (lettered && letterPos >= 0) {
        document.querySelectorAll('[data-choice]')[letterPos]?.click();
    } else if (key === 'Enter') {
        if (target.closest?.('a, summary, button:not([data-choice])')) return;
        event.preventDefault();
        const submit = $('#submit');
        if (submit && !submit.disabled) submit.click();
        else $('#next')?.click();
    } else if (key.toLowerCase() === 'z') {
        (zoom > 1 ? $('#fit') : $('#zoom-in'))?.click();
    } else if (key.toLowerCase() === 'm') {
        $('#mark')?.click();
    } else if (key.toLowerCase() === 'r') {
        $('#retire')?.click();
    } else if (key.toLowerCase() === 'f') {
        $('#flag')?.click();
    } else if (key.toLowerCase() === 'o') {
        $('#original')?.click();
    }
});
const DATA_VERSION='dev';

async function fetchData(section,name){
    const response=await fetch(`${section.dataRoot}/${name}.json?v=${DATA_VERSION}`);
    if(!response.ok)throw Error(`${section.label||CONFIG.title}: ${name.replaceAll('-',' ')} could not load.`);
    return response.json();
}

function getManifest(){
    if(manifest)return Promise.resolve(manifest);
    if(!manifestRequest){
        const sections=combinedMode||lectureSuppliedMode?STUDY_SECTIONS:[CONFIG];
        manifestRequest=Promise.all(sections.map(section=>fetchData(section,'source-manifest'))).then(manifests=>{
            const sources=new Map();
            for(const {sources: entries} of manifests){
                for(const source of entries){
                    const previous=sources.get(source.source_id);
                    const variants=new Map([...(previous?.variants||[]),...(source.variants||[])]
                        .map(variant=>[variant.variant_id,variant]));
                    sources.set(source.source_id,{...previous,...source,variants:[...variants.values()]});
                }
            }
            const usedSources=new Set(allBank.map(q=>q.source_id).filter(Boolean));
            const visibleSources=[...sources.values()].filter(source=>{
                if(combinedMode||usedSources.has(source.source_id))return true;
                if(lectureSuppliedMode)return false;
                if(kathrynMode)return true;
                return !movedSourceIds.has(source.source_id)&&!lectureSuppliedGroup({collection:source.lecture_id});
            });
            manifest={sources:visibleSources.map(source=>lectureSuppliedMode
                ?{...source,lecture_id:lectureSuppliedGroup({collection:source.lecture_id})||source.lecture_id}
                :source)};
            return manifest;
        }).finally(()=>{manifestRequest=undefined;});
    }
    return manifestRequest;
}

function getCoverage(){
    coverageRequest??=fetchData(CONFIG,'coverage').then(data=>{
        if(lectureSuppliedMode){
            for(const id of ['E13','E36','EX']){
                data.lectures[id]={status:'Existing lecture question set',basis:'Available in Lecture Supplied and Combined Practice.'};
            }
        }
        coverage=data;
    })
        .catch(error=>{coverageRequest=undefined;throw error;});
    return coverageRequest;
}

let storedBanks;
function getStoredBanks(){
    return storedBanks??=Promise.all(STUDY_SECTIONS.map(async section=>[section,await fetchData(section,'question-bank')]));
}

async function loadSharedBank(){
    const sections=await getStoredBanks();
    const questions=[];
    for(const [section,bank] of sections){
        for(const question of bank.questions){
            if(lectureSuppliedMode){
                const group=lectureSuppliedGroup(question,section.id);
                if(group)questions.push({...question,source_collection:question.collection,collection:group});
            }else{
                questions.push({...question,studySection:studySectionForQuestion(question,section.id)});
            }
        }
    }
    return {
        questions,
        cases:sections.flatMap(([,bank])=>bank.cases||[]),
        retired_questions:sections.flatMap(([,bank])=>bank.retired_questions||[]),
        bank_version:DATA_VERSION,
    };
}

async function getSectionCounts(){
    const sections=await getStoredBanks();
    return studySectionCounts(Object.fromEntries(sections.map(([section,bank])=>[section.id,bank.questions])));
}

function combinedSettings(saved){
    const ids=STUDY_SECTIONS.map(section=>section.id);
    const previous=Array.isArray(saved?.sections)?saved.sections:null;
    const selected=previous?.map(id=>id==='supplementary'?'pathology':id);
    if(selected&&!saved.lectureSuppliedReady&&ids.every(id=>id===LECTURE_SUPPLIED.id||selected.includes(id))) {
        selected.push(LECTURE_SUPPLIED.id);
    }
    return {
        sections:selected?ids.filter(id=>selected.includes(id)):ids,
        lectureSuppliedReady:true,
        origin:sourceTypes.some(([value])=>value===saved?.origin)?saved.origin:
            previous?.length===1&&previous[0]==='supplementary'?'third_party':'all',
        visual:['all','pictures','text'].includes(saved?.visual)?saved.visual:'all',
        difficulty:['all','easy','medium','hard'].includes(saved?.difficulty)?saved.difficulty:'all',
        category:Array.isArray(saved?.category)?(saved.category.filter(c=>CONTENT_CATEGORIES.includes(c)).length===CONTENT_CATEGORIES.length?'all':saved.category.filter(c=>CONTENT_CATEGORIES.includes(c))):'all',
        skill:Object.hasOwn(STUDY_SKILLS,saved?.skill)?saved.skill:'all',
        mode:saved?.mode==='exam'?'exam':'learn',
        length:combinedLengths.includes(saved?.length)?saved.length:'10',
        filters:normalizeFilterList(saved?.filters??saved?.filter),
        sectionFilters:Object.fromEntries(Object.entries(saved?.sectionFilters&&typeof saved.sectionFilters==='object'?saved.sectionFilters:{}).filter(([id,list])=>ids.includes(id)&&Array.isArray(list)).map(([id,list])=>[id,normalizeFilterList(list)])),
        collection:Array.isArray(saved?.collection)?[...new Set(saved.collection.filter(id=>allBank.some(q=>q.collection===id)))]:'all',
        resurface:saved?.resurface!==false,
        focusOnly:Boolean(saved?.focusOnly),
    };
}

try{
 const [b,rem]=await Promise.all([
    combinedMode||lectureSuppliedMode?loadSharedBank():fetchData(CONFIG,'question-bank'),
    caseMode||combinedMode||lectureSuppliedMode?null:fetchData(CONFIG,'flag-remediation').catch(()=>null),
 ]);
 document.title=CONFIG.title;document.querySelector('.brand-sub').textContent=CONFIG.brand;document.querySelector('.brand').href=withExamParam(CONFIG.homeUrl,examScope);const footerTitle=document.querySelector('#footer-title');if(footerTitle)footerTitle.textContent=CONFIG.footer;remediation=rem;allCases=b.cases||[];retired=b.retired_questions||[];pruneRetiredQueue();bankVersion=DATA_VERSION==='dev'?b.bank_version:DATA_VERSION;
 const moved=combinedMode||lectureSuppliedMode||kathrynMode?[]:b.questions.filter(q=>studySectionForQuestion(q,CONFIG.id)!==CONFIG.id);
 movedQuestionIds=new Set(moved.map(q=>q.question_id));
 movedSourceIds=new Set(moved.map(q=>q.source_id).filter(Boolean));
 allBank=b.questions.filter(q=>!movedQuestionIds.has(q.question_id));
 // Accept historical answers and old exports while dropping moved items from saved subject sessions.
 progressArchive=[...retired,...moved.map(q=>({question_id:q.question_id,option_count:q.options.length,case_id:q.case_id}))];
 byId=Object.fromEntries(allBank.map(q=>[q.question_id,q]));
 allCases=allCases.filter(c=>Array.isArray(c.question_ids)&&c.question_ids.length&&c.question_ids.every(id=>byId[id]));
 if(combinedMode)settings=combinedSettings();else if(caseMode)settings={...defaultSettings(),mode:'exam'};
 try{const saved=JSON.parse(localStorage.getItem(PREF_KEY)||'null');if(saved?.schema_version===1)settings=combinedMode?combinedSettings(saved):normalizeSettings(saved,allBank);}catch{toast('Saved menu preferences could not be loaded.');}
 if(thirdPartyLink)settings={...settings,origin:'third_party',collection:'all',category:'all',filter:'all',skill:'all'};
 try{
    const raw=localStorage.getItem(KEY);
    const oldSupplementary=CONFIG.id==='pathology'?localStorage.getItem(SUPPLEMENTARY_KEY):null;
    if(raw){
        p=validateImport(JSON.parse(raw),allBank,caseMode?allCases:[],progressArchive);
    }else if(!caseMode&&!combinedMode&&!lectureSuppliedMode){
        const previous=localStorage.getItem(LEGACY_KEY);
        const legacyBank=oldSupplementary?b.questions.filter(q=>q.source_origin==='lecture'):b.questions;
        if(previous)p=splitLegacyProgress(JSON.parse(previous),legacyBank,(await getManifest()).sources);
    }
    if(oldSupplementary&&!p.supplementaryProgressImported){
        try{
            p=mergeSupplementaryProgress(p,JSON.parse(oldSupplementary),
                allBank.filter(q=>q.source_origin==='third_party'),(await getManifest()).sources.filter(s=>s.source_origin==='third_party'));
        }catch{toast('Earlier 3rd Party progress could not be loaded.');}
    }
    reconcileFlags(p,remediation);save();
 }catch{storageLocked=true;toast('Saved data could not be loaded. Export or reset it before saving new progress.');}
 applyExamScope(examScope,{reRender:false,updateUrl:false});
 getStoredBanks().then(sections=>{
    allStoredQuestions=Object.fromEntries(sections.map(([section,bank])=>[section.id,bank.questions]));
    const caseVisuals=new Map();
    for(const [,secBank] of sections){
        for(const q of secBank.questions||[]){
            if(!q.case_id)continue;
            const entry=caseVisuals.get(q.case_id)||{hasPictures:false,allText:true};
            if(q.visual_kind!=='text'){entry.hasPictures=true;entry.allText=false;}
            caseVisuals.set(q.case_id,entry);
        }
    }
    allCaseVisualById=caseVisuals;
    allCountsPayload=studySectionCounts(allStoredQuestions);
    refreshNavCounts();
 }).catch(()=>{
    fetch(`./data/section-counts.json?v=${DATA_VERSION}`).then(response=>{
        if(!response.ok)throw Error('Section counts could not load.');
        return response.json();
    }).then(counts=>{
        allCountsPayload=counts;
        renderNavCounts();
    }).catch(()=>{});
 });
bind('home',()=>{home();window.scrollTo(0,0);});bind('review',()=>{review();window.scrollTo(0,0);});bind('progress',()=>{progress();window.scrollTo(0,0);});bind('theme-toggle',toggleTheme);home();}catch(e){root.innerHTML=`<div class="notice warning"><h2>The quiz could not load</h2><p>${esc(e.message)}</p><p>Use Start Quiz.command or serve this folder locally. Do not open index.html directly with a file URL.</p></div>`;}
