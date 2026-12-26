'use strict';
function sectionalIds(section){
 if(section===0){const ids=weeklyIds();return ids.slice(0,SECTION_COUNTS[0]);}
 const pool=qs.filter(q=>areaOf(q.topic)===section);
 return pool.map(q=>[Math.random(),q.id]).sort((a,b)=>a[0]-b[0]).slice(0,SECTION_COUNTS[section]).map(x=>x[1]);
}
function startExam(which,timed){
 if(state.active&&!confirm('Replace the unfinished session? Completed study history stays.'))return;
 const sections=which===-1?[0,1,2]:[which];
 const full=which===-1?weeklyIds():sectionalIds(which);
 const lengths=sections.map(s=>SECTION_COUNTS[s]);
 if(full.length!==lengths.reduce((a,b)=>a+b,0)){alert('The test bank is incomplete.');return;}
 current={mode:which===-1?'weekly':'sectional',exam:true,ids:full,sections,lengths,section:0,position:0,answers:[],draft:{},flags:{},waiting:false,timed,deadline:timed?Date.now()+SECTION_MIN[sections[0]]*60000:0};
 state.active=current;result=null;save();nav('session');
}
function examBounds(run){
 const lo=run.lengths.slice(0,run.section).reduce((a,b)=>a+b,0);
 return [lo,lo+run.lengths[run.section]];
}
function finalizeExamSection(timeout=false){
 const run=current;clearInterval(clock);clock=null;
 const [lo,hi]=examBounds(run);
 for(let i=lo;i<hi;i++){
   let pick=run.draft[i]??null;const q=qs[run.ids[i]];
   run.answers.push({id:q.id,pick,ok:pick===q.correct,at:Date.now(),mode:run.mode,expired:timeout&&pick===null});
 }
 if(run.section===run.sections.length-1){finish(run.answers.some(a=>a.expired));return;}
 run.waiting=true;run.deadline=0;save();render();
}
function showExam(){
 const run=current, section=run.sections[run.section];
 if(run.waiting){
   const next=run.sections[run.section+1];
   mount('<section class="session">'+heading('Section submitted','EXAM MODE','Take a short break. Scores and explanations appear after the final section.')+'<article class="card"><h2>Next: '+esc(AREAS[next])+'</h2><p>'+SECTION_COUNTS[next]+' questions · '+(run.timed?SECTION_MIN[next]+' minutes':'Untimed')+'</p>'+action('continue-exam','Start next section')+'</article></section>');
   on('continue-exam',()=>{run.section++;run.waiting=false;run.position=examBounds(run)[0];run.deadline=run.timed?Date.now()+SECTION_MIN[next]*60000:0;save();render();});
   return;
 }
 if(run.deadline&&Date.now()>=run.deadline){finalizeExamSection(true);return;}
 const [lo,hi]=examBounds(run), n=run.position, q=qs[run.ids[n]], answered=Object.keys(run.draft).map(Number).filter(i=>i>=lo&&i<hi).length;
 const flagged=Object.keys(run.flags).map(Number).filter(i=>i>=lo&&i<hi&&run.flags[i]).length;
 const jump=Array.from({length:hi-lo},(_,i)=>{
   const j=lo+i, done=Object.hasOwn(run.draft,j), flag=run.flags[j];
   return '<button type="button" class="exam-jump '+(done?'done':'')+'" id="jump-'+j+'" aria-label="Question '+(i+1)+(done?', answered':', unanswered')+(flag?', flagged':'')+'" '+(j===n?'aria-current="step"':'')+'>'+(i+1)+(flag?' ⚑':'')+'</button>';
 }).join('');
 mount('<section class="session"><div class="sessionhead"><p class="eyebrow">Exam mode · '+esc(AREAS[section])+'</p><span class="badge" id="exam-timer" aria-label="Time remaining">'+(run.timed?'Timer':'Untimed')+'</span></div><progress value="'+(n-lo+1)+'" max="'+(hi-lo)+'" aria-label="Question position"></progress><p class="meta">Question '+(n-lo+1)+' of '+(hi-lo)+' · '+answered+' answered · '+flagged+' flagged</p><div class="card"><form id="exam-form"><fieldset><legend class="prompt">'+esc(q.prompt)+'</legend>'+q.options.map((option,i)=>'<label class="choice"><input type="radio" name="exam-pick" value="'+i+'" '+(run.draft[n]===i?'checked':'')+'><span><b>'+letters[i]+'.</b> '+esc(option)+'</span></label>').join('')+'</fieldset><div class="actions">'+(n>lo?action('exam-prev','Previous','secondary'):'')+(n+1<hi?action('exam-next','Next question'):'')+action('exam-flag',run.flags[n]?'Unflag question':'Flag for review','secondary')+(Object.hasOwn(run.draft,n)?action('exam-clear','Clear answer','secondary'):'')+'</div></form></div><div class="card exam-grid"><h2>Go to a question</h2>'+jump+'<div class="actions">'+action('exam-submit',run.sections.length===run.section+1?'Submit test':'Submit section')+menuButton('weekly',run.timed?'Exit (timer continues)':'Save and exit','secondary')+'</div></div></section>');
 const f=document.getElementById('exam-form');f.addEventListener('submit',e=>e.preventDefault());
 f.addEventListener('change',e=>{if(e.target.name==='exam-pick'){run.draft[n]=Number(e.target.value);save();document.querySelector('.session .meta').textContent='Question '+(n-lo+1)+' of '+(hi-lo)+' · '+Object.keys(run.draft).map(Number).filter(i=>i>=lo&&i<hi).length+' answered · '+flagged+' flagged';const button=document.getElementById('jump-'+n);button?.classList.add('done');button?.setAttribute('aria-label','Question '+(n-lo+1)+', answered'+(run.flags[n]?', flagged':''));}});
 const go=i=>{run.position=i;save();render();};
 for(let i=lo;i<hi;i++)on('jump-'+i,()=>go(i));
 on('exam-prev',()=>go(n-1));on('exam-next',()=>go(n+1));on('exam-flag',()=>{run.flags[n]=!run.flags[n];save();render();});
 on('exam-clear',()=>{delete run.draft[n];save();render();});
 on('exam-submit',()=>{const blanks=hi-lo-Object.keys(run.draft).map(Number).filter(i=>i>=lo&&i<hi).length;if(!blanks||confirm('Submit with '+blanks+' unanswered? You can’t return to this section after submitting.'))finalizeExamSection();});
 if(run.deadline){
   const tick=()=>{const left=Math.ceil((run.deadline-Date.now())/1000);if(left<=0){finalizeExamSection(true);return;}
    document.getElementById('exam-timer').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');};
   clock=setInterval(tick,350);tick();
 }
}
