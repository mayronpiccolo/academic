'use strict';
const PASSPORT_POINTS={lesson:20,practice:10,rehearsal:25};
const PASSPORT_LEVELS=[[0,'Ready to depart'],...STAMP_ROUTE.map(s=>[s.xp,'Level '+s.level])];
function cleanPassport(raw){
 const out={};
 for(const [key,date] of Object.entries(raw??{})){
   const [type,id,...rest]=key.split(':');
   if(rest.length||!(date===null||validDate(date)))continue;
   if((type==='lesson'||type==='practice')&&CATALOG.some(t=>t.id===id))out[key]=date;
   if(type==='rehearsal'&&validDate(id)&&localDay(monday(dateAt(id)))===id)out[key]=date;
 }
 return out;
}
function rewardStamp(kind,id,date=localDay()){
 state.passport??={};
 const key=kind+':'+id;
 if(Object.hasOwn(state.passport,key))return 0;
 state.passport[key]=date;
 return PASSPORT_POINTS[kind];
}
function completedRehearsal(w){return w.mode==='weekly'&&w.answers.filter(a=>a.pick!==null&&!a.expired).length>=100;}
function backfillPassport(){
 state.passport=cleanPassport(state.passport);
 if(state.passportMigrated)return;
 for(const t of CATALOG){
   const r=studyRecord(t.id);
   if(r.completedOn||state.reviewed?.[t.id])rewardStamp('lesson',t.id,r.completedOn??null);
   if(r.practiceSets)rewardStamp('practice',t.id,r.practiceOn??null);
 }
 for(const w of state.weeks){if(completedRehearsal(w)&&validDate(w.week))rewardStamp('rehearsal',w.week,validDate(w.date)?w.date:null);}
 state.passportMigrated=true;save();
}
function passportStats(){
 const keys=Object.keys(state.passport??{}), filtered=(type)=>keys.filter(x=>x.startsWith(type+':'));
 const lessons=filtered('lesson'), practices=filtered('practice'), rehearsals=filtered('rehearsal');
 const xp=keys.reduce((a,k)=>a+(PASSPORT_POINTS[k.split(':')[0]]??0),0);
 const level=PASSPORT_LEVELS.findLastIndex(l=>xp>=l[0]), steps=weekDays().filter(k=>state.days.includes(k)).length;
 const cross=new Set(lessons.map(k=>CATALOG.find(t=>t.id===k.slice(7))?.area));
 return {xp,level,steps,lessons:lessons.length,practices:practices.length,rehearsals:rehearsals.length,cross:cross.size};
}
function passportCard(){
 const p=passportStats(), rank=PASSPORT_LEVELS[p.level],next=PASSPORT_LEVELS[p.level+1], upcoming=STAMP_ROUTE[p.level], latest=countryStamps(p.xp).at(-1);
 return '<article class="card passport-card"><p class="eyebrow">Study passport</p><div class="passport-head"><h2>'+esc(rank[1])+'</h2><span class="badge passport-xp">'+p.xp+' XP</span></div>'+
 (next?'<label class="meta">Next stamp: '+esc(upcoming.rare?'Mystery small country':upcoming.country)+' · '+(next[0]-p.xp)+' XP to go<progress value="'+(p.xp-rank[0])+'" max="'+(next[0]-rank[0])+'"></progress></label>':'<p class="meta">All country stamps collected. Keep studying at your own pace.</p>')+
 '<p class="meta">'+p.level+' country '+(p.level===1?'stamp':'stamps')+' · '+Math.min(3,p.steps)+'/3 study days this week'+(latest?' · Latest: '+esc(latest.country):'')+'</p>'+menuButton('passport','Open study passport','secondary')+'</article>';
}
function passport(){
 const p=passportStats(), lessonDone=Object.keys(state.passport??{}).some(key=>key.startsWith('lesson:')&&state.passport[key]===localDay()),practiceDone=Object.keys(state.passport??{}).some(key=>key.startsWith('practice:')&&state.passport[key]===localDay());
 const badges=[
  ['First country stamp','Reach Level 1.',p.level>=1],
  ['Put it to work','Finish your first related practice set.',p.practices>=1],
  ['Across the map','Finish a lesson in all three exam areas.',p.cross>=3],
  ['Three-day rhythm','Study on three different days in one week.',streak()>=1],
  ['Dress rehearsal','Complete a full weekly rehearsal.',p.rehearsals>=1],
  ['Ten topics','Finish ten distinct topic lessons.',p.lessons>=10],
  ['Twenty topics','Finish twenty distinct topic lessons.',p.lessons>=20]
 ];
 // Preserve a rhythm badge even if the current streak lapses.
 const weeklyCount={};for(const k of new Set(state.days)){if(validDate(k)){const week=localDay(monday(dateAt(k)));weeklyCount[week]=(weeklyCount[week]||0)+1;}}
 badges[3][2]=Object.values(weeklyCount).some(n=>n>=3);
 const recent=CATALOG.filter(t=>Object.hasOwn(state.passport??{},'lesson:'+t.id)).sort((a,b)=>(state.passport['lesson:'+b.id]??'').localeCompare(state.passport['lesson:'+a.id]??'')).slice(0,8);
 mount(sourceNote()+passportCover(p.xp)+'<div class="actions">'+menuButton('study','Choose a lesson')+' '+menuButton('challenge','Try a shareable quiz','secondary')+'</div>'+
 '<section class="grid two">'+passportCard()+'<article class="card"><p class="eyebrow">Next useful step</p><h2>Learn, then use it</h2><p class="meta">'+(lessonDone?'You earned lesson XP today.':'Choose a topic you haven’t finished yet.')+' '+(practiceDone?'You also earned practice XP today.':'After the lesson, try the related coached set.')+'</p><ul class="meta reward-rules"><li><b>+20 XP</b> for each topic the first time you mark it studied.</li><li><b>+10 XP</b> for the first related practice set with at least five answers per topic.</li><li><b>+25 XP</b> for one full rehearsal per week with at least 100 answers.</li></ul><p class="meta">Repeat when it helps you learn, not for more points. Any three study days keep your weekly rhythm; rest days aren’t penalized.</p></article></section>'+
 stampCollection(p.xp)+'<section class="card reward-recent"><h2>Milestones</h2><ul class="milestones">'+badges.map(([name,note,earned])=>'<li class="'+(earned?'earned':'')+'"><span class="badge">'+(earned?'Earned':'Not yet')+'</span><h3>'+esc(name)+'</h3><p class="meta">'+esc(note)+'</p></li>').join('')+'</ul></section>'+
 '<section class="card reward-recent"><h2>Recent lesson completions</h2>'+(recent.length?'<ul class="results">'+recent.map(t=>'<li><a href="#learn-'+t.id+'">'+esc(t.title)+'</a><span class="badge passport-xp">+20 XP</span></li>').join('')+'</ul>':'<p class="meta">Your first completed topic will appear here.</p>')+'</section>');
}
function rewardNotice(xp,message,animate=true){
 if(!(xp>0))return '';
 const unlocked=newlyEarnedStamps(passportStats().xp,xp);
 return '<div class="feedback reward-notice" role="status"><strong>+'+xp+' XP</strong> · '+esc(message)+
 (unlocked.length?unlocked.map((s,i)=>stampLanding(s,i,animate)).join(''):' ')+
 '<a href="#passport">Study passport ↗</a></div>';
}
