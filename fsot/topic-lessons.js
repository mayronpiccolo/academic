'use strict';
// Original Field Notes readings and narrated video scripts.
const TOPIC_LESSONS = {
  "constitution": [
    "The Declaration of Independence states why the colonies broke with Britain. The Articles of Confederation created the first national government, with limited central power. The Constitution replaced that system and established a federal government. The Bill of Rights consists of its first ten amendments.",
    "A question asks which document protects against unreasonable searches. Choose the Bill of Rights: the Fourth Amendment supplies that rule. The Declaration articulates broad principles of liberty, but it is not the source of this constitutional protection.",
    "Match each document to its job: justify independence, organize a confederation, establish the federal government, or protect specific rights.",
    "Which founding document did the Constitution replace as the governing framework?",
    "The Articles of Confederation."
  ],
  "branches": [
    "Congress makes federal laws, the executive implements them, and federal courts decide cases under the Constitution and federal law. Separation assigns different jobs; checks let one branch limit another. A presidential veto, a congressional override, and judicial review are different checks.",
    "Both chambers pass a bill with simple majorities, then the president vetoes it. Congress can still enact the bill, but it must now muster two-thirds support in each chamber. A large House majority cannot compensate for insufficient Senate votes.",
    "When asked about a check, identify who acted first, which branch can respond, and what threshold applies.",
    "Which branch can declare a law unconstitutional when resolving a case?",
    "The judicial branch."
  ],
  "federalism": [
    "Federalism divides authority between the national government and the states. Congress has enumerated powers; the Tenth Amendment reserves powers not delegated to the United States or prohibited to the states to the states or the people. Municipal powers generally derive from state law.",
    "Suppose an otherwise valid federal statute and a state statute give directly conflicting instructions on the same activity. The Supremacy Clause resolves that conflict in favor of federal law. That does not make every state rule on the same subject invalid.",
    "Start by identifying the level of government and its source of authority. Then ask whether the rules actually conflict.",
    "Can both the federal government and states impose taxes?",
    "Yes. Taxing is an example of a concurrent power, subject to constitutional limits."
  ],
  "congress": [
    "Committees examine bills and may recommend changes before floor action. The House and Senate must pass the same text before presenting it to the president. Revenue-raising bills originate in the House, but the Senate may amend them. Each chamber also has distinct oversight responsibilities.",
    "If members want to remove a federal officer for impeachable misconduct, the House brings the charges through impeachment. The Senate then conducts the trial. Conviction requires two-thirds of senators present, so a House vote to impeach does not itself remove the officer.",
    "Learn the House and Senate as a pair: House originates revenue bills and impeaches; Senate tries impeachments and considers nominations and treaties.",
    "Do different House and Senate versions of a bill go directly to the president?",
    "No. Both chambers must pass identical text first."
  ],
  "executive": [
    "The president directs the executive branch and conducts diplomacy, but presidential authority has limits. Congress declares war and controls appropriations. An executive order directs executive action under existing authority; it is not legislation. The Senate gives advice and consent on treaties.",
    "Suppose the president negotiates an Article II treaty and 90 senators are present for the vote. At least 60 must concur for Senate consent. Senate consent is not itself presidential ratification, and this constitutional procedure does not apply to every international agreement.",
    "Identify the instrument first: executive order, statute, or treaty. Then ask which institutions must act before it takes effect.",
    "How many votes are needed for Article II treaty consent if 84 senators are present?",
    "56, since the requirement is two-thirds of the senators present."
  ],
  "courts": [
    "Federal district courts generally hear trials; appellate courts generally review the record for legal errors rather than rehear witnesses. Federal courts have limited jurisdiction, while state courts handle many disputes under state law. Judicial review lets courts assess constitutionality in cases before them.",
    "A district judge allegedly applied the wrong legal standard in a federal case. The usual next step is an appeal to the federal court of appeals. That court reviews the ruling on the existing record; it ordinarily does not conduct a second trial.",
    "Separate which court may hear the dispute from what kind of review it performs: trial, appeal, or constitutional review.",
    "What did Marbury v. Madison establish about acts of Congress?",
    "It established that the Supreme Court can decline to enforce an act of Congress that conflicts with the Constitution."
  ],
  "rights": [
    "Civil liberties protect freedoms from government interference. Civil rights concern equal treatment and protection. The Thirteenth Amendment abolished slavery subject to a punishment exception. The Fourteenth addresses citizenship, due process, and equal protection; the Fifteenth bars race-based denial of voting rights.",
    "A state agency treats similarly situated applicants differently on the basis of race. The constitutional provision directly addressing unequal treatment by the state is the Fourteenth Amendment’s Equal Protection Clause. The relevant clause differs from the First Amendment’s protection of speech.",
    "Name the right, who is restricting it, and the exact amendment or statute. Avoid using “the Bill of Rights” as a catchall.",
    "Which amendment bars denial of voting rights on account of race, color, or previous condition of servitude?",
    "The Fifteenth Amendment."
  ],
  "elections": [
    "Primaries help choose candidates for a party’s nomination; general elections choose officeholders. The presidential contest uses electoral votes, not the nationwide popular vote alone. House representation is apportioned by population, while each state has two senators. Interest groups seek influence without nominating candidates as parties do.",
    "A state has eight House seats and two senators. It therefore has ten presidential electors, one for each member of its congressional delegation. A more populous state can gain House seats through reapportionment, but its number of senators stays the same.",
    "Read the office and stage of the election first. A presidential general election works differently from a House race or a primary.",
    "How many electors does a state with three House seats have?",
    "Five: three for its House seats plus two for its Senate seats."
  ],
  "public-policy": [
    "An authorization law establishes or continues a program and sets its terms. An appropriation provides legal authority to commit public funds for specified purposes. Implementation is a separate step: federal agencies and, in some programs, state or local partners carry out the policy.",
    "A bill authorizes a grant program but provides no funding, and no other funds are legally available. The administering agency cannot make grant commitments solely because the program exists. Congress must provide the relevant budget authority before such commitments can be made.",
    "For any program, ask three separate questions: who made the rule, who provided funds, and who actually runs it?",
    "An agency has only an authorization that provides no budget authority. Can it make grant commitments based on that authorization alone?",
    "No. It needs an appropriation or another valid source of budget authority."
  ],
  "founding-era": [
    "Britain’s efforts to raise revenue after the French and Indian War sharpened colonial disputes over taxation and representation. Fighting began in 1775 and independence was declared in 1776. The Articles of Confederation governed first; the Constitution later established a stronger federal government.",
    "Given the Stamp Act, the Declaration, and the Constitution, order them 1765, 1776, and 1787. That sequence shows the shift from a dispute within the British Empire to a break with Britain and then a redesign of American government.",
    "Anchor the era to three changes: parliamentary taxation, declared independence, and a new governing framework. Place unfamiliar events between those anchors.",
    "Did fighting in the Revolutionary War begin before or after independence was declared?",
    "Before. Fighting began in 1775; the Declaration was adopted in 1776."
  ],
  "early-republic": [
    "Expansion involved purchases and treaties, but also displacement and conflict. The Louisiana Purchase in 1803 transferred France’s claim to vast territory. Indigenous nations remained present and politically distinct. As new territories moved toward statehood, disputes over slavery and federal power sharpened.",
    "The Louisiana Purchase increased U.S. control of the Mississippi River corridor and New Orleans, important for shipping western produce. It was a transaction with France, not consent from the Indigenous nations whose homelands were encompassed by its boundaries.",
    "For each expansion event, identify the land, the transfer or removal mechanism, and the people whose authority or lives changed.",
    "From which country did the United States acquire the Louisiana Purchase in 1803?",
    "France."
  ],
  "civil-war": [
    "The expansion of slavery deepened sectional conflict before Southern secession and the Civil War. Wartime emancipation changed the war’s course and aims. Reconstruction brought constitutional changes to slavery, citizenship, and voting, but violence and discriminatory laws undermined enforcement of those rights.",
    "The 1863 Emancipation Proclamation applied to designated areas in rebellion, not every place where slavery existed. The Thirteenth Amendment reached nationwide, abolishing slavery and involuntary servitude except as punishment for crime following conviction. The two documents differ in scope and legal form.",
    "Distinguish a wartime proclamation from a constitutional amendment, and distinguish a right written into law from the ability to exercise it.",
    "Which came first, the Emancipation Proclamation or ratification of the Thirteenth Amendment?",
    "The final Emancipation Proclamation took effect in 1863. The amendment was ratified in 1865."
  ],
  "industrialization": [
    "Railroads and factories expanded national markets and drew workers to growing cities. Immigrants and internal migrants supplied labor, while harsh working conditions spurred organizing. Progressive reforms used public regulation to address problems such as unsafe products, political corruption, and dangerous workplaces.",
    "A union negotiates with an employer for shorter hours, while a legislature requires safety inspections in factories. Both respond to industrial conditions, but the first uses collective bargaining across a workplace and the second establishes a rule enforceable by government.",
    "Sort the evidence into economic change, worker response, and government reform. Then connect each response to the problem it addresses.",
    "Is a statewide safety inspection requirement an example of collective bargaining or public regulation?",
    "Public regulation. Collective bargaining is negotiation between workers’ representatives and employers."
  ],
  "depression": [
    "The United States entered World War I in 1917. The 1920s brought growth alongside underlying weaknesses, and the economy contracted severely after 1929. New Deal measures addressed distinct needs: immediate relief, economic recovery, and reforms meant to reduce future insecurity.",
    "If the question asks how the New Deal addressed bank runs, choose federal deposit insurance, not Social Security. Deposit insurance protected covered bank deposits; the 1935 Social Security Act established old-age benefits and a federal-state unemployment insurance framework.",
    "Group New Deal measures by the problem they address. Jobs, bank confidence, and retirement income call for different policies.",
    "Which came first: U.S. entry into World War I or the 1929 stock market crash?",
    "U.S. entry into World War I, in 1917."
  ],
  "us-global-role": [
    "The United States entered World War II in 1941 after Japan attacked Pearl Harbor. After 1945, it helped build postwar institutions and adopted containment to limit the spread of Soviet influence. The strategy used military alliances, security assistance, and economic aid.",
    "If a prompt describes resources to help rebuild European economies, identify the Marshall Plan. If it describes a North Atlantic collective defense commitment, identify NATO. Both were part of the postwar response to Soviet influence, but they worked through different instruments.",
    "For each Cold War policy, identify the objective, the instrument, the region, and whether the United States acted with allies.",
    "Which policy was designed to support Western European economic recovery after World War II?",
    "The Marshall Plan, formally the European Recovery Program."
  ],
  "social-movements": [
    "Social movements can combine organizing, protest, litigation, and lobbying. Their gains may take different legal forms: court decisions, statutes, or constitutional amendments. The civil rights movement, the women’s suffrage movement, and immigration reform each changed institutions through different combinations of these tools.",
    "Brown v. Board of Education was a 1954 Supreme Court decision against public school segregation. The 1964 Civil Rights Act was a law addressing discrimination in areas including public accommodations and employment. The 1965 Voting Rights Act strengthened federal enforcement against racial barriers to voting.",
    "Connect each movement to its goal and the institution that acted. A court judgment, statute, and constitutional amendment are not interchangeable.",
    "Which constitutional amendment prohibited denial of voting rights on account of sex?",
    "The Nineteenth Amendment, ratified in 1920."
  ],
  "society": [
    "Regional economies, institutions, and cultural practices change when people move. Internal migration redistributes people within a country; immigration crosses national borders. To explain a demographic shift, look for both pressures in the place of origin and opportunities in the destination.",
    "During the Great Migration, many Black Americans moved from the South to cities in other regions. Jim Crow and racial violence pushed people to leave; industrial jobs helped draw them elsewhere. The migration reshaped politics and culture without eliminating discrimination.",
    "For a migration question, identify origin, destination, push and pull factors, and one effect. Check whether any national border was crossed.",
    "Was the Great Migration primarily an example of U.S. immigration or internal migration?",
    "Internal migration. People moved mainly from the U.S. South to other parts of the United States."
  ],
  "early-world": [
    "Ancient and medieval trade networks linked societies without requiring one traveler to cross the entire route. Overland caravans and seasonal sea voyages moved commodities, technologies, beliefs, and sometimes diseases. Distinguish the empire that controlled a route from the merchants and intermediaries who used it.",
    "Gold and salt moved through trans-Saharan networks that linked West African states to North Africa. On a map, the Sahara separates these regions physically, but caravan routes connected them economically. That connection helps explain the growth of commercial centers such as Timbuktu.",
    "When comparing early networks, identify the route, the goods or ideas it carried, and the places it connected.",
    "Which route connected West African gold-producing regions and markets in North Africa?",
    "The trans-Saharan caravan network. Its routes crossed the Sahara and linked West Africa to North Africa."
  ],
  "early-modern": [
    "Early modern maritime empires connected the Atlantic and, through routes around Africa and across the Pacific, many other regions. The Columbian Exchange moved crops, animals, and pathogens between hemispheres. European colonization also dispossessed Indigenous peoples and expanded coerced labor, including the transatlantic trafficking of enslaved Africans.",
    "Potatoes moved from the Americas to Europe, while horses arrived in the Americas from Europe. These movements illustrate the Columbian Exchange. The forced transport of enslaved Africans across the Atlantic belongs to the same historical era but was organized human trafficking, not voluntary migration.",
    "Track what moved, in which direction, and under what conditions. Trade, biological exchange, and forced migration are not interchangeable.",
    "European diseases spread in the Americas after contact. What process does this illustrate?",
    "The Columbian Exchange. Pathogens, as well as crops and animals, moved between regions after sustained contact."
  ],
  "revolutions": [
    "The American, French, and Haitian revolutions all challenged established authority, but their central conflicts and outcomes differed. American independence broke colonial ties; the French Revolution challenged monarchy and inherited privilege; the Haitian Revolution overthrew slavery and French colonial rule. Industrialization later transformed production, labor, and state power.",
    "If you are comparing France and Haiti, start with the institutions each movement confronted. France's revolution began in 1789 and challenged the old political order. A revolt by enslaved people began in Saint-Domingue in 1791, eventually leading to independent Haiti in 1804.",
    "Anchor each revolution in who challenged whom, what institutions changed, and whether it created a new sovereign state.",
    "Of the American, French, and Haitian revolutions, which directly ended slavery in the colony that became independent?",
    "The Haitian Revolution. It overthrew slavery and French colonial rule in Saint-Domingue."
  ],
  "world-wars": [
    "Keep three phases separate: World War I and its settlement, the interwar period, and the order built after World War II. The interwar period saw economic shocks, revisionist powers, and weakness in collective security. None of those factors alone explains the outbreak of the second war.",
    "The post–World War I settlement established the League of Nations. After World War II, the United Nations took a different institutional form, with a Security Council that had permanent members. If a question pairs the League with 1945, the chronology is wrong.",
    "Use the peace settlement, economic crises, and new institutions as timeline anchors, not as a single chain of inevitable causes.",
    "Which came first: the United Nations, or the League of Nations?",
    "The League of Nations came first, after World War I. The United Nations was founded in 1945."
  ],
  "decolonization": [
    "Decolonization accelerated after World War II, but each territory followed a different path. Some gained negotiated independence, while others fought prolonged wars. Cold War competition affected several transitions without explaining every local movement. Nonalignment gave some newly independent governments a way to resist formal bloc commitments.",
    "Ghana became independent from Britain in 1957 following sustained political mobilization and negotiations. Algeria became independent from France in 1962 after a long war. Both were African independence movements, but treating the methods and political conditions as identical would erase the key contrast.",
    "For each case, name the colonial power, the route to independence, and whether Cold War alignment helps explain it.",
    "Does joining the Non-Aligned Movement mean a state had no contact with either Cold War superpower?",
    "No. Nonalignment meant avoiding formal alignment with a bloc, not ending diplomatic or economic relations with major powers."
  ],
  "global-institutions": [
    "The UN General Assembly gives each member state one vote and generally makes recommendations. The Security Council has primary responsibility for international peace and security and can adopt binding measures. The International Court of Justice decides disputes between states when it has jurisdiction and issues advisory opinions.",
    "Suppose two states submit a treaty dispute to a court through a valid agreement. The International Court of Justice is the relevant UN body, rather than the Security Council. The clue is that the states seek an adjudicated legal decision.",
    "Match the task to the institution: debate and recommendations, peace and security measures, or adjudication of legal disputes.",
    "What distinguishes NATO from the UN General Assembly?",
    "NATO is a collective-defense alliance. The UN General Assembly is a deliberative body representing all UN member states."
  ],
  "map-reading": [
    "Latitude gives angular distance north or south of the equator; longitude gives angular distance east or west of the prime meridian. Read coordinates in order and pay attention to hemisphere. A political boundary separates jurisdictions, while a geographic region can cross multiple national boundaries.",
    "Compare a point at 20° N, 10° W with one at 20° N, 25° W. Both points lie on the same latitude, so neither is farther north. The second is farther west because its west longitude is larger.",
    "Read latitude before longitude, identify each hemisphere, and compare one coordinate at a time to avoid reversing directions.",
    "Is a point at 35° S north or south of one at 20° S on the same meridian?",
    "It's farther south. In the Southern Hemisphere, a larger south latitude is farther from the equator."
  ],
  "physical-geo": [
    "A strait is a naturally narrow water passage; a canal is constructed. Both can act as chokepoints when shipping concentrates in limited routes. To understand why a passage matters, identify the waters it connects and how much farther cargo would travel if it closed.",
    "The Suez Canal links the Mediterranean Sea and the Red Sea, shortening many trips between Europe and Asia. A ship that cannot use Suez may have to go around southern Africa, increasing distance, travel time, and fuel use.",
    "For each waterway, remember its two endpoints and the longer alternative route. The route explains its strategic value.",
    "Which oceans does the Panama Canal connect, directly or through adjoining waters?",
    "It links the Atlantic, via the Caribbean Sea, with the Pacific Ocean."
  ],
  "human-geo": [
    "Human geography studies where people, settlements, and economic activities are located and why. Geography shapes opportunities through climate, resources, and transport costs, but laws, investment, and history also matter. A concentration of economic activity near ports is a pattern; explaining it requires evidence.",
    "Two coastal cities have deep harbors, but only one grows into a major freight hub. Direct rail links to inland warehouses are one plausible explanation. Harbor depth alone cannot explain the difference because both cities have that physical advantage.",
    "Separate what you observe from why it happens. Look for both physical conditions and human decisions in the explanation.",
    "If more people move to a country's cities, has the country necessarily experienced international immigration?",
    "No. Urban growth can result from internal migration, natural population increase, or changes in boundaries, not just international immigration."
  ],
  "costs": [
    "Scarcity means using a resource one way prevents using it another. The opportunity cost is the value of the best alternative forgone, not the total value of all alternatives. Marginal analysis compares additional benefits and costs; a sunk cost is already incurred and cannot be recovered.",
    "You can attend a free event or complete a paid shift worth $60. If the shift is your best alternative, its earnings are an opportunity cost of attending. A nonrefundable fee paid yesterday is sunk, so it should not determine which option you take today.",
    "Choose using future costs and benefits. Count the next-best alternative you give up, and ignore irrecoverable past spending.",
    "A prepaid movie ticket is nonrefundable. Which matters more for deciding whether to go: its purchase price or what you could do instead?",
    "What you could do instead. The ticket price is sunk; your best alternative use of the time is an opportunity cost."
  ],
  "markets": [
    "A change in the good's own price causes a movement along a demand curve. A change in income, tastes, or the price of a related good can shift the curve. Elasticity measures responsiveness: if quantity demanded changes proportionally more than price, demand is elastic.",
    "Suppose demand for train tickets increases while supply stays unchanged and slopes upward. At the old price, buyers want more seats than sellers offer. The new equilibrium has a higher price and more seats sold; buyers' changed preferences shifted demand.",
    "Name what moved first, then draw the curve that shifts. Read the new price and quantity at the intersection.",
    "Price rises 5%, and quantity demanded falls 10%, measured using the same percentage convention. Is demand elastic or inelastic?",
    "Elastic. The absolute price elasticity is 10% divided by 5%, or 2, which is greater than 1."
  ],
  "market-policy": [
    "Private markets need not account for costs imposed on others, such as pollution, and can undersupply goods that people cannot easily be excluded from using. Taxes or subsidies may change incentives. Price controls instead constrain trades by setting a legal ceiling or floor.",
    "The market-clearing rent is $1,500, and a maximum rent of $1,200 is enforced. With downward-sloping demand and upward-sloping supply, more households seek apartments and fewer units are offered than at equilibrium. Quantity demanded exceeds quantity supplied, so the ceiling creates a shortage.",
    "A price ceiling binds only below equilibrium. A policy aimed at external costs should change incentives at the source.",
    "A factory's emissions harm nearby households, but the price of its product does not reflect their loss. What market failure is this?",
    "A negative externality: part of the cost of production falls on people outside the transaction."
  ],
  "macro-measures": [
    "GDP measures final production within an economy over a period. Nominal GDP uses current prices; real GDP adjusts for price changes. The CPI tracks prices for a consumer basket. The unemployment rate divides people who are unemployed and seeking work by the labor force.",
    "An economy makes the same quantities as last year, but all output prices rise 10%. Nominal GDP rises 10%, while real GDP is unchanged. The economy did not produce more; higher prices account for the entire increase in its dollar value.",
    "Before interpreting a statistic, identify its denominator and ask whether prices, quantities, or both could account for the change.",
    "If someone stops seeking work and leaves the labor force without getting a job, can the unemployment rate fall?",
    "Yes. If a previously unemployed person leaves the labor force, both counts fall, and the rate can decline without a new job."
  ],
  "policy": [
    "Fiscal policy changes government spending or taxes. Monetary policy works through central bank measures that influence borrowing costs, financial conditions, and demand. Expansionary measures may support output and jobs; tightening may slow inflation. Effects depend on conditions and can take time to appear.",
    "If a central bank raises its policy rate, bank funding costs and many borrowing rates may rise. A business might postpone an equipment purchase, easing demand. This is monetary tightening. Congress reducing government purchases would also reduce demand, but through fiscal policy.",
    "Identify both the decision-maker and the instrument. A similar effect on spending does not make two policies the same.",
    "Legislators enact a tax cut. Is that fiscal policy or monetary policy?",
    "Fiscal policy. It changes government revenue; the central bank did not change borrowing conditions through a monetary policy tool."
  ],
  "international-econ": [
    "Comparative advantage means giving up less of another good, even if a trading partner can produce more of everything. Tariffs tax imports; quotas limit import quantities. If a currency appreciates, foreign goods cost less in domestic currency, other prices held fixed.",
    "In the same time, A can make 12 shirts or 6 bags; B can make 8 shirts or 8 bags. A gives up half a bag per shirt, B one bag. A has comparative advantage in shirts; B has it in bags.",
    "Compute one good's cost in units of the other before choosing comparative advantage. Productivity alone does not decide it.",
    "If one U.S. dollar buys more euros than before, what happens to the dollar price of a €100 product, with the euro price fixed?",
    "It falls. The dollar appreciated against the euro, so fewer dollars are needed to buy €100."
  ],
  "international-systems": [
    "The IMF focuses on international monetary stability and can lend to members facing balance-of-payments problems. The World Bank finances development. The WTO handles rules for trade among its members. Separate a government budget deficit from a trade deficit: their accounts measure different flows.",
    "A government needs external financing while facing a balance-of-payments crisis. The IMF is the best match among these institutions. A long-term water infrastructure project would instead fit the World Bank's development role; a formal trade dispute would point to the WTO.",
    "Match the institution to the problem: macroeconomic financing, long-term development, or international trade rules. Do not combine separate balance sheets.",
    "Can a country run a government budget surplus and still have a trade deficit?",
    "Yes. A budget surplus means government revenue exceeds spending, while a trade deficit means imports exceed exports."
  ],
  "arithmetic": [
    "A fraction, decimal, and percent can express the same share: one fourth equals 0.25 or 25 percent. For percent change, divide the difference by the starting value. For percentage-point change, subtract the two percentages directly. Always identify the base before calculating.",
    "A program’s completion rate rises from 40 percent to 50 percent. That’s 10 percentage points. Relative to the original 40 percent, the rise is 10 divided by 40, or 25 percent. The two answers describe different comparisons.",
    "Write the original value under the change before calculating. Then estimate the answer so a misplaced decimal stands out.",
    "A budget falls from $80,000 to $68,000. What is the percent decrease?",
    "15 percent. The decrease is $12,000, divided by the original $80,000."
  ],
  "rates": [
    "A ratio compares two quantities. A unit rate gives the amount per one unit, such as miles per hour. A proportion says two ratios are equal. Keep the order and units consistent. When converting, multiply by a factor that cancels the unwanted unit.",
    "A team processes 36 forms in three hours at a steady rate. Divide to get 12 forms per hour. In five hours, the same team would process 60 forms. This is the team’s rate, not the rate of each person.",
    "Write units next to every number. If the units that remain don’t match the question, reconsider which quantity goes on top.",
    "At a steady 45 miles per hour, how far do you travel in 40 minutes?",
    "30 miles. Forty minutes is two thirds of an hour, and 45 times two thirds equals 30."
  ],
  "algebra": [
    "Define the unknown in words before giving it a letter. Translate the story into an equation: a fixed charge plus a per-unit charge times the number of units equals the total. Undo operations in reverse order, doing the same thing on both sides.",
    "An event costs $120 to reserve, plus $8 per guest. The total is $360. The amount left after the fixed charge is $240, which covers 30 guests. Check by adding $120 to 30 times $8; the result is $360.",
    "Plug the result back into the original story. Check that the number has the right units and makes sense in context.",
    "A service charges $30 up front and $12 per hour. A bill totals $102. How many hours were billed?",
    "Six hours. Subtract $30 from $102, then divide $72 by $12 per hour."
  ],
  "tables": [
    "Read the chart title, axes, legend, units, and time period before interpreting the shape. A changing denominator can make counts and rates move in opposite directions. A truncated vertical axis can exaggerate a visual difference without changing the reported values.",
    "Office A approved 90 of 100 applications. Office B approved 100 of 125. Office B approved more applications, but Office A had the higher approval rate: 90 percent versus 80 percent. The answer depends on whether you want counts or shares.",
    "Restate the question as a count, share, or change before taking numbers from a table. Compare the same units across groups.",
    "Visits rose from 1,000 to 1,200 while visitors making purchases rose from 200 to 210. What happened to the purchase rate?",
    "It fell from 20 percent to 17.5 percent, even though the number of purchasers rose."
  ],
  "summary-stats": [
    "The mean shares the total evenly; the median is the middle of sorted values; the mode is the most frequent value. The range is the largest minus the smallest. Extreme values can pull the mean away from the middle. Weight each group’s mean by its size.",
    "Three people average 80 points and seven average 90. The combined mean is 87, not 85: add the group totals of 240 and 630, then divide by 10. The larger group contributes more to the result.",
    "For a combined mean, rebuild the total from the separate groups first. For a median, sort the values before picking the middle.",
    "For the values 2, 3, 3, 5, and 22, what are the median and range?",
    "The median is 3. The range is 22 minus 2, or 20."
  ],
  "probability": [
    "Probability is favorable outcomes divided by possible outcomes when outcomes are equally likely. A conditional probability uses only cases that satisfy the condition. Independent events leave each other’s probabilities unchanged. For two events both happening, multiply the first probability by the probability of the second given the first.",
    "A bag has three blue and two red tickets. Draw twice without replacing the first ticket. The chance of two blues is three fifths times two fourths, or three tenths. After the first blue, both the blue count and the total have dropped.",
    "For a second draw or a given condition, rewrite the available sample before choosing the numerator and denominator.",
    "With replacement, what is the chance of drawing two blue tickets from that same bag?",
    "Nine twenty-fifths, or 36 percent. Each draw has a three-fifths chance because the ticket goes back."
  ],
  "sampling": [
    "Random sampling helps a sample represent a population; random assignment helps create comparable treatment groups. They solve different problems. A volunteer poll can be unrepresentative even when thousands respond. An association can reflect a third factor instead of either variable causing the other.",
    "An optional poll finds that commuters who bike report better mood. It does not show biking caused the difference. People in better health may be more likely to bike, and particular commuters may be more likely to answer the poll.",
    "Ask how people entered the sample and how they entered each comparison group. Those answers tell you what conclusions the design can support.",
    "A program randomly assigns volunteers to two activity groups. Does that make the volunteers representative of all residents?",
    "No. Random assignment helps compare the activity groups; it does not fix how the volunteers were recruited."
  ],
  "main-idea": [
    "The main idea is the claim that best accounts for the passage as a whole. A detail can be accurate without being the main idea. Purpose asks what the author is doing: explaining a change, making a recommendation, questioning an interpretation, or something else.",
    "A memo lists lost bookings due to two scheduling systems, explains that their records differ, and recommends consolidating them. Its purpose is to argue for one shared system. ‘The records differ’ is true, but explains only one piece of that recommendation.",
    "Summarize the entire passage in one line before looking at choices. Reject any answer that covers just one example or claims more.",
    "A note gives two reasons a public meeting was poorly attended and proposes a hybrid format. Is ‘Public meetings can be poorly attended’ its main point?",
    "No. The note diagnoses one meeting’s turnout to make a case for trying a hybrid format."
  ],
  "evidence": [
    "An evidence question asks you to locate what the passage actually says, not to decide whether the claim is convincing. When you paraphrase, preserve its time period, population, quantity, and certainty. A report about two offices last month is not evidence about every office every month.",
    "Suppose the text says that ‘two suburban branches reported shorter waits in June.’ A faithful paraphrase is ‘Two suburban branches said their June waits were shorter.’ Saying ‘The program shortened waits at suburban branches’ adds causation and drops the sample limit.",
    "Before choosing, point to the source sentence. Match who, when, how many, and whether the author reports or explains a change.",
    "Text: ‘Among households that returned the survey, about half preferred text reminders.’ Does this establish that half of all households preferred them?",
    "No. ‘Among households that returned the survey’ limits the result to respondents."
  ],
  "reading-inference": [
    "A good reading inference makes one small, defensible step beyond the literal wording. Separate what the passage proves from what it merely supports. Watch for words that inflate certainty or scope: certainly, caused, everyone, and always usually demand stronger support than may or some.",
    "Saturday visitors stayed longer than weekday visitors, but the museum recorded no information about what people came to see. It is reasonable to infer that weekend and weekday visit lengths differed in the sample. It would be speculation to say why.",
    "Find the lines that support the inference, then check for a plausible reading under which your preferred answer would be false.",
    "Library visits rose after evening hours were added, and a nearby branch closed in the same week. Can the passage establish which change drove the rise?",
    "No. Either change, both, or another factor could explain the increase."
  ],
  "context": [
    "Start with the neighboring sentences, not the word’s most familiar definition. Examples, contrasts, and consequences help establish which meaning fits. Tone belongs to the author unless the question specifies another speaker. Quoting a harsh view does not automatically mean the author endorses it.",
    "‘A municipal officer called the proposal reckless; however, the pilot was deliberately modest and reversible.’ Reckless is the officer’s judgment. The narrator’s contrast pushes back on that judgment. Here, modest is about limited scale, not personal humility or a specific price.",
    "Replace the unfamiliar word with a plain synonym, reread, and identify whose voice is responsible for each evaluative phrase.",
    "‘The reviewer deemed the plan ambitious, yet the author described it as only a first step.’ Who says it is ambitious?",
    "The reviewer. The author presents the plan more cautiously."
  ],
  "organization": [
    "Transitions signal how ideas connect. ‘However’ introduces a contrast or limitation; ‘therefore’ draws a conclusion; ‘for example’ names an instance. Ask what the sentence does in this passage, rather than describing its topic alone. A sentence may qualify a claim without reversing it.",
    "‘Phone appointments are convenient. However, they can be difficult for callers with poor connections. For example, a dropped call may require rejoining the queue.’ The second sentence qualifies the convenience claim; the third illustrates the access problem with one concrete case.",
    "Write a verb beside each paragraph: introduces, illustrates, contrasts, qualifies, or recommends. Your map should explain why each part appears where it does.",
    "What does ‘nevertheless’ do in ‘The forecast remained uncertain; nevertheless, the team prepared a backup site’?",
    "It contrasts the team’s decision to prepare with the uncertainty that might have discouraged action."
  ],
  "agreement": [
    "Find the subject and main verb before considering the nearest noun. Phrases beginning with of, along with, or including often describe the subject without changing its number. When editing tense, check the timeline first: different events can legitimately require different tenses.",
    "‘The list of approved vendors was updated yesterday and is now online.’ List is the singular subject of was and is. The past tense describes the completed update; the present tense describes the list’s current status. The change in tense is justified.",
    "Bracket the words between subject and verb, then read the core sentence aloud. Check time markers separately from agreement.",
    "Complete the sentence: ‘The results from the latest survey ___ available now.’ Is or are?",
    "Are. The subject is the plural noun results; survey is part of a modifying phrase."
  ],
  "pronouns": [
    "Use I, he, she, and they for subjects; me, him, her, and them usually serve as objects. In compounds, temporarily remove the other name to test the case. If two nouns could be the antecedent, repeating the intended noun is often the cleanest fix.",
    "‘The coordinator sent Amira and me the memo’ remains grammatical when shortened to ‘sent me the memo.’ By contrast, ‘When Amira called Leila, she had a question’ leaves the person unclear. Repeating the intended name resolves that ambiguity.",
    "Test case by removing the other person’s name. For reference, ask who each pronoun points to and whether another reading is plausible.",
    "‘The manager gave the spare badge to Carlos and ___.’ Choose I or me.",
    "Me. The pronoun is an object of the preposition to."
  ],
  "modifiers": [
    "A modifier should sit next to the person or thing it describes. An opening action phrase usually describes the subject immediately after it. Keep list items in the same grammatical form, and compare like with like: costs with costs, staff with staff.",
    "‘After inspecting the site, the team revised the checklist.’ The team did the inspecting. ‘The team revised the checklist to clarify rules, list contacts, and set deadlines’ is parallel because clarify, list, and set use the same grammatical form.",
    "Underline the actor after an opening phrase. Then scan lists for matching forms and ask whether items on both sides of a comparison match.",
    "Fix this comparison: ‘The north office’s response time is shorter than the south office.’",
    "‘The north office’s response time is shorter than the south office’s.’ It compares response times rather than a time with an office."
  ],
  "punctuation": [
    "Two independent clauses need a period, a semicolon, or a comma plus a coordinating conjunction. A comma alone creates a splice. A colon can introduce a list after a complete clause. Bracket a nonessential phrase with commas when it adds information rather than identifies its subject.",
    "‘The form arrived late; we accepted it anyway.’ Each side can stand as a sentence. A colon works in ‘Please check two fields: date and signature.’ Don’t put a colon immediately after a verb that still needs its object.",
    "First count complete clauses. Then choose the punctuation that marks their relationship instead of just inserting a comma where you pause.",
    "Is ‘The meeting ended, the committee issued a statement’ correctly punctuated?",
    "No. Use a semicolon or period, or write ‘The meeting ended, and the committee issued a statement.’"
  ],
  "clarity": [
    "A good revision cuts words but preserves what actually happened, who acted, and how certain the claim is. Put the actor and action close together when the actor matters. Replace vague or inflated expressions only with words that preserve their meaning.",
    "‘Owing to the fact that the report could not be verified, the team postponed its release’ can become ‘The team postponed the report because it couldn’t verify it.’ The revision should not say the team canceled the report or proved it wrong.",
    "Mark the actor, action, and qualifier first. Shorten around them; then compare both versions for any change in meaning or certainty.",
    "Does changing ‘The proposal could reduce wait times’ to ‘The proposal will reduce wait times’ improve the sentence without changing its meaning?",
    "No. Will makes a stronger prediction than could."
  ],
  "premises": [
    "A conclusion is the claim the argument asks you to accept. Premises are the reasons offered for accepting it. Some statements merely supply context, and an intermediate conclusion can also support a final one. To separate them, ask which statement answers ‘Why should I believe that?’",
    "‘Two recent drills ran overtime because requests reached two desks. A single routing desk would remove the duplicate step, so the team should test one desk next month.’ The drill result is evidence; the final recommendation is the conclusion.",
    "Label the final claim first. Draw an arrow from each supporting reason toward it, leaving context without a supporting role unmarked.",
    "‘The old bulbs fail often. Replacements require a lift, so switching to longer-lived bulbs should reduce maintenance visits.’ What is the conclusion?",
    "Switching to longer-lived bulbs should reduce maintenance visits."
  ],
  "logic-inference": [
    "A must-be-true answer holds in every situation consistent with the premises. A likely answer has support but can fail; a possible answer only needs a single compatible situation. Make sure the option matches the task, especially when premises refer to subsets or leave cases unspecified.",
    "‘All evening sessions require registration. Some registered sessions are free.’ Which evening sessions are free? We cannot tell. The free registered sessions could be daytime sessions. The one firm inference is that an unregistered session cannot be an evening session.",
    "Try inventing one counterexample that keeps the premises true. If you succeed, the candidate answer is not a necessary conclusion.",
    "Every local courier wears a badge. Noor wears a badge. Must Noor be a local courier?",
    "No. Someone outside that group might also wear a badge."
  ],
  "assumptions": [
    "A necessary assumption is something the argument relies on. Negate the choice and check whether the reasoning breaks. A sufficient assumption is stronger: when added to the premises, it makes the conclusion follow. An assumption can be necessary, sufficient, both, or neither.",
    "‘A second desk will reduce waits because it will serve extra visitors.’ One necessary assumption is that it can serve at least some additional visitors during the period being discussed. But that alone is insufficient: added capacity might not overcome delays elsewhere.",
    "For necessary, negate the candidate. For sufficient, grant the candidate and see whether any compatible situation still defeats the stated conclusion.",
    "An office expects replacing paper notices with email to reach more customers. Is it a necessary assumption that it has a usable email route to at least some customers?",
    "Yes. If no customers can receive its emails, email cannot increase reach through that route."
  ],
  "justify": [
    "A strong supporting fact addresses the gap between evidence and conclusion. For a causal claim, look for a fair comparison that keeps other changes as similar as possible. For a prediction, look for evidence that the mechanism worked under conditions like those in the proposed use.",
    "A manager says shorter forms reduce abandoned applications. The most helpful result would compare otherwise equivalent applicants assigned shorter or longer forms by chance and measure abandonment. Staff saying they like shorter forms does not test the outcome in question.",
    "State the claim and its gap in one sentence. Choose the added fact that makes the claimed outcome or explanation more credible.",
    "A city predicts that sending permit reminders will improve on-time renewal. Would a comparison of similar users randomly assigned to get reminders be stronger than a survey of staff opinions?",
    "Yes. It directly tests the proposed effect on renewal behavior."
  ],
  "weaken": [
    "To weaken an argument, make its conclusion less convincing given the stated evidence. You do not need to prove the conclusion false. Look for a competing cause, a biased comparison, a relevant exception, or a measure that fails to capture what the conclusion claims.",
    "An office attributes a drop in complaints to a new help desk. Learning that the new system also stopped recording many minor complaints weakens the case: the counted complaints could fall even if users’ experiences did not improve.",
    "Find the bridge from evidence to claim. Then test whether a proposed fact breaks that bridge, rather than merely sounding negative.",
    "Sales increased after a shop trained employees. Would learning that the shop cut prices on the same day weaken the causal claim about training?",
    "Yes. A price cut offers a plausible alternative explanation for higher sales."
  ],
  "conditionals": [
    "‘If A, then B’ makes A sufficient for B and B necessary for A. Its valid contrapositive is ‘if not B, then not A.’ ‘A only if B’ also means A implies B. A requirement is not proof that everyone meeting it qualifies.",
    "‘Applications are approved only if complete’ means approval implies completeness. An incomplete application cannot be approved. A complete one might still be rejected for another reason, so we cannot reverse the arrow from completeness to approval.",
    "Write the arrow before evaluating options. Reverse and negate both parts for the contrapositive; never reverse the arrow by itself.",
    "‘If the request is urgent, it goes to the duty officer.’ A request did not go there. Assuming the rule holds, what follows?",
    "The request was not urgent. That is the contrapositive."
  ],
  "quantifiers": [
    "‘All A are B’ places every member of A inside B but does not put every B inside A. ‘Some’ means at least one and can include all. ‘Not all’ means at least one exception; it does not mean none. Keep these distinctions explicit.",
    "‘Some applicants are volunteers. No volunteer receives a fee waiver.’ At least one applicant is a volunteer and therefore does not receive a waiver. We cannot infer that every applicant is a volunteer or that no applicant gets a waiver.",
    "Sketch circles or name one qualifying member. Track the same individual through the statements instead of combining separate ‘some’ claims automatically.",
    "Some analysts are translators, and some analysts are auditors. Must any translator be an auditor?",
    "No. The two groups of analysts could have no one in common."
  ],
  "causal": [
    "Two things moving together does not tell you whether either caused the other. Check for selection, prior trends, simultaneous changes, a shared cause, and reverse direction. Compare groups or periods with similar starting conditions and, where feasible, isolate one change at a time.",
    "Employees who opt into coaching finish more tasks than others. Coaching might help, but volunteers may already have stronger motivation or lighter caseloads. Comparing similar employees assigned coaching by chance would address those baseline differences more directly.",
    "Ask what would have happened without the change. Look for a comparison that estimates that counterfactual and check how people entered each group.",
    "Neighborhoods with more bike racks have more cyclists. Name one plausible reverse-causation explanation.",
    "High cycling demand may prompt neighborhoods to install more bike racks."
  ],
  "fallacies": [
    "Name the reasoning error, not the topic. A small or skewed sample can lead to a hasty generalization; an either-or framing can falsely rule out alternatives; and a circular argument restates its conclusion instead of supplying independent support. Check that comparisons use the same units.",
    "‘We can fully automate this desk or keep every current procedure unchanged, so automation is the only way to improve.’ This sets up a false choice: targeted automation, staggered staffing, or a redesigned workflow might also improve operations.",
    "For each suspected flaw, name the missing evidence or realistic alternative. If the alleged problem would not affect the inference, keep looking.",
    "‘The plan is reliable because it can be relied upon.’ What is the flaw?",
    "Circular reasoning. The reason only restates the claim."
  ],
  "constraints": [
    "Translate each rule into a simple mark, such as A before B or C not in slot one. Combine rules into short chains. ‘Possible’ requires one arrangement that works; ‘must’ requires every valid arrangement to agree. One counterexample defeats a must claim.",
    "Three briefings occupy three slots. A is before B, and C is not first. B cannot be first because A precedes it, and C cannot be first by rule. A must be first; either of the remaining briefings could be second.",
    "For a possible answer, build a full legal schedule. To disprove a must answer, build one full legal schedule without the claimed feature.",
    "Four briefings A, B, C, and D fill slots one through four. A is before B, B before C, and D cannot be last. Who must be last?",
    "C. A and B precede C, and D is barred from the last slot."
  ]
};
