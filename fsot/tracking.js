'use strict';
function studyRecord(id){return state.studyLog?.[id]??{};}
function studyStatus(id){
 const r=studyRecord(id);
 return r.completedOn||state.reviewed?.[id]?'Studied':r.openedOn?'In progress':'Not started';
}
function touchTopic(id){
 state.studyLog??={};const now=localDay(),r=studyRecord(id);
 if(r.lastOpenedOn!==now||state.selectedTopic!==id){
   state.studyLog[id]={...r,openedOn:r.openedOn||now,lastOpenedOn:now};state.selectedTopic=id;save();
 }
}
function setTopicStudied(id,done){
 touchTopic(id);
 let xp=0;
 if(done){const today=localDay();state.studyLog[id].completedOn=today;state.reviewed[id]=true;xp=rewardStamp('lesson',id,today);if(!state.days.includes(today))state.days.push(today);}
 else {delete state.studyLog[id].completedOn;delete state.reviewed[id];}
 save();return xp;
}
function cleanStudyLog(data){
 return Object.fromEntries(CATALOG.flatMap(t=>{
   const r=data?.[t.id];if(!r||typeof r!=='object')return [];
   const clean=Object.fromEntries(['openedOn','lastOpenedOn','completedOn','practiceOn'].filter(k=>validDate(r[k])).map(k=>[k,r[k]]));
   const n=r.practiceSets;if(Number.isInteger(n)&&n>0)clean.practiceSets=n;
   return Object.keys(clean).length?[[t.id,clean]]:[];
 }));
}
function todayTopic(){
 return CATALOG.filter(t=>studyRecord(t.id).lastOpenedOn===localDay()).sort((a,b)=>Number(b.id===state.selectedTopic)-Number(a.id===state.selectedTopic))[0];
}
function learningSummary(area=null){
 const pool=CATALOG.filter(t=>area===null||t.area===area);
 return ['Studied','In progress','Not started'].map(s=>[s,pool.filter(t=>studyStatus(t.id)===s).length]);
}
function learningBadge(id){
 const s=studyStatus(id), type=s==='Studied'?'studied':s==='In progress'?'working':'new';
 return '<span class="badge study-'+type+'">'+s+'</span>';
}
function studyProgress(){
 const items=CATALOG.filter(t=>studyStatus(t.id)!=='Not started').sort((a,b)=>(studyRecord(b.id).lastOpenedOn||'').localeCompare(studyRecord(a.id).lastOpenedOn||''));
 const item=t=>'<li><span><a href="#learn-'+t.id+'">'+esc(t.title)+'</a><br><small class="meta">'+esc(AREAS[t.area]+(studyRecord(t.id).completedOn?' · Studied '+dateLabel(studyRecord(t.id).completedOn):''))+'</small></span>'+learningBadge(t.id)+'</li>';
 return '<article class="card learning-summary"><h2>Topic study history</h2><p class="meta">'+learningSummary().map(([label,n])=>n+' '+label.toLowerCase()).join(' · ')+'</p>'+
 (items.length?'<ul class="results">'+items.slice(0,10).map(item).join('')+'</ul>':'<p>No topics opened yet. Open a lesson from Study to begin tracking it.</p>')+menuButton('topics','See all topic statuses','secondary')+'</article>';
}
function recommendedTopic(){
 if(!state.attempts.length)return CATALOG.find(t=>t.id==='arithmetic');
 const rec=LESSONS[recommended()], pool=CATALOG.filter(t=>t.bank===rec.topic);
 return pool.find(t=>t.lesson===recommended()&&studyStatus(t.id)!=='Studied')||pool.find(t=>studyStatus(t.id)!=='Studied')||pool.find(t=>t.lesson===recommended())||pool[0];
}
function openTopicLesson(id,xp=0){
 const t=CATALOG.find(x=>x.id===id);if(!t){nav('study');return;}
 touchTopic(id);
 const content=TOPIC_LESSONS[id],r=studyRecord(id),resource=RESOURCES[t.resource], completed=studyStatus(id)==='Studied';
 const recorded=r.completedOn?'Studied '+dateLabel(r.completedOn):completed?'Marked reviewed in an earlier version':'First opened '+dateLabel(r.openedOn);
 const [concept,example,takeaway,question,answer]=content;
 const picks=TOPIC_VIDEOS[id];
 const videoCards=picks.map(([title,provider,url,focus])=>'<div class="video-source"><h3>'+esc(title)+'</h3><p>'+esc(focus)+'</p><a class="button secondary" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Watch at '+esc(provider)+' ↗</a></div>').join('');
 mount('<section class="session">'+heading(esc(t.title),esc('Study / '+AREAS[t.area]+' / '+t.group))+
 rewardNotice(xp,'Lesson completed. This counts as a study day.')+'<p class="study-context">'+learningBadge(id)+' <span class="meta">'+esc(recorded+(r.practiceSets?' · '+r.practiceSets+' related practice '+(r.practiceSets===1?'set':'sets')+' completed':''))+'</span></p>'+
 '<article class="card topic-reader"><p class="eyebrow">Field Notes lesson</p><h2>What to learn</h2><p>'+esc(concept)+'</p><h2>Worked example</h2><p>'+esc(example)+'</p><div class="topic-tip"><strong>Takeaway</strong><p>'+esc(takeaway)+'</p></div></article>'+
 '<article class="card topic-video"><p class="eyebrow">Follow-up video'+(picks.length>1?'s':'')+'</p><h2>Watch an explanation</h2><p class="meta">Selected from public educational sources. Opens on the publisher’s site in a new tab.</p>'+videoCards+'</article>'+
 '<article class="card"><p class="eyebrow">Quick check</p><h2>Try it without looking</h2><p>'+esc(question)+'</p><details class="study-details"><summary>Reveal answer</summary><p>'+esc(answer)+'</p></details><div class="actions"><a class="button secondary" href="'+esc(resource[1])+'" target="_blank" rel="noopener noreferrer">Further reading: '+esc(resource[0])+' ↗</a></div></article>'+
 '<div class="actions">'+action('complete-topic',completed?'Mark as in progress':'Mark lesson studied',completed?'secondary':'')+action('topic-coach','Practice related questions','secondary')+menuButton('study','Back to Study','secondary')+'</div></section>');
 on('complete-topic',()=>{const earned=setTopicStudied(id,!completed);openTopicLesson(id,earned);document.getElementById('complete-topic')?.focus();});
 on('topic-coach',()=>start('lesson',t.bank,8,0,t.lesson,id));
}
