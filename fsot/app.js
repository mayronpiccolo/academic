'use strict';
const TOPICS=['Civics & U.S. history','World history & geography','Economics','Math & statistics','English usage & comprehension','Logical reasoning'];
const KEY='field-notes-fsot-v1', DAY=86400000;
const main=document.querySelector('main');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const qs=[...BANK,...EXTRA,...WEEK_BANK].map(([topic,skill,prompt,options,correct,why],id)=>({id,topic,skill,prompt,options,correct,why,weekOnly:id>=BANK.length+EXTRA.length}));
const empty=()=>({v:1,attempts:[],days:[],baseline:null,active:null,lessons:{},weeks:[],plan:null,reviewed:{},studyLog:{},selectedTopic:null,passport:{},passportMigrated:false});
let blocked=false,state=empty(),current=null,clock=null,result=null;
try{let raw=localStorage.getItem(KEY);if(raw){let saved=JSON.parse(raw);if(saved.v===1&&Array.isArray(saved.attempts)&&Array.isArray(saved.days))state={...empty(),...saved};}localStorage.setItem(KEY,JSON.stringify(state));}catch{blocked=true;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{blocked=true;}}
const localDay=(d=new Date())=>[d.getFullYear(),('0'+(d.getMonth()+1)).slice(-2),('0'+d.getDate()).slice(-2)].join('-');
function monday(d=new Date()){let x=new Date(d);x.setDate(x.getDate()-(x.getDay()+6)%7);return x;}
function weekDays(d=new Date()){let m=monday(d);return Array.from({length:7},(_,i)=>{let x=new Date(m);x.setDate(x.getDate()+i);return localDay(x);});}
function streak(d=new Date()){let weeks=0,x=monday(d);const done=k=>k<=localDay(d)&&state.days.includes(k);if(weekDays(x).filter(done).length<3)x.setDate(x.getDate()-7);while(weekDays(x).filter(done).length>=3){weeks++;x.setDate(x.getDate()-7);}return weeks;}
function stat(topic){const latest=new Map();state.attempts.filter(a=>qs[a.id]?.topic===topic).forEach(a=>{latest.delete(a.id);latest.set(a.id,a);});const a=[...latest.values()].slice(-12);return {n:a.length,k:a.filter(x=>x.ok).length};}
function priority(t){let s=stat(t);return s.n?(s.k+1)/(s.n+2):.55;}
function timedReady(){let a=state.attempts.filter(a=>a.mode!=='diagnostic').slice(-16);return a.length>=12&&new Set(a.map(x=>x.id)).size>=10&&a.filter(x=>x.ok).length/a.length>=.75;}
function choose(mode,topic,n,lesson){
  if(mode==='diagnostic'){const samples=[[0,4,8],[0,2,4],[0,2,4],[0,4,7],[0,4,5],[0,1,2]];return TOPICS.flatMap((t,i)=>{let items=qs.filter(q=>q.topic===t);return samples[i].map(j=>items[j].id);});}
  const seen=new Map(),miss=new Map();
  for(let a of state.attempts){seen.set(a.id,a);let q=qs[a.id];if(q)miss.set(q.topic+'|'+q.skill,a);}
  const due=q=>{let a=miss.get(q.topic+'|'+q.skill);return a&&!a.ok&&Date.now()-a.at>=2*DAY?1:0;};
  const available=(lesson!==undefined?lessonPool(LESSONS[lesson]):qs.filter(q=>!q.weekOnly&&(!topic||q.topic===topic))).sort((a,b)=>{
    const ar=seen.get(a.id), br=seen.get(b.id);
    return Number(!!ar)-Number(!!br)||due(b)-due(a)||(ar&&br?ar.at-br.at:0)||a.id-b.id;
  });
  if(topic)return available.slice(0,n).map(q=>q.id);
  const topics=[...TOPICS].sort((a,b)=>priority(a)-priority(b));
  const out=[],pick=(t,f)=>{let q=available.find(q=>q.topic===t&&!out.includes(q.id)&&(!f||f(q)));if(q)out.push(q.id);};
  // One fresh item in every topic, then favor weak topics and skills ready for review.
  topics.forEach(t=>pick(t));
  for(let q of available.filter(q=>due(q)&&!seen.has(q.id))){if(out.length>=Math.min(n,9))break;if(!out.includes(q.id))out.push(q.id);}
  for(const t of topics.slice(0,2))for(let i=0;i<2&&out.length<n;i++)pick(t,q=>!seen.has(q.id));
  while(out.length<n&&out.length<available.length){const before=out.length;for(let t of topics){if(out.length<n)pick(t,q=>!seen.has(q.id));}if(out.length===before){for(let t of topics){if(out.length<n)pick(t);}if(out.length===before)break;}}
  return out.slice(0,n);
}
const nav=(route)=>{if(location.hash==='#'+route)render();else location.hash=route;};
function mount(html){main.innerHTML=html;main.focus({preventScroll:true});window.scrollTo(0,0);}
function heading(title,eyebrow,body=''){return '<p class="eyebrow">'+eyebrow+'</p><h1>'+title+'</h1>'+ (body?'<p class="lede">'+body+'</p>':'');}
function btn(name,cls=''){return '<button class="'+cls+'" type="button">'+name+'</button>';}
function action(id,name,cls=''){return '<button id="'+id+'" class="'+cls+'" type="button">'+name+'</button>';}
function on(id,fn){const e=document.getElementById(id);if(e)e.addEventListener('click',fn);}
function menuButton(href,name,cls=''){return '<a href="#'+href+'" class="button '+cls+'">'+name+'</a>';}
function dayBlock(){const keys=weekDays(),n=keys.filter(k=>state.days.includes(k)).length,w=streak();
 return '<article class="card"><p class="eyebrow">Weekly streak</p><div class="metric">'+w+' '+(w===1?'week':'weeks')+'</div><p class="meta">'+n+' of 3 study days this week. Any three days count.</p><div class="daygrid">'+keys.map((k,i)=>'<span class="day '+(state.days.includes(k)?'done':'')+'">'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]+(state.days.includes(k)?' ✓':'')+'</span>').join('')+'</div></article>';}
function resumeBlock(){return state.active?'<div class="card"><h2>Unfinished '+(state.active.mode==='diagnostic'?'diagnostic':'practice set')+'</h2><p class="meta">'+(state.active.exam?Object.keys(state.active.draft).length:state.active.answers.length)+' of '+state.active.ids.length+' answered.</p>'+action('resume','Resume session')+' '+action('discard','Discard unfinished session','secondary')+'</div>':'';}
function wireResume(){on('resume',()=>{current=state.active;nav('session');});on('discard',()=>{if(confirm('Discard this unfinished session? Completed study history will stay.')){state.active=null;save();render();}});}
function sourceNote(){return blocked?'<p role="alert" class="feedback wrong">Browser storage is unavailable. Progress will not survive a reload. Export a backup on the Progress tab before closing.</p>':'';}
function home(){let weakest=[...TOPICS].sort((a,b)=>priority(a)-priority(b))[0];mount(sourceNote()+'<section class="hero">'+heading('Your FSOT study desk','FIELD NOTES / STUDY DESK','Build confidence in the areas that need it most. Start untimed, then add the clock when you’re ready.')+'<div class="actions">'+(state.active?menuButton('practice','Resume or choose a set'):state.baseline?menuButton('study','Start today’s lesson'):menuButton('study','Choose today’s lesson')+action('diag','Take the diagnostic','secondary'))+menuButton('progress','See progress','secondary')+'</div></section>'+resumeBlock()+'<section class="grid"><article class="card"><p class="eyebrow">Today’s focus</p><h2>'+ (state.baseline?esc(weakest):'Find your starting point')+'</h2><p class="meta">'+(state.baseline?'The mixed set gives extra room to weaker areas while keeping the whole test in view.':'18 questions, three per topic. Plan about 15–25 minutes. Feedback appears at the end.')+'</p></article>'+dayBlock()+passportCard()+'</section>');on('diag',()=>start('diagnostic','',18,0));wireResume();}
function practice(){
  mount(sourceNote()+heading('Coached practice','IMMEDIATE FEEDBACK','Check each answer to see a short explanation right away. For uninterrupted, exam-style practice, use Exam mode.')+resumeBlock()+
  '<section class="grid two"><article class="card"><h2>Recommended mixed set</h2><p class="meta">Choose 12 questions for a shorter session or 24 for a longer block. Extra practice in weaker areas and fresh versions of skills due for review when available.</p>'+action('mix','Start 12 coached questions')+' '+action('mix-long','Start 24 coached questions','secondary')+'</article>'+
  '<article class="card"><h2>Topic drill</h2><p class="meta">Up to eight questions on one area.</p><div class="formline"><label for="topic">Topic</label><select id="topic">'+TOPICS.map(t=>'<option>'+esc(t)+'</option>').join('')+'</select></div>'+action('drill','Start topic drill')+'</article>'+
  '<article class="card"><h2>Timed mini-test</h2><p class="meta">'+(timedReady()?'Your recent accuracy is steady enough to try timing.':'Start untimed. Timing is suggested after at least 12 practice answers (10 distinct questions) at 75% accuracy across the latest 16 or fewer. You can still try it whenever you want.')+'</p><div class="formline"><label for="mins">Minutes for 12 questions</label><select id="mins"><option>12</option><option>15</option><option>20</option></select></div>'+action('timed','Start timed set','secondary')+'</article>'+
  '<article class="card"><h2>Baseline & official practice</h2><p class="meta">The 18-question diagnostic is a starting snapshot, not an official score or a pass prediction.</p><div class="actions">'+action('diag','Start diagnostic','secondary')+'<a href="https://careers.state.gov/fso-practice-test-main-instructions/" target="_blank" rel="noopener noreferrer">Official full-length practice ↗</a></div></article></section>');
  wireResume();on('mix',()=>start('mixed','',12,0));on('mix-long',()=>start('mixed','',24,0));on('drill',()=>start('drill',document.getElementById('topic').value,8,0));on('timed',()=>start('timed','',12,+document.getElementById('mins').value));on('diag',()=>start('diagnostic','',18,0));
}
function start(mode,topic,n,min,lesson,topicId){
  if(state.active&&!confirm('Replace your unfinished session? Completed study history will stay.'))return;
  if(lesson!==undefined)state.lessons[localDay()]=lesson;current={mode,topicId,ids:choose(mode,topic,n,lesson),answers:[],deadline:min?Date.now()+min*60000:0,show:false};
  state.active=current;result=null;save();nav('session');
}
const letters='ABCD';
function questionReview(q,a){return '<div class="feedback '+(a.ok?'':'wrong')+'"><strong>'+(a.ok?'Correct':a.pick===null?'Unanswered':'Not quite')+'. Answer: '+letters[q.correct]+'. '+esc(q.options[q.correct])+'</strong><ul>'+q.why.map((e,i)=>'<li><b>'+letters[i]+(i===a.pick?' (your choice)':'')+':</b> '+esc(e)+'</li>').join('')+'</ul></div>';}
function session(){
  if(!current)current=state.active;
  if(!current){nav('practice');return;}
  if(current.exam){showExam();return;}
  if(current.mode==='weekly'&&current.waiting){weeklyIntermission();return;}
  if(current.deadline&&Date.now()>=current.deadline){current.mode==='weekly'?weeklyStep(true):finish(true);return;}
  const i=current.answers.length-(current.show?1:0), q=qs[current.ids[i]];
  if(!q){finish();return;}
  const isTest=['diagnostic','timed','weekly'].includes(current.mode), last=current.answers[i], title={diagnostic:'Untimed diagnostic',mixed:'Mixed practice',drill:'Topic drill',timed:'Timed practice',lesson:'Lesson practice',weekly:'Weekly test / '+AREAS[current.section]}[current.mode];
  mount('<section class="session"><div class="sessionhead"><p class="eyebrow">'+title+'</p><p id="timer" class="badge" aria-label="Time remaining">'+(isTest&&current.deadline?'Timer':'Untimed')+'</p></div><progress value="'+(i+1)+'" max="'+current.ids.length+'" aria-label="Question progress"></progress><p class="meta">Question '+(i+1)+' of '+current.ids.length+' · '+esc(q.topic)+'</p><div class="card"><form id="answer"><fieldset '+(current.show?'disabled':'')+'><legend class="prompt">'+esc(q.prompt)+'</legend>'+q.options.map((s,j)=>'<label class="choice"><input type="radio" name="pick" value="'+j+'" '+(last?.pick===j?'checked':'')+'><span><b>'+letters[j]+'.</b> '+esc(s)+'</span></label>').join('')+'</fieldset>'+
    (current.show?questionReview(q,last)+(!q.weekOnly?'<p><a href="#challenge-'+q.id+'">Share this as a quiz ↗</a></p>':''):'')+'<div class="actions">'+(current.show?action('next',i+1===current.ids.length?'See results':'Next question'):'<button type="submit" id="submit" disabled>'+(isTest?'Save answer':'Check answer')+'</button>'+action('skip','Not sure','secondary'))+'</div></form></div><div class="actions">'+menuButton('home',current.deadline?'Leave session (clock keeps running)':'Save and exit','secondary')+'</div></section>');
  const f=document.getElementById('answer');
  f.addEventListener('change',()=>{document.getElementById('submit').disabled=false;});
  f.addEventListener('submit',e=>{e.preventDefault();const p=new FormData(f).get('pick');if(p!==null&&!current.show)answer(q,Number(p),isTest);});
  on('skip',()=>answer(q,null,isTest));on('next',()=>{current.show=false;save();if(current.answers.length>=current.ids.length)finish();else render();});
  if(current.deadline){const tick=()=>{const left=Math.ceil((current.deadline-Date.now())/1000);if(left<=0){current.mode==='weekly'?weeklyStep(true):finish(true);return;}document.getElementById('timer').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');};clock=setInterval(tick,350);tick();}
}
function answer(q,pick,isTest){
  if(current.deadline&&Date.now()>=current.deadline){current.mode==='weekly'?weeklyStep(true):finish(true);return;}
  current.answers.push({id:q.id,pick,ok:pick===q.correct,at:Date.now(),mode:current.mode});
  current.show=!isTest;save();if(current.mode==='weekly'){weeklyStep();return;}if(isTest&&current.answers.length>=current.ids.length)finish();else render();
}
function finish(timedOut=false){
  clearInterval(clock);const run=current;if(!run)return;
  if(timedOut)while(run.answers.length<run.ids.length){run.answers.push({id:run.ids[run.answers.length],pick:null,ok:false,at:Date.now(),mode:run.mode,expired:true});}
  const attempted=run.answers.filter(a=>!a.expired&&(!run.exam||a.pick!==null));
  if(attempted.length||run.exam){state.attempts.push(...run.answers);if(attempted.length>=5){let key=localDay();if(!state.days.includes(key))state.days.push(key);}if(run.mode==='diagnostic'&&!state.baseline)state.baseline=run.answers;}
  result={...run,timedOut,date:localDay(),at:Date.now(),week:weeklyKey()};if(run.mode==='weekly')state.weeks.push(result);if(run.topicId&&attempted.length>=5){const log=studyRecord(run.topicId);state.studyLog[run.topicId]={...log,practiceOn:localDay(),practiceSets:(log.practiceSets||0)+1};}result.xp=0;result.animateStamp=true;
  if(run.topicId&&attempted.filter(a=>a.pick!==null).length>=5)result.xp+=rewardStamp('practice',run.topicId);
  if(completedRehearsal(result))result.xp+=rewardStamp('rehearsal',result.week);
  state.active=null;current=null;save();nav('results');
}
function results(){
  if(!result){nav('progress');return;}
  const animateStamp=!!result.animateStamp;result.animateStamp=false;
  let rows=TOPICS.map(t=>{let a=result.answers.filter(a=>qs[a.id].topic===t);return a.length?'<li><span>'+esc(t)+'</span><b>'+a.filter(x=>x.ok).length+' / '+a.length+'</b></li>':'';}).join('');
  mount('<section class="session">'+heading(result.answers.filter(a=>a.ok).length+' / '+result.ids.length+' correct'+(result.mode==='sectional'?' · '+Math.round(result.answers.filter(a=>a.ok).length/result.ids.length*100)+'%':''),'SESSION COMPLETE',result.timedOut?'Time’s up. Unanswered items are counted as incorrect for this set.':'Review any item below, then come back to practice the skills that need it.')+rewardNotice(result.xp, result.mode==='weekly'?'Weekly rehearsal bonus earned.':'First related practice bonus earned.',animateStamp)+(result.mode==='weekly'?weeklyReport(result):'<div class="card"><h2>Results by topic</h2><ul class="results">'+rows+'</ul></div>')+'<div class="review"><h2>Review answers</h2>'+result.answers.map((a,i)=>{let q=qs[a.id];return '<details><summary>'+(i+1)+'. '+esc(q.skill)+' · '+(a.ok?'Correct':a.pick===null?'Unanswered':'Incorrect')+'</summary><p class="prompt">'+esc(q.prompt)+'</p>'+questionReview(q,a)+'</details>';}).join('')+'</div><div class="actions">'+menuButton('practice','Back to practice')+menuButton('progress','See progress','secondary')+'</div></section>');
}
function progressView(){
 let cards=TOPICS.map(t=>{let s=stat(t), b=state.baseline?.filter(a=>qs[a.id]?.topic===t);return '<article class="card"><h2>'+esc(t)+'</h2><div class="metric">'+(s.n?Math.round(s.k/s.n*100)+'%':'—')+'</div><p class="meta">'+(s.n?s.k+' of '+s.n+' recent distinct questions correct':'No completed answers yet')+(b?.length?' · Baseline '+b.filter(a=>a.ok).length+'/'+b.length:'')+'</p>'+(s.n?'<progress max="100" value="'+Math.round(s.k/s.n*100)+'" aria-label="'+esc(t)+' accuracy"></progress>':'')+'</article>';}).join('');
 mount(sourceNote()+heading('Your progress','LEARNING RECORD','Accuracy uses the latest answer for up to 12 recently encountered distinct questions per topic. Small samples are a starting point, not a readiness score.')+dayBlock()+passportCard()+studyProgress()+'<p class="meta">A completed set with at least five submitted responses counts as one study day. Weeks start on Monday.</p><section class="grid">'+cards+'</section><section class="card"><h2>Keep a backup</h2><p class="meta">Progress is stored in this browser, not sent to a server. Export it before moving devices or switching from a local preview to the GitHub Pages address.</p><div class="actions">'+action('export','Export progress','secondary')+'<label class="button secondary" for="import">Import backup</label><input id="import" type="file" accept=".json,application/json" aria-label="Import progress backup"></div><p id="msg" role="status" class="meta"></p></section>');
 on('export',()=>{const href=URL.createObjectURL(new Blob([JSON.stringify({...state,active:null},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=href;a.download='field-notes-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(href),1000);});
 document.getElementById('import').addEventListener('change',async e=>{try{
 const file=e.target.files[0];if(!file)return;if(file.size>3000000)throw Error('large');
 const x=JSON.parse(await file.text());const valid=a=>a&&Number.isInteger(a.id)&&!!qs[a.id]&&Number.isFinite(a.at)&&(a.pick===null||[0,1,2,3].includes(a.pick))&&['diagnostic','drill','mixed','timed','weekly','lesson','sectional'].includes(a.mode);
 if(x.v!==1||!Array.isArray(x.attempts)||!x.attempts.every(valid)||!Array.isArray(x.days)||!x.days.every(d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d))||!(x.baseline===null||Array.isArray(x.baseline)&&x.baseline.every(valid)))throw Error('invalid');
 if((state.attempts.length||state.active)&&!confirm('Replace this browser’s saved progress with the backup?'))return;
 const clean=a=>({id:a.id,pick:a.pick,ok:a.pick===qs[a.id].correct,at:a.at,mode:a.mode,expired:a.expired===true});
 const lessons=Object.fromEntries(Object.entries(x.lessons??{}).filter(([d,i])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isInteger(i)&&LESSONS[i]));
 const weeks=Array.isArray(x.weeks)?x.weeks.filter(w=>w?.mode==='weekly'&&typeof w.week==='string'&&typeof w.date==='string'&&Number.isFinite(w.at)&&w.answers?.length===125&&w.answers.every(valid)).map(w=>({mode:'weekly',week:w.week,date:w.date,at:w.at,timedOut:!!w.timedOut,ids:w.answers.map(a=>a.id),answers:w.answers.map(clean)})):[];
 state={v:1,days:[...new Set(x.days)],attempts:x.attempts.map(clean),baseline:x.baseline?.map(clean)??null,active:null,lessons,weeks,passport:cleanPassport(x.passport),passportMigrated:x.passportMigrated===true,studyLog:cleanStudyLog(x.studyLog),selectedTopic:CATALOG.some(t=>t.id===x.selectedTopic)?x.selectedTopic:null,reviewed:Object.fromEntries(CATALOG.filter(t=>x.reviewed?.[t.id]===true).map(t=>[t.id,true])),plan:x.plan&&typeof x.plan==='object'?{exam:validDate(x.plan.exam)&&x.plan.exam>=WINDOW_START&&x.plan.exam<=WINDOW_END?x.plan.exam:'',intensive:validDate(x.plan.intensive)&&x.plan.intensive>=START&&x.plan.intensive<=WINDOW_END?x.plan.intensive:'',done:Object.fromEntries(Object.entries(x.plan.done??{}).filter(([k,v])=>/^[a-z0-9-]+$/.test(k)&&v===true))}:null};current=null;backfillPassport();render();document.getElementById('msg').textContent='Progress imported.';
 }catch{document.getElementById('msg').textContent='This file is not a valid Field Notes backup.';}});
}
function render(){
 clearInterval(clock);clock=null;const route=(location.hash.slice(1)||'home').split('?')[0];
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(route==='practice')practice();else if(route==='plan')plan();else if(route==='topics')topicMap();else if(route==='passport')passport();else if(route==='challenge')challengeView();else if(/^challenge-\d+$/.test(route))challengeView(Number(route.slice(10)));else if(route.startsWith('topic-'))openTopic(route.slice(6));else if(route.startsWith('learn-'))openTopicLesson(route.slice(6));else if(route==='progress')progressView();else if(route==='results')results();else if(route==='session')session();else if(route==='study')study();else if(route==='weekly')weekly();else if(/^lesson-\d+$/.test(route))openLesson(Number(route.slice(7)));else home();
}
window.addEventListener('hashchange',render);backfillPassport();render();
