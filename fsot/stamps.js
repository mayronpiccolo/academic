'use strict';
// Approximate capitals (Pretoria for South Africa); all distances are from DC,
// not distances along a consecutive flight route. No real travel is implied.
const DC=[38.90,-77.04];
const radians=x=>x*Math.PI/180;
function capitalDistance(lat,lon){
 const p=radians(lat),q=radians(DC[0]),d=radians(lon-DC[1]);
 return 6371*2*Math.asin(Math.sqrt(Math.sin((p-q)/2)**2+Math.cos(p)*Math.cos(q)*Math.sin(d/2)**2));
}
const STAMP_ROUTE=[
 [20,'Canada','CA','maple','🇨🇦',45.42,-75.70,'Ottawa'],
 [40,'Mexico','MX','forest','🇲🇽',19.43,-99.13,'Mexico City'],
 [60,'Dominica','DM','teal','🇩🇲',15.30,-61.39,'Roseau'],
 [85,'Costa Rica','CR','navy','🇨🇷',9.93,-84.08,'San José'],
 [110,'Panama','PA','berry','🇵🇦',8.98,-79.52,'Panama City'],
 [140,'Grenada','GD','amber','🇬🇩',12.05,-61.75,'St. George’s'],
 [170,'Colombia','CO','royal','🇨🇴',4.71,-74.07,'Bogotá'],
 [200,'Guyana','GY','forest','🇬🇾',6.80,-58.16,'Georgetown'],
 [235,'Suriname','SR','berry','🇸🇷',5.85,-55.17,'Paramaribo'],
 [270,'Ecuador','EC','teal','🇪🇨',-0.18,-78.47,'Quito'],
 [310,'Peru','PE','maple','🇵🇪',-12.05,-77.04,'Lima'],
 [350,'Cabo Verde','CV','navy','🇨🇻',14.92,-23.51,'Praia'],
 [395,'United Kingdom','GB','berry','🇬🇧',51.50,-0.12,'London'],
 [440,'France','FR','navy','🇫🇷',48.86,2.35,'Paris'],
 [490,'Luxembourg','LU','royal','🇱🇺',49.61,6.13,'Luxembourg'],
 [540,'Germany','DE','maple','🇩🇪',52.52,13.40,'Berlin'],
 [595,'Brazil','BR','forest','🇧🇷',-15.79,-47.88,'Brasília'],
 [650,'San Marino','SM','teal','🇸🇲',43.94,12.45,'San Marino'],
 [710,'Italy','IT','forest','🇮🇹',41.90,12.50,'Rome'],
 [770,'Greece','GR','navy','🇬🇷',37.98,23.73,'Athens'],
 [835,'Uruguay','UY','teal','🇺🇾',-34.88,-56.16,'Montevideo'],
 [900,'Türkiye','TR','maple','🇹🇷',39.93,32.86,'Ankara'],
 [970,'Egypt','EG','amber','🇪🇬',30.04,31.24,'Cairo'],
 [1040,'São Tomé and Príncipe','ST','forest','🇸🇹',0.34,6.73,'São Tomé'],
 [1115,'Japan','JP','berry','🇯🇵',35.68,139.69,'Tokyo'],
 [1190,'India','IN','amber','🇮🇳',28.61,77.21,'New Delhi'],
 [1270,'Bhutan','BT','amber','🇧🇹',27.47,89.64,'Thimphu'],
 [1350,'South Africa','ZA','forest','🇿🇦',-25.75,28.19,'Pretoria'],
 [1435,'New Zealand','NZ','navy','🇳🇿',-41.29,174.78,'Wellington'],
 [1520,'Singapore','SG','royal','🇸🇬',1.29,103.85,'Singapore']
].map(([xp,country,code,ink,flag,lat,lon,capital],i)=>({level:i+1,xp,country,code,ink,flag,capital,km:capitalDistance(lat,lon),rare:(i+1)%3===0}));
function countryStamps(xp){return STAMP_ROUTE.filter(s=>xp>=s.xp);}
function newlyEarnedStamps(xp,gain){return STAMP_ROUTE.filter(s=>s.xp>xp-gain&&s.xp<=xp);}
function stampSeal(s){
 return '<div class="stamp-seal ink-'+s.ink+'" aria-hidden="true"><span class="stamp-code">'+esc(s.code)+'</span><span class="stamp-divider">✦ · ✦ · ✦</span><span class="stamp-flag">'+s.flag+'</span></div>';
}
function cityFact(s){
 const pair=COUNTRY_FACTS[s.code];
 return pair?'<p class="country-fact">'+esc(pair[0])+' <a href="'+esc(pair[1])+'" target="_blank" rel="noopener noreferrer" aria-label="Source for '+esc(s.country)+' fun fact">Source ↗</a></p>':'';
}
function passportCover(xp){
 const have=countryStamps(xp).length;
 return '<section class="diplomatic-cover"><div class="cover-frame"><p class="cover-kicker">FIELD NOTES · STUDY EDITION</p><svg class="cover-compass" width="77" height="77" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="40" cy="40" r="26" fill="none" stroke="currentColor" stroke-width=".7" stroke-dasharray="2 3"/><path d="M40 10 46 34 70 40 46 46 40 70 34 46 10 40 34 34Z" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M40 10 46 34 40 40 34 46 40 70 40 40 10 40 34 34Z" fill="currentColor" fill-opacity=".34"/></svg><h1>Diplomatic<br>Passport</h1><p class="cover-copy">A study journey from Washington, D.C.</p><p class="cover-count">'+have+' / '+STAMP_ROUTE.length+' country stamps collected</p><p class="cover-disclaimer">Fictional learning reward · Not a government document</p></div></section>';
}
function stampCollection(xp){
 const earned=countryStamps(xp), next=STAMP_ROUTE.find(s=>xp<s.xp), rare=STAMP_ROUTE.find(s=>s.rare&&xp<s.xp);
 const target=next?'Next stamp: '+(next.rare?'mystery small country':next.country)+' at '+next.xp.toLocaleString()+' XP.':'The collection is complete.';
 const tease=rare&&next?.level!==rare.level?' Next rare stamp is at Level '+rare.level+'.':'';
 return '<section class="passport-book" aria-labelledby="stamp-heading"><div class="book-header"><div><p class="eyebrow">ROUTE / NEAREST TO FARTHEST</p><h2 id="stamp-heading">Country stamps</h2><p class="meta">'+esc(target+tease)+'</p></div><p class="badge">'+earned.length+' / '+STAMP_ROUTE.length+' collected</p></div>'+
 '<ol class="stamp-grid">'+STAMP_ROUTE.map(s=>{
   const unlocked=xp>=s.xp, isNext=next?.level===s.level, name=unlocked||!s.rare?s.country:'Mystery small country';
   return '<li class="stamp-slot '+(unlocked?'is-earned':'is-locked')+(s.rare?' is-rare':'')+(isNext?' is-next':'')+'"><div class="stamp-slot-meta"><span>Level '+s.level+'</span><span>'+s.xp.toLocaleString()+' XP</span></div>'+
   (unlocked?stampSeal(s):'<div class="stamp-seal seal-locked" aria-hidden="true"><span class="stamp-code">'+(s.rare?'?':'✧')+'</span><span class="stamp-divider">'+(s.rare?'RARE STAMP':'STAMP SLOT')+'</span></div>')+
   '<h3>'+esc(name)+'</h3><p class="meta">'+(unlocked?(s.rare?'Rare stamp · Collected':'Collected'):(isNext?'Up next':s.rare?'Rare stamp · Locked':'Locked'))+'</p>'+
   (unlocked?'<p class="stamp-city">'+esc(s.capital)+' · ~'+(Math.round(s.km/100)*100).toLocaleString()+' km from D.C.</p>'+cityFact(s):'')+'</li>';
 }).join('')+'</ol><p class="meta book-note">The order uses straight-line distance from Washington, D.C., to each capital (administrative capital for South Africa). Every third level reveals a mystery destination. “Rare” is a game label, not a ranking of countries.</p></section>';
}
function stampLanding(s,i,animate){
 return '<article class="stamp-landing'+(animate?' stamp-animate':'')+'" style="--stamp-delay:'+(i*.24)+'s"><div class="stamp-landing-ink">'+stampSeal(s)+'</div><div><p class="eyebrow">'+(s.rare?'Rare country stamp':'Passport stamp unlocked')+' · Level '+s.level+'</p><h3>'+esc(s.country)+'</h3>'+cityFact(s)+'</div></article>';
}
