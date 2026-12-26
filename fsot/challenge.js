'use strict';
function challengeQuestion(id){
 return Number.isSafeInteger(id)&&id>=0&&qs[id]&&!qs[id].weekOnly?qs[id]:null;
}
function challengeLink(id,base=location.href){
 if(!challengeQuestion(id))return '';
 let url;try{url=new URL(base);}catch{return '';}
 if(url.protocol!=='https:'||/^(localhost|127\.|\[::1\]|0\.0\.0\.0)/i.test(url.hostname)||url.hostname.endsWith('.local'))return '';
 url.search='';url.username='';url.password='';url.hash='challenge-'+id;
 return url.href;
}
function challengePayload(q,base=location.href){
 const url=challengeLink(q.id,base);
 const text='Can you solve this FSOT practice question?\n\n'+q.prompt+'\n\n'+q.options.map((o,i)=>letters[i]+'. '+o).join('\n');
 return url?{title:'Field Notes | Quiz challenge',text,url}:{title:'Field Notes | Quiz challenge',text};
}
async function shareChallenge(q){
 const payload=challengePayload(q),copy=[payload.text,payload.url].filter(Boolean).join('\n\n');
 const base=location.href, status=document.getElementById('share-status');
 const line=payload.url?'Question and quiz link copied.':'Question copied. A live quiz link is available once the site is published.';
 try{
   if(typeof navigator.share==='function'&&(!navigator.canShare||navigator.canShare(payload))){await navigator.share(payload);return;}
 }catch(err){if(err?.name==='AbortError')return;}
 try{
   if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(copy);if(location.href===base&&status)status.textContent=line;return;}
 }catch{}
 if(location.href!==base)return;
 const box=document.getElementById('share-copy'),field=document.getElementById('share-text');
 if(box&&field){box.hidden=false;field.value=copy;field.focus();field.select();}
}
function challengeView(id){
 const safe=qs.filter(q=>!q.weekOnly);
 const q=challengeQuestion(id)??safe[0];
 if(!q)return;
 mount('<section class="session">'+heading('Quiz challenge','SHARE ONE QUESTION','Pick an answer, or send the question to someone else. This doesn’t affect study scores, streaks, or XP.')+
 '<article class="card"><p class="eyebrow">'+esc(q.topic)+'</p><form id="challenge-form"><fieldset><legend class="prompt">'+esc(q.prompt)+'</legend>'+
 q.options.map((o,i)=>'<label class="choice"><input type="radio" name="challenge-answer" value="'+i+'"><span><b>'+letters[i]+'.</b> '+esc(o)+'</span></label>').join('')+
 '</fieldset><div id="challenge-feedback" aria-live="polite"></div><div class="actions"><button id="challenge-check" type="submit" disabled>Check answer</button>'+action('challenge-share','Share question','secondary')+action('challenge-next','Another question','secondary')+'</div></form>'+
 '<p class="meta" id="share-status" role="status"></p><div id="share-copy" hidden><label for="share-text">Copy the question below to share</label><textarea id="share-text" class="share-text" rows="8" readonly></textarea></div></article></section>');
 const f=document.getElementById('challenge-form'), check=document.getElementById('challenge-check');
 f.addEventListener('change',()=>{check.disabled=false;});
 f.addEventListener('submit',e=>{
  e.preventDefault();const choice=new FormData(f).get('challenge-answer');
  if(choice===null)return;
  const pick=Number(choice);document.getElementById('challenge-feedback').innerHTML=questionReview(q,{pick,ok:pick===q.correct});f.querySelector('fieldset').disabled=true;check.disabled=true;
 });
 on('challenge-share',()=>shareChallenge(q));
 on('challenge-next',()=>{const pool=safe.filter(x=>x.id!==q.id);if(pool.length)nav('challenge-'+pool[Math.floor(Math.random()*pool.length)].id);});
}
