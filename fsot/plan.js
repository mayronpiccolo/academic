'use strict';
const START='2026-12-26', WINDOW_START='2027-01-30', WINDOW_END='2027-02-06';
const PEARSON='https://www.pearsonvue.com/us/en/fsot';
const dateAt=d=>new Date(d+'T12:00:00');
const shiftDay=(d,n)=>{const x=dateAt(d);x.setDate(x.getDate()+n);return localDay(x);};
const dateLabel=d=>dateAt(d).toLocaleDateString('en-US',{month:'short',day:'numeric',weekday:'short'});
const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(dateAt(d).getTime())&&localDay(dateAt(d))===d;
const blankPlan=()=>({exam:'',intensive:'',done:{}});
const getPlan=()=>state.plan??(state.plan=blankPlan());
function buildPlan(p){
 const exam=p.exam||WINDOW_START,taper=shiftDay(exam,-3);
 const c=(id,date,title,note,route='')=>({id,date,title,note,route});
 const rows=[
  c('kickoff',START,'Take the untimed baseline','Allow 20–30 minutes. Look at the results by topic, then make your first study priority one of the lowest-scoring areas.','practice'),
  c('open','2026-12-31','Register and select a testing seat','Pearson lists December 31 as the opening date. Confirm the published window, book a seat, and enter the confirmed exam date above. Do not wait until the last day.'),
 ];
 const labels=[
  ['Math & statistics','Civics & U.S. history','Use the report to choose one skill to revisit.'],
  ['English usage & comprehension','Logical reasoning','Review misses tagged as misreading, a logic error, or a knowledge gap.'],
  ['Economics','World history & geography','Compare section percentages and choose the two weakest topics for next week.'],
  ['Lowest-scoring topic','Second-lowest topic','Try timed section limits if accuracy is steady. Check pace at halfway.'],
  ['Math or English review','Logical reasoning review','Use this mock as the final full rehearsal if the appointment is close.'],
  ['Lowest-scoring topic','Short mixed review','Take a final full mock only if it is at least four days before the exam.'],
 ];
 for(let i=0;i<labels.length;i++){
   const first=shiftDay(START,2+i*7), second=shiftDay(first,2), mock=shiftDay(first,5);
   if(first>=taper)break;
   const [a,b,note]=labels[i];
   rows.push(c('week'+i+'a',first,'Lesson + coached practice: '+a,'30 minutes: 10–15 for the text and video, then a short set with feedback after each answer.','study'));
   if(second<taper)rows.push(c('week'+i+'b',second,'Lesson + coached practice: '+b,'30 minutes. Redo one skill you missed using a different question.','study'));
   if(mock<taper){
     rows.push(c('week'+i+'mock',mock,'Weekly full-length rehearsal', 'Set aside about two hours. Start untimed if needed; switch to exam pacing once ready. No answer feedback until the end. '+note,'weekly'));
   }else if(mock<exam){
     rows.push(c('week'+i+'short',mock,'Short review instead of a full test','The exam is close. Use a light coached set and review old mistakes instead of taking a full mock.','practice'));
   }
 }
 const intensive=p.intensive;
 if(validDate(intensive)&&intensive<exam){
  const limit=shiftDay(intensive,9)<taper?shiftDay(intensive,9):shiftDay(taper,-1);
  if(intensive<=limit)for(let i=0;i<10;i++){
   const date=shiftDay(intensive,i);if(date>limit)break;
   const full=rows.some(r=>r.date===date&&r.id.endsWith('mock'));
   const note=full?'This is your existing weekly rehearsal, not an extra test. Use remaining time to review mistakes, then stop.':'Use a 75-minute lesson and drills block, a 60-minute weak-topic block, and a 45–60-minute review or sectional rehearsal. Take breaks. Three focused hours are enough; five hours is a ceiling.';
   rows.push(c('intensive-'+date,date,full?'Intensive block: full test and error review':i%3===2?'Intensive block: sectional rehearsal':'Intensive block: build and review',note,full?'weekly':i%3===2?'weekly':'study'));
  }
 }
 rows.push(c('logistics',shiftDay(exam,-4),'Confirm test logistics','Check your appointment, time zone, required ID and test location. If testing online, run Pearson’s system test on the same computer and network.'));
 rows.push(c('taper',taper,'Taper: review the error log','No full rehearsal. Use 20–30 minutes for formulas, common reasoning traps, and a few easy-to-medium questions.','progress'));
 rows.push(c('eve',shiftDay(exam,-1),'Pack and stop early','Check ID and arrival or login instructions. If you review at all, keep it brief. No new topics tonight.'));
 rows.push(c('test',exam,p.exam?'Exam day':'Earliest test-window day','Follow the check-in instructions for your confirmed appointment. The published window runs January 30–February 6, 2027.'));
 return rows.sort((a,b)=>a.date.localeCompare(b.date));
}
function plan(){
 const p=getPlan(), rows=buildPlan(p), today=localDay(), completed=rows.filter(x=>p.done[x.id]).length;
 const first=rows.find(x=>!p.done[x.id]); const link=route=>route?'<a class="task-go" href="#'+route+'">Open ↗</a>':'';
 mount(sourceNote()+'<section class="hero">'+heading('Road to the February FSOT','DECEMBER 26 → EXAM DAY','Three study days a week, usually about 30 minutes on shorter days. Full rehearsals get their own block. Dates are suggested; move a session within the week if that works better.')+
 '<p class="meta">'+completed+' of '+rows.length+' tasks checked off'+(first?' · Next: '+esc(first.title)+' ('+esc(dateLabel(first.date))+')':' · All tasks complete')+'</p></section>'+
 '<section class="card plan-options"><h2>Fit the plan to your calendar</h2><form id="plan-form" class="formline"><label>Confirmed exam date <input id="exam-date" type="date" min="'+WINDOW_START+'" max="'+WINDOW_END+'" value="'+esc(p.exam)+'"></label><label>Optional intensive block start <input id="intensive-date" type="date" min="'+START+'" max="'+WINDOW_END+'" value="'+esc(p.intensive)+'"></label><button>Save dates</button></form><p class="meta">'+(p.exam?'Taper and exam logistics are anchored to your confirmed date.':'No test date entered. The plan tapers for January 30, the earliest test-window date, so it won’t run too late.')+' The optional block adds up to 10 days, stopping before taper. Follow the rest of that week’s tasks at a time that suits you.</p><p class="meta"><a href="'+PEARSON+'" target="_blank" rel="noopener noreferrer">Check Pearson’s current window and registration details ↗</a> · <a href="https://careers.state.gov/fso-practice-test-main-instructions/" target="_blank" rel="noopener noreferrer">Official practice test ↗</a></p></section>'+
 '<section class="card checklist"><h2>Check off as you go</h2>'+rows.map((x,i)=>'<div class="task-row"><label for="task-'+i+'" class="task-label"><input id="task-'+i+'" type="checkbox" '+(p.done[x.id]?'checked':'')+'><span><span class="eyebrow">'+esc(dateLabel(x.date))+(x.date===today?' · Today':'')+'</span><strong>'+esc(x.title)+'</strong><span class="task-note">'+esc(x.note)+'</span></span></label>'+link(x.route)+'</div>').join('')+'</section>');
 document.getElementById('plan-form').addEventListener('submit',e=>{
  e.preventDefault();const exam=document.getElementById('exam-date').value,i=document.getElementById('intensive-date').value;
  if(exam&&(!validDate(exam)||exam<WINDOW_START||exam>WINDOW_END))return;
  if(i&&(!validDate(i)||i<START||i>WINDOW_END))return;
  p.exam=exam;p.intensive=i;save();plan();
 });
 rows.forEach((r,i)=>document.getElementById('task-'+i).addEventListener('change',e=>{p.done[r.id]=e.target.checked;save();plan();document.getElementById('task-'+i)?.focus();}));
}
