'use strict';
// Public explainer videos. Links open on their original publisher’s site.
const TOPIC_VIDEOS = {
  "constitution": [
    [
      "The Constitution, the Articles, and Federalism",
      "Crash Course U.S. History #8",
      "https://www.youtube.com/watch?v=bO7FQsCcbD8",
      "Explain why the framers replaced the Articles of Confederation."
    ]
  ],
  "branches": [
    [
      "Separation of Powers and Checks and Balances",
      "Crash Course Government and Politics #3",
      "https://www.youtube.com/watch?v=0bf3CwYCxXw",
      "Identify which branch exercises each check and which branch it limits."
    ]
  ],
  "federalism": [
    [
      "Federalism",
      "Crash Course Government and Politics #4",
      "https://www.youtube.com/watch?v=J0gosGXSgsI",
      "Compare delegated, reserved, and shared powers."
    ]
  ],
  "congress": [
    [
      "How a Bill Becomes a Law",
      "Crash Course Government and Politics #9",
      "https://www.youtube.com/watch?v=66f4-NKEYz4",
      "Follow a bill through committee, both chambers, and presidential action."
    ]
  ],
  "executive": [
    [
      "Presidential Power",
      "Crash Course Government and Politics #11",
      "https://www.youtube.com/watch?v=5l02sK5LovI",
      "Separate presidential powers in foreign affairs from legislative checks."
    ]
  ],
  "courts": [
    [
      "Judicial Review",
      "Crash Course Government and Politics #21",
      "https://www.youtube.com/watch?v=mWYFwl93uCM",
      "Explain what Marbury v. Madison established about unconstitutional laws."
    ]
  ],
  "rights": [
    [
      "Civil Rights & Liberties",
      "Crash Course Government and Politics #23",
      "https://www.youtube.com/watch?v=kbwsF-A2sTg",
      "Distinguish protected freedoms from equal treatment, and notice the role of incorporation."
    ]
  ],
  "elections": [
    [
      "Election Basics",
      "Crash Course Government and Politics #36",
      "https://www.youtube.com/watch?v=48EZKXweGDo",
      "Compare direct elections with the Electoral College and identify which rules states set."
    ]
  ],
  "public-policy": [
    [
      "Congressional Appropriations Process",
      "University of Maryland School of Public Policy",
      "https://www.youtube.com/watch?v=J2PZ3ga633U",
      "Track how Congress provides funding for federal programs."
    ]
  ],
  "founding-era": [
    [
      "Taxes & Smuggling: Prelude to Revolution",
      "Crash Course U.S. History #6",
      "https://www.youtube.com/watch?v=Eytc9ZaNWyc",
      "Connect the dispute over parliamentary representation to colonial resistance."
    ]
  ],
  "early-republic": [
    [
      "Thomas Jefferson & His Democracy",
      "Crash Course U.S. History #10",
      "https://www.youtube.com/watch?v=_3Ox6vGteek",
      "Use the Louisiana Purchase to examine the tension between limited government and expansion."
    ]
  ],
  "civil-war": [
    [
      "Reconstruction and 1876",
      "Crash Course U.S. History #22",
      "https://www.youtube.com/watch?v=nowsS7pMApI",
      "Track Reconstruction's gains and how enforcement changed after it ended."
    ]
  ],
  "industrialization": [
    [
      "The Industrial Economy",
      "Crash Course U.S. History #23",
      "https://www.youtube.com/watch?v=r6tRp-zRUJs",
      "Connect railroads and industrial growth with changes in business and organized labor."
    ]
  ],
  "depression": [
    [
      "The New Deal",
      "Crash Course U.S. History #34",
      "https://www.youtube.com/watch?v=6bMq9Ek6jnA",
      "Classify New Deal policies by relief, recovery, or reform."
    ]
  ],
  "us-global-role": [
    [
      "The Cold War",
      "Crash Course U.S. History #37",
      "https://www.youtube.com/watch?v=9C72ISMF_D0",
      "Identify different tools the United States used to pursue containment."
    ]
  ],
  "social-movements": [
    [
      "The 1960s in America",
      "Crash Course U.S. History #40",
      "https://www.youtube.com/watch?v=lkXFb1sMa38",
      "Connect civil rights organizing to legislation and compare it with other movements of the decade."
    ]
  ],
  "society": [
    [
      "The Great Migration",
      "Crash Course Black American History #24",
      "https://www.youtube.com/watch?v=Woh63FlFDBk",
      "Identify the forces pushing families to leave the South and drawing them to other regions."
    ]
  ],
  "early-world": [
    [
      "The Silk Road and Ancient Trade",
      "Crash Course",
      "https://www.youtube.com/watch?v=vfe-eNq-Qyg",
      "Trace the movement of goods, ideas, and disease through relay trade across Eurasia."
    ]
  ],
  "early-modern": [
    [
      "The Columbian Exchange",
      "Crash Course",
      "https://www.youtube.com/watch?v=HQPA5oNpfM4",
      "Track which crops, animals, and pathogens moved in each direction and how they changed societies."
    ]
  ],
  "revolutions": [
    [
      "Haitian Revolutions",
      "Crash Course",
      "https://www.youtube.com/watch?v=5A_o-nU5s2U",
      "Compare the ideals of the French Revolution with the struggle to end slavery and colonial rule in Saint-Domingue."
    ]
  ],
  "world-wars": [
    [
      "Post-World War I Recovery",
      "Crash Course",
      "https://www.youtube.com/watch?v=xzWL2XPBHMk",
      "Trace why rebuilding economies and securing a lasting peace were difficult during the interwar years."
    ]
  ],
  "decolonization": [
    [
      "Decolonization and Nationalism Triumphant",
      "Crash Course",
      "https://www.youtube.com/watch?v=T_sGTspaF4Y",
      "Compare how different movements in Africa and Asia pursued independence after World War II."
    ]
  ],
  "global-institutions": [
    [
      "What is the difference between the UN General Assembly and the Security Council?",
      "United Nations",
      "https://www.youtube.com/watch?v=TxyOq6-Y8BA",
      "Compare who sits in each body and what each is empowered to do."
    ]
  ],
  "map-reading": [
    [
      "Latitude and longitude",
      "New South Wales Department of Education",
      "https://education.nsw.gov.au/teaching-and-learning/curriculum/hsie/hsie-curriculum-resources-k-12/hsie-7-10-curriculum-resources/latitude-and-longitude",
      "Use the worked examples to read both coordinates and identify the correct hemispheres."
    ]
  ],
  "physical-geo": [
    [
      "The Suez Canal: Foundation, Crisis and Beyond",
      "Geographics",
      "https://www.youtube.com/watch?v=XDX1py_tbYE",
      "Identify the two seas the canal connects and the long route it lets ships avoid."
    ]
  ],
  "human-geo": [
    [
      "Why are People Moving to Cities?",
      "Crash Course",
      "https://www.youtube.com/watch?v=ON4oIKza7bw",
      "Distinguish migration into cities from other historical and structural causes of urban growth."
    ]
  ],
  "costs": [
    [
      "Opportunity costs and the production possibilities curve (PPC)",
      "Khan Academy",
      "https://www.khanacademy.org/economics-finance-domain/microeconomics/choices-opp-cost-tutorial/modal/v/opportunity-cost",
      "Read the amount of one good given up when production of another increases."
    ]
  ],
  "markets": [
    [
      "Change in demand versus change in quantity demanded",
      "Khan Academy",
      "https://www.youtube.com/watch?v=iC9hkhbIimA",
      "Identify which changes shift demand and which produce a movement along the same curve."
    ]
  ],
  "market-policy": [
    [
      "Price Ceilings: Rent Controls",
      "Marginal Revolution University",
      "https://www.youtube.com/watch?v=hMkvmZK3AJ4",
      "Use the graph to locate quantity demanded and quantity supplied at a rent below equilibrium."
    ]
  ],
  "macro-measures": [
    [
      "Real GDP and nominal GDP",
      "Khan Academy",
      "https://www.youtube.com/watch?v=lBDT2w5Wl84",
      "Compare the same output using current and base-year prices to separate price changes from real growth."
    ]
  ],
  "policy": [
    [
      "Monetary and Fiscal Policy",
      "Crash Course",
      "https://www.youtube.com/watch?v=_tULRch1PRQ",
      "Distinguish central-bank actions affecting interest rates from government decisions about spending or taxes."
    ]
  ],
  "international-econ": [
    [
      "Opportunity cost and comparative advantage using an output table",
      "Khan Academy",
      "https://www.youtube.com/watch?v=K8p0F92gVUM",
      "Calculate each country's opportunity cost before assigning comparative advantage."
    ]
  ],
  "international-systems": [
    [
      "Ask an Economist: What is the Difference Between the IMF and World Bank?",
      "International Monetary Fund",
      "https://www.youtube.com/watch?v=9ylyobxYWzc",
      "Compare the IMF's monetary-stability role with the World Bank's development mission."
    ]
  ],
  "arithmetic": [
    [
      "Finding Percentage Change",
      "Khan Academy",
      "https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-percent-problems/v/finding-percentage-change",
      "Use the starting value as the denominator when calculating an increase or decrease."
    ]
  ],
  "rates": [
    [
      "Rate problems",
      "Khan Academy",
      "https://www.khanacademy.org/math/pre-algebra/pre-algebra-ratios-rates/pre-algebra-rates/v/rate-problems",
      "Find a rate per one unit, then use it to scale up to a new quantity."
    ]
  ],
  "algebra": [
    [
      "Solving two-step equations",
      "Khan Academy",
      "https://www.youtube.com/watch?v=_y_Q3_B2Vh8",
      "After writing an equation from the story, isolate the unknown by undoing the last operation first."
    ]
  ],
  "tables": [
    [
      "Interpreting two-way tables",
      "Khan Academy",
      "https://www.khanacademy.org/math/statistics-probability/analyzing-categorical-data/two-way-tables-for-categorical-data/v/interpreting-two-way-tables",
      "Read the correct row or column and compare rates using the relevant denominator."
    ]
  ],
  "summary-stats": [
    [
      "Statistics intro: Mean, median, & mode",
      "Khan Academy",
      "https://www.khanacademy.org/v/statistics-intro-mean-median-and-mode",
      "Calculate three measures of center and see how they answer different questions."
    ],
    [
      "Weighted Mean/Average",
      "Khan Academy",
      "https://www.khanacademy.org/math/up-math-class-9-2026/xc7c92af49bcb06bf%3Ahow-quantities-combine-understanding-data/xc7c92af49bcb06bf%3Acombining-things/v/weighted-mean-average",
      "See why unequal groups contribute different amounts to a combined mean."
    ]
  ],
  "probability": [
    [
      "General multiplication rule example: dependent events",
      "Khan Academy",
      "https://en.khanacademy.org/math/probability/xa88397b6%3Aprobability/xa88397b6%3Amultiplication-rule/v/general-multiplication-rule-example-dependent",
      "Update the denominator after the first event before multiplying the probabilities."
    ]
  ],
  "sampling": [
    [
      "Sampling Methods and Bias with Surveys",
      "Crash Course Statistics",
      "https://www.youtube.com/watch?v=Rf-fIpB4D50",
      "Compare sampling methods and recognize why how people are recruited affects the results."
    ]
  ],
  "main-idea": [
    [
      "Central ideas and details: worked example",
      "Khan Academy",
      "https://www.khanacademy.org/test-prep/sat-reading-and-writing-2022/x0d47bcec73eb6c4b%3Aadvanced/x0d47bcec73eb6c4b%3Acentral-ideas-and-details-3/v/central-ideas-and-details-worked-example",
      "Separate the passage’s overall point from an accurate but narrower detail."
    ]
  ],
  "evidence": [
    [
      "Command of evidence: textual (scientific)",
      "Khan Academy",
      "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Aadvanced-information-and-ideas/x0d47bcec73eb6c4b%3Acommand-of-evidence-textual-3/v/command-of-evidence-scientific-worked-example",
      "Watch how the example matches a proposed claim to specific textual evidence."
    ]
  ],
  "reading-inference": [
    [
      "Inferences: quick example",
      "Khan Academy",
      "https://en.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Aadvanced-information-and-ideas/x0d47bcec73eb6c4b%3Ainferences-3/v/inferences-quick-example",
      "Use what the passage supports rather than importing facts or assumptions."
    ]
  ],
  "context": [
    [
      "Using context clues to determine the meaning of a word",
      "Khan Academy",
      "https://www.youtube.com/watch?v=k_vfm81eYD0",
      "Use surrounding words and sentences to infer which meaning fits."
    ]
  ],
  "organization": [
    [
      "Text structure and purpose: worked example",
      "Khan Academy",
      "https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Amedium-craft-and-structure/x0d47bcec73eb6c4b%3Atext-structure-and-purpose-2/v/text-structure-and-purpose-video",
      "Name what a section does in the passage, not merely what it says."
    ]
  ],
  "agreement": [
    [
      "Subject-verb agreement",
      "Khan Academy",
      "https://www.youtube.com/watch?v=4fMipjAnlRk",
      "Find the subject and match the verb to it, not to a nearby noun."
    ]
  ],
  "pronouns": [
    [
      "Subject and object pronouns",
      "Khan Academy",
      "https://www.youtube.com/watch?v=q5HmV3Czl6g",
      "Choose the pronoun case by identifying the word’s role in its clause."
    ]
  ],
  "modifiers": [
    [
      "Dangling modifiers",
      "Khan Academy",
      "https://www.youtube.com/watch?v=SjunMcrXgE0",
      "Identify the actor an opening phrase should modify and put that actor in the right position."
    ]
  ],
  "punctuation": [
    [
      "Introduction to the semicolon",
      "Khan Academy",
      "https://www.youtube.com/watch?v=41XNKfR56OY",
      "Check that each side of the semicolon can stand as an independent clause."
    ]
  ],
  "clarity": [
    [
      "Writing Concisely",
      "Purdue OWL",
      "https://www.youtube.com/watch?v=uh1-JR7gLHw",
      "Replace wordy constructions with direct verbs and cut redundancies without losing meaning."
    ]
  ],
  "premises": [
    [
      "Identify the conclusion: worked example",
      "Khan Academy LSAT",
      "https://www.youtube.com/watch?v=fmclsSgMxBI",
      "Identify the claim being defended and distinguish it from the evidence used to support it."
    ]
  ],
  "logic-inference": [
    [
      "Must Be True",
      "LSAT Lab",
      "https://www.youtube.com/watch?v=uywHnsMelJg",
      "Distinguish what is entailed by the given facts from answers that merely seem plausible."
    ]
  ],
  "assumptions": [
    [
      "Sufficient Assumption vs. Necessary Assumption",
      "LSAT Demon",
      "https://www.youtube.com/watch?v=TFXdAfDzbw4",
      "Separate a fact the reasoning requires from one that would make the conclusion follow."
    ]
  ],
  "justify": [
    [
      "Strengthen",
      "LSAT Lab",
      "https://www.youtube.com/watch?v=KRIRVGg4SIc",
      "Identify the gap in an argument and select evidence that makes its conclusion more credible."
    ]
  ],
  "weaken": [
    [
      "Weaken",
      "LSAT Lab",
      "https://www.youtube.com/watch?v=0UKTaTVKfOY",
      "Look for facts that undermine a causal explanation or an unfair comparison."
    ]
  ],
  "conditionals": [
    [
      "Conditional Logic",
      "LSAT Lab",
      "https://www.youtube.com/watch?v=jeDnykOrswY",
      "Map if–then statements and distinguish a valid contrapositive from the converse."
    ]
  ],
  "quantifiers": [
    [
      "Formal Logic: Some and Most",
      "Total Test Prep",
      "https://www.youtube.com/watch?v=kGFIUqQRtRM",
      "Keep quantifiers literal and notice what ‘some’ and ‘most’ do not establish."
    ]
  ],
  "causal": [
    [
      "Correlation and causality",
      "Khan Academy",
      "https://www.youtube.com/watch?v=ROpbdO-gRUo",
      "Separate correlation from causation and consider alternative explanations for an association."
    ]
  ],
  "fallacies": [
    [
      "Logical Fallacies",
      "Texas A&M University Writing Center",
      "https://www.youtube.com/watch?v=HpP71KmmlYQ",
      "Spot hasty generalization and distinguish weak support from a claim that merely sounds confident."
    ]
  ],
  "constraints": [
    [
      "New info—could be true: ordering",
      "Khan Academy LSAT",
      "https://www.youtube.com/watch?v=iPk1q9uma9g",
      "Draw the ordering constraints and test whether at least one arrangement satisfies every rule."
    ]
  ]
};
