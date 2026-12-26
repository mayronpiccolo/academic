'use strict';
const AREAS=['Job Knowledge','English Usage & Comprehension','Logical Reasoning'];
const SECTION_COUNTS=[50,45,30], SECTION_MIN=[35,35,45];
const areaOf=t=>TOPICS.indexOf(t)<4?0:TOPICS.indexOf(t)===4?1:2;
const weeklyKey=()=>localDay(monday());
function lessonPool(l){
 const q=qs.filter(q=>q.topic===l.topic&&!q.weekOnly), preferred=l.tags?q.filter(q=>l.tags.test(q.skill)):q;
 return preferred.length>=5?preferred:q;
}
function weeklySchedule(){
 const current=weeklyKey(), complete=state.weeks.findLast(x=>x.week===current), last=state.weeks.at(-1);
 const today=weekDays().filter(d=>state.days.includes(d)).length;
 return {complete,last,today,target:complete?'Complete':today>=2?'Ready for your third study day':'Suggested for your third study day'};
}
function weeklyIds(){
 const prior=new Map();for(const w of state.weeks)for(const a of w.answers)prior.set(a.id,w.at);
 const jitter=new Map(qs.map(q=>[q.id,Math.random()]));
 const rank=(a,b)=>(prior.get(a.id)??0)-(prior.get(b.id)??0)||Number(!a.weekOnly)-Number(!b.weekOnly)||jitter.get(a.id)-jitter.get(b.id);
 const job=TOPICS.slice(0,4).flatMap((t,i)=>qs.filter(q=>q.topic===t).sort(rank).slice(0,[13,12,12,13][i])).sort((a,b)=>jitter.get(a.id)-jitter.get(b.id));
 return [job,...[4,5].map((t,i)=>qs.filter(q=>q.topic===TOPICS[t]).sort(rank).slice(0,SECTION_COUNTS[i+1]))].flat().map(q=>q.id);
}
function weeklyMetrics(w){
 const rates=list=>{const a=list.filter(x=>x.ok).length;return {n:list.length,a,p:list.length?Math.round(a/list.length*100):null};};
 const avg=rates(w.answers);
 const topics=TOPICS.map((t,i)=>({i,label:t,...rates(w.answers.filter(a=>qs[a.id].topic===t))}));
 const skills=new Map();
 for(const a of w.answers){const q=qs[a.id],key=q.topic+'|'+q.skill;const x=skills.get(key)||{topic:q.topic,label:q.skill,n:0,a:0};x.n++;x.a+=Number(a.ok);skills.set(key,x);}
 const weak=[...skills.values()].filter(x=>x.a<x.n).sort((a,b)=>Number(b.n>=2)-Number(a.n>=2)||a.a/a.n-b.a/b.n||b.n-a.n).slice(0,6);
 const sections=AREAS.map((label,i)=>({label,...rates(w.answers.filter(a=>areaOf(qs[a.id].topic)===i))}));
 return {avg,topics,sections,weak};
}
function recommended(){
 const latest=state.weeks.at(-1), doneToday=state.lessons[localDay()];
 if(!latest&&!state.attempts.length)return 0;
 let candidates=LESSONS.map((l,i)=>{
  const ids=new Set(lessonPool(l).map(q=>q.id)), stats=latest?.answers.filter(a=>ids.has(a.id))??[];
  const lastSeen=Object.entries(state.lessons).filter(([,x])=>x===i).map(([d])=>d).sort().at(-1)||'';
  const broad=latest?weeklyMetrics(latest).topics.find(t=>t.label===l.topic)?.p:null;
  return {i,rate:stats.length>=3?stats.filter(x=>x.ok).length/stats.length:(broad===null||broad===undefined)?priority(l.topic):broad/100,lastSeen};
 });
 candidates.sort((a,b)=>a.rate-b.rate||a.lastSeen.localeCompare(b.lastSeen)||a.i-b.i);
 return (candidates.find(l=>l.i!==doneToday)||candidates[0]).i;
}
function study(){
 const due=weeklySchedule(), current=CATALOG.find(t=>t.id===state.selectedTopic), rec=recommendedTopic(), today=todayTopic();
 mount(sourceNote()+'<section class="hero">'+heading('Start with a lesson','TODAY’S STUDY','Pick any exam area and topic. Open the lesson, then mark it studied when you’re done.')+menuButton('topics','Browse the topic map','secondary')+'</section>'+
 '<section class="grid two"><article class="card"><h2>Area → Topic → Lesson</h2><div class="formline"><label for="area">1. Exam area</label><select id="area">'+AREAS.map((x,i)=>'<option value="'+i+'"'+(i===(current?.area??0)?' selected':'')+'>'+esc(x)+'</option>').join('')+'</select></div><div class="formline"><label for="lesson-topic">2. Topic</label><select id="lesson-topic"></select></div><p class="meta" role="status" id="topic-count"></p><div class="actions">'+action('chosen','3. Open topic lesson')+action('area-random','Random topic in this area','secondary')+'</div></article>'+
 '<article class="card"><h2>Let the app choose</h2><p class="meta">Suggested topic: <strong>'+esc(rec.title)+'</strong>.</p><div class="actions">'+action('weak','Needs more study')+action('random','Random area and topic','secondary')+'</div>'+(today?'<p class="meta">Last topic opened today: <a href="#learn-'+today.id+'">'+esc(today.title)+'</a> · '+studyStatus(today.id)+'</p>':'')+'</article></section>'+
 passportCard()+studyProgress()+
 '<article class="card"><p class="eyebrow">Weekly plan</p><h2>Two short study days, then one full test</h2><p class="meta">Days 1 and 2: lesson, video, and practice. Day 3: start with a lesson and plan a separate block for the full test. '+esc(due.target)+'.</p>'+menuButton('weekly','Open weekly test','secondary')+'</article>');
 const area=document.getElementById('area'), select=document.getElementById('lesson-topic');
 const fill=()=>{const i=Number(area.value||0);select.innerHTML=TOPIC_GROUPS.filter(g=>g.area===i).map(g=>'<optgroup label="'+esc(g.name)+'">'+CATALOG.filter(t=>t.group===g.name&&t.area===i).map(t=>'<option value="'+t.id+'"'+(t.id===current?.id?' selected':'')+'>'+esc(t.title+' · '+studyStatus(t.id))+'</option>').join('')+'</optgroup>').join('');document.getElementById('topic-count').textContent=learningSummary(i).map(([label,n])=>n+' '+label.toLowerCase()).join(' · ');};
 const pick=a=>{const pending=a.filter(t=>studyStatus(t.id)!=='Studied'), pool=pending.length?pending:a;if(pool.length)nav('learn-'+pool[Math.floor(Math.random()*pool.length)].id);};
 area.addEventListener('change',fill);fill();
 on('chosen',()=>nav('learn-'+select.value));
 on('area-random',()=>pick(CATALOG.filter(t=>t.area===Number(area.value))));
 on('weak',()=>nav('learn-'+rec.id));on('random',()=>pick(CATALOG));
}
function openLesson(idx){
 const l=LESSONS[idx];if(!l){nav('study');return;}
 const [videoTitle,videoProvider,videoURL,watch]=TOPIC_VIDEOS[l.videoTopic][0];
 mount('<section class="session">'+heading(esc(l.title),esc(AREAS[areaOf(l.topic)]+' / '+l.topic),esc(l.time)+' · Then watch the follow-up video and try the topic practice.')+
 '<article class="card">'+l.blocks.filter(x=>x[0]!=='Answer').map(([h,s])=>'<h2>'+esc(h)+'</h2><p>'+esc(s)+'</p>').join('')+'<details><summary>Check your answer</summary><p>'+esc(l.blocks.find(x=>x[0]==='Answer')[1])+'</p></details></article>'+
 '<article class="card lesson-video"><p class="eyebrow">Follow-up video</p><h2>'+esc(videoTitle)+'</h2><p>'+esc(watch)+'</p><a class="button secondary" target="_blank" rel="noopener noreferrer" href="'+esc(videoURL)+'">Watch at '+esc(videoProvider)+' ↗</a></article>'+
 '<div class="actions">'+action('lesson-done','Finish lesson and practice')+menuButton('study','Choose a different topic','secondary')+'</div></section>');
 on('lesson-done',()=>start('lesson',l.topic,8,0,idx));
}
function weekly(){
 const w=weeklySchedule(), scores=w.last?weeklyMetrics(w.last):null;
 mount(sourceNote()+heading('Exam mode','SECTIONAL & FULL-LENGTH REHEARSALS','Set aside a longer block once each week. Start your day with a lesson, then take the test when you have uninterrupted time.')+
 resumeBlock()+'<section class="grid two"><article class="card"><p class="eyebrow">'+esc(w.target)+'</p><h2>Full 125-question simulation</h2><p>50 Job Knowledge · 45 English · 30 Logical Reasoning. Feedback is held until you finish.</p><p class="meta">Choose untimed to begin, or use 35, 35 and 45 minutes for the three sections. Original questions, not an official score. Some questions recur on later tests.</p><div class="actions">'+action('wk','Start untimed')+action('wk-clock','Start timed','secondary')+'</div></article>'+
 '<article class="card"><h2>'+ (scores?'Last full test: '+scores.avg.p+'%':'What you’ll see afterward')+'</h2><p>'+ (scores?esc(w.last.date)+' · '+scores.avg.a+' of '+scores.avg.n+' correct.':'Your percentage, individual area and topic scores, and links to lessons on what to practice next.')+'</p><div class="actions">'+(scores?action('wk-result','Open last report','secondary'):'')+menuButton('study','Start with a lesson','secondary')+'</div></article></section>'+
 '<article class="card"><h2>Practice one exam section</h2><p>Flag questions, move back and forth within that section, then submit to unlock your score and explanations.</p><div class="formline"><label for="exam-area">Exam section</label><select id="exam-area">'+AREAS.map((x,i)=>'<option value="'+i+'">'+esc(x)+' · '+SECTION_COUNTS[i]+' questions</option>').join('')+'</select></div><div class="actions">'+action('sec','Start section untimed','secondary')+action('sec-clock','Start section timed','secondary')+'</div></article>'+
 '<p class="meta">For the official format and additional practice, use the <a href="https://careers.state.gov/fso-practice-test-main-instructions/" target="_blank" rel="noopener noreferrer">State Department practice test ↗</a>.</p>');
 wireResume();on('wk',()=>startExam(-1,false));on('wk-clock',()=>startExam(-1,true));on('sec',()=>startExam(+document.getElementById('exam-area').value,false));on('sec-clock',()=>startExam(+document.getElementById('exam-area').value,true));on('wk-result',()=>{result={...w.last,animateStamp:false};nav('results');});
}
function beginWeekly(timed){
 if(state.active&&!confirm('Replace the unfinished session? Completed study history stays.'))return;
 const ids=weeklyIds();if(ids.length!==125){alert('The weekly test bank is incomplete.');return;}
 current={mode:'weekly',ids,answers:[],deadline:timed?Date.now()+SECTION_MIN[0]*60000:0,timed,section:0,waiting:false,show:false};
 state.active=current;result=null;save();nav('session');
}
function weeklyIntermission(){
 const i=current.section;
 mount('<section class="session">'+heading('Section complete','WEEKLY TEST','Take a short break. The next section’s timer starts only when you continue.')+'<article class="card"><h2>Next: '+esc(AREAS[i+1])+'</h2><p>'+SECTION_COUNTS[i+1]+' questions'+(current.timed?' · '+SECTION_MIN[i+1]+' minutes':' · Untimed')+'</p>'+action('section-next','Start next section')+'</article></section>');
 on('section-next',()=>{current.section++;current.waiting=false;current.deadline=current.timed?Date.now()+SECTION_MIN[current.section]*60000:0;save();render();});
}
function weeklyStep(timeout=false){
 const run=current, i=run.section,end=SECTION_COUNTS.slice(0,i+1).reduce((a,b)=>a+b,0);
 if(timeout)while(run.answers.length<end)run.answers.push({id:run.ids[run.answers.length],pick:null,ok:false,at:Date.now(),mode:'weekly',expired:true});
 if(run.answers.length<end){render();return;}
 if(i===2){finish(run.answers.some(x=>x.expired));return;}
 run.waiting=true;run.deadline=0;save();render();
}
function weeklyReport(w){
 const d=weeklyMetrics(w);
 const rows=xs=>xs.map(x=>'<li><span>'+esc(x.label)+'</span><b>'+x.p+'% · '+x.a+'/'+x.n+'</b></li>').join('');
 const target=d.topics.slice().sort((a,b)=>a.p-b.p);
 return '<article class="card"><p class="eyebrow">Full practice test · '+esc(w.date||localDay())+'</p><div class="metric">'+d.avg.p+'%</div><p>'+d.avg.a+' correct out of '+d.avg.n+'. Unanswered questions count as incorrect. This is a practice percentage, not an official FSOT score.</p><h2>Exam areas</h2><ul class="results">'+rows(d.sections)+'</ul><h2>Topics, lowest score first</h2><ul class="results">'+target.map(x=>{const t=CATALOG.find(y=>y.bank===x.label&&studyStatus(y.id)!=='Studied')||CATALOG.find(y=>y.bank===x.label);return '<li><span>'+esc(x.label)+' <a href="#learn-'+t.id+'">Study ↗</a></span><b>'+x.p+'% · '+x.a+'/'+x.n+'</b></li>';}).join('')+'</ul>'+(d.weak.length?'<h2>Skills to review</h2><ul class="results">'+d.weak.map(x=>'<li><span>'+esc(x.label)+' <span class="meta">· '+esc(x.topic)+'</span></span><b>'+x.a+'/'+x.n+'</b></li>').join('')+'</ul>':'<p>All skills sampled in this test were answered correctly.</p>')+'</article>';
}
