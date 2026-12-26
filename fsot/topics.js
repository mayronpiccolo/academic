'use strict';
// Study outline derived from the public high-level FSOT scope, not an item blueprint.
const RESOURCES={
 founding:['National Archives: founding documents','https://www.archives.gov/founding-docs'],
 civics:['USAGov: Branches of the U.S. government','https://www.usa.gov/branches-of-government'],
 lawmaking:['USAGov: How laws are made','https://www.usa.gov/how-laws-are-made'],
 voting:['USAGov: How the president is elected','https://www.usa.gov/election'],
 us:['OpenStax: U.S. History','https://openstax.org/books/us-history/pages/1-introduction'],
 world:['OpenStax: World History, volume 2','https://openstax.org/books/world-history-volume-2/pages/1-introduction'],
 early:['OpenStax: World History, volume 1','https://openstax.org/books/world-history-volume-1/pages/1-introduction'],
 maps:['U.S. Department of State: country and area information','https://www.state.gov/countries-areas/'],
 un:['United Nations: main bodies','https://www.un.org/en/about-us/main-bodies'],
 econ:['OpenStax: Principles of Economics','https://openstax.org/books/principles-economics-3e/pages/1-introduction'],
 math:['OpenStax: Prealgebra','https://openstax.org/books/prealgebra-2e/pages/1-introduction'],
 stat:['OpenStax: Introductory Statistics','https://openstax.org/books/introductory-statistics-2e/pages/1-introduction'],
 english:['Purdue OWL: general writing','https://owl.purdue.edu/owl/general_writing/index.html'],
 official:['U.S. Department of State: official practice FSOT','https://careers.state.gov/fso-practice-test-main-instructions/']
};
const TOPIC_GROUPS=[
{area:0,name:'U.S. government and politics',bank:'Civics & U.S. history',rows:[
['constitution','Founding documents and constitutional principles','Compare the Declaration, Articles of Confederation, Constitution, and Bill of Rights. Distinguish a declaration of principles from an enforceable rule.','founding',1],
['branches','Branches, checks, and balances','Match Congress, the executive, and the federal courts to their primary powers. Be able to explain vetoes, overrides, confirmation, impeachment, and judicial review.','civics',1],
['federalism','Federalism and levels of government','Distinguish federal, state, municipal, and shared authority. Explain reserved powers and what happens when a valid federal law conflicts with state law.','civics',1],
['congress','Congress, lawmaking, and oversight','Trace a bill from committee to enactment. Contrast the House and Senate on revenue bills, impeachment, trial, confirmation, and treaties.','lawmaking',1],
['executive','Presidency, agencies, and foreign affairs','Know the difference between executive administration, an executive order, legislation, and a treaty. Compare presidential and congressional roles in diplomacy and war powers.','civics',1],
['courts','Federal courts and judicial interpretation','Know trial versus appellate jurisdiction, federal versus state courts, and how judicial review works. Separate a court decision from a statute or regulation.','civics',1],
['rights','Civil rights, liberties, and amendments','Review speech, religion, search and seizure, due process, equal protection, and voting rights. Recognize the Reconstruction amendments and how civil rights differ from civil liberties.','founding',1],
['elections','Elections, parties, and participation','Review primaries, general elections, the Electoral College, congressional representation, and how parties and interest groups influence policy.','voting'],
['public-policy','Institutions, budgets, and public policy','Distinguish authorization from appropriation, and know where local, state, and federal actors fit in implementing public policy.','civics']
]},
{area:0,name:'U.S. history and society',bank:'Civics & U.S. history',rows:[
['founding-era','Colonial America, Revolution, and founding','Place colonization, the Revolution, independence, and constitutional ratification in order. Connect taxation and representation to the debates that followed.','us'],
['early-republic','Early republic, expansion, and Indigenous nations','Review the Louisiana Purchase, westward expansion, displacement of Indigenous nations, and debates over federal authority and slavery.','us'],
['civil-war','Slavery, Civil War, and Reconstruction','Trace the expansion of slavery, secession and the Civil War, emancipation, Reconstruction, and the long struggle over citizenship and voting rights.','us'],
['industrialization','Industrialization, immigration, labor, and reform','Connect urbanization, industrial growth, immigration, organized labor, and Progressive reforms. Distinguish social changes from the policies adopted in response.','us'],
['depression','World War I, the Great Depression, and the New Deal','Place U.S. entry into World War I, the 1920s, economic contraction, and New Deal responses on a timeline. Recognize key institutions and policies by their purpose.','us',1],
['us-global-role','World War II, Cold War, and U.S. foreign policy','Review U.S. entry into World War II, postwar reconstruction, containment, major Cold War conflicts, and important alliances. Compare military and economic tools of policy.','us',1],
['social-movements','Civil rights and other major social movements','Study the civil rights movement, voting rights, women’s movements, and major immigration changes. Connect activism, court decisions, and legislative outcomes.','us'],
['society','U.S. society, customs, and culture','Review demographic shifts, migration, regional differences, civic institutions, religion and culture, and how they have shaped domestic and foreign policy.','us']
]},
{area:0,name:'World history and geography',bank:'World history & geography',rows:[
['early-world','Early civilizations, empires, and trade networks','Compare major societies in Africa, Asia, Europe, and the Americas. Trace long-distance networks and what moved along them, including ideas, goods, and disease.','early'],
['early-modern','Early modern states, exploration, and colonization','Study the growth of maritime empires, the Columbian exchange, transatlantic slavery, and how colonization reshaped states and economies.','world'],
['revolutions','Global revolutions and industrialization','Place the American, French, Haitian, and major Latin American independence movements in context. Compare industrialization, state-building, and later imperial expansion.','world'],
['world-wars','World wars and the interwar period','Review broad causes, consequences, and changes in international institutions. Connect World War I settlements, the interwar crisis, and the post-1945 order.','world',2],
['decolonization','Decolonization, Cold War, and independence movements','Review postwar independence movements in Africa and Asia, superpower rivalry, nonalignment, and selected regional outcomes. Avoid treating every independence movement as equivalent.','world'],
['global-institutions','UN, alliances, and regional institutions','Distinguish the UN Security Council, General Assembly, and International Court of Justice. Compare those with regional organizations and military alliances as separate types of institution.','un',2],
['map-reading','Maps, coordinates, regions, and borders','Use latitude, longitude, and relative location. Identify major world regions and neighboring countries without relying on alphabetical capital lists alone.','maps',2],
['physical-geo','Physical geography and strategic waterways','Identify major continents, oceans, seas, rivers, mountains, straits, and canals. For each key passage, name the waters it links and explain why routes matter.','maps',2],
['human-geo','Human and economic geography','Connect climate, resources, population, migration, urbanization, and transport to trade and regional relationships. Separate a geographic pattern from its possible causes.','world',2]
]},
{area:0,name:'Economics',bank:'Economics',rows:[
['costs','Scarcity, opportunity cost, and incentives','Identify the next-best alternative forgone. Distinguish an additional cost or benefit from a sunk cost.','econ',3],
['markets','Supply, demand, prices, and elasticity','Predict shifts in price and quantity and distinguish shifts of a curve from movements along it. Know what elastic and inelastic demand imply.','econ',3],
['market-policy','Market failures, taxes, and price controls','Recognize externalities, public goods, competition and market power. Predict shortages under a binding price ceiling and the effects of a tax or subsidy.','econ',3],
['macro-measures','GDP, inflation, unemployment, and growth','Tell nominal from real values; interpret CPI, unemployment, productivity, and GDP. Know what a measure does not capture.','econ'],
['policy','Fiscal policy, monetary policy, and interest rates','Distinguish spending and taxes from central-bank actions. Explain how these tools can affect inflation, output, borrowing, and employment.','econ'],
['international-econ','Trade, comparative advantage, barriers, and exchange rates','Calculate comparative advantage from opportunity costs. Compare tariff and quota effects, and predict what appreciation or depreciation means for buyers and sellers.','econ',3],
['international-systems','International financial institutions and development','Distinguish roles of the IMF, World Bank, and WTO. Review exchange-rate regimes, economic development, and the difference between trade balances and public deficits.','econ']
]},
{area:0,name:'Math and statistics',bank:'Math & statistics',rows:[
['arithmetic','Arithmetic, fractions, decimals, and percentages','Convert between representations, estimate first, and distinguish percent change from percentage-point change. Check whether the base is the original or revised value.','math',0],
['rates','Ratios, rates, proportions, and units','Set up the rate with units, scale a ratio, and solve conversions or time–distance–speed problems. Avoid confusing a group rate with an individual rate.','math'],
['algebra','Basic algebra and applied word problems','Translate plain language into a variable and equation, then check whether the solution has the right sign, units, and magnitude. Include simple linear relationships and totals.','math'],
['tables','Tables, charts, and data interpretation','Read units and axes before comparing values. Distinguish levels, changes, percentages, and absolute differences; watch for truncated axes and changing denominators.','stat'],
['summary-stats','Averages, medians, spread, and weighted means','Choose mean, median, or mode for the question. Explain the effect of outliers, and combine group averages using group sizes rather than averaging averages.','stat',0],
['probability','Probability, conditional events, and independence','Use the right denominator, multiply independent probabilities for joint events, and update the sample space for draws without replacement.','stat',6],
['sampling','Sampling, bias, and correlation','Distinguish a population from a sample, random sampling from random assignment, and association from causation. Spot selection and nonresponse bias.','stat',8]
]},
{area:1,name:'Reading comprehension',bank:'English usage & comprehension',rows:[
['main-idea','Main idea, purpose, and scope','State the author’s overall point before reading the answer options. Distinguish a true supporting detail from a summary that fits the whole passage.','english',4],
['evidence','Evidence, details, and paraphrase','Find the line that supports a claim, then choose the paraphrase that preserves its scope and qualifiers. Distinguish reported evidence from someone’s interpretation.','english',4],
['reading-inference','Inferences and qualified conclusions','Select what follows from the passage, not what could be true in general. Keep words such as may, some, and most intact.','english',4],
['context','Vocabulary in context, tone, and point of view','Infer a word’s meaning from surrounding clues. Distinguish the author’s tone from a viewpoint being quoted or described.','english',4],
['organization','Passage organization and transitions','Identify contrast, cause and effect, and example relationships. Ask what work each sentence or paragraph does in the argument.','english',4]
]},
{area:1,name:'Usage and editing',bank:'English usage & comprehension',rows:[
['agreement','Subject–verb agreement and verb tense','Find the real subject, not the noun nearest the verb. Keep verb tenses consistent unless the timing of events calls for a change.','english',7],
['pronouns','Pronoun case, agreement, and reference','Distinguish subject from object forms and make antecedents clear. When a sentence has two potential referents, revise rather than guessing.','english',7],
['modifiers','Modifiers, parallel structure, and comparisons','Put descriptive phrases next to what they describe, match grammatical forms in a list, and make comparisons between equivalent items.','english',7],
['punctuation','Punctuation and sentence boundaries','Distinguish a fragment, run-on, and complete clause. Review semicolons, colons, commas around nonessential phrases, and apostrophes.','english',7],
['clarity','Concision, word choice, and precise revision','Remove filler without changing the claim. Put the actor and action close together. Check commonly confused words and shifts in meaning.','english',7]
]},
{area:2,name:'Arguments and conclusions',bank:'Logical reasoning',rows:[
['premises','Premises, conclusions, and argument structure','Name the claim the author is trying to establish, then identify the evidence offered for it. Exclude details that are true but irrelevant.','official',5],
['logic-inference','Making inferences and drawing conclusions','Separate what must follow, what is likely, and what merely could be true. Do not strengthen a limited claim beyond its evidence.','official',5],
['assumptions','Necessary and sufficient assumptions','A necessary assumption is one the reasoning needs; a sufficient assumption makes the conclusion follow. For a necessary assumption, try negating it.','official',5],
['justify','Justifying or strengthening a conclusion','Look for evidence that fills the gap between the premises and conclusion. Favor comparative or controlled evidence when an argument makes a causal claim.','official',8],
['weaken','Weakening and evaluating arguments','Identify an alternative explanation, a relevant exception, or evidence that the key comparison is not valid. Ask what missing fact would change your judgment.','official',8]
]},
{area:2,name:'Logical rules and flaws',bank:'Logical reasoning',rows:[
['conditionals','Conditional logic and contraposition','From A implies B, infer not B implies not A. Do not infer B implies A. Translate only if and unless carefully.','official',5],
['quantifiers','Quantifiers, sets, and distinctions','Work carefully with all, some, none, most, and not all. Draw a simple set diagram if it helps; never assume converse membership.','official',5],
['causal','Causal reasoning and competing explanations','Spot selection effects, prior trends, concurrent changes, reverse causation, and confounding. Identify what a suitable comparison group would reveal.','official',8],
['fallacies','Logical flaws, bias, and generalization','Recognize hasty generalization, false choices, inconsistent comparisons, circular arguments, and unrepresentative samples.','official',8],
['constraints','Ordering and constraint puzzles','Turn each rule into a short notation. Eliminate an option as soon as it violates a rule. Distinguish possible from required arrangements.','official']
]}
];
const CATALOG=TOPIC_GROUPS.flatMap(g=>g.rows.map(([id,title,objective,resource,lesson])=>({id,title,objective,resource,lesson,area:g.area,group:g.name,bank:g.bank})));
function filterTopics(area,query){const q=query.trim().toLowerCase();return CATALOG.filter(t=>(area==='all'||t.area===Number(area))&&(!q||(t.title+' '+t.objective+' '+t.group+' '+AREAS[t.area]).toLowerCase().includes(q)));}
function topicMap(){
 const currentArea=Number(new URLSearchParams(location.hash.split('?')[1]||'').get('area'));
 const area=Number.isInteger(currentArea)&&currentArea>=0&&currentArea<AREAS.length?currentArea:0;
 const rows=TOPIC_GROUPS.map(g=>'<details class="catalog-group" data-area="'+g.area+'" open><summary>'+esc(g.name)+' <span class="meta">'+g.rows.length+' topics</span></summary><ul>'+g.rows.map(([id,title,objective,resource,lesson])=>{
  const reviewed=studyStatus(id);
  return '<li data-entry="'+esc(id)+'"><div><a class="topic-link" href="#topic-'+id+'">'+esc(title)+'</a><p class="meta">'+esc(objective)+'</p></div>'+learningBadge(id)+'</li>';
 }).join('')+'</ul></details>').join('');
 const count=CATALOG.filter(t=>studyStatus(t.id)==='Studied').length;
 mount(sourceNote()+'<section class="hero">'+heading('FSOT topic map','CHOOSE YOUR OWN STUDY TOPIC','Browse every public exam area, then choose a specific topic to work on. The State Department lists broad areas, not every possible item; this map breaks those areas into a practical study checklist.')+
 '<p class="meta">'+count+' of '+CATALOG.length+' topics marked studied · <a target="_blank" rel="noopener noreferrer" href="'+RESOURCES.official[1]+'">Official FSOT scope ↗</a></p></section>'+
 '<section class="card catalog"><div class="formline"><label for="catalog-area">Exam area</label><select id="catalog-area">'+AREAS.map((a,i)=>'<option value="'+i+'"'+(i===area?' selected':'')+'>'+esc(a)+'</option>').join('')+'<option value="all">All areas</option></select><label for="catalog-query">Find a topic</label><input type="search" id="catalog-query" placeholder="e.g., exchange rates"></div><p class="meta" id="catalog-count" role="status"></p>'+
 '<div class="actions">'+action('catalog-random','Random topic in view','secondary')+menuButton('study','Back to today’s study','secondary')+'</div><div class="catalog-rows">'+rows+'</div></section>');
 const select=document.getElementById('catalog-area'), query=document.getElementById('catalog-query');
 const matches=()=>filterTopics(select.value,query.value);
 const update=()=>{const ids=new Set(matches().map(t=>t.id));document.querySelectorAll('[data-entry]').forEach(el=>{el.hidden=!ids.has(el.dataset.entry);});document.querySelectorAll('.catalog-group').forEach(el=>{el.hidden=!el.querySelector('li:not([hidden])');});document.getElementById('catalog-count').textContent=ids.size+' matching topics';document.getElementById('catalog-random').disabled=!ids.size;};
 select.addEventListener('change',update);query.addEventListener('input',update);on('catalog-random',()=>{const a=matches();if(a.length)nav('topic-'+a[Math.floor(Math.random()*a.length)].id);});update();
}
function openTopic(id){
 const t=CATALOG.find(x=>x.id===id);if(!t){nav('topics');return;}
 const resource=RESOURCES[t.resource], reviewed=studyStatus(t.id)==='Studied';
 mount('<section class="session">'+heading(esc(t.title),esc(AREAS[t.area]+' / '+t.group))+
 '<article class="card"><h2>What to know</h2><p>'+esc(t.objective)+'</p><p class="meta">The dedicated Field Notes lesson includes a reading, video walkthrough, and quick check.</p><div class="actions"><a class="button secondary" target="_blank" rel="noopener noreferrer" href="'+esc(resource[1])+'">'+esc(resource[0])+' ↗</a>'+
 menuButton('learn-'+t.id,'Open topic lesson')+action('topic-practice','Practice broader topic','secondary')+'</div></article><div class="actions">'+action('reviewed',reviewed?'Unmark reviewed':'Mark topic reviewed','secondary')+menuButton('topics?area='+t.area,'Back to topic list','secondary')+'</div></section>');
 on('reviewed',()=>{setTopicStudied(id,!reviewed);openTopic(id);document.getElementById('reviewed')?.focus();});
 on('topic-practice',()=>start('drill',t.bank,8,0));
}
