// CITIZENSHIP — Year 9 being written. Year 10 planned, not yet written.
//
// ⚠️ NOT A TIERED SUBJECT. Citizenship Studies is not split into Foundation and
// Higher — everyone sits the same paper — so `higherOnly` must never appear in
// this file. There is a check that enforces it.
//
// ⚠️ THIS SUBJECT DATES FASTER THAN ANY OTHER ON THE SITE. Governments change,
// laws are amended, treaties are signed and left. Where a figure or a current
// arrangement appears below it is marked as something to check rather than
// quoted as permanent. Named office-holders are avoided entirely for the same
// reason — a revision site that confidently names last year's Prime Minister is
// worse than one that does not name anyone.
//
// ⚠️ POLITICAL BALANCE. Citizenship asks students to evaluate genuinely
// contested questions — voting systems, the monarchy, rights versus security.
// The content below sets out the arguments on each side as fairly as it can and
// does NOT tell the student which to prefer. That is both the honest approach
// and what mark schemes reward: examiners want a supported judgement, not
// agreement with the author.
//
// ⚠️ Boards differ. AQA and Edexcel both offer GCSE Citizenship Studies and
// divide the content differently. Check against your own specification.

import type { TopicContent } from "./index";

export const CITIZENSHIP: Record<string, TopicContent> = {
  "citizenship/identity-and-diversity": {
    summary:
      "Citizenship starts with a question that sounds simple and is not: who belongs, and who decides? This topic covers what a citizen legally is, how identity is made up of many overlapping parts, why the UK is a diverse society, and the arguments people actually make about immigration and integration — set out fairly on both sides, because that is what the exam asks for.",
    keyFacts: [
      {
        heading: "What a citizen is",
        points: [
          "A CITIZEN is a legally recognised member of a state, with rights and responsibilities attached.",
          "British citizenship can come from birth, from descent, from naturalisation, or from registration.",
          "NATURALISATION usually requires lawful residence, a knowledge of English, and passing the Life in the UK test.",
          "Citizenship brings the right to a UK passport, to vote in general elections, and to stand for election.",
          "Not everyone living in the UK is a citizen — residents, refugees and visitors have different legal statuses.",
          "The exact requirements change with government policy, so check current rules rather than quoting a figure.",
        ],
      },
      {
        heading: "Identity",
        points: [
          "IDENTITY is how a person sees themselves, and it has many overlapping parts at once.",
          "Those parts can include nationality, ethnicity, religion, language, region, gender, age, class and interests.",
          "Identity is not fixed — it changes over a life, and people can hold several national identities together.",
          "Someone may feel British, Scottish, Muslim and Glaswegian simultaneously without contradiction.",
          "MULTIPLE IDENTITIES is the technical term for this, and it is a favourite exam idea.",
        ],
      },
      {
        heading: "A diverse society",
        points: [
          "The UK is a MULTICULTURAL society, containing many ethnic, religious and cultural groups.",
          "Migration has shaped Britain for centuries — Roman, Saxon, Norman, Huguenot, Irish, Jewish, Caribbean, South Asian, Eastern European and many more.",
          "Post-war migration was actively encouraged to rebuild the economy and staff the new NHS.",
          "The WINDRUSH generation, invited from the Caribbean from 1948, is the standard named example.",
          "Census data on ethnicity and religion is collected every ten years, and the most recent figures should be looked up rather than assumed.",
        ],
      },
      {
        heading: "Integration, and the debate",
        points: [
          "INTEGRATION means different groups living together while keeping their own identities.",
          "ASSIMILATION means minority groups adopting the majority culture and giving up their own — a different and more contested idea.",
          "Arguments made FOR immigration: filling skill shortages, paying taxes, staffing public services, cultural enrichment, and an ageing population needing workers.",
          "Arguments made AGAINST: pressure on housing, schools and health services, competition for jobs and wages, and concerns about the pace of cultural change.",
          "Both sides are held sincerely by large numbers of people, and an exam answer is expected to present both before reaching a judgement.",
          "COMMUNITY COHESION means people from different backgrounds getting on well together, which schools, councils and charities all work on.",
        ],
      },
    ],
    flashcards: [
      { term: "Citizen", definition: "A legally recognised member of a state, with rights and responsibilities attached." },
      { term: "Naturalisation", definition: "The legal process by which someone who was not born a citizen becomes one." },
      { term: "Identity", definition: "How a person sees themselves, made up of many overlapping parts at once." },
      { term: "Multiple identities", definition: "Holding several identities together, such as being British, Welsh and Sikh at the same time." },
      { term: "Multicultural society", definition: "A society containing many ethnic, religious and cultural groups living together." },
      { term: "Diversity", definition: "The range of different backgrounds, beliefs and characteristics present in a society." },
      { term: "Migration", definition: "The movement of people to live in a different place, either into or out of a country." },
      { term: "Immigration", definition: "People moving into a country to live there." },
      { term: "Emigration", definition: "People leaving a country to live somewhere else." },
      { term: "Windrush generation", definition: "People invited from the Caribbean to Britain from 1948 to help rebuild after the war." },
      { term: "Integration", definition: "Different groups living together in one society while keeping their own identities." },
      { term: "Assimilation", definition: "Minority groups adopting the majority culture and giving up their own — distinct from integration." },
      { term: "Community cohesion", definition: "People from different backgrounds getting on well together in a shared community." },
      { term: "Asylum seeker", definition: "Someone who has applied for protection in another country because of danger at home." },
      { term: "Refugee", definition: "Someone whose claim for protection has been accepted, or who has fled danger in their own country." },
      { term: "Census", definition: "The national survey of the population, carried out every ten years in the UK." },
    ],
    examTips: [
      {
        tip: "Integration and assimilation are NOT the same word",
        detail:
          "Integration keeps distinct identities; assimilation replaces them. Examiners test this distinction directly and it is easy to score.",
      },
      {
        tip: "Give both sides of the immigration debate",
        detail:
          "An answer presenting only one side cannot reach the top band, whatever you personally think. State the strongest version of each argument.",
      },
      {
        tip: "Then reach a judgement",
        detail:
          "Evaluate questions want a conclusion with a reason. 'Both sides have a point' is not a judgement and scores poorly.",
      },
      {
        tip: "Use a named example",
        detail:
          "Windrush, or a named local community group. Specific examples turn a general answer into a strong one.",
      },
      {
        tip: "Not everyone in the UK is a citizen",
        detail:
          "Residents, refugees, asylum seekers and visitors all have different legal statuses and different rights. Questions exploit that.",
      },
      {
        tip: "Avoid quoting figures you cannot date",
        detail:
          "Population and migration numbers change every year. Say 'according to the most recent census' rather than stating an unsourced number.",
      },
    ],
    practice: [
      {
        question: "What is the legal term for a recognised member of a state with rights and responsibilities?",
        accept: ["citizen", "a citizen", "citizenship"],
        answer:
          "A citizen. Not everyone living in a country is a citizen — residents, refugees and visitors have different legal statuses and different rights.",
      },
      {
        question: "What is the process by which someone not born a citizen becomes one called?",
        accept: ["naturalisation", "naturalization", "naturalised"],
        answer:
          "Naturalisation. It usually requires lawful residence, English language ability and passing the Life in the UK test, though the exact rules change with policy.",
      },
      {
        question: "What is the term for holding several identities at once, such as British, Welsh and Sikh?",
        accept: ["multiple identities", "multiple identity", "several identities"],
        answer:
          "Multiple identities. They do not conflict — a person can hold national, religious, regional and personal identities together without contradiction.",
      },
      {
        question: "What word describes a society containing many ethnic, religious and cultural groups?",
        accept: ["multicultural", "multiculturalism", "a multicultural society", "diverse"],
        answer:
          "Multicultural. The UK has been shaped by migration for centuries — Roman, Norman, Huguenot, Irish, Caribbean, South Asian and many others.",
      },
      {
        question: "What is the term for different groups living together while KEEPING their own identities?",
        accept: ["integration", "integrating"],
        answer:
          "Integration. Assimilation is the different idea that minority groups should give up their own culture and adopt the majority's.",
      },
      {
        question: "What is the term for minority groups giving up their culture and adopting the majority's?",
        accept: ["assimilation", "assimilating"],
        answer:
          "Assimilation. It is far more contested than integration, and confusing the two is a common way to lose a mark.",
      },
      {
        question: "In which year did the Empire Windrush arrive, beginning post-war Caribbean migration? Give the number only.",
        accept: ["1948"],
        answer:
          "1948. The Windrush generation were invited to help rebuild Britain after the war and to staff the newly created NHS.",
      },
      {
        question: "What is the name of the national population survey carried out every ten years?",
        accept: ["census", "the census"],
        answer:
          "The census. It is the main source of data on ethnicity, religion and language in the UK — look up the most recent figures rather than assuming.",
      },
      {
        question: "What is someone called who has applied for protection in another country but not yet been accepted?",
        accept: ["asylum seeker", "an asylum seeker"],
        answer:
          "An asylum seeker. Once the claim is accepted they become a refugee, which carries different legal rights.",
      },
      {
        question: "What is the term for people from different backgrounds getting on well together?",
        accept: ["community cohesion", "cohesion", "social cohesion"],
        answer:
          "Community cohesion. Schools, councils and charities all run programmes aimed at building it.",
      },
      {
        question: "Name one right that comes with British citizenship but not with being a visitor.",
        accept: ["vote", "voting", "passport", "stand for election", "uk passport", "right to vote", "live permanently"],
        answer:
          "The right to vote in general elections, to hold a UK passport, and to stand for election. Legal status determines which rights a person has.",
      },
      {
        question: "Give one argument made IN FAVOUR of immigration.",
        accept: ["skills", "fills skill shortages", "taxes", "nhs staff", "cultural enrichment", "ageing population", "workers", "economy", "public services"],
        answer:
          "Filling skill shortages, paying taxes, staffing public services such as the NHS, cultural enrichment, and supporting an ageing population.",
      },
      {
        question: "Give one argument made AGAINST high levels of immigration.",
        accept: ["pressure on housing", "housing", "schools", "public services", "jobs", "wages", "pace of change", "nhs pressure", "competition for jobs"],
        answer:
          "Pressure on housing, schools and health services, competition for jobs and wages, and concerns about the pace of cultural change. Both sides are held sincerely.",
      },
      {
        question: "True or false: everyone living in the UK is a British citizen.",
        accept: ["false", "f"],
        answer:
          "False. Residents, refugees, asylum seekers, students and visitors all live here under different legal statuses with different rights.",
      },
      {
        question: "Explain what is meant by multiple identities, using an example. Write two or three sentences.",
        answer:
          "Multiple identities means that a person's sense of who they are is made up of several parts at once, rather than one single label. Someone might feel British by nationality, Scottish by nation, Muslim by faith and Glaswegian by city, all at the same time and without any conflict between them. Which part feels most important can also change depending on the situation — at an international football match, or at a religious festival, a different part may come to the front. Mark this one yourself: credit yourself for saying identities coexist AND for a concrete example.",
      },
      {
        question: "Discuss the arguments for and against high levels of immigration to the UK.",
        answer:
          "In favour: migrants fill skill shortages in sectors such as healthcare, agriculture and construction where employers cannot recruit locally; they pay taxes that fund public services; and with an ageing population there are fewer working-age people to support pensioners, which migration partly offsets. Cultural and economic enrichment is also frequently cited. Against: rapid population growth puts pressure on housing, school places and GP appointments, particularly in areas where investment has not kept pace; some argue it increases competition for lower-paid jobs and holds down wages; and others are concerned about the speed of cultural change in particular communities. Both positions are held sincerely by large numbers of people. A reasonable judgement is that the effects depend heavily on the pace of migration and on whether housing and services are expanded alongside it, rather than immigration being simply good or bad in itself. Mark this one yourself: full marks need genuine arguments on both sides AND a supported conclusion — not agreement with any particular view.",
      },
      {
        question: "Which of these best describes a MULTICULTURAL society?",
        choices: [
          "A society where several cultural groups live together and their differences are recognised",
          "A society where everyone must adopt one single national culture",
          "A society with no immigration",
          "A society where cultural groups live entirely separately from one another",
        ],
        accept: [
          "A society where several cultural groups live together and their differences are recognised",
        ],
        answer: "Multiculturalism means different cultures coexisting with their differences recognised. Requiring everyone to adopt one culture is assimilation, which is a different idea entirely.",
      },
      {
        question: "Which of the following is NOT a protected characteristic under the Equality Act 2010?",
        choices: [
          "Political opinion",
          "Age",
          "Disability",
          "Religion or belief",
          "Sexual orientation",
        ],
        accept: [
          "Political opinion",
        ],
        answer: "Political opinion is not a protected characteristic in Great Britain. Age, disability, religion or belief and sexual orientation all are, along with race, sex, gender reassignment, marriage or civil partnership, and pregnancy or maternity.",
      },
      {
        question: "A shop refuses to serve someone because of their religion. What is this an example of?",
        choices: [
          "Direct discrimination",
          "Indirect discrimination",
          "Positive action",
          "Stereotyping",
        ],
        accept: [
          "Direct discrimination",
        ],
        answer: "Direct discrimination is treating someone worse BECAUSE OF a protected characteristic. Indirect discrimination is a rule that applies to everyone but disadvantages one group.",
      },
      {
        question: "Which statement about identity is most accurate?",
        choices: [
          "A person has many overlapping identities at once",
          "A person has one fixed identity decided at birth",
          "Identity is only about nationality",
          "Identity cannot change during a person's life",
        ],
        accept: [
          "A person has many overlapping identities at once",
        ],
        answer: "Identity is layered — nationality, religion, ethnicity, gender, region, interests and roles all sit together, and the mix shifts over a lifetime.",
      },
      {
        question: "What is the main purpose of the census?",
        choices: [
          "To collect information used to plan public services",
          "To decide who is allowed to vote",
          "To collect tax from households",
          "To check people's immigration status",
        ],
        accept: [
          "To collect information used to plan public services",
        ],
        answer: "The census counts the population and records characteristics so schools, hospitals, housing and transport can be planned. It is not a tax or immigration process.",
      },
      {
        question: "What does 'emigration' mean?",
        choices: [
          "Arriving to live here",
          "Leaving to live abroad",
          "Moving to another town",
          "Visiting on holiday",
        ],
        accept: [
          "Leaving to live abroad",
        ],
        answer: "Emigration is leaving your own country to settle in another. Immigration is the opposite: arriving in a new country to live there.",
      },
      {
        question: "What is someone called whose claim for protection from persecution has been accepted?",
        choices: [
          "Asylum seeker",
          "Economic migrant",
          "Refugee",
          "Tourist",
        ],
        accept: [
          "Refugee",
        ],
        answer: "Once a claim is accepted the person is a refugee. While the claim is still being decided they are an asylum seeker.",
      },
      {
        question: "Which ship brought Caribbean migrants to Tilbury in 1948?",
        choices: [
          "Mayflower",
          "Queen Mary",
          "Titanic",
          "Empire Windrush",
        ],
        accept: [
          "Empire Windrush",
        ],
        answer: "The Empire Windrush docked at Tilbury in 1948, giving its name to the Windrush generation. The Mayflower took settlers to America in 1620.",
      },
      {
        question: "How many protected characteristics does the Equality Act 2010 list?",
        choices: [
          "5",
          "7",
          "9",
          "12",
        ],
        accept: [
          "9",
        ],
        answer: "There are nine, including age, disability, race, religion or belief, sex and sexual orientation. Treating someone worse because of one is discrimination.",
      },
      {
        question: "Which test do most adults take before applying to become British citizens?",
        choices: [
          "Life in the UK test",
          "A driving theory test",
          "The 11-plus",
          "A GCSE in Citizenship",
        ],
        accept: [
          "Life in the UK test",
        ],
        answer: "Most applicants for naturalisation must pass the Life in the UK test on British history, values and institutions, and show they can speak English.",
      },
      {
        question: "What is the movement of people from one place to another to live called?",
        choices: [
          "Integration",
          "Migration",
          "Assimilation",
          "Naturalisation",
        ],
        accept: [
          "Migration",
        ],
        answer: "Migration is moving to live somewhere else, within a country or abroad. Naturalisation is the legal process of becoming a citizen.",
      },
      {
        question: "At which event do new British citizens make an oath or affirmation of allegiance?",
        choices: [
          "State Opening",
          "Citizenship ceremony",
          "Coronation",
          "Remembrance Sunday",
        ],
        accept: [
          "Citizenship ceremony",
        ],
        answer: "New citizens attend a citizenship ceremony, where they make an oath or affirmation and a pledge to respect the UK's rights, freedoms and laws.",
      },
      {
        question: "What is it called when a person legally holds the nationality of more than one country?",
        choices: [
          "Naturalisation",
          "Dual citizenship",
          "Assimilation",
          "Integration",
        ],
        accept: [
          "Dual citizenship",
        ],
        answer: "Dual citizenship means holding two nationalities at once, which the UK allows. Naturalisation is the process of becoming a citizen, not holding two.",
      },
      {
        question: "In the Windrush scandal, how were many long-settled residents wrongly treated?",
        choices: [
          "As asylum seekers",
          "As tourists",
          "As illegal immigrants",
          "As dual citizens",
        ],
        accept: [
          "As illegal immigrants",
        ],
        answer: "Many had every right to live here but lacked papers to prove it, so some were wrongly denied work or healthcare, or detained. It came to light in 2018.",
      },
      {
        question: "Why did Britain recruit workers from the Caribbean after the Second World War?",
        choices: [
          "Overpopulation",
          "Falling exports",
          "A housing surplus",
          "Labour shortages",
        ],
        accept: [
          "Labour shortages",
        ],
        answer: "Britain needed workers to rebuild after the war, so many people came to work in places such as the NHS and on public transport.",
      },
      {
        question: "Which 1951 UN treaty sets out who should be protected after fleeing persecution?",
        choices: [
          "Geneva Conventions",
          "Refugee Convention",
          "Human Rights Act",
          "Rights of the Child",
        ],
        accept: [
          "Refugee Convention",
        ],
        answer: "The 1951 Refugee Convention defines a refugee as someone fleeing persecution. The Geneva Conventions are the 1949 rules for conduct in war.",
      },
      {
        question: "What is the term for a person's sense of who they are and where they belong?",
        choices: [
          "Identity",
          "Nationality",
          "Citizenship",
          "Residency",
        ],
        accept: [
          "Identity",
        ],
        answer: "Identity is how you see yourself, shaped by family, faith, place and more. Nationality and citizenship are legal statuses, not feelings.",
      },
    ],
    misconceptions: [
      {
        wrong: "Integration and assimilation mean the same thing.",
        right:
          "Integration means living together while keeping your own identity. Assimilation means giving that identity up. They describe different outcomes.",
      },
      {
        wrong: "Everyone living in the UK is a citizen.",
        right:
          "Citizenship is a specific legal status. Residents, refugees, asylum seekers and visitors all have different rights.",
      },
      {
        wrong: "A person can only really have one identity.",
        right:
          "Most people hold several at once — national, regional, religious, personal — and which feels most important varies by situation.",
      },
      {
        wrong: "Migration to Britain is a recent phenomenon.",
        right:
          "It has shaped Britain for two thousand years, from Roman and Saxon settlement to the Huguenots, the Irish, Windrush and beyond.",
      },
      {
        wrong: "An asylum seeker and a refugee are the same thing.",
        right:
          "An asylum seeker has applied for protection; a refugee has had that claim accepted. The legal rights differ.",
      },
    ],
  },

  "citizenship/rights-and-responsibilities": {
    summary:
      "Rights are the things you are entitled to; responsibilities are what you owe in return. This topic covers where rights come from, the difference between a human right and a legal right, the main UK equality and rights laws, and the genuinely difficult question of what happens when two people's rights collide.",
    keyFacts: [
      {
        heading: "Types of right",
        points: [
          "HUMAN RIGHTS belong to everyone simply for being human — they are universal and cannot be earned or removed by good behaviour.",
          "LEGAL RIGHTS are given by the law of a particular country, so they vary from place to place.",
          "MORAL rights are what people believe is right, whether or not the law agrees.",
          "ABSOLUTE rights, such as freedom from torture, can never be limited under any circumstances.",
          "LIMITED and QUALIFIED rights, such as freedom of expression, can be restricted for reasons like public safety.",
          "RESPONSIBILITIES are duties owed in return: obeying the law, paying tax, jury service, respecting others' rights.",
        ],
      },
      {
        heading: "Where rights come from",
        points: [
          "The UNIVERSAL DECLARATION OF HUMAN RIGHTS was adopted by the United Nations in 1948, after the Second World War.",
          "It is a declaration rather than a law, so it sets a standard but cannot itself be enforced in court.",
          "The EUROPEAN CONVENTION ON HUMAN RIGHTS was drawn up in 1950; the UK helped write it.",
          "The HUMAN RIGHTS ACT 1998 brought the Convention into UK law, so cases can be heard in UK courts.",
          "The UN CONVENTION ON THE RIGHTS OF THE CHILD sets out rights specific to under-18s, including education, protection and being heard.",
          "The MAGNA CARTA of 1215 is the traditional starting point for the idea that even a ruler is bound by law.",
        ],
      },
      {
        heading: "Equality law in the UK",
        points: [
          "The EQUALITY ACT 2010 makes discrimination unlawful and brought many earlier laws together into one.",
          "It defines PROTECTED CHARACTERISTICS: age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, and sexual orientation.",
          "DIRECT discrimination is treating someone worse because of a protected characteristic.",
          "INDIRECT discrimination is a rule that applies to everyone but disadvantages one group without good reason.",
          "Employers must make REASONABLE ADJUSTMENTS for disabled people.",
          "Cases can be taken to an employment tribunal or a county court, depending on the situation.",
        ],
      },
      {
        heading: "When rights conflict",
        points: [
          "Rights regularly clash, and resolving the clash is what most exam questions are really about.",
          "Freedom of expression versus protection from hate speech and harassment.",
          "Privacy versus press freedom, or versus national security and surveillance.",
          "The right to protest versus other people's right to go about their business.",
          "Courts weigh competing rights and decide what is PROPORTIONATE in the circumstances.",
          "There is rarely a single right answer, which is exactly why examiners ask for a supported judgement rather than a fact.",
        ],
      },
    ],
    flashcards: [
      { term: "Human rights", definition: "Rights belonging to everyone simply for being human, which cannot be earned or forfeited." },
      { term: "Legal rights", definition: "Rights granted by the law of a particular country, which vary from place to place." },
      { term: "Absolute right", definition: "A right that can never be restricted, such as freedom from torture." },
      { term: "Qualified right", definition: "A right that can be limited for reasons such as public safety or the rights of others." },
      { term: "Responsibility", definition: "A duty owed in return for rights, such as obeying the law or paying tax." },
      { term: "Universal Declaration of Human Rights", definition: "The UN statement of human rights adopted in 1948, which sets a standard but is not itself enforceable law." },
      { term: "European Convention on Human Rights", definition: "The 1950 treaty setting out rights across Europe, which the UK helped to write." },
      { term: "Human Rights Act 1998", definition: "The UK law bringing the European Convention into domestic law so cases can be heard here." },
      { term: "Magna Carta", definition: "The 1215 charter establishing that even the ruler is bound by the law." },
      { term: "Equality Act 2010", definition: "The UK law making discrimination unlawful and defining the protected characteristics." },
      { term: "Protected characteristic", definition: "A ground on which discrimination is unlawful, such as race, sex, age or disability." },
      { term: "Direct discrimination", definition: "Treating someone worse because of a protected characteristic." },
      { term: "Indirect discrimination", definition: "A rule applying to everyone that unfairly disadvantages one group without good reason." },
      { term: "Reasonable adjustment", definition: "A change an employer or service must make so a disabled person is not disadvantaged." },
      { term: "Proportionate", definition: "A restriction that goes no further than necessary to achieve a legitimate aim." },
      { term: "UN Convention on the Rights of the Child", definition: "The international agreement setting out rights specific to people under 18." },
    ],
    examTips: [
      {
        tip: "Know the difference between a declaration and an Act",
        detail:
          "The Universal Declaration sets a standard; the Human Rights Act 1998 is enforceable in UK courts. That distinction is examined directly.",
      },
      {
        tip: "Learn a few protected characteristics precisely",
        detail:
          "Race, sex, age, disability, religion or belief, sexual orientation. Naming them exactly is worth more than a vague gesture at 'discrimination'.",
      },
      {
        tip: "Direct versus indirect discrimination",
        detail:
          "Direct treats you worse for who you are. Indirect is a neutral-looking rule that disadvantages one group. Questions describe a scenario and expect you to classify it.",
      },
      {
        tip: "Rights conflict — say whose, and how",
        detail:
          "Name both rights, explain the clash, and then judge which should prevail here and why. That structure earns the top band.",
      },
      {
        tip: "Absolute rights cannot be limited at all",
        detail:
          "Freedom from torture is the standard example. Most rights, including free expression, are qualified and can be restricted proportionately.",
      },
      {
        tip: "Pair a right with its responsibility",
        detail:
          "The right to a fair trial comes with jury service; the right to public services comes with paying tax. Examiners like the pairing.",
      },
    ],
    practice: [
      {
        question: "What type of rights belong to everyone simply for being human?",
        accept: ["human rights", "human right", "universal rights"],
        answer:
          "Human rights. They cannot be earned by good behaviour or removed for bad, which is exactly what makes them different from legal rights.",
      },
      {
        question: "In which year was the Universal Declaration of Human Rights adopted? Give the number only.",
        accept: ["1948"],
        answer:
          "1948, by the United Nations after the Second World War. It is a declaration, so it sets a standard but is not itself enforceable in court.",
      },
      {
        question: "Which UK Act brought the European Convention on Human Rights into domestic law?",
        accept: ["human rights act", "human rights act 1998", "the human rights act"],
        answer:
          "The Human Rights Act 1998. Before it, a case had to go to the European Court in Strasbourg; afterwards it could be heard in a UK court.",
      },
      {
        question: "In which year was the Human Rights Act passed? Give the number only.",
        accept: ["1998"],
        answer:
          "1998. It made Convention rights directly enforceable in UK courts, which is the key practical difference it made.",
      },
      {
        question: "Which 1215 charter established that even the ruler is bound by the law?",
        accept: ["magna carta", "the magna carta"],
        answer:
          "Magna Carta. It is the traditional starting point for the idea that power itself has legal limits.",
      },
      {
        question: "Which UK Act makes discrimination unlawful and defines protected characteristics?",
        accept: ["equality act", "equality act 2010", "the equality act"],
        answer:
          "The Equality Act 2010. It brought together many earlier anti-discrimination laws into a single Act.",
      },
      {
        question: "Name one protected characteristic under the Equality Act 2010.",
        accept: ["age", "disability", "race", "sex", "religion", "sexual orientation", "gender reassignment", "pregnancy", "marriage", "belief", "maternity"],
        answer:
          "Age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex, or sexual orientation.",
      },
      {
        question: "What is it called when someone is treated worse specifically because of a protected characteristic?",
        accept: ["direct discrimination", "direct"],
        answer:
          "Direct discrimination. Indirect discrimination is different: a rule that applies to everyone but unfairly disadvantages one group.",
      },
      {
        question: "What is it called when a rule applies to everyone but unfairly disadvantages one group?",
        accept: ["indirect discrimination", "indirect"],
        answer:
          "Indirect discrimination. It can be lawful if the employer can show it is a proportionate way of achieving a legitimate aim.",
      },
      {
        question: "What is the term for a change an employer must make so a disabled person is not disadvantaged?",
        accept: ["reasonable adjustment", "reasonable adjustments", "adjustment"],
        answer:
          "A reasonable adjustment. Examples include adapting equipment, changing working hours, or making a building accessible.",
      },
      {
        question: "What type of right can NEVER be restricted under any circumstances?",
        accept: ["absolute", "an absolute right", "absolute right", "absolute rights"],
        answer:
          "An absolute right — freedom from torture is the standard example. Most rights, including free expression, are qualified and can be limited proportionately.",
      },
      {
        question: "Which international agreement sets out rights specific to people under 18?",
        accept: ["un convention on the rights of the child", "uncrc", "convention on the rights of the child", "rights of the child"],
        answer:
          "The UN Convention on the Rights of the Child. It covers education, protection from harm, and the right to be heard in decisions affecting them.",
      },
      {
        question: "Name one responsibility that comes with living in the UK.",
        accept: ["obey the law", "pay tax", "jury service", "respect others", "obeying the law", "paying taxes", "vote", "respect rights"],
        answer:
          "Obeying the law, paying tax, serving on a jury when called, and respecting other people's rights. Rights and responsibilities are usually paired.",
      },
      {
        question: "What word describes a restriction that goes no further than necessary to achieve a legitimate aim?",
        accept: ["proportionate", "proportionality", "proportional"],
        answer:
          "Proportionate. It is the test courts apply when two rights conflict and one has to give way to the other.",
      },
      {
        question: "Explain the difference between an absolute right and a qualified right, with an example of each. Write two or three sentences.",
        answer:
          "An absolute right can never be restricted, whatever the circumstances — freedom from torture is the clearest example, and no emergency or public interest can justify overriding it. A qualified right can be limited where there is a legitimate reason and the restriction is proportionate; freedom of expression is qualified, which is why laws against incitement to violence or harassment are lawful. The difference matters because most rights disputes are about whether a restriction on a qualified right went further than necessary. Mark this one yourself: both definitions and one example each is full marks.",
      },
      {
        question: "Discuss what should happen when freedom of expression conflicts with protection from hate speech.",
        answer:
          "Freedom of expression is fundamental to democracy: people must be able to criticise the government, challenge popular opinion and hold power to account, and a society that punishes unpopular speech tends not to stay free for long. Against that, speech which incites violence or targets people for a protected characteristic causes real harm — it can make groups fearful of using public spaces and, at the extreme, contributes to violence. UK law resolves this by treating expression as a QUALIFIED right: it can be restricted, but only where the restriction is proportionate and serves a legitimate aim such as public safety. The genuinely difficult cases are the ones in the middle, where speech is offensive but not threatening, and reasonable people disagree about where the line sits. A defensible judgement is that restriction should be reserved for speech that incites harm rather than speech that merely offends, since offence is subjective and using it as a test hands too much power to whoever is most easily offended. Mark this one yourself: full marks need both rights taken seriously, the qualified-right framework, and a reasoned line — not simply choosing a side.",
      },
      {
        question: "Which document sets out rights agreed by the United Nations in 1948?",
        choices: [
          "The Universal Declaration of Human Rights",
          "The Human Rights Act",
          "The Magna Carta",
          "The European Convention on Human Rights",
        ],
        accept: [
          "The Universal Declaration of Human Rights",
        ],
        answer: "The Universal Declaration of Human Rights was adopted by the UN in 1948. The European Convention came later and is binding; the Declaration is not.",
      },
      {
        question: "Which of these is an ABSOLUTE right that can never be limited?",
        choices: [
          "Freedom from torture",
          "Freedom of expression",
          "The right to protest",
          "The right to privacy",
        ],
        accept: [
          "Freedom from torture",
        ],
        answer: "Freedom from torture is absolute — no circumstance justifies it. Expression, protest and privacy are qualified rights, which can be limited to protect others or public safety.",
      },
      {
        question: "A responsibility that comes with the right to free speech is:",
        choices: [
          "Not using it to incite hatred or violence",
          "Only speaking when asked",
          "Agreeing with the government",
          "Never criticising other people",
        ],
        accept: [
          "Not using it to incite hatred or violence",
        ],
        answer: "Rights carry responsibilities. Free speech is protected but does not cover incitement to hatred or violence, harassment or defamation.",
      },
      {
        question: "Which of these is a LEGAL responsibility rather than a moral one?",
        choices: [
          "Paying tax on your earnings",
          "Helping a neighbour",
          "Being polite to strangers",
          "Recycling where it is voluntary",
        ],
        accept: [
          "Paying tax on your earnings",
        ],
        answer: "Legal responsibilities are enforceable by law — paying tax, obeying the law, attending education or training to 18. Moral responsibilities are expectations without legal force.",
      },
      {
        question: "From what age can you serve on a jury in England and Wales?",
        choices: [
          "18",
          "16",
          "21",
          "25",
        ],
        accept: [
          "18",
        ],
        answer: "18 is the minimum age for jury service, and it is a legal duty rather than a choice when you are summoned.",
      },
      {
        question: "Which of these is a QUALIFIED right that can be limited?",
        choices: [
          "Freedom from torture",
          "Right to privacy",
          "Freedom from slavery",
          "No degrading treatment",
        ],
        accept: [
          "Right to privacy",
        ],
        answer: "Privacy can be limited, for example for national security, if it is proportionate. Freedom from torture, slavery and degrading treatment are absolute.",
      },
      {
        question: "In which year was Magna Carta sealed?",
        choices: [
          "1066",
          "1215",
          "1688",
          "1832",
        ],
        accept: [
          "1215",
        ],
        answer: "King John sealed Magna Carta in 1215. 1066 is the Norman Conquest and 1688 is the Glorious Revolution.",
      },
      {
        question: "In which city does the European Court of Human Rights sit?",
        choices: [
          "Brussels",
          "The Hague",
          "Luxembourg",
          "Strasbourg",
        ],
        accept: [
          "Strasbourg",
        ],
        answer: "The European Court of Human Rights sits in Strasbourg. The Hague hosts the International Criminal Court, and Brussels is home to much of the EU.",
      },
      {
        question: "Which body promotes and enforces equality law in Great Britain?",
        choices: [
          "EHRC",
          "Ofcom",
          "IPSO",
          "The CPS",
        ],
        accept: [
          "EHRC",
        ],
        answer: "The Equality and Human Rights Commission (EHRC) enforces the Equality Act. Ofcom regulates broadcasting and IPSO regulates newspapers.",
      },
      {
        question: "What type of right is a refund on faulty goods under UK law?",
        choices: [
          "Human right",
          "Absolute right",
          "Legal right",
          "Moral right",
        ],
        accept: [
          "Legal right",
        ],
        answer: "A legal right is given by a country's own laws, here the Consumer Rights Act. Human rights belong to everyone simply for being human.",
      },
      {
        question: "What is the legal status of the Universal Declaration of Human Rights?",
        choices: [
          "Not legally binding",
          "Binding on all states",
          "Part of UK statute law",
          "Enforced by the ICC",
        ],
        accept: [
          "Not legally binding",
        ],
        answer: "The UDHR is a declaration, not a treaty, so it does not bind states by itself. Binding treaties such as the ECHR were built on it later.",
      },
      {
        question: "Which of these is a protected characteristic under the Equality Act 2010?",
        choices: [
          "Height",
          "Hair colour",
          "Postcode",
          "Pregnancy",
        ],
        accept: [
          "Pregnancy",
        ],
        answer: "Pregnancy and maternity is one of the nine protected characteristics. Height, hair colour and where you live are not protected by the Act.",
      },
      {
        question: "If an Act of Parliament conflicts with Convention rights, what can a senior UK court do?",
        choices: [
          "Cancel the Act",
          "Say it is incompatible",
          "Suspend the Act",
          "Fine the government",
        ],
        accept: [
          "Say it is incompatible",
        ],
        answer: "It can issue a declaration of incompatibility. Parliament is sovereign, so the Act stays in force until Parliament decides to change it.",
      },
      {
        question: "Under the Equality Act 2010, which is lawful to help an under-represented group into jobs?",
        choices: [
          "Hiring only from it",
          "Turning others away",
          "Paying it more",
          "Encouraging applicants",
        ],
        accept: [
          "Encouraging applicants",
        ],
        answer: "Positive action, such as encouraging people from the group to apply, is lawful. Choosing people mainly because of a protected characteristic generally is not.",
      },
      {
        question: "Which right covers joining others to protest peacefully in public?",
        choices: [
          "Freedom of assembly",
          "Freedom of expression",
          "Freedom of thought",
          "Right to liberty",
        ],
        accept: [
          "Freedom of assembly",
        ],
        answer: "Freedom of peaceful assembly (Article 11) covers protests and meetings. It is a qualified right, so police can impose conditions on a protest.",
      },
      {
        question: "What is treating someone badly because they made a discrimination complaint called?",
        choices: [
          "Harassment",
          "Direct discrimination",
          "Victimisation",
          "Positive action",
        ],
        accept: [
          "Victimisation",
        ],
        answer: "Victimisation is unlawful under the Equality Act 2010. Harassment is unwanted behaviour linked to a protected characteristic that violates someone's dignity.",
      },
      {
        question: "What are rights that exist only because a country's laws grant them called?",
        choices: [
          "Human rights",
          "Moral rights",
          "Absolute rights",
          "Legal rights",
        ],
        accept: [
          "Legal rights",
        ],
        answer: "Legal rights come from a country's laws and can be changed by its parliament. Human rights belong to everyone simply for being human.",
      },
    ],
    misconceptions: [
      {
        wrong: "Human rights can be taken away from someone who breaks the law.",
        right:
          "Human rights belong to everyone, including prisoners. Some qualified rights can be restricted, but they are not forfeited by bad behaviour.",
      },
      {
        wrong: "The Universal Declaration of Human Rights is a law you can be prosecuted under.",
        right:
          "It is a declaration setting a standard. In the UK it is the Human Rights Act 1998 that makes Convention rights enforceable in court.",
      },
      {
        wrong: "Freedom of expression means you can say anything at all.",
        right:
          "It is a QUALIFIED right. Incitement to violence, harassment and some hate speech are unlawful because the restriction is proportionate.",
      },
      {
        wrong: "Discrimination is only unlawful if it was intended.",
        right:
          "Indirect discrimination can be unlawful even with no intent, if a neutral rule disadvantages a group without proportionate justification.",
      },
      {
        wrong: "Rights and responsibilities are unrelated ideas.",
        right:
          "They are usually paired: the right to a fair trial depends on others doing jury service, and public services depend on people paying tax.",
      },
    ],
  },

  "citizenship/the-law-and-legal-system": {
    summary:
      "Law is what turns a set of shared expectations into something enforceable. This topic covers why laws exist, where they come from, the difference between criminal and civil law, how the courts are organised, and what actually happens to someone who is arrested — including the rights they have from the moment they are detained.",
    keyFacts: [
      {
        heading: "Why we have laws",
        points: [
          "Laws protect people from harm, resolve disputes peacefully, and set out what behaviour is acceptable.",
          "They also protect rights and property, and provide a way of holding the powerful to account.",
          "The RULE OF LAW means everyone is subject to the law, including governments and the police.",
          "Nobody is above it and nobody is outside its protection — that is the whole point of the principle.",
          "Laws are made by Parliament (statute law) and by judges' decisions in past cases (common law or precedent).",
          "Laws change over time as society's views change, which is why some once-legal acts are now crimes and some once-criminal acts are legal.",
        ],
      },
      {
        heading: "Criminal and civil law",
        points: [
          "CRIMINAL law deals with offences against society: theft, assault, murder, drug offences.",
          "A criminal case is brought by the state, usually through the Crown Prosecution Service, and the accused is the DEFENDANT.",
          "The standard of proof is BEYOND REASONABLE DOUBT — a deliberately high bar.",
          "The outcome is GUILTY or NOT GUILTY, and a guilty verdict leads to a sentence.",
          "CIVIL law deals with disputes between individuals or organisations: contracts, negligence, divorce, debt.",
          "A civil case is brought by the CLAIMANT, the standard is the BALANCE OF PROBABILITIES, and the outcome is liable or not liable, usually with compensation.",
        ],
      },
      {
        heading: "The courts",
        points: [
          "MAGISTRATES' COURTS hear about 95% of criminal cases — the less serious ones.",
          "Magistrates are usually unpaid volunteers from the community, advised by a legally qualified clerk.",
          "The CROWN COURT hears serious criminal cases, with a judge and a jury of twelve.",
          "YOUTH COURTS deal with defendants aged 10 to 17, in private and with less formal procedure.",
          "COUNTY COURTS hear most civil cases; the High Court hears the largest ones.",
          "The SUPREME COURT is the final court of appeal for the UK and its decisions bind all lower courts.",
        ],
      },
      {
        heading: "Being arrested, and your rights",
        points: [
          "The police must have reasonable grounds to arrest, and must say what the offence is.",
          "A detained person has the right to free legal advice, to have someone informed of their arrest, and to see the codes of practice.",
          "Under-18s must have an APPROPRIATE ADULT present during questioning.",
          "The usual limit on detention without charge is 24 hours, extendable in serious cases with authorisation.",
          "The age of CRIMINAL RESPONSIBILITY in England and Wales is 10 — one of the lowest in Europe, which is itself debated.",
          "Sentences aim at punishment, deterrence, protecting the public, and rehabilitation, and people disagree about which should come first.",
        ],
      },
    ],
    flashcards: [
      { term: "Rule of law", definition: "The principle that everyone, including governments, is subject to the law." },
      { term: "Statute law", definition: "Law made by Parliament in an Act." },
      { term: "Common law", definition: "Law developed through judges' decisions in past cases, also called precedent." },
      { term: "Criminal law", definition: "Law dealing with offences against society, prosecuted by the state." },
      { term: "Civil law", definition: "Law dealing with disputes between individuals or organisations." },
      { term: "Defendant", definition: "The person accused in a criminal case, or being sued in a civil one." },
      { term: "Claimant", definition: "The person who brings a civil case." },
      { term: "Beyond reasonable doubt", definition: "The high standard of proof required to convict in a criminal case." },
      { term: "Balance of probabilities", definition: "The lower standard of proof in a civil case — more likely than not." },
      { term: "Magistrates' court", definition: "The court hearing about 95% of criminal cases, run by volunteer magistrates." },
      { term: "Crown Court", definition: "The court hearing serious criminal cases, with a judge and a jury of twelve." },
      { term: "Youth court", definition: "A court for defendants aged 10 to 17, held in private with less formal procedure." },
      { term: "Supreme Court", definition: "The final court of appeal in the UK, whose decisions bind all lower courts." },
      { term: "Appropriate adult", definition: "An adult who must be present when someone under 18 is questioned by police." },
      { term: "Age of criminal responsibility", definition: "The age from which a person can be charged with a crime — 10 in England and Wales." },
      { term: "Rehabilitation", definition: "An aim of sentencing focused on helping an offender not to offend again." },
    ],
    examTips: [
      {
        tip: "Learn criminal and civil as a contrasting pair",
        detail:
          "Who brings it, what the standard of proof is, what the outcome is called. Questions describe a scenario and ask you to classify it.",
      },
      {
        tip: "'Beyond reasonable doubt' is criminal only",
        detail:
          "Civil cases use the balance of probabilities, which is a much lower bar. Using the wrong standard loses the mark.",
      },
      {
        tip: "Magistrates are volunteers, not judges",
        detail:
          "They are unpaid members of the community advised by a legal clerk. That is a favourite one-mark question.",
      },
      {
        tip: "Give more than one aim of sentencing",
        detail:
          "Punishment, deterrence, public protection and rehabilitation. Evaluation questions want you to weigh them against each other.",
      },
      {
        tip: "Under-18s have extra protections",
        detail:
          "An appropriate adult must be present, and youth courts sit in private. Naming those specifics scores better than 'they are treated differently'.",
      },
      {
        tip: "The rule of law includes the government",
        detail:
          "It is not just 'everyone must obey the law'. The point is that those in power are bound by it too.",
      },
    ],
    practice: [
      {
        question: "What principle states that everyone, including governments, is subject to the law?",
        accept: ["rule of law", "the rule of law"],
        answer:
          "The rule of law. The important half is that it binds those in power too — not simply that ordinary people must obey.",
      },
      {
        question: "What is law made by Parliament called?",
        accept: ["statute law", "statute", "legislation", "acts of parliament"],
        answer:
          "Statute law, passed as an Act of Parliament. Common law, by contrast, develops through judges' decisions in past cases.",
      },
      {
        question: "What is law developed through judges' past decisions called?",
        accept: ["common law", "precedent", "case law"],
        answer:
          "Common law, also called precedent or case law. Decisions of higher courts bind the lower ones.",
      },
      {
        question: "Which type of law deals with offences against society, such as theft and assault?",
        accept: ["criminal", "criminal law"],
        answer:
          "Criminal law. It is brought by the state, usually through the Crown Prosecution Service, against a defendant.",
      },
      {
        question: "Which type of law deals with disputes between individuals, such as contracts and negligence?",
        accept: ["civil", "civil law"],
        answer:
          "Civil law. It is brought by a claimant, and the usual outcome is compensation rather than a criminal sentence.",
      },
      {
        question: "What is the standard of proof in a CRIMINAL case?",
        accept: ["beyond reasonable doubt", "beyond all reasonable doubt", "reasonable doubt"],
        answer:
          "Beyond reasonable doubt — a deliberately high bar, because a criminal conviction can take away someone's liberty.",
      },
      {
        question: "What is the standard of proof in a CIVIL case?",
        accept: ["balance of probabilities", "the balance of probabilities", "more likely than not"],
        answer:
          "The balance of probabilities — more likely than not. It is a much lower bar than the criminal standard.",
      },
      {
        question: "What is the person who brings a civil case called?",
        accept: ["claimant", "the claimant"],
        answer:
          "The claimant. In a criminal case the state prosecutes, and the person accused in either is the defendant.",
      },
      {
        question: "Which court hears the majority of criminal cases in England and Wales?",
        accept: ["magistrates court", "magistrates", "magistrates' court", "the magistrates court"],
        answer:
          "The magistrates' court, which handles roughly 95% of criminal cases — the less serious ones.",
      },
      {
        question: "How many people sit on a jury in the Crown Court? Give the number only.",
        accept: ["12", "twelve"],
        answer:
          "12. The Crown Court hears serious criminal cases with a judge, who rules on law, and a jury, who decide the facts.",
      },
      {
        question: "What is the final court of appeal in the UK called?",
        accept: ["supreme court", "the supreme court"],
        answer:
          "The Supreme Court. Its decisions bind every lower court, which is what makes it the end of the road for an appeal.",
      },
      {
        question: "What is the age of criminal responsibility in England and Wales? Give the number only.",
        accept: ["10", "ten"],
        answer:
          "10 — one of the lowest in Europe, which is itself a live debate. Below that age a child cannot be charged with a crime.",
      },
      {
        question: "Who must be present when someone under 18 is questioned by the police?",
        accept: ["appropriate adult", "an appropriate adult", "adult"],
        answer:
          "An appropriate adult — a parent, carer or trained volunteer. It is one of several extra protections for under-18s.",
      },
      {
        question: "Name one aim of sentencing.",
        accept: ["punishment", "deterrence", "rehabilitation", "protect the public", "public protection", "reparation", "deter"],
        answer:
          "Punishment, deterrence, protecting the public, rehabilitation or reparation. People genuinely disagree about which should come first.",
      },
      {
        question: "Explain the main differences between criminal and civil law. Write three or four sentences.",
        answer:
          "Criminal law deals with offences against society as a whole, so cases are brought by the state, usually through the Crown Prosecution Service. The standard of proof is beyond reasonable doubt, and a guilty verdict leads to a sentence such as a fine, community order or imprisonment. Civil law deals with disputes between private individuals or organisations, so the case is brought by a claimant rather than the state. The standard is the balance of probabilities, and the outcome is usually compensation rather than punishment. Mark this one yourself: who brings it, the standard of proof, and the outcome are the three contrasts worth credit.",
      },
      {
        question: "Discuss whether the age of criminal responsibility in England and Wales should be raised from 10.",
        answer:
          "In favour of raising it: at 10 a child's brain is still developing and their understanding of consequences is limited, so treating them as fully responsible may be unfair; most European countries set it considerably higher; and drawing a child into the criminal justice system early is associated with worse outcomes later. Against raising it: some serious crimes are committed by children under 14, and victims and their families expect accountability; the current system already treats children differently through youth courts and different sentences; and a higher age might leave no formal way of intervening with a child who is causing real harm. A reasonable judgement is that the strongest case is not for abolishing responsibility but for ensuring the response is welfare-focused rather than punitive — though where exactly the line falls is a genuine political disagreement. Mark this one yourself: full marks need both sides and a supported conclusion, not simply picking one.",
      },
      {
        question: "Which court would hear a serious criminal case such as murder?",
        choices: [
          "The Crown Court",
          "A magistrates' court",
          "A county court",
          "The Supreme Court",
        ],
        accept: [
          "The Crown Court",
        ],
        answer: "Serious criminal cases go to the Crown Court, with a judge and a jury of twelve. Magistrates handle the less serious 95%.",
      },
      {
        question: "In a CIVIL case, what must be proved?",
        choices: [
          "That the claim is more likely than not to be true",
          "That the claim is true beyond reasonable doubt",
          "That the defendant confessed",
          "That there were witnesses present",
        ],
        accept: [
          "That the claim is more likely than not to be true",
        ],
        answer: "Civil cases use the balance of probabilities — more likely than not. Beyond reasonable doubt is the higher criminal standard.",
      },
      {
        question: "Who normally brings a criminal prosecution in England and Wales?",
        choices: [
          "The Crown Prosecution Service",
          "The victim personally",
          "A private solicitor",
          "The local council",
        ],
        accept: [
          "The Crown Prosecution Service",
        ],
        answer: "Criminal law is enforced on behalf of society, so the state prosecutes through the CPS rather than the victim bringing the case themselves.",
      },
      {
        question: "Which of these is a source of law made by JUDGES rather than Parliament?",
        choices: [
          "Common law",
          "Statute law",
          "A green paper",
          "A manifesto",
        ],
        accept: [
          "Common law",
        ],
        answer: "Common law, also called precedent, develops through judges' decisions in past cases. Statute law is passed by Parliament as an Act.",
      },
      {
        question: "A 15-year-old is arrested. Which of the following must happen?",
        choices: [
          "An appropriate adult must be present during questioning",
          "They must be tried in the Crown Court",
          "They cannot be questioned at all",
          "Their parents must pay a fine immediately",
        ],
        accept: [
          "An appropriate adult must be present during questioning",
        ],
        answer: "Under-18s must have an appropriate adult present. They are normally dealt with in a youth court, which sits in private.",
      },
      {
        question: "Who decides whether the defendant is guilty in a Crown Court trial?",
        choices: [
          "The judge",
          "The jury",
          "The CPS",
          "The police",
        ],
        accept: [
          "The jury",
        ],
        answer: "The jury of twelve decides guilty or not guilty. The judge directs them on the law and, if there is a conviction, passes the sentence.",
      },
      {
        question: "Magistrates who hear cases in a magistrates' court are usually:",
        choices: [
          "Senior judges",
          "Unpaid volunteers",
          "Elected politicians",
          "Police officers",
        ],
        accept: [
          "Unpaid volunteers",
        ],
        answer: "Most magistrates are trained, unpaid volunteers from the local community. District judges, who also sit there, are paid lawyers.",
      },
      {
        question: "What is the person accused in a criminal trial called?",
        choices: [
          "Claimant",
          "Prosecutor",
          "Defendant",
          "Plaintiff",
        ],
        accept: [
          "Defendant",
        ],
        answer: "The accused is the defendant. The claimant (once called the plaintiff) brings a civil case; the prosecution brings a criminal one.",
      },
      {
        question: "Which court hears most criminal cases against ten to seventeen-year-olds?",
        choices: [
          "Crown Court",
          "County court",
          "Family court",
          "Youth court",
        ],
        accept: [
          "Youth court",
        ],
        answer: "The youth court is a special, less formal magistrates' court for under-18s. Only very serious youth cases go to the Crown Court.",
      },
      {
        question: "Which of these would be a CIVIL case rather than a criminal one?",
        choices: [
          "Burglary",
          "Breach of contract",
          "Murder",
          "Theft",
        ],
        accept: [
          "Breach of contract",
        ],
        answer: "Breaking a contract is a dispute between individuals, so it is civil law. Burglary, murder and theft are offences against society, so they are criminal.",
      },
      {
        question: "Which aim of sentencing tries to change the offender's behaviour through help?",
        choices: [
          "Deterrence",
          "Retribution",
          "Rehabilitation",
          "Reparation",
        ],
        accept: [
          "Rehabilitation",
        ],
        answer: "Rehabilitation reforms the offender, for example through education or treatment. Deterrence discourages offending and retribution is deserved punishment.",
      },
      {
        question: "Which of these is a right you have if arrested in England and Wales?",
        choices: [
          "Release within an hour",
          "Free legal advice",
          "Choosing your officer",
          "A jury at the station",
        ],
        accept: [
          "Free legal advice",
        ],
        answer: "Under PACE you can get free legal advice, for example from a duty solicitor, and have someone told that you have been arrested.",
      },
      {
        question: "What is money a civil court orders the losing side to pay the claimant called?",
        choices: [
          "Damages",
          "A fine",
          "Bail",
          "A caution",
        ],
        accept: [
          "Damages",
        ],
        answer: "Damages compensate the claimant for their loss. A fine is a criminal punishment paid to the state, not to the other party.",
      },
      {
        question: "Which court hears most civil claims, such as debts and faulty work, in England and Wales?",
        choices: [
          "The Crown Court",
          "The county court",
          "The youth court",
          "The Supreme Court",
        ],
        accept: [
          "The county court",
        ],
        answer: "County courts handle most civil cases. The Crown Court deals with serious criminal trials, and the Supreme Court only hears appeals.",
      },
      {
        question: "Which court usually hears appeals against Crown Court convictions?",
        choices: [
          "The Supreme Court",
          "The High Court",
          "A magistrates' court",
          "The Court of Appeal",
        ],
        accept: [
          "The Court of Appeal",
        ],
        answer: "The Court of Appeal (Criminal Division) hears them. Only cases raising a point of law of general public importance go on to the Supreme Court.",
      },
      {
        question: "What is releasing a suspect before trial, often with conditions, called?",
        choices: [
          "Remand",
          "Parole",
          "Bail",
          "Probation",
        ],
        accept: [
          "Bail",
        ],
        answer: "Bail lets someone wait for trial at home, perhaps with a curfew. Remand means being held in custody instead; parole is early release after a sentence.",
      },
      {
        question: "Without an extension, how long can police usually hold someone before charging them?",
        choices: [
          "12 hours",
          "24 hours",
          "48 hours",
          "7 days",
        ],
        accept: [
          "24 hours",
        ],
        answer: "The usual limit is 24 hours. A senior officer can extend it to 36 hours, and magistrates up to 96 hours for serious offences.",
      },
    ],
    misconceptions: [
      {
        wrong: "All court cases are criminal.",
        right:
          "Most are civil — contracts, debt, negligence, family matters. Criminal law is only one part of the legal system.",
      },
      {
        wrong: "Magistrates are professional judges.",
        right:
          "They are usually unpaid volunteers from the local community, advised on the law by a qualified clerk.",
      },
      {
        wrong: "The standard of proof is the same in all courts.",
        right:
          "Criminal cases require proof beyond reasonable doubt; civil cases only require the balance of probabilities.",
      },
      {
        wrong: "The rule of law just means people must obey the law.",
        right:
          "It also means the government, police and courts are bound by it. That is the part that constrains power.",
      },
      {
        wrong: "Being arrested means you have been charged.",
        right:
          "Arrest is detention for investigation. A charge is a formal accusation, and many arrests never lead to one.",
      },
    ],
  },

  "citizenship/democracy-in-the-uk": {
    summary:
      "This topic covers how the UK is actually governed: what democracy means, the difference between the monarchy's formal role and the government's real power, how Parliament is structured, and where power has been handed to devolved nations and local councils. It also covers the arguments about the parts people most often question.",
    keyFacts: [
      {
        heading: "What democracy means",
        points: [
          "DEMOCRACY means rule by the people, either directly or through elected representatives.",
          "DIRECT democracy means citizens vote on the decisions themselves — a referendum is the usual UK example.",
          "REPRESENTATIVE democracy means citizens elect people to decide on their behalf, which is how the UK normally works.",
          "The UK is a CONSTITUTIONAL MONARCHY: a monarch is head of state but their powers are limited by law and convention.",
          "It is also a PARLIAMENTARY democracy — the government is drawn from and accountable to Parliament.",
          "The UK has an UNCODIFIED constitution: the rules exist in statutes, conventions and past cases rather than one written document.",
        ],
      },
      {
        heading: "Parliament",
        points: [
          "Parliament has three parts: the House of Commons, the House of Lords and the monarch.",
          "The HOUSE OF COMMONS contains 650 elected MPs, one for each constituency.",
          "The HOUSE OF LORDS is unelected, made up of life peers and 26 Church of England bishops. The last hereditary peers lost their seats in April 2026.",
          "The Lords scrutinise and revise legislation and can delay a bill, but cannot block one indefinitely.",
          "The party with a majority of MPs normally forms the government, and its leader becomes Prime Minister.",
          "The largest party not in government forms the OPPOSITION, whose job is to scrutinise and offer an alternative.",
        ],
      },
      {
        heading: "How laws are made",
        points: [
          "A proposed law is a BILL; once passed it becomes an ACT.",
          "The stages are: first reading, second reading, committee stage, report stage, third reading — then the same again in the other House.",
          "ROYAL ASSENT is the monarch's formal approval, which by convention is never refused.",
          "A GREEN PAPER is a consultation document; a WHITE PAPER sets out firm proposals.",
          "Most bills are introduced by the government; backbench MPs can introduce PRIVATE MEMBERS' BILLS, though few become law.",
        ],
      },
      {
        heading: "Devolution and local government",
        points: [
          "DEVOLUTION is the transfer of some powers from Westminster to national bodies.",
          "Scotland, Wales and Northern Ireland each have their own parliament or assembly with devolved powers.",
          "Devolved matters typically include health, education and transport; RESERVED matters such as defence and foreign policy stay at Westminster.",
          "LOCAL COUNCILS run services including schools, housing, refuse collection, planning and social care.",
          "Councillors are elected locally, and some areas also elect a mayor.",
          "The arguments for devolution are decisions closer to the people affected; the arguments against include inconsistency between nations and extra cost.",
        ],
      },
    ],
    flashcards: [
      { term: "Democracy", definition: "Rule by the people, either directly or through elected representatives." },
      { term: "Direct democracy", definition: "Citizens voting on decisions themselves, as in a referendum." },
      { term: "Representative democracy", definition: "Citizens electing people to make decisions on their behalf." },
      { term: "Constitutional monarchy", definition: "A system where a monarch is head of state but their powers are limited by law and convention." },
      { term: "Uncodified constitution", definition: "A constitution spread across statutes, conventions and cases rather than one written document." },
      { term: "House of Commons", definition: "The elected chamber of Parliament, containing 650 MPs." },
      { term: "House of Lords", definition: "The unelected chamber, which scrutinises and revises legislation but cannot block it indefinitely." },
      { term: "Constituency", definition: "The area an MP is elected to represent." },
      { term: "Opposition", definition: "The largest party not in government, whose role is to scrutinise and offer an alternative." },
      { term: "Bill", definition: "A proposed law, which becomes an Act once it has passed all stages." },
      { term: "Royal assent", definition: "The monarch's formal approval of a bill, which by convention is never refused." },
      { term: "Green paper", definition: "A government consultation document setting out ideas for discussion." },
      { term: "White paper", definition: "A government document setting out firm proposals for legislation." },
      { term: "Devolution", definition: "The transfer of some powers from Westminster to national parliaments or assemblies." },
      { term: "Reserved matters", definition: "Areas such as defence and foreign policy that remain with the UK Parliament." },
      { term: "Local council", definition: "The elected body running local services such as schools, housing, refuse and planning." },
    ],
    examTips: [
      {
        tip: "Direct and representative democracy are different things",
        detail:
          "A referendum is direct; electing an MP is representative. The UK uses mainly the second, with occasional use of the first.",
      },
      {
        tip: "Learn 650 as the number of MPs",
        detail:
          "One per constituency. It is a reliable one-mark fact, though it can change if boundaries are redrawn.",
      },
      {
        tip: "The Lords can delay, not block",
        detail:
          "That distinction matters. Saying the Lords can veto legislation is wrong and is a common error.",
      },
      {
        tip: "Uncodified does not mean unwritten",
        detail:
          "Much of the UK constitution IS written down — just across many statutes and conventions rather than in one document.",
      },
      {
        tip: "Distinguish head of state from head of government",
        detail:
          "The monarch is head of state with a formal role; the Prime Minister is head of government with real political power.",
      },
      {
        tip: "For devolution, give a devolved AND a reserved matter",
        detail:
          "Health and education are devolved; defence and foreign policy are reserved. The pairing shows you understand the split.",
      },
    ],
    practice: [
      {
        question: "How many MPs are there in the House of Commons? Give the number only.",
        accept: ["650"],
        answer:
          "650, one for each constituency. The number can change if constituency boundaries are redrawn, so it is worth checking if quoting it precisely.",
      },
      {
        question: "What type of democracy involves citizens voting on decisions themselves?",
        accept: ["direct", "direct democracy"],
        answer:
          "Direct democracy — a referendum is the usual UK example. Electing an MP to decide for you is representative democracy.",
      },
      {
        question: "What type of democracy involves electing people to decide on your behalf?",
        accept: ["representative", "representative democracy", "indirect"],
        answer:
          "Representative democracy. It is how the UK normally works, with referendums used only occasionally.",
      },
      {
        question: "What is the UK's system called, where a monarch is head of state but has limited powers?",
        accept: ["constitutional monarchy", "a constitutional monarchy"],
        answer:
          "A constitutional monarchy. The monarch's powers are limited by law and by convention, and real political power sits with government and Parliament.",
      },
      {
        question: "What is the area an MP is elected to represent called?",
        accept: ["constituency", "a constituency"],
        answer:
          "A constituency. There are 650 of them, and each elects one MP to the House of Commons.",
      },
      {
        question: "Which chamber of Parliament is unelected?",
        accept: ["house of lords", "lords", "the house of lords", "the lords"],
        answer:
          "The House of Lords. It is made up of life peers and 26 bishops (hereditary peers lost their seats in April 2026), and it scrutinises and revises legislation.",
      },
      {
        question: "Can the House of Lords block a bill indefinitely? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No. It can delay and revise, but the Commons can ultimately override it. Saying the Lords can veto legislation is a common error.",
      },
      {
        question: "What is a proposed law called before it is passed?",
        accept: ["bill", "a bill"],
        answer:
          "A bill. Once it has passed all its stages and received royal assent it becomes an Act of Parliament.",
      },
      {
        question: "What is the monarch's formal approval of a bill called?",
        accept: ["royal assent", "the royal assent"],
        answer:
          "Royal assent. By convention it is never refused, which is a good illustration of how a formal power differs from a real one.",
      },
      {
        question: "What is a government consultation document setting out ideas for discussion called?",
        accept: ["green paper", "a green paper"],
        answer:
          "A green paper. A white paper is the later document setting out firm proposals for legislation.",
      },
      {
        question: "What is the transfer of powers from Westminster to Scotland, Wales and Northern Ireland called?",
        accept: ["devolution"],
        answer:
          "Devolution. Devolved matters typically include health and education; reserved matters such as defence stay with the UK Parliament.",
      },
      {
        question: "Name one matter that is RESERVED to the UK Parliament.",
        accept: ["defence", "foreign policy", "immigration", "national security", "currency", "foreign affairs"],
        answer:
          "Defence, foreign policy, immigration and currency are all reserved. Health, education and transport are typically devolved.",
      },
      {
        question: "Name one service run by local councils.",
        accept: ["schools", "housing", "refuse", "bins", "planning", "social care", "libraries", "roads", "rubbish collection"],
        answer:
          "Schools, housing, refuse collection, planning, social care, libraries and local roads are all council responsibilities.",
      },
      {
        question: "What is the term for a constitution spread across many statutes and conventions rather than one document?",
        accept: ["uncodified", "uncodified constitution", "unwritten"],
        answer:
          "Uncodified. Note that much of it IS written down — just not gathered into a single document as in the United States.",
      },
      {
        question: "Explain the difference between the monarch's role and the Prime Minister's role. Write two or three sentences.",
        answer:
          "The monarch is the head of state, a largely ceremonial role that includes formally opening Parliament, giving royal assent to bills and representing the country abroad. The Prime Minister is the head of government, holding the real political power to set policy, appoint ministers and direct the work of Parliament. The monarch acts on the advice of ministers by convention, which is why royal assent has not been refused in modern times — the formal power exists but is not used independently. Mark this one yourself: head of state versus head of government, and formal versus real power, are the two ideas being tested.",
      },
      {
        question: "Discuss the arguments for and against the UK having an unelected House of Lords.",
        answer:
          "In favour: peers are appointed for expertise rather than popularity, so the chamber contains former judges, scientists, doctors and diplomats who improve the quality of legislation; because they do not face re-election they can take unpopular but sensible positions; and the Commons retains the final say, so the democratic mandate is not overridden. Against: it is difficult to justify unelected legislators in a democracy, particularly with 26 places still reserved for Church of England bishops; appointments are made largely on the advice of party leaders, which invites accusations of patronage; and other countries manage expert scrutiny through elected second chambers. Reform options include a fully elected chamber, a partly elected one, or simply reducing its size. One reform has already happened: the last hereditary peers lost their seats in April 2026. A defensible judgement is that the revising function is genuinely valuable but its current composition is hard to defend on democratic grounds, so reform of membership is a stronger case than abolition. Mark this one yourself: full marks need both sides taken seriously plus a supported conclusion.",
      },
      {
        question: "Which of these is an example of DIRECT democracy in the UK?",
        choices: [
          "A referendum",
          "A general election",
          "A by-election",
          "Electing a local councillor",
        ],
        accept: [
          "A referendum",
        ],
        answer: "A referendum asks citizens to decide an issue themselves. Elections are representative democracy, because you choose someone to decide for you.",
      },
      {
        question: "What happens if the House of Lords disagrees with a bill passed by the Commons?",
        choices: [
          "It can delay and revise it, but the Commons can ultimately override it",
          "It can block the bill permanently",
          "The bill is automatically cancelled",
          "The monarch decides the outcome",
        ],
        accept: [
          "It can delay and revise it, but the Commons can ultimately override it",
        ],
        answer: "The Lords scrutinise and revise but cannot block indefinitely. Saying the Lords can veto legislation is one of the most common errors in this topic.",
      },
      {
        question: "Which of these is a DEVOLVED matter in Scotland and Wales?",
        choices: [
          "Health",
          "Defence",
          "Foreign policy",
          "The currency",
        ],
        accept: [
          "Health",
        ],
        answer: "Health, education and transport are typically devolved. Defence, foreign policy, immigration and currency are reserved to Westminster.",
      },
      {
        question: "What does it mean to say the UK constitution is UNCODIFIED?",
        choices: [
          "Its rules are spread across statutes, conventions and past cases",
          "The UK has no constitutional rules at all",
          "Only the monarch may change it",
          "It is written in a single document",
        ],
        accept: [
          "Its rules are spread across statutes, conventions and past cases",
        ],
        answer: "Uncodified does not mean unwritten. Much of it is written down — just across many sources rather than gathered into one document.",
      },
      {
        question: "Which of these services is run by LOCAL councils?",
        choices: [
          "Refuse collection",
          "The armed forces",
          "The Bank of England",
          "Issuing passports",
        ],
        accept: [
          "Refuse collection",
        ],
        answer: "Councils run refuse collection, schools, housing, planning, social care, libraries and local roads. Defence, currency and passports are national.",
      },
      {
        question: "Who is the head of state in the UK?",
        choices: [
          "The Prime Minister",
          "The monarch",
          "The Speaker",
          "The Lord Chancellor",
        ],
        accept: [
          "The monarch",
        ],
        answer: "In a constitutional monarchy the monarch is head of state with mostly ceremonial powers. The Prime Minister is head of government.",
      },
      {
        question: "What is a White Paper?",
        choices: [
          "Ideas for discussion",
          "A finished Act",
          "Firm policy proposals",
          "A party manifesto",
        ],
        accept: [
          "Firm policy proposals",
        ],
        answer: "A White Paper sets out the government's firmer plans, often before a bill. A Green Paper is the earlier one, with ideas put out for discussion.",
      },
      {
        question: "Who chairs debates and keeps order in the House of Commons?",
        choices: [
          "The Chief Whip",
          "The Prime Minister",
          "The Lord Speaker",
          "The Speaker",
        ],
        accept: [
          "The Speaker",
        ],
        answer: "The Speaker chairs Commons debates and must be politically neutral. The Lord Speaker does the same job in the House of Lords.",
      },
      {
        question: "What is the Welsh Parliament also called?",
        choices: [
          "Senedd",
          "Holyrood",
          "Stormont",
          "Westminster",
        ],
        accept: [
          "Senedd",
        ],
        answer: "The Welsh Parliament is the Senedd. Holyrood is the Scottish Parliament, Stormont the Northern Ireland Assembly, and Westminster the UK Parliament.",
      },
      {
        question: "What is the largest party not in government in the Commons called?",
        choices: [
          "The Cabinet",
          "Official Opposition",
          "The coalition",
          "The backbenches",
        ],
        accept: [
          "Official Opposition",
        ],
        answer: "The Official Opposition challenges the government and forms a shadow cabinet ready to take over. The Cabinet is the government's senior ministers.",
      },
      {
        question: "At which stage of a bill do MPs examine it line by line and suggest amendments?",
        choices: [
          "First reading",
          "Royal assent",
          "Committee stage",
          "Second reading",
        ],
        accept: [
          "Committee stage",
        ],
        answer: "At committee stage a small group of MPs goes through the bill in detail. Second reading is the earlier debate on its main principles.",
      },
      {
        question: "What are the elected members of a local council called?",
        choices: [
          "Councillors",
          "MPs",
          "Peers",
          "Magistrates",
        ],
        accept: [
          "Councillors",
        ],
        answer: "Councillors are elected locally to run council services like bins and libraries. MPs sit in the Commons and peers in the Lords.",
      },
      {
        question: "At which stage do MPs first debate the main principles of a bill?",
        choices: [
          "First reading",
          "Second reading",
          "Report stage",
          "Third reading",
        ],
        accept: [
          "Second reading",
        ],
        answer: "First reading is just a formal introduction with no debate. The main debate on the bill's principles comes at second reading.",
      },
      {
        question: "In which building does the Scottish Parliament sit?",
        choices: [
          "Stormont",
          "Westminster",
          "Holyrood",
          "The Senedd",
        ],
        accept: [
          "Holyrood",
        ],
        answer: "The Scottish Parliament sits at Holyrood in Edinburgh. Stormont houses the Northern Ireland Assembly, and the Senedd building is in Cardiff Bay.",
      },
      {
        question: "Under the Parliament Acts, for about how long can the Lords delay most bills?",
        choices: [
          "About one month",
          "About five years",
          "About ten years",
          "About one year",
        ],
        accept: [
          "About one year",
        ],
        answer: "The Lords can delay most bills by about a year, after which the Commons can pass them alone. For money bills the delay is only one month.",
      },
      {
        question: "In the UK constitution, what is a 'convention'?",
        choices: [
          "An unwritten rule",
          "An Act of Parliament",
          "A court ruling",
          "A party agreement",
        ],
        accept: [
          "An unwritten rule",
        ],
        answer: "Conventions are customs followed even though no law requires them, such as the monarch always giving royal assent to bills Parliament has passed.",
      },
      {
        question: "What are the senior Church of England bishops who sit in the House of Lords called?",
        choices: [
          "Lords Temporal",
          "Lords Spiritual",
          "Life peers",
          "Law Lords",
        ],
        accept: [
          "Lords Spiritual",
        ],
        answer: "The 26 Lords Spiritual are Church of England bishops. Lords Temporal are all the other members, and the Law Lords moved to the Supreme Court in 2009.",
      },
    ],
    misconceptions: [
      {
        wrong: "The monarch runs the country.",
        right:
          "The monarch is head of state with a largely ceremonial role. The Prime Minister is head of government and holds the real political power.",
      },
      {
        wrong: "The House of Lords can veto any law it dislikes.",
        right:
          "It can delay and revise, but the Commons can ultimately override it. It cannot block legislation indefinitely.",
      },
      {
        wrong: "The UK has no constitution.",
        right:
          "It has an UNCODIFIED one — spread across statutes, conventions and case law rather than gathered into a single document.",
      },
      {
        wrong: "Devolution means Scotland and Wales are independent.",
        right:
          "They have devolved powers over areas such as health and education, but reserved matters such as defence remain with Westminster.",
      },
      {
        wrong: "A bill becomes law as soon as the Commons votes for it.",
        right:
          "It must also pass the Lords and receive royal assent before it becomes an Act.",
      },
    ],
  },

  "citizenship/elections-and-voting": {
    summary:
      "Elections are how a representative democracy renews its consent. This topic covers who can vote and how, the different voting systems used across the UK, what political parties and pressure groups do, and the long-running argument about whether First Past the Post produces fair results.",
    keyFacts: [
      {
        heading: "Who can vote",
        points: [
          "You must be 18 or over to vote in a UK general election, and registered on the electoral roll. A bill to lower the age to 16 was going through Parliament in 2026, so check whether it has become law.",
          "You must be a British, qualifying Commonwealth or Irish citizen resident in the UK.",
          "In Scotland and Wales, 16- and 17-year-olds can vote in devolved and local elections.",
          "People disqualified include convicted prisoners serving a sentence and members of the House of Lords for general elections.",
          "You can register from age 16 in England and Northern Ireland so that you are ready at 18.",
          "Voting is not compulsory in the UK, unlike in Australia or Belgium.",
        ],
      },
      {
        heading: "How you vote",
        points: [
          "You can vote IN PERSON at a polling station, by POST, or by PROXY where someone votes on your behalf.",
          "Polling stations in a general election are open from 7am to 10pm.",
          "The ballot is SECRET — nobody can require you to say how you voted.",
          "Photo ID is now required to vote in person in Great Britain, a change intended to prevent impersonation.",
          "Critics argue voter ID risks excluding people without ID; supporters argue it protects the integrity of the vote.",
          "TURNOUT is the percentage of registered voters who actually vote, and it is consistently lower among younger voters.",
        ],
      },
      {
        heading: "Voting systems",
        points: [
          "FIRST PAST THE POST (FPTP) is used for UK general elections: the candidate with the most votes in each constituency wins.",
          "A winning candidate does not need a majority — only more votes than anyone else.",
          "PROPORTIONAL REPRESENTATION (PR) systems allocate seats in closer proportion to total votes cast.",
          "The Additional Member System (AMS) is used for the Scottish Parliament, mixing constituency and list seats. The Welsh Senedd used it too until 2026, when it switched to a closed party list system: you vote for a party, and it fills its seats from its own list.",
          "The Single Transferable Vote is used for the Northern Ireland Assembly and Scottish local elections.",
          "Supplementary and preferential systems let voters rank candidates rather than choosing only one.",
        ],
      },
      {
        heading: "Parties, pressure groups and campaigns",
        points: [
          "A POLITICAL PARTY is an organised group seeking to form a government and put its programme into effect.",
          "A MANIFESTO is the document setting out what a party promises to do if elected.",
          "A PRESSURE GROUP seeks to influence policy on particular issues without seeking to govern.",
          "SECTIONAL (or interest) groups represent a specific group of people, such as a trade union.",
          "CAUSE (or promotional) groups campaign on an issue open to anyone, such as an environmental charity.",
          "Methods include lobbying, petitions, media campaigns, legal challenges, demonstrations and direct action.",
        ],
      },
    ],
    flashcards: [
      { term: "Electoral roll", definition: "The official register of people entitled to vote, which you must be on to cast a vote." },
      { term: "Constituency (elections)", definition: "One of 650 areas, each electing a single MP to the House of Commons." },
      { term: "First Past the Post", definition: "The system where the candidate with the most votes in a constituency wins, even without a majority." },
      { term: "Proportional representation", definition: "Any system allocating seats in closer proportion to the total votes each party receives." },
      { term: "Additional Member System", definition: "A mixed system, used for the Scottish Parliament, combining constituency seats with top-up list seats." },
      { term: "Single Transferable Vote", definition: "A system where voters rank candidates in multi-member areas, used in Northern Ireland." },
      { term: "Turnout", definition: "The percentage of registered voters who actually cast a vote in an election." },
      { term: "Proxy vote", definition: "A vote cast on your behalf by someone you have nominated." },
      { term: "Postal vote", definition: "A vote sent by post rather than cast at a polling station." },
      { term: "Secret ballot", definition: "The principle that how you vote is private and cannot be demanded of you." },
      { term: "Manifesto", definition: "A document setting out what a party promises to do if it forms a government." },
      { term: "Political party", definition: "An organised group seeking to form a government and carry out its programme." },
      { term: "Pressure group", definition: "A group seeking to influence policy on particular issues without seeking to govern." },
      { term: "Sectional group", definition: "A pressure group representing a specific group of people, such as a trade union." },
      { term: "Cause group", definition: "A pressure group campaigning on an issue that anyone can support, such as an environmental charity." },
      { term: "Lobbying", definition: "Directly persuading decision-makers such as MPs or ministers to support a position." },
      { term: "By-election", definition: "An election held in a single constituency between general elections, usually after an MP dies or resigns." },
      { term: "Safe seat", definition: "A constituency where the same party wins comfortably at almost every election." },
    ],
    examTips: [
      {
        tip: "FPTP winners need a plurality, not a majority",
        detail:
          "Most votes, not more than half. That single distinction is the root of most of the criticism of the system.",
      },
      {
        tip: "Name the system AND where it is used",
        detail:
          "AMS for the Scottish Parliament, closed party lists for the Welsh Senedd (since 2026), STV in Northern Ireland, FPTP for Westminster. Pairing them earns the second mark.",
      },
      {
        tip: "Learn three ways of voting",
        detail:
          "In person, by post, by proxy. Short questions often ask for one or two, and 'online' is not currently one of them.",
      },
      {
        tip: "Sectional and cause groups are the standard split",
        detail:
          "Sectional represents a group of people; cause campaigns for an idea anyone can back. Give an example of each.",
      },
      {
        tip: "On FPTP versus PR, argue both sides",
        detail:
          "Examiners want strong government and clear constituency links weighed against proportionality. Never one-sided.",
      },
      {
        tip: "Keep voting-system answers about the system, not parties",
        detail:
          "Analyse how the mechanism works and who it advantages structurally, rather than which party you think should win.",
      },
    ],
    practice: [
      {
        question: "What is the minimum age to vote in a UK general election? Give the number only.",
        accept: ["18"],
        answer:
          "18. In Scotland and Wales, 16- and 17-year-olds can vote in devolved and local elections, but not in general elections. A bill to lower the general election age to 16 was going through Parliament in 2026, so check whether it has become law.",
      },
      {
        question: "What is the official register of people entitled to vote called?",
        accept: ["electoral roll", "electoral register", "the electoral roll", "register of electors"],
        answer:
          "The electoral roll or register. Being eligible is not enough — you must be registered before you can vote.",
      },
      {
        question: "What voting system is used for UK general elections?",
        accept: ["first past the post", "fptp", "first-past-the-post"],
        answer:
          "First Past the Post. The candidate with the most votes in each constituency wins the seat, whether or not they have a majority.",
      },
      {
        question: "Under First Past the Post, does the winning candidate need more than half the votes? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No — only more votes than any other single candidate. In a close three-way contest a seat can be won on well under 40% of the vote.",
      },
      {
        question: "What term describes any system that allocates seats in closer proportion to votes cast?",
        accept: ["proportional representation", "pr", "proportional"],
        answer:
          "Proportional representation. AMS and STV are both examples, though they work in quite different ways.",
      },
      {
        question: "Which voting system is used for the Scottish Parliament?",
        accept: ["additional member system", "ams", "additional member"],
        answer:
          "The Additional Member System, which mixes constituency seats with additional list seats to make the overall result more proportional. The Welsh Senedd used it too, until it moved to closed party lists in 2026.",
      },
      {
        question: "Which voting system is used for the Northern Ireland Assembly?",
        accept: ["single transferable vote", "stv", "single transferable"],
        answer:
          "The Single Transferable Vote. Voters rank candidates in multi-member constituencies, so several parties can win seats in the same area.",
      },
      {
        question: "What is a vote cast on your behalf by someone you have nominated called?",
        accept: ["proxy", "proxy vote", "a proxy vote"],
        answer:
          "A proxy vote. The alternatives are voting in person at a polling station or by post.",
      },
      {
        question: "What is the percentage of registered voters who actually vote called?",
        accept: ["turnout", "voter turnout"],
        answer:
          "Turnout. It is consistently lower among younger voters, which is part of why campaigns target them specifically.",
      },
      {
        question: "What is the document setting out a party's promises for government called?",
        accept: ["manifesto", "a manifesto"],
        answer:
          "A manifesto. It matters because it is the basis on which voters judge whether a government has done what it said it would.",
      },
      {
        question: "What type of group seeks to influence policy on an issue WITHOUT seeking to form a government?",
        accept: ["pressure group", "a pressure group", "interest group"],
        answer:
          "A pressure group. Parties seek power; pressure groups seek influence over particular decisions.",
      },
      {
        question: "What is a pressure group representing a specific group of people, such as a trade union, called?",
        accept: ["sectional", "sectional group", "interest group", "a sectional group"],
        answer:
          "A sectional or interest group. A cause group, by contrast, campaigns on an issue anyone can support.",
      },
      {
        question: "Name one method a pressure group might use to influence policy.",
        accept: ["lobbying", "petition", "petitions", "protest", "demonstration", "media campaign", "boycott", "legal challenge", "strike", "direct action", "social media"],
        answer:
          "Lobbying, petitions, demonstrations, media campaigns, legal challenges, boycotts and direct action are all used, with very different levels of public support.",
      },
      {
        question: "What is an election held in one constituency between general elections called?",
        accept: ["by-election", "byelection", "a by-election"],
        answer:
          "A by-election, usually held after the sitting MP dies or resigns. Turnout is typically lower than at a general election.",
      },
      {
        question: "Explain what is meant by a 'safe seat' and why it can reduce turnout. Write two or three sentences.",
        answer:
          "A safe seat is a constituency where one party wins comfortably at almost every election, so the result is close to a foregone conclusion. Turnout can fall because voters who support other parties feel their vote cannot change the outcome, and supporters of the leading party may feel their vote is not needed. This is one of the main criticisms of First Past the Post: campaigning and attention concentrate on a relatively small number of marginal seats. Mark this one yourself: a clear definition plus a linked explanation of why it discourages voting is what earns the marks.",
      },
      {
        question: "Discuss the arguments for and against replacing First Past the Post with proportional representation.",
        answer:
          "For PR: seats would more closely match votes, so a party winning a third of the vote would win roughly a third of the seats; smaller parties with support spread across the country would no longer be shut out; and fewer votes would be wasted in safe seats, which might improve turnout. For keeping FPTP: it usually produces a single-party majority, so governments can act decisively and voters know who to blame at the next election; every MP represents an identifiable area, giving a direct constituency link that list systems can weaken; and it is simple to understand and count. Counter-arguments run both ways — PR often means coalitions, which supporters see as compromise and critics see as deals made after voters have left the room, while FPTP can hand a large majority to a party most voters did not choose. A reasonable conclusion notes that the choice is really a trade-off between proportionality and decisive single-party government, and that which you prefer depends on which you value more. Mark this one yourself: both sides plus a supported judgement, and no party-political point-scoring.",
      },
      {
        question: "Under First Past the Post, who wins a constituency?",
        choices: [
          "The candidate with the most votes",
          "The candidate with over half the votes",
          "The candidate chosen by the party leader",
          "The candidate with the most party members",
        ],
        accept: [
          "The candidate with the most votes",
        ],
        answer: "Most votes, not a majority. That single feature is the root of nearly every criticism of the system.",
      },
      {
        question: "Which voting system lets voters RANK candidates in multi-member constituencies?",
        choices: [
          "The Single Transferable Vote",
          "First Past the Post",
          "The Additional Member System",
          "A closed party list",
        ],
        accept: [
          "The Single Transferable Vote",
        ],
        answer: "STV lets voters rank candidates in multi-member constituencies, so several parties can win seats in the same area. The Scottish Parliament uses AMS, and the Welsh Senedd uses a closed party list.",
      },
      {
        question: "Which of these is a way of voting in a UK general election?",
        choices: [
          "By proxy",
          "Online through a government website",
          "By telephone",
          "By text message",
        ],
        accept: [
          "By proxy",
        ],
        answer: "The three ways are in person, by post, and by proxy. Online voting is not currently available in UK general elections.",
      },
      {
        question: "Which of these is a CAUSE group rather than a sectional group?",
        choices: [
          "An environmental campaign group",
          "A trade union",
          "A doctors' professional body",
          "A business trade association",
        ],
        accept: [
          "An environmental campaign group",
        ],
        answer: "Cause groups campaign on an issue anyone can support. Sectional groups represent a specific group of people, such as a union representing its members.",
      },
      {
        question: "A constituency where the same party wins comfortably every time is called:",
        choices: [
          "A safe seat",
          "A marginal seat",
          "A by-election",
          "A swing seat",
        ],
        accept: [
          "A safe seat",
        ],
        answer: "Safe seats can depress turnout, because voters on both sides feel the result is already decided. Marginals are the close ones campaigns concentrate on.",
      },
      {
        question: "What is a 'marginal' seat?",
        choices: [
          "One held for decades",
          "One won by few votes",
          "An unelected seat",
          "A seat with no MP",
        ],
        accept: [
          "One won by few votes",
        ],
        answer: "A marginal seat is won by a small margin, so it could easily change hands. A safe seat is one the same party wins comfortably every time.",
      },
      {
        question: "Besides British citizens, which of these can vote in UK general elections if resident?",
        choices: [
          "French citizens",
          "Irish citizens",
          "US citizens",
          "German citizens",
        ],
        accept: [
          "Irish citizens",
        ],
        answer: "Resident Irish citizens and qualifying Commonwealth citizens can vote in general elections. Most other EU citizens, and US citizens, cannot.",
      },
      {
        question: "What does a secret ballot mainly protect voters from?",
        choices: [
          "Long queues",
          "Spoilt papers",
          "Low turnout",
          "Intimidation",
        ],
        accept: [
          "Intimidation",
        ],
        answer: "Because nobody can see how you voted, you cannot be bribed or bullied into voting a certain way. It does nothing about queues or turnout.",
      },
      {
        question: "The Additional Member System combines First Past the Post with:",
        choices: [
          "Party list seats",
          "Ranked ballots",
          "Run-off rounds",
          "Postal-only voting",
        ],
        accept: [
          "Party list seats",
        ],
        answer: "Under AMS you vote for a constituency member and for a party list, which tops up seats to be more proportional. Ranking candidates is STV.",
      },
      {
        question: "What is lobbying?",
        choices: [
          "Counting the votes",
          "Writing a manifesto",
          "Persuading politicians",
          "Standing for election",
        ],
        accept: [
          "Persuading politicians",
        ],
        answer: "Lobbying is trying to persuade MPs or ministers to support your cause. Pressure groups and businesses lobby; parties write manifestos.",
      },
      {
        question: "Which of these is a common criticism of First Past the Post?",
        choices: [
          "Too complicated",
          "Weak local MP link",
          "Disproportionate seats",
          "Gives many coalitions",
        ],
        accept: [
          "Disproportionate seats",
        ],
        answer: "FPTP often gives parties a share of seats very different from their share of votes. It is simple, keeps a strong local link and rarely gives coalitions.",
      },
      {
        question: "How do you mark a ballot paper in a UK general election?",
        choices: [
          "Numbers in order",
          "A single cross",
          "Two crosses",
          "Your signature",
        ],
        accept: [
          "A single cross",
        ],
        answer: "Under First Past the Post you put one cross next to one candidate. Numbering candidates in order of preference is how STV works.",
      },
      {
        question: "Which independent body regulates political parties' funding and spending in the UK?",
        choices: [
          "Boundary Commission",
          "Ofcom",
          "Electoral Commission",
          "The Cabinet Office",
        ],
        accept: [
          "Electoral Commission",
        ],
        answer: "The Electoral Commission regulates party finance and oversees elections. The Boundary Commissions redraw constituency borders instead.",
      },
      {
        question: "What is voting for your second choice, to stop a party you dislike winning, called?",
        choices: [
          "Proxy voting",
          "Postal voting",
          "Protest voting",
          "Tactical voting",
        ],
        accept: [
          "Tactical voting",
        ],
        answer: "Tactical voting is common under First Past the Post. A protest vote is a different idea: backing a party mainly to send a message.",
      },
      {
        question: "What is a ballot paper that can't be counted, for example because it is marked wrongly?",
        choices: [
          "A spoilt ballot",
          "A proxy vote",
          "A postal vote",
          "An abstention",
        ],
        accept: [
          "A spoilt ballot",
        ],
        answer: "A spoilt (rejected) ballot is not counted. Some voters spoil papers on purpose as a protest; an abstention means not voting at all.",
      },
      {
        question: "What is it called when no party wins a majority of seats in the Commons?",
        choices: [
          "A coalition",
          "A hung parliament",
          "A landslide",
          "A safe seat",
        ],
        accept: [
          "A hung parliament",
        ],
        answer: "A hung parliament is the election result. A coalition or a minority government is what may be formed afterwards.",
      },
      {
        question: "What is the longest a UK Parliament can last before an election must be held?",
        choices: [
          "Four years",
          "Six years",
          "Seven years",
          "Five years",
        ],
        accept: [
          "Five years",
        ],
        answer: "A Parliament is dissolved automatically five years after it first met, so an election must follow. The Prime Minister can call one earlier.",
      },
    ],
    misconceptions: [
      {
        wrong: "You have to win over half the votes to become an MP.",
        right:
          "Under First Past the Post you need only more votes than anyone else. Many MPs are elected on well under half.",
      },
      {
        wrong: "Voting is compulsory in the UK.",
        right:
          "It is voluntary here. Some countries, including Australia and Belgium, do make it compulsory.",
      },
      {
        wrong: "Pressure groups and political parties are the same thing.",
        right:
          "Parties want to form a government; pressure groups want to influence policy on particular issues without governing.",
      },
      {
        wrong: "Being 18 automatically means you can vote.",
        right:
          "You must also be registered on the electoral roll. Eligibility and registration are two separate steps.",
      },
      {
        wrong: "Proportional representation is one single system.",
        right:
          "It is a family of systems. AMS, STV and list systems all aim at proportionality but work very differently.",
      },
    ],
  },

  "citizenship/active-citizenship": {
    summary:
      "Active citizenship is the part of the course you do rather than only learn. This topic covers the ways an individual can actually change something — volunteering, campaigning, petitions, contacting representatives — and the practical steps of planning, running and evaluating a citizenship action, which most exam boards assess directly.",
    keyFacts: [
      {
        heading: "What active citizenship means",
        points: [
          "ACTIVE CITIZENSHIP means taking part in your community and in public life rather than only holding opinions.",
          "It includes volunteering, campaigning, fundraising, joining groups, voting and holding decision-makers to account.",
          "The benefits to the community include services and support that would otherwise not exist.",
          "The benefits to the individual include skills, confidence, experience and connections.",
          "ADVOCACY means speaking or acting on behalf of others who may not be heard.",
          "Democracy relies on it: rights that nobody exercises tend to weaken over time.",
        ],
      },
      {
        heading: "Ways to take action",
        points: [
          "PETITIONS collect signatures; a petition on the UK Parliament site passing 10,000 gets a government response and 100,000 is considered for a debate.",
          "Writing to your MP or local councillor is one of the most direct routes, and MPs hold regular SURGERIES for constituents.",
          "Campaigning includes leaflets, social media, public meetings, press coverage and stalls.",
          "Volunteering with a charity or community group contributes directly rather than through persuasion.",
          "PROTEST and demonstration are lawful rights, subject to conditions on time, place and public safety.",
          "BOYCOTTS use consumer choice as pressure, while consumer campaigns target companies rather than governments.",
        ],
      },
      {
        heading: "Planning a citizenship action",
        points: [
          "Start with a clear AIM: what specific change do you want, and who has the power to make it?",
          "RESEARCH the issue using more than one source and check who is already working on it.",
          "Identify your STAKEHOLDERS — the people affected, and the decision-maker you need to persuade.",
          "Plan your methods, timeline, roles and any permissions you need.",
          "Consider RISKS and how to reduce them, including safeguarding and safety.",
          "Decide in advance how you will measure success, so evaluation is not guesswork afterwards.",
        ],
      },
      {
        heading: "Carrying it out and evaluating it",
        points: [
          "Keep EVIDENCE throughout: photographs, records, responses, numbers reached.",
          "Use PRIMARY evidence you gather yourself, such as a survey, and SECONDARY evidence from published sources.",
          "Evaluate against your original aim rather than against how enjoyable it was.",
          "Say what worked, what did not, and what you would do differently — examiners reward honest critique.",
          "Assess IMPACT: did anything actually change, and for whom?",
          "Reflect on the skills you developed, such as teamwork, communication, planning and persuasion.",
        ],
      },
    ],
    flashcards: [
      { term: "Active citizenship", definition: "Taking part in community and public life rather than only holding opinions." },
      { term: "Advocacy", definition: "Speaking or acting on behalf of others who may not otherwise be heard." },
      { term: "Volunteering", definition: "Giving time unpaid to help a community, charity or cause." },
      { term: "Petition", definition: "A collection of signatures asking decision-makers to take a particular action." },
      { term: "MP's surgery", definition: "A regular session where constituents can meet their MP to raise concerns." },
      { term: "Stakeholder", definition: "Anyone affected by an issue or decision, including the decision-maker you need to persuade." },
      { term: "Primary evidence", definition: "Information you gather yourself, such as a survey or interview." },
      { term: "Secondary evidence", definition: "Information gathered by someone else, such as a published report or news article." },
      { term: "Boycott", definition: "Deliberately refusing to buy from or deal with an organisation as a form of pressure." },
      { term: "Direct action", definition: "Taking action to create change immediately rather than through official channels." },
      { term: "Impact (of an action)", definition: "The actual change produced, measured against the aim you set at the start." },
      { term: "Evaluation", definition: "Judging how well an action met its aim, including what you would change." },
      { term: "Aim", definition: "The specific change a campaign is trying to achieve." },
      { term: "Citizenship action", definition: "A planned piece of work to address an issue, assessed as part of GCSE Citizenship." },
    ],
    examTips: [
      {
        tip: "Your action must have a specific aim",
        detail:
          "'Raise awareness of mental health' is too vague. 'Get a quiet room opened at lunchtimes' can be judged as achieved or not.",
      },
      {
        tip: "Identify who actually has the power to change it",
        detail:
          "Marks are lost when students campaign at the wrong target. A school issue goes to the head, not to an MP.",
      },
      {
        tip: "Use both primary and secondary evidence",
        detail:
          "A survey you ran plus a published report is stronger than either alone, and questions often ask for both.",
      },
      {
        tip: "Evaluate honestly",
        detail:
          "Saying what went wrong and what you would change scores higher than claiming everything went perfectly.",
      },
      {
        tip: "Know the two petition thresholds",
        detail:
          "10,000 signatures gets a government response; 100,000 is considered for a Westminster Hall debate. Considered, not guaranteed.",
      },
      {
        tip: "Distinguish output from impact",
        detail:
          "500 leaflets handed out is an output. A rule being changed is an impact. Examiners want the second.",
      },
    ],
    practice: [
      {
        question: "What term describes taking part in community and public life rather than only holding opinions?",
        accept: ["active citizenship", "active citizen"],
        answer:
          "Active citizenship. It covers volunteering, campaigning, voting and holding decision-makers to account.",
      },
      {
        question: "What is speaking or acting on behalf of others who may not be heard called?",
        accept: ["advocacy", "advocating", "advocate"],
        answer:
          "Advocacy. It matters because some of the people most affected by a decision have the least access to decision-makers.",
      },
      {
        question: "How many signatures does a UK Parliament petition need for a government response? Give the number only.",
        accept: ["10000", "10,000"],
        answer:
          "10,000. At 100,000 signatures a petition is considered for a debate — considered, not automatically granted.",
      },
      {
        question: "What is a regular session where constituents can meet their MP called?",
        accept: ["surgery", "surgeries", "mp surgery", "an mp's surgery", "mps surgery"],
        answer:
          "A surgery. It is one of the most direct routes for an individual constituent to raise an issue.",
      },
      {
        question: "What is evidence you gather yourself, such as a survey, called?",
        accept: ["primary", "primary evidence", "primary data", "primary research"],
        answer:
          "Primary evidence. Secondary evidence is material gathered by someone else, such as a published report.",
      },
      {
        question: "What is evidence gathered by someone else, such as a published report, called?",
        accept: ["secondary", "secondary evidence", "secondary data", "secondary research"],
        answer:
          "Secondary evidence. A strong citizenship action uses both, because each checks the other.",
      },
      {
        question: "What is anyone affected by an issue or decision called?",
        accept: ["stakeholder", "stakeholders", "a stakeholder"],
        answer:
          "A stakeholder. Identifying them early tells you both who to involve and who you actually need to persuade.",
      },
      {
        question: "What is deliberately refusing to buy from an organisation as a form of pressure called?",
        accept: ["boycott", "a boycott", "boycotting"],
        answer:
          "A boycott. It uses consumer power rather than political channels, and works best when it is visible and organised.",
      },
      {
        question: "Name one benefit of volunteering to the person doing it.",
        accept: ["skills", "confidence", "experience", "friends", "connections", "wellbeing", "cv", "employability", "meeting people", "satisfaction"],
        answer:
          "Skills, confidence, experience, connections, improved wellbeing and something meaningful for a CV or application.",
      },
      {
        question: "What word describes the actual change produced by an action, as opposed to how much activity took place?",
        accept: ["impact", "the impact"],
        answer:
          "Impact. Handing out 500 leaflets is an output; a rule actually changing is an impact, and examiners want the second.",
      },
      {
        question: "Name one way an individual can try to influence a decision made by their local council.",
        accept: ["petition", "contact councillor", "write to councillor", "attend meeting", "campaign", "protest", "consultation", "vote", "letter", "social media", "local media", "email"],
        answer:
          "Signing or starting a petition, writing to a councillor, attending a council meeting, responding to a consultation, campaigning locally or contacting local media.",
      },
      {
        question: "Should a citizenship action's aim be broad, like 'raise awareness', or specific? Answer broad or specific.",
        accept: ["specific", "specific aim"],
        answer:
          "Specific. A vague aim cannot be evaluated, because there is no way of telling whether you achieved it.",
      },
      {
        question: "What is the process of judging how well an action met its aim called?",
        accept: ["evaluation", "evaluating", "evaluate"],
        answer:
          "Evaluation. Honest evaluation — including what failed and what you would change — scores higher than claiming everything worked.",
      },
      {
        question: "Name one thing you should consider when planning an action, besides the aim.",
        accept: ["research", "risks", "timeline", "stakeholders", "methods", "permission", "roles", "safety", "budget", "evidence", "resources", "safeguarding"],
        answer:
          "Research, stakeholders, methods, timeline, roles, permissions, risks and safety, and how you will measure success.",
      },
      {
        question: "Describe the steps you would take to plan a citizenship action about a problem in your school. Write four or five sentences.",
        answer:
          "First set a specific, measurable aim — for example getting a covered area added to the playground rather than 'improving the school'. Then research the issue using both primary evidence, such as a student survey, and secondary evidence, such as guidance on school facilities. Identify the stakeholders: the students affected, staff, and above all the person with the power to say yes, which for a school issue is usually the headteacher or governors rather than an MP. Plan your methods and timeline, decide who does what, get any permission you need, and think through risks. Finally, decide in advance how you will know whether you succeeded, so that your evaluation rests on evidence rather than impressions. Mark this one yourself: a specific aim, both types of evidence, the right decision-maker, and a plan for evaluation are the four things being credited.",
      },
      {
        question: "Explain why a campaign might fail even if a lot of people supported it. Write three or four sentences.",
        answer:
          "Support is not the same as leverage: a campaign can gather thousands of signatures and still be aimed at someone who has no power to grant what it asks for. Timing matters too, since a decision may already have been taken by the time the campaign builds momentum. Support can also be shallow — people willing to sign or share online but not to turn up, write, or keep going once attention moves on. And opposing interests may be smaller in number but far better organised, better funded and more persistent. The lesson for your own action is to target the right decision-maker, plan for the long haul, and measure impact rather than activity. Mark this one yourself: at least two distinct reasons, each explained rather than just listed, is what earns the marks.",
      },
      {
        question: "A UK Parliament petition reaching 100,000 signatures:",
        choices: [
          "Is considered for a debate in Parliament",
          "Automatically becomes law",
          "Forces a general election",
          "Must be answered by the monarch",
        ],
        accept: [
          "Is considered for a debate in Parliament",
        ],
        answer: "Considered, not guaranteed — the Petitions Committee decides. At 10,000 signatures the government must respond in writing.",
      },
      {
        question: "Which of these is PRIMARY evidence for a citizenship action?",
        choices: [
          "A survey you carried out yourself",
          "A newspaper article",
          "A government report",
          "A published charity study",
        ],
        accept: [
          "A survey you carried out yourself",
        ],
        answer: "Primary evidence is gathered by you. Secondary evidence comes from someone else, and a strong action uses both so each can check the other.",
      },
      {
        question: "Which aim would be BEST for a citizenship action, and why?",
        choices: [
          "Get a covered seating area built outside the sports hall",
          "Raise awareness of school issues",
          "Make the school a better place",
          "Help students feel happier",
        ],
        accept: [
          "Get a covered seating area built outside the sports hall",
        ],
        answer: "It is specific, so you can tell afterwards whether you achieved it. Vague aims cannot be evaluated, and evaluation is where most of the marks are.",
      },
      {
        question: "You want a school rule changed. Who should your campaign target?",
        choices: [
          "The headteacher or governors",
          "Your local MP",
          "The Prime Minister",
          "The United Nations",
        ],
        accept: [
          "The headteacher or governors",
        ],
        answer: "Target whoever actually has the power to grant what you are asking for. Aiming a school campaign at an MP is a common and costly mistake.",
      },
      {
        question: "Which of these is an IMPACT rather than an output?",
        choices: [
          "The school changed its policy",
          "500 leaflets were handed out",
          "A poster was displayed",
          "An assembly was delivered",
        ],
        accept: [
          "The school changed its policy",
        ],
        answer: "Outputs measure activity; impact measures what actually changed. Examiners credit impact, which is why your aim has to be measurable.",
      },
      {
        question: "What is volunteering?",
        choices: [
          "Paid part-time work",
          "Giving time for free",
          "Compulsory service",
          "An apprenticeship",
        ],
        accept: [
          "Giving time for free",
        ],
        answer: "Volunteering is choosing to give your time unpaid to help others or a cause. It is not compulsory and, unlike an apprenticeship, it is not a job.",
      },
      {
        question: "Which of these is an example of direct action?",
        choices: [
          "Writing to your MP",
          "Signing a petition",
          "A sit-in protest",
          "Voting in an election",
        ],
        accept: [
          "A sit-in protest",
        ],
        answer: "Direct action means acting yourself to cause disruption or change, such as a sit-in. Writing to an MP or petitioning asks someone else to act.",
      },
      {
        question: "Who should you contact first about a national law you want changed?",
        choices: [
          "Your councillor",
          "Your MP",
          "A local magistrate",
          "Your head teacher",
        ],
        accept: [
          "Your MP",
        ],
        answer: "National laws are made at Westminster, so your MP is the right person. Councillors deal with local services, not Acts of Parliament.",
      },
      {
        question: "Which is the best way to judge whether a campaign changed people's views?",
        choices: [
          "Count leaflets made",
          "Compare two surveys",
          "Ask your best friend",
          "Count meetings held",
        ],
        accept: [
          "Compare two surveys",
        ],
        answer: "Surveying before and after shows impact, the actual change. Counting leaflets or meetings only measures output, how busy you were.",
      },
      {
        question: "Which online method lets the public ask Parliament to debate an issue?",
        choices: [
          "A referendum",
          "A by-election",
          "An e-petition",
          "A select committee",
        ],
        accept: [
          "An e-petition",
        ],
        answer: "British citizens and UK residents can start an e-petition; at 100,000 signatures it is considered for debate. A referendum is called by government.",
      },
      {
        question: "Who would you target to get the lighting in a local park improved?",
        choices: [
          "The Supreme Court",
          "The House of Lords",
          "The local council",
          "The UN",
        ],
        accept: [
          "The local council",
        ],
        answer: "Parks are a local council service, so councillors are the decision-makers. Target whoever actually has the power to make the change.",
      },
      {
        question: "Which of these is a strength of using social media in a campaign?",
        choices: [
          "Hard to check sources",
          "Reaches many quickly",
          "Reaches only locals",
          "Needs no planning",
        ],
        accept: [
          "Reaches many quickly",
        ],
        answer: "Social media can spread a message to many people fast and cheaply. Sources can be hard to check, it reaches far beyond locals, and campaigns still need planning.",
      },
      {
        question: "In a SMART aim, what does the M stand for?",
        choices: [
          "Meaningful",
          "Manageable",
          "Measurable",
          "Motivating",
        ],
        accept: [
          "Measurable",
        ],
        answer: "M is for Measurable: you can check whether the aim was met, for example with a before-and-after survey. S is Specific and T is Time-bound.",
      },
      {
        question: "Which survey question gives people a fixed set of answers to choose from?",
        choices: [
          "A closed question",
          "An open question",
          "A leading question",
          "A rhetorical question",
        ],
        accept: [
          "A closed question",
        ],
        answer: "Closed questions give data you can count and compare. Open questions let people answer in their own words, which is richer but harder to total.",
      },
      {
        question: "What is openly and peacefully breaking a law you believe is unjust called?",
        choices: [
          "Advocacy",
          "Civil disobedience",
          "Lobbying",
          "A boycott",
        ],
        accept: [
          "Civil disobedience",
        ],
        answer: "Civil disobedience, such as a sit-in, is still illegal and can lead to arrest. Lobbying and advocacy work within the law.",
      },
      {
        question: "When a council asks residents for their views before deciding, what is this called?",
        choices: [
          "A referendum",
          "A by-election",
          "A petition",
          "A consultation",
        ],
        accept: [
          "A consultation",
        ],
        answer: "In a consultation the council gathers views but still makes the decision itself. In a referendum, voters decide the question directly.",
      },
      {
        question: "Which kind of survey question pushes people towards a particular answer?",
        choices: [
          "A closed question",
          "A leading question",
          "An open question",
          "A rating question",
        ],
        accept: [
          "A leading question",
        ],
        answer: "A leading question, like 'Don't you agree litter is awful?', biases the results. Good surveys use neutral wording so the evidence is fair.",
      },
    ],
    misconceptions: [
      {
        wrong: "A petition reaching 100,000 signatures guarantees a debate in Parliament.",
        right:
          "It is CONSIDERED for a debate by the Petitions Committee. Consideration is not the same as a guarantee.",
      },
      {
        wrong: "Raising awareness is the same as achieving change.",
        right:
          "Awareness is an output. Impact means something actually changed, and that is what evaluation should measure.",
      },
      {
        wrong: "Active citizenship means protesting.",
        right:
          "Protest is one method among many. Volunteering, petitions, writing to representatives, and serving on committees all count.",
      },
      {
        wrong: "Only adults can take meaningful citizenship action.",
        right:
          "Under-18s can petition, campaign, volunteer, write to representatives and organise. The vote is the main thing that waits.",
      },
      {
        wrong: "A good evaluation says everything went well.",
        right:
          "The strongest evaluations identify what failed and what you would do differently, judged against your original aim.",
      },
    ],
  },

  "citizenship/parliament-and-government": {
    summary:
      "Year 9 covered what Parliament is. This topic covers how power is actually exercised and restrained: the difference between government and Parliament, what the Prime Minister and Cabinet do, how ministers are held responsible, and the checks — select committees, the courts, the Opposition — that stop a majority doing whatever it likes.",
    keyFacts: [
      {
        heading: "The three branches of power",
        points: [
          "The LEGISLATURE makes law: in the UK that is Parliament.",
          "The EXECUTIVE carries out law and runs the country: the Prime Minister, Cabinet, ministers and civil service.",
          "The JUDICIARY interprets and applies the law: the judges and courts.",
          "SEPARATION OF POWERS is the idea that these should be kept apart so no one body holds all power.",
          "The UK separates them only partly — ministers sit in Parliament, which is a FUSION of executive and legislature.",
          "The Constitutional Reform Act 2005 strengthened judicial independence by creating a Supreme Court separate from the House of Lords.",
        ],
      },
      {
        heading: "The Prime Minister and Cabinet",
        points: [
          "The PRIME MINISTER is head of government, normally the leader of the party with a Commons majority.",
          "PM powers include appointing and dismissing ministers, setting the agenda, and representing the UK abroad.",
          "The CABINET is the committee of the most senior ministers, usually around twenty, meeting weekly.",
          "COLLECTIVE RESPONSIBILITY means ministers must publicly support Cabinet decisions or resign.",
          "INDIVIDUAL MINISTERIAL RESPONSIBILITY means a minister answers for their department and their own conduct.",
          "The CIVIL SERVICE implements policy and is meant to be permanent, neutral and anonymous — it does not change with the government.",
        ],
      },
      {
        heading: "How Parliament holds government to account",
        points: [
          "PRIME MINISTER'S QUESTIONS is a weekly session where the PM answers questions from MPs.",
          "SELECT COMMITTEES are cross-party groups of MPs that investigate a department's work and publish reports.",
          "MPs can table WRITTEN QUESTIONS, which departments must answer on the record.",
          "A VOTE OF NO CONFIDENCE, if passed, can bring down a government.",
          "The SHADOW CABINET is the Opposition's team, each member scrutinising a specific department.",
          "The National Audit Office and the Public Accounts Committee examine whether public money was well spent.",
        ],
      },
      {
        heading: "Party discipline and limits on power",
        points: [
          "WHIPS are MPs responsible for making sure their party's members vote as the party wants.",
          "A three-line whip is the strongest instruction; defying it repeatedly can lose an MP the party whip.",
          "BACKBENCHERS are MPs without a government or shadow post, and are freer to rebel.",
          "JUDICIAL REVIEW lets courts rule that a government action was unlawful, though not that a policy was unwise.",
          "A COALITION forms when no party has a majority and two or more govern together.",
          "A MINORITY GOVERNMENT governs without a majority, relying on other parties for support vote by vote.",
        ],
      },
    ],
    flashcards: [
      { term: "Legislature", definition: "The branch of the state that makes law — in the UK, Parliament." },
      { term: "Executive", definition: "The branch that runs the country and carries out law — the PM, Cabinet, ministers and civil service." },
      { term: "Judiciary", definition: "The branch that interprets and applies the law — the judges and courts." },
      { term: "Separation of powers", definition: "The principle that legislature, executive and judiciary should be kept apart so no one body holds all power." },
      { term: "Prime Minister", definition: "The head of government, normally the leader of the party with a Commons majority." },
      { term: "Cabinet", definition: "The committee of the most senior ministers, which takes the government's main decisions." },
      { term: "Collective responsibility", definition: "The rule that ministers must publicly support Cabinet decisions or resign." },
      { term: "Individual ministerial responsibility", definition: "The rule that a minister answers to Parliament for their department and their own conduct." },
      { term: "Civil service", definition: "The permanent, politically neutral staff who implement government policy." },
      { term: "Select committee", definition: "A cross-party group of MPs that investigates a government department and publishes reports." },
      { term: "Prime Minister's Questions", definition: "A weekly Commons session in which the PM answers questions from MPs." },
      { term: "Shadow cabinet", definition: "The Opposition's team of spokespeople, each scrutinising a specific department." },
      { term: "Whip", definition: "An MP responsible for ensuring their party's members vote the way the party wants." },
      { term: "Backbencher", definition: "An MP who holds no government or shadow ministerial post." },
      { term: "Vote of no confidence", definition: "A Commons vote which, if passed, can bring down the government." },
      { term: "Judicial review", definition: "A court process examining whether a government action was lawful." },
      { term: "Coalition government", definition: "A government formed by two or more parties when no single party has a majority." },
      { term: "Minority government", definition: "A government without a Commons majority, relying on other parties vote by vote." },
    ],
    examTips: [
      {
        tip: "Government and Parliament are not the same thing",
        detail:
          "Parliament is the whole legislature including the Opposition. The government is the executive drawn from it. Mixing them is the single most common error.",
      },
      {
        tip: "Learn the two responsibility rules as a pair",
        detail:
          "Collective covers Cabinet decisions; individual covers a minister's own department and conduct. Questions often ask you to tell them apart.",
      },
      {
        tip: "Name select committees as a scrutiny method",
        detail:
          "They are cross-party, publish reports and can summon witnesses. That is more precise than 'MPs ask questions'.",
      },
      {
        tip: "Judicial review is about lawfulness, not wisdom",
        detail:
          "A court can rule that a decision was unlawful. It cannot rule that a policy was a bad idea. Say so explicitly.",
      },
      {
        tip: "The UK's separation of powers is partial",
        detail:
          "Ministers sit in the legislature. Describing the UK as having a full separation of powers loses marks.",
      },
      {
        tip: "The civil service is neutral and permanent",
        detail:
          "It stays when the government changes. That is what distinguishes it from ministers, who are political appointments.",
      },
    ],
    practice: [
      {
        question: "Which branch of the state makes the law?",
        accept: ["legislature", "the legislature", "parliament"],
        answer:
          "The legislature — in the UK, Parliament. The executive carries law out and the judiciary interprets it.",
      },
      {
        question: "Which branch of the state runs the country and carries out the law?",
        accept: ["executive", "the executive", "government"],
        answer:
          "The executive: the Prime Minister, Cabinet, ministers and civil service. It is drawn from Parliament but is not the same as it.",
      },
      {
        question: "Which branch of the state interprets and applies the law?",
        accept: ["judiciary", "the judiciary", "judges", "courts"],
        answer:
          "The judiciary — the judges and courts. Its independence from the other two branches is what makes it a check on power.",
      },
      {
        question: "What principle says that legislature, executive and judiciary should be kept apart?",
        accept: ["separation of powers", "the separation of powers"],
        answer:
          "The separation of powers. The UK applies it only partly, because ministers also sit in Parliament.",
      },
      {
        question: "What is the committee of the most senior ministers called?",
        accept: ["cabinet", "the cabinet"],
        answer:
          "The Cabinet — usually around twenty senior ministers meeting weekly to take the government's main decisions.",
      },
      {
        question: "What rule requires ministers to publicly support Cabinet decisions or resign?",
        accept: ["collective responsibility", "collective cabinet responsibility", "collective ministerial responsibility"],
        answer:
          "Collective responsibility. It is what allows the government to speak with one voice, and it is why disagreement usually means resignation.",
      },
      {
        question: "What rule makes a minister answerable to Parliament for their own department?",
        accept: ["individual ministerial responsibility", "individual responsibility", "ministerial responsibility"],
        answer:
          "Individual ministerial responsibility. Collective responsibility covers Cabinet decisions; this one covers a minister's own department and conduct.",
      },
      {
        question: "What are the permanent, politically neutral staff who implement government policy called?",
        accept: ["civil service", "the civil service", "civil servants"],
        answer:
          "The civil service. It is permanent, neutral and anonymous, which is why it stays in place when the government changes.",
      },
      {
        question: "What is a cross-party group of MPs that investigates a government department called?",
        accept: ["select committee", "a select committee", "select committees"],
        answer:
          "A select committee. It can summon witnesses and publishes reports the government must respond to.",
      },
      {
        question: "What is the Opposition's team of spokespeople called?",
        accept: ["shadow cabinet", "the shadow cabinet"],
        answer:
          "The shadow cabinet. Each member scrutinises a specific department, mirroring the real Cabinet.",
      },
      {
        question: "What is an MP responsible for making their party's members vote a certain way called?",
        accept: ["whip", "a whip", "whips", "party whip"],
        answer:
          "A whip. A three-line whip is the strongest instruction, and repeatedly defying it can cost an MP the party whip altogether.",
      },
      {
        question: "What is an MP who holds no government or shadow ministerial post called?",
        accept: ["backbencher", "a backbencher", "backbench mp", "backbench"],
        answer:
          "A backbencher. Because they hold no post, they are freer to rebel against their party than frontbenchers.",
      },
      {
        question: "What court process examines whether a government action was lawful?",
        accept: ["judicial review", "a judicial review"],
        answer:
          "Judicial review. It asks whether an action was lawful, not whether the policy behind it was wise — an important limit.",
      },
      {
        question: "What is a government formed by two or more parties together called?",
        accept: ["coalition", "a coalition", "coalition government"],
        answer:
          "A coalition, formed when no single party has a majority. A minority government instead governs alone without one.",
      },
      {
        question: "Explain the difference between 'the government' and 'Parliament'. Write three or four sentences.",
        answer:
          "Parliament is the legislature: the House of Commons, the House of Lords and the monarch, including every MP whether they support the government or not. The government is the executive — the Prime Minister, Cabinet and ministers — drawn from whichever party can command a Commons majority. So the government is a part of Parliament rather than a separate institution, which is why the UK is described as having a fusion rather than a full separation of powers. One consequence is that Parliament's job of holding the government to account is made harder by the fact that most of the governing party's MPs also want their own side to succeed. Mark this one yourself: the marks come from identifying Parliament as the wider legislature and the government as the executive drawn from within it.",
      },
      {
        question: "Discuss how effectively Parliament holds the government to account.",
        answer:
          "Arguments that it is effective: select committees are cross-party, can summon witnesses and produce reports that force a government response; Prime Minister's Questions and written questions put ministers on the record; individual ministerial responsibility means serious failures can end a career; and the Lords can force the Commons to think again about badly drafted legislation. Arguments that it is weak: a government with a large majority controls the Commons timetable and can usually win any vote it chooses; whips discipline MPs who might otherwise rebel; PMQs is often more theatre than scrutiny; select committee reports carry no power to compel action; and ministers can resist resigning even after significant departmental failures. A balanced judgement is that scrutiny works best when it is slow and detailed — committees and the Lords — and worst when it is fast and public, and that its strength depends heavily on the size of the government's majority rather than on the rules themselves. Mark this one yourself: full marks need mechanisms named on both sides and a conclusion that follows from them.",
      },
      {
        question: "Which branch of the state does the Cabinet belong to?",
        choices: [
          "The executive",
          "The legislature",
          "The judiciary",
          "The civil service",
        ],
        accept: [
          "The executive",
        ],
        answer: "The Cabinet is part of the executive, which runs the country. Parliament is the legislature and the courts are the judiciary.",
      },
      {
        question: "A minister publicly opposes a Cabinet decision. Which rule have they broken?",
        choices: [
          "Collective responsibility",
          "Individual ministerial responsibility",
          "Judicial review",
          "Parliamentary privilege",
        ],
        accept: [
          "Collective responsibility",
        ],
        answer: "Collective responsibility requires ministers to support Cabinet decisions publicly or resign. Individual responsibility covers their own department instead.",
      },
      {
        question: "What can a court do through judicial review?",
        choices: [
          "Rule that a government action was unlawful",
          "Overturn a policy it thinks is unwise",
          "Remove the Prime Minister from office",
          "Change an Act of Parliament",
        ],
        accept: [
          "Rule that a government action was unlawful",
        ],
        answer: "Judicial review tests lawfulness, not wisdom. A court cannot strike down a policy simply for being a bad idea.",
      },
      {
        question: "Which of these is a CROSS-PARTY group that investigates a government department?",
        choices: [
          "A select committee",
          "The Cabinet",
          "The shadow cabinet",
          "The whips' office",
        ],
        accept: [
          "A select committee",
        ],
        answer: "Select committees are cross-party, can summon witnesses and publish reports the government must answer. That makes them the most substantial form of scrutiny.",
      },
      {
        question: "What is the role of a party whip?",
        choices: [
          "To make sure their party's MPs vote as the party wants",
          "To chair debates in the Commons",
          "To count votes in a general election",
          "To advise the monarch on new laws",
        ],
        accept: [
          "To make sure their party's MPs vote as the party wants",
        ],
        answer: "Whips enforce party discipline. A three-line whip is the strongest instruction, and repeatedly defying it can cost an MP the party whip.",
      },
      {
        question: "Who formally appoints the Prime Minister?",
        choices: [
          "The Speaker",
          "The Cabinet",
          "The monarch",
          "The Supreme Court",
        ],
        accept: [
          "The monarch",
        ],
        answer: "The monarch formally appoints as PM the person who can command the confidence of the Commons, usually the leader of the largest party.",
      },
      {
        question: "How often is Prime Minister's Questions held while Parliament is sitting?",
        choices: [
          "Daily",
          "Weekly",
          "Monthly",
          "Yearly",
        ],
        accept: [
          "Weekly",
        ],
        answer: "PMQs takes place once a week, on Wednesdays, when MPs question the PM. It is one of the most public ways the Commons scrutinises government.",
      },
      {
        question: "A single party governing without a majority in the Commons is a:",
        choices: [
          "Coalition",
          "Shadow cabinet",
          "Minority government",
          "Select committee",
        ],
        accept: [
          "Minority government",
        ],
        answer: "A minority government relies on other parties' votes to pass laws. A coalition is two or more parties sharing power together.",
      },
      {
        question: "In a vote of no confidence, MPs decide whether they still support the:",
        choices: [
          "Government",
          "Speaker",
          "Monarch",
          "Supreme Court",
        ],
        accept: [
          "Government",
        ],
        answer: "A no-confidence vote tests whether the government still has the Commons' backing. If it loses, it is expected to resign or call an election.",
      },
      {
        question: "Which Cabinet minister is responsible for policing and immigration?",
        choices: [
          "Foreign Secretary",
          "Home Secretary",
          "Chancellor",
          "Chief Whip",
        ],
        accept: [
          "Home Secretary",
        ],
        answer: "The Home Secretary runs the Home Office: policing, immigration and security. The Foreign Secretary deals with relations with other countries.",
      },
      {
        question: "What is a 'three-line whip'?",
        choices: [
          "A free vote",
          "Strictest voting order",
          "A minor request",
          "A shadow minister",
        ],
        accept: [
          "Strictest voting order",
        ],
        answer: "A three-line whip is the most serious instruction to vote with the party; defying it can mean losing the whip. A free vote lets MPs decide.",
      },
      {
        question: "In the Commons chamber, where do government ministers sit?",
        choices: [
          "Back benches",
          "Cross benches",
          "Front bench",
          "Public gallery",
        ],
        accept: [
          "Front bench",
        ],
        answer: "Ministers sit on the front bench facing their shadows. MPs without a post are backbenchers; cross benches are in the Lords.",
      },
      {
        question: "Which Cabinet minister leads the UK's relations with other countries?",
        choices: [
          "Home Secretary",
          "Foreign Secretary",
          "Chancellor",
          "Defence Secretary",
        ],
        accept: [
          "Foreign Secretary",
        ],
        answer: "The Foreign Secretary runs the Foreign, Commonwealth and Development Office. The Home Secretary covers policing and immigration at home.",
      },
      {
        question: "Which senior civil servant runs a government department day to day?",
        choices: [
          "Secretary of State",
          "Chief Whip",
          "Permanent Secretary",
          "Cabinet Secretary",
        ],
        accept: [
          "Permanent Secretary",
        ],
        answer: "The Permanent Secretary is a politically neutral official. The Secretary of State is the minister in charge, who sets policy and answers to Parliament.",
      },
      {
        question: "What word describes Parliament closely examining and checking the government's work?",
        choices: [
          "Scrutiny",
          "Devolution",
          "Prorogation",
          "Royal assent",
        ],
        accept: [
          "Scrutiny",
        ],
        answer: "Scrutiny happens through PMQs, select committees and debates. Prorogation is the formal end of a parliamentary session.",
      },
      {
        question: "By modern convention, which chamber must the Prime Minister sit in?",
        choices: [
          "House of Lords",
          "Either chamber",
          "Neither chamber",
          "House of Commons",
        ],
        accept: [
          "House of Commons",
        ],
        answer: "The PM must be an MP because they need the confidence of the elected Commons. No PM has governed from the Lords since 1902; Douglas-Home gave up his peerage in 1963.",
      },
      {
        question: "What is it called when the Prime Minister changes which ministers hold which jobs?",
        choices: [
          "A dissolution",
          "A reshuffle",
          "A coalition",
          "A by-election",
        ],
        accept: [
          "A reshuffle",
        ],
        answer: "A reshuffle uses the PM's power to appoint and sack ministers. Dissolution ends a Parliament so that a general election can take place.",
      },
    ],
    misconceptions: [
      {
        wrong: "The government and Parliament are the same thing.",
        right:
          "Parliament is the whole legislature, including the Opposition. The government is the executive drawn from within it.",
      },
      {
        wrong: "The UK has a full separation of powers.",
        right:
          "Only a partial one. Ministers sit in Parliament, so the executive and legislature overlap — a fusion of powers.",
      },
      {
        wrong: "Civil servants change when a new government is elected.",
        right:
          "The civil service is permanent and politically neutral. Ministers change; the officials implementing policy do not.",
      },
      {
        wrong: "Judicial review lets judges overturn policies they disagree with.",
        right:
          "It examines whether an action was lawful. Courts cannot strike down a policy simply for being unwise.",
      },
      {
        wrong: "The Prime Minister is directly elected by the country.",
        right:
          "Voters elect MPs. The PM is the person able to command a Commons majority, usually the leader of the largest party.",
      },
    ],
  },

  "citizenship/the-media-and-democracy": {
    summary:
      "A democracy depends on people knowing what is being done in their name, which makes the media part of the political system rather than a commentator on it. This topic covers press freedom and its limits, bias and how to spot it, how broadcasting and the press are regulated, and what social media has changed — for better and worse.",
    keyFacts: [
      {
        heading: "Why a free press matters",
        points: [
          "A FREE PRESS can report on those in power without needing government permission.",
          "The media is sometimes called the FOURTH ESTATE because of this watchdog role alongside the three branches of the state.",
          "It informs voters, exposes wrongdoing, gives a platform to different views and holds power to account.",
          "INVESTIGATIVE JOURNALISM has uncovered scandals that would otherwise have stayed hidden.",
          "A WHISTLEBLOWER is an insider who reveals wrongdoing, and has some legal protection in the UK.",
          "CENSORSHIP is the suppression of information, and is a defining feature of undemocratic states.",
        ],
      },
      {
        heading: "The limits on press freedom",
        points: [
          "DEFAMATION is publishing an untrue statement that damages someone's reputation; in writing this is LIBEL.",
          "CONTEMPT OF COURT rules restrict reporting that could prejudice a fair trial.",
          "PRIVACY law protects private life, and the courts balance it against the PUBLIC INTEREST.",
          "Public interest means something the public genuinely needs to know, not merely something they find interesting.",
          "The Official Secrets Act restricts publication of some national security material.",
          "Incitement to hatred and harassment are criminal, so freedom of expression is not unlimited.",
        ],
      },
      {
        heading: "Bias and how to spot it",
        points: [
          "BIAS is presenting information in a way that favours one side.",
          "It shows in story selection, headline wording, which voices are quoted, photographs chosen and what is left out.",
          "Newspapers in the UK are allowed to be openly partisan; broadcasters are not.",
          "IMPARTIALITY rules require UK broadcasters to give due weight to different views, especially at elections.",
          "MISINFORMATION is false information spread without intent to deceive; DISINFORMATION is spread deliberately.",
          "An ECHO CHAMBER is an information environment where you mostly encounter views you already hold.",
        ],
      },
      {
        heading: "Regulation and social media",
        points: [
          "OFCOM regulates broadcasting and enforces impartiality and accuracy rules on television and radio.",
          "IPSO regulates most of the newspaper industry, though some publishers use IMPRESS or neither.",
          "Newspaper regulation is largely self-regulation, which critics say lacks teeth.",
          "Social media lets anyone publish, which widens participation but removes editorial checks.",
          "ALGORITHMS rank what you see by predicted engagement, which can amplify emotive or extreme content.",
          "Ways to check a claim: find the original source, look for corroboration elsewhere, check the date, and ask who benefits from you believing it.",
        ],
      },
    ],
    flashcards: [
      { term: "Free press", definition: "Media able to report on those in power without needing government permission." },
      { term: "Fourth estate", definition: "A name for the media, reflecting its watchdog role alongside the branches of the state." },
      { term: "Censorship", definition: "The suppression or control of information, characteristic of undemocratic states." },
      { term: "Whistleblower", definition: "An insider who reveals wrongdoing within an organisation, with some legal protection in the UK." },
      { term: "Defamation", definition: "Publishing an untrue statement that damages someone's reputation." },
      { term: "Libel", definition: "Defamation in a permanent form, such as in writing or broadcast." },
      { term: "Contempt of court", definition: "Reporting that risks prejudicing a fair trial, which is restricted by law." },
      { term: "Public interest", definition: "Something the public genuinely needs to know, as distinct from something merely interesting." },
      { term: "Bias (media)", definition: "Presenting information in a way that favours one side of an argument." },
      { term: "Impartiality", definition: "The requirement on UK broadcasters to give due weight to differing views." },
      { term: "Misinformation", definition: "False information spread without the intention to deceive." },
      { term: "Disinformation", definition: "False information spread deliberately in order to mislead." },
      { term: "Echo chamber", definition: "An information environment in which you mostly encounter views you already hold." },
      { term: "Ofcom", definition: "The regulator for broadcasting, which enforces impartiality and accuracy on TV and radio." },
      { term: "IPSO", definition: "The main self-regulatory body for the UK newspaper industry." },
      { term: "Algorithm (media)", definition: "The ranking system deciding what content a user is shown, usually based on predicted engagement." },
      { term: "Investigative journalism", definition: "In-depth reporting that uncovers information powerful people wanted hidden." },
    ],
    examTips: [
      {
        tip: "Newspapers may be partisan; broadcasters may not",
        detail:
          "That contrast is the single most useful fact in this topic and unlocks several question types.",
      },
      {
        tip: "Public interest is not 'interesting to the public'",
        detail:
          "Examiners specifically test this. Exposing corruption is public interest; a celebrity's private life usually is not.",
      },
      {
        tip: "Misinformation and disinformation differ by intent",
        detail:
          "Disinformation is deliberate. Getting that distinction right is a straightforward mark.",
      },
      {
        tip: "Name the regulators",
        detail:
          "Ofcom for broadcasting, IPSO for most newspapers. Naming them beats 'there are rules'.",
      },
      {
        tip: "Describe bias through specific techniques",
        detail:
          "Story selection, headline wording, sources quoted, images used, omission. Listing techniques scores better than saying an outlet is biased.",
      },
      {
        tip: "Give social media both ways",
        detail:
          "Wider participation and faster accountability, against unchecked falsehood and algorithmic amplification. Never one-sided.",
      },
    ],
    practice: [
      {
        question: "What name is given to the media because of its watchdog role alongside the branches of the state?",
        accept: ["fourth estate", "the fourth estate"],
        answer:
          "The fourth estate. The label captures the idea that scrutiny by the press is part of how power is checked.",
      },
      {
        question: "What is the suppression or control of information by an authority called?",
        accept: ["censorship"],
        answer:
          "Censorship. Its systematic use is one of the clearest markers separating undemocratic states from democratic ones.",
      },
      {
        question: "What is publishing an untrue statement that damages someone's reputation called?",
        accept: ["defamation", "libel", "slander"],
        answer:
          "Defamation. In a permanent form such as writing or broadcast it is libel; spoken, it is slander.",
      },
      {
        question: "What is an insider who reveals wrongdoing in their organisation called?",
        accept: ["whistleblower", "a whistleblower", "whistle-blower"],
        answer:
          "A whistleblower. UK law gives some protection against dismissal for disclosures made in the public interest.",
      },
      {
        question: "In UK media law, does 'public interest' mean anything the public finds interesting? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No. It means something the public genuinely needs to know — exposing corruption qualifies, idle curiosity about a private life usually does not.",
      },
      {
        question: "Are UK newspapers legally required to be politically impartial? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No. Newspapers may openly support a party. Broadcasters, by contrast, are bound by impartiality rules.",
      },
      {
        question: "What requirement obliges UK broadcasters to give due weight to differing views?",
        accept: ["impartiality", "due impartiality", "impartiality rules"],
        answer:
          "Impartiality. It applies especially strictly during election campaigns, when airtime is closely regulated.",
      },
      {
        question: "What is false information spread WITHOUT the intention to deceive called?",
        accept: ["misinformation"],
        answer:
          "Misinformation. Disinformation is the deliberate version — the difference is intent, not accuracy.",
      },
      {
        question: "What is false information spread DELIBERATELY to mislead called?",
        accept: ["disinformation"],
        answer:
          "Disinformation. Because it is intentional, it is often coordinated and designed to look like ordinary content.",
      },
      {
        question: "Which body regulates broadcasting in the UK?",
        accept: ["ofcom"],
        answer:
          "Ofcom. It enforces accuracy and impartiality on television and radio, and can fine broadcasters that breach the code.",
      },
      {
        question: "Which body is the main self-regulator for the UK newspaper industry?",
        accept: ["ipso", "independent press standards organisation"],
        answer:
          "IPSO. Some publishers use IMPRESS instead and a few belong to neither, which is part of why critics call press regulation weak.",
      },
      {
        question: "What is an information environment where you mostly see views you already hold called?",
        accept: ["echo chamber", "an echo chamber", "filter bubble"],
        answer:
          "An echo chamber, sometimes called a filter bubble. Recommendation algorithms can deepen it by optimising for engagement.",
      },
      {
        question: "Name one technique that can reveal bias in a news report.",
        accept: ["headline", "word choice", "omission", "sources", "images", "story selection", "loaded language", "quotes", "placement", "photographs", "emotive language", "leaving out"],
        answer:
          "Story selection, headline wording, loaded language, which sources are quoted, the photographs chosen, and what is left out entirely.",
      },
      {
        question: "Name one way to check whether an online claim is reliable.",
        accept: ["check the source", "find the original", "corroborate", "check other sources", "check the date", "fact check", "who benefits", "cross-reference", "look for evidence", "reverse image search"],
        answer:
          "Find the original source, look for corroboration elsewhere, check the date, use a fact-checking site, and ask who benefits from you believing it.",
      },
      {
        question: "Explain why a free press is important in a democracy. Write three or four sentences.",
        answer:
          "Voters can only make an informed choice if they know what those in power are actually doing, and the media is the main way that information reaches them. Investigative journalism exposes wrongdoing that would otherwise stay hidden, so the possibility of being reported on acts as a restraint on those in office even before anything is published. A free press also gives a platform to views that governments might prefer not to hear, including those of people with little other access to public attention. Where the press is controlled, citizens are left judging a government using only the information that government has chosen to release. Mark this one yourself: informing voters, exposing wrongdoing and restraining power are three distinct points, and naming all three scores best.",
      },
      {
        question: "Discuss whether social media has been good or bad for democracy.",
        answer:
          "Positive: it removes the gatekeepers, so anyone can publish and issues ignored by mainstream outlets can reach millions; it makes organising campaigns and protests far faster and cheaper; it lets citizens question politicians directly; and it has allowed evidence of abuses to reach the world from places where the press is controlled. Negative: there is no editorial check, so falsehoods spread as easily as facts and often faster because they are more surprising; algorithms optimise for engagement, which tends to reward outrage over accuracy; echo chambers reduce exposure to opposing views and harden divisions; and both anonymity and automated accounts make coordinated manipulation cheap. Attempts to regulate raise their own problem, since giving governments or companies power to remove content risks the censorship a free society is trying to avoid. A defensible conclusion is that social media has widened participation and weakened the shared factual basis that participation depends on, so the honest answer is that it has done both, and which matters more is still genuinely contested. Mark this one yourself: both sides, at least two developed points each, and a conclusion that acknowledges the trade-off.",
      },
      {
        question: "Which of the following is legally required to be politically impartial?",
        choices: [
          "A UK television news broadcaster",
          "A national newspaper",
          "A political blog",
          "A campaign group's website",
        ],
        accept: [
          "A UK television news broadcaster",
        ],
        answer: "Broadcasters are bound by impartiality rules under Ofcom. Newspapers may openly support a party, which is a deliberate difference.",
      },
      {
        question: "Information that is false and spread DELIBERATELY to mislead is called:",
        choices: [
          "Disinformation",
          "Misinformation",
          "Defamation",
          "Censorship",
        ],
        accept: [
          "Disinformation",
        ],
        answer: "Both are false; the difference is intent. Misinformation is spread by people who believe it, disinformation by people who know better.",
      },
      {
        question: "A newspaper publishes an untrue story that damages someone's reputation. This is:",
        choices: [
          "Defamation",
          "Censorship",
          "Contempt of court",
          "Impartiality",
        ],
        accept: [
          "Defamation",
        ],
        answer: "Defamation covers untrue reputation-damaging statements; in permanent form such as print it is libel. Contempt of court is about prejudicing a trial.",
      },
      {
        question: "Which of these counts as being in the PUBLIC INTEREST?",
        choices: [
          "Exposing corruption by a government minister",
          "Photographs of a celebrity on a private holiday",
          "Details of an ordinary person's medical history",
          "A footballer's private relationship",
        ],
        accept: [
          "Exposing corruption by a government minister",
        ],
        answer: "Public interest means something the public genuinely needs to know, not merely something they find interesting. That distinction is tested directly.",
      },
      {
        question: "Which body regulates television and radio in the UK?",
        choices: [
          "Ofcom",
          "IPSO",
          "The BBC Trust",
          "The Press Association",
        ],
        accept: [
          "Ofcom",
        ],
        answer: "Ofcom enforces accuracy and impartiality on broadcasters and can fine them. IPSO is the main self-regulator for newspapers.",
      },
      {
        question: "What is SPOKEN defamation called?",
        choices: [
          "Libel",
          "Slander",
          "Censorship",
          "Contempt",
        ],
        accept: [
          "Slander",
        ],
        answer: "Slander is spoken defamation, which does not last. Libel is defamation in permanent form, such as print, online or broadcast.",
      },
      {
        question: "Which offence might a newspaper commit by prejudicing a trial that is under way?",
        choices: [
          "Libel",
          "Censorship",
          "Contempt of court",
          "Slander",
        ],
        accept: [
          "Contempt of court",
        ],
        answer: "Publishing material that could sway a jury is contempt of court, as it threatens a fair trial. Libel is about damaging someone's reputation.",
      },
      {
        question: "On social media, what decides which posts appear in your feed?",
        choices: [
          "A firewall",
          "A cookie",
          "A hashtag",
          "An algorithm",
        ],
        accept: [
          "An algorithm",
        ],
        answer: "An algorithm picks posts it predicts you will engage with. This can push you into an echo chamber of views you already hold.",
      },
      {
        question: "What is investigative journalism?",
        choices: [
          "Writing opinion pieces",
          "Uncovering wrongdoing",
          "Reviewing films",
          "Live sports coverage",
        ],
        accept: [
          "Uncovering wrongdoing",
        ],
        answer: "Investigative journalists dig out hidden facts, often exposing wrongdoing by the powerful. It is a key part of the press's watchdog role.",
      },
      {
        question: "Which of these is a feature of a free press?",
        choices: [
          "Needs state approval",
          "Can criticise leaders",
          "Owned by the state",
          "Banned from politics",
        ],
        accept: [
          "Can criticise leaders",
        ],
        answer: "A free press can report on and criticise those in power without state control. Needing government approval to publish would be censorship.",
      },
      {
        question: "A news report leaves out one side's view entirely. What is this?",
        choices: [
          "Impartiality",
          "Bias by omission",
          "Libel",
          "Fact-checking",
        ],
        accept: [
          "Bias by omission",
        ],
        answer: "Leaving out key facts or views is bias by omission. Impartiality means fairly giving due weight to the different sides.",
      },
      {
        question: "Which is the best first check on a claim that is going viral online?",
        choices: [
          "Count its likes",
          "Check other sources",
          "See if it's trending",
          "Read the comments",
        ],
        accept: [
          "Check other sources",
        ],
        answer: "Checking reliable independent sources shows whether a claim stands up. Likes and trending only show popularity, not truth.",
      },
      {
        question: "What is a court order that can stop a newspaper publishing a story called?",
        choices: [
          "A warrant",
          "A subpoena",
          "An injunction",
          "A caution",
        ],
        accept: [
          "An injunction",
        ],
        answer: "Injunctions are often used to protect privacy or a fair trial. A super-injunction even bans reporting that the order exists.",
      },
      {
        question: "Which inquiry examined press ethics after the phone-hacking scandal?",
        choices: [
          "Leveson Inquiry",
          "Chilcot Inquiry",
          "Scarman Report",
          "Macpherson Report",
        ],
        accept: [
          "Leveson Inquiry",
        ],
        answer: "The Leveson Inquiry reported in 2012. Chilcot examined the Iraq War, and Macpherson looked at the police after Stephen Lawrence's murder.",
      },
      {
        question: "Which 2023 law makes social media firms protect users from illegal and harmful content?",
        choices: [
          "Data Protection Act",
          "Communications Act",
          "Computer Misuse Act",
          "Online Safety Act",
        ],
        accept: [
          "Online Safety Act",
        ],
        answer: "The Online Safety Act 2023 gave Ofcom power to regulate big platforms. The Data Protection Act is about how personal data is handled.",
      },
      {
        question: "What is a video altered with AI to show someone saying things they never said?",
        choices: [
          "A meme",
          "A deepfake",
          "Clickbait",
          "A filter bubble",
        ],
        accept: [
          "A deepfake",
        ],
        answer: "Deepfakes are a growing source of disinformation. A filter bubble is when algorithms mostly show you content you already agree with.",
      },
      {
        question: "Which part of a newspaper openly gives the paper's own opinion?",
        choices: [
          "The front page",
          "A news report",
          "The letters page",
          "The editorial",
        ],
        accept: [
          "The editorial",
        ],
        answer: "The editorial (or 'leader') is the newspaper's own view. News reports are meant to present facts, and the letters page shows readers' opinions.",
      },
    ],
    misconceptions: [
      {
        wrong: "UK newspapers must be politically neutral.",
        right:
          "They may openly back a party. It is broadcasters who are bound by impartiality rules under Ofcom.",
      },
      {
        wrong: "'Public interest' means anything the public is interested in.",
        right:
          "It means something they genuinely need to know. Curiosity about a private life is not usually enough to override privacy.",
      },
      {
        wrong: "Misinformation and disinformation are the same.",
        right:
          "Both are false, but disinformation is spread deliberately to mislead. The difference is intent.",
      },
      {
        wrong: "Freedom of the press means journalists can publish anything.",
        right:
          "Defamation, contempt of court, privacy, official secrets and incitement laws all set limits.",
      },
      {
        wrong: "If lots of people are sharing something, it must be true.",
        right:
          "Sharing measures engagement, not accuracy. Surprising and emotive claims spread faster precisely because they are surprising.",
      },
    ],
  },

  "citizenship/the-uk-and-the-world": {
    summary:
      "No country decides everything for itself. This topic covers the international organisations the UK belongs to, how international law and human rights agreements work when there is no world government to enforce them, what globalisation has changed, and the arguments about intervention, aid and sovereignty.",
    keyFacts: [
      {
        heading: "International organisations",
        points: [
          "The UNITED NATIONS was founded in 1945 to maintain peace and security, and almost every country belongs.",
          "The UN SECURITY COUNCIL has five permanent members — the UK, US, Russia, China and France — each with a VETO.",
          "NATO is a military alliance in which an attack on one member is treated as an attack on all.",
          "The COMMONWEALTH is a voluntary association of countries, most with historic links to the UK.",
          "The WORLD TRADE ORGANIZATION sets rules for trade between countries and settles trade disputes.",
          "The UK left the EUROPEAN UNION in 2020, which changed its trade, migration and legal arrangements with Europe.",
        ],
      },
      {
        heading: "Human rights beyond the UK",
        points: [
          "The UNIVERSAL DECLARATION OF HUMAN RIGHTS was adopted by the UN in 1948 and is a declaration, not a binding treaty.",
          "The EUROPEAN CONVENTION ON HUMAN RIGHTS is binding on its members and is enforced by the European Court of Human Rights in Strasbourg.",
          "The Council of Europe, which oversees the Convention, is a separate body from the European Union.",
          "The HUMAN RIGHTS ACT 1998 brought Convention rights into UK law so cases can be heard in UK courts.",
          "The GENEVA CONVENTIONS set rules for the conduct of war, including the treatment of prisoners and civilians.",
          "The INTERNATIONAL CRIMINAL COURT can try individuals for genocide, war crimes and crimes against humanity.",
        ],
      },
      {
        heading: "Globalisation",
        points: [
          "GLOBALISATION is the increasing interconnection of countries through trade, travel, communication and culture.",
          "Benefits include cheaper goods, wider choice, shared technology and jobs created by investment.",
          "Costs include jobs lost to lower-wage countries, exploitation in weakly regulated supply chains and environmental damage from transport.",
          "MULTINATIONAL CORPORATIONS operate in many countries and can be wealthier than the states hosting them.",
          "INTERDEPENDENCE means events far away — a pandemic, a war, a shipping blockage — affect prices and supplies here.",
          "Climate change is the clearest case where no country can solve a problem alone.",
        ],
      },
      {
        heading: "Aid, intervention and sovereignty",
        points: [
          "HUMANITARIAN AID is emergency help after a disaster or conflict; development aid aims at long-term change.",
          "NGOs are non-governmental organisations such as charities that deliver aid and campaign independently of states.",
          "SANCTIONS are economic penalties used to pressure a state without military force.",
          "PEACEKEEPING deploys forces, often under a UN mandate, to keep parties apart after a conflict.",
          "SOVEREIGNTY is a state's right to govern itself, which intervention necessarily limits.",
          "Arguments for intervention centre on preventing atrocities; arguments against centre on sovereignty, unintended consequences and inconsistency about where the world intervenes.",
        ],
      },
    ],
    flashcards: [
      { term: "United Nations", definition: "An international organisation founded in 1945 to maintain peace and security, with almost universal membership." },
      { term: "Security Council veto", definition: "The power of each of the five permanent members to block a UN Security Council resolution." },
      { term: "NATO", definition: "A military alliance in which an attack on one member is treated as an attack on all." },
      { term: "Commonwealth", definition: "A voluntary association of countries, most with historic links to the UK." },
      { term: "World Trade Organization", definition: "The body that sets rules for international trade and settles trade disputes." },
      { term: "Universal Declaration of Human Rights", definition: "The 1948 UN statement of rights — influential worldwide, but a declaration rather than a binding treaty." },
      { term: "European Convention on Human Rights", definition: "A binding regional treaty on rights, enforced by the European Court of Human Rights." },
      { term: "Human Rights Act 1998", definition: "The Act bringing Convention rights into UK law so they can be enforced in UK courts." },
      { term: "Geneva Conventions", definition: "Treaties setting rules for the conduct of war, including treatment of prisoners and civilians." },
      { term: "International Criminal Court", definition: "A court that tries individuals for genocide, war crimes and crimes against humanity." },
      { term: "Globalisation", definition: "The increasing interconnection of countries through trade, travel, communication and culture." },
      { term: "Multinational corporation", definition: "A company operating in many countries, sometimes wealthier than the states hosting it." },
      { term: "Interdependence", definition: "The condition in which events in one country directly affect others." },
      { term: "Humanitarian aid", definition: "Emergency assistance provided after a disaster or conflict." },
      { term: "NGO", definition: "A non-governmental organisation, such as a charity, working independently of states." },
      { term: "Sanctions", definition: "Economic penalties used to pressure a state without using military force." },
      { term: "Peacekeeping", definition: "Deploying forces, often under a UN mandate, to keep parties apart after a conflict." },
      { term: "Sovereignty", definition: "A state's right to govern itself without outside interference." },
    ],
    examTips: [
      {
        tip: "The Council of Europe is not the European Union",
        detail:
          "The ECHR belongs to the Council of Europe. Leaving the EU did not remove the UK from the Convention. Examiners test this deliberately.",
      },
      {
        tip: "Declaration versus treaty",
        detail:
          "The Universal Declaration is not legally binding; the European Convention is. That distinction earns marks on its own.",
      },
      {
        tip: "Learn the Security Council veto",
        detail:
          "Five permanent members, each able to block a resolution. It explains why the UN often cannot act, which is a common evaluation question.",
      },
      {
        tip: "Globalisation questions want costs and benefits",
        detail:
          "Cheaper goods and shared technology against job losses, exploitation and environmental cost. One-sided answers cap low.",
      },
      {
        tip: "Distinguish humanitarian from development aid",
        detail:
          "Emergency relief versus long-term change. Naming both shows you understand aid is not a single thing.",
      },
      {
        tip: "Sovereignty is the counter-argument to intervention",
        detail:
          "Any answer on intervention should weigh preventing atrocities against a state's right to govern itself.",
      },
    ],
    practice: [
      {
        question: "In which year was the United Nations founded? Give the year only.",
        accept: ["1945"],
        answer:
          "1945, immediately after the Second World War, with the aim of preventing another conflict on that scale.",
      },
      {
        question: "How many permanent members does the UN Security Council have? Give the number only.",
        accept: ["5", "five"],
        answer:
          "5 — the UK, US, Russia, China and France. Each holds a veto, which is why the Council is often deadlocked.",
      },
      {
        question: "What power lets a permanent Security Council member block a resolution?",
        accept: ["veto", "the veto", "veto power"],
        answer:
          "The veto. A single permanent member can stop a resolution regardless of how many others support it.",
      },
      {
        question: "Which organisation treats an attack on one member as an attack on all?",
        accept: ["nato", "north atlantic treaty organisation", "north atlantic treaty organization"],
        answer:
          "NATO. That collective defence commitment is the core of the alliance and is what makes membership meaningful.",
      },
      {
        question: "Which organisation sets the rules for international trade and settles trade disputes?",
        accept: ["wto", "world trade organisation", "world trade organization"],
        answer:
          "The World Trade Organization. It provides a rules-based process so trade disputes are argued rather than fought over.",
      },
      {
        question: "In which year was the Universal Declaration of Human Rights adopted? Give the year only.",
        accept: ["1948"],
        answer:
          "1948. It is enormously influential but is a declaration rather than a binding treaty, so it is not directly enforceable.",
      },
      {
        question: "Which UK Act brought European Convention rights into UK law?",
        accept: ["human rights act", "human rights act 1998", "the human rights act"],
        answer:
          "The Human Rights Act 1998. It means Convention cases can be argued in UK courts rather than only in Strasbourg.",
      },
      {
        question: "Is the European Convention on Human Rights part of the European Union? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No. It belongs to the Council of Europe, a separate body, which is why leaving the EU did not remove the UK from the Convention.",
      },
      {
        question: "Which treaties set rules for the conduct of war, including treatment of prisoners?",
        accept: ["geneva conventions", "the geneva conventions", "geneva convention"],
        answer:
          "The Geneva Conventions. They apply to how a war is fought rather than to whether fighting it was justified.",
      },
      {
        question: "Which court tries individuals for genocide and war crimes?",
        accept: ["international criminal court", "icc", "the international criminal court"],
        answer:
          "The International Criminal Court. It tries individuals, not states, which is what distinguishes it from other international courts.",
      },
      {
        question: "What is the increasing interconnection of countries through trade, travel and communication called?",
        accept: ["globalisation", "globalization"],
        answer:
          "Globalisation. Its effects cut both ways, which is why exam answers must weigh benefits against costs.",
      },
      {
        question: "What is a company operating in many countries called?",
        accept: ["multinational", "multinational corporation", "mnc", "transnational corporation", "multinational company"],
        answer:
          "A multinational corporation. Some have revenues larger than the economies of the countries they operate in.",
      },
      {
        question: "What are economic penalties used to pressure a state without military force called?",
        accept: ["sanctions", "economic sanctions"],
        answer:
          "Sanctions. They avoid war but often hurt ordinary citizens more than the leaders they are aimed at.",
      },
      {
        question: "What is a state's right to govern itself without outside interference called?",
        accept: ["sovereignty", "national sovereignty", "state sovereignty"],
        answer:
          "Sovereignty. It is the central objection to intervention, and the reason international action is usually slow and contested.",
      },
      {
        question: "Explain the difference between humanitarian aid and development aid. Write two or three sentences.",
        answer:
          "Humanitarian aid is emergency assistance delivered during or immediately after a crisis such as an earthquake, famine or war, and its purpose is to keep people alive in the short term with food, shelter, water and medical care. Development aid is long-term, aiming at lasting change through schools, clinics, infrastructure, training and support for local institutions. Both are needed, but they answer different questions: humanitarian aid asks how people survive this month, development aid asks how the country is different in ten years. Mark this one yourself: short-term emergency relief versus long-term change, with an example of each, is what scores.",
      },
      {
        question: "Discuss whether countries should intervene militarily in other countries to prevent human rights abuses.",
        answer:
          "For intervention: some abuses, including genocide and ethnic cleansing, are so severe that standing by makes other states complicit; the international community has accepted a responsibility to protect civilians when their own government will not; and inaction can allow a conflict to spread across a region. Against: sovereignty is the foundation of international order, and intervention without consent undermines it for everyone; interventions frequently produce consequences nobody intended, including long instability and civilian deaths caused by the intervention itself; powerful states intervene selectively, which makes the principle look like a cover for national interest; and the Security Council veto means action often depends on which side the permanent members are on rather than on the severity of the abuse. A reasonable conclusion is that the strength of the case depends heavily on whether there is a clear legal mandate, a realistic plan for what follows, and consistency in how the principle is applied — and that all three are frequently missing. Mark this one yourself: both sides developed, and a conclusion that gives conditions rather than a flat yes or no.",
      },
      {
        question: "Which organisation is the European Convention on Human Rights part of?",
        choices: [
          "The Council of Europe",
          "The European Union",
          "The United Nations",
          "NATO",
        ],
        accept: [
          "The Council of Europe",
        ],
        answer: "The Council of Europe is separate from the EU, which is why leaving the EU did not take the UK out of the Convention. Examiners test this deliberately.",
      },
      {
        question: "What can a permanent member of the UN Security Council do that others cannot?",
        choices: [
          "Veto a resolution",
          "Expel another country",
          "Declare war on behalf of the UN",
          "Appoint the Secretary-General alone",
        ],
        accept: [
          "Veto a resolution",
        ],
        answer: "Any one of the five permanent members can block a resolution, which is why the Council is often deadlocked on the most serious conflicts.",
      },
      {
        question: "Which of these describes NATO?",
        choices: [
          "A military alliance where an attack on one is an attack on all",
          "A trade organisation that settles disputes",
          "A court that tries war crimes",
          "A voluntary association of former British territories",
        ],
        accept: [
          "A military alliance where an attack on one is an attack on all",
        ],
        answer: "That collective defence commitment is the core of NATO. The WTO handles trade, the ICC tries war crimes, and the Commonwealth is the voluntary association.",
      },
      {
        question: "Which is an example of DEVELOPMENT aid rather than humanitarian aid?",
        choices: [
          "Funding to build and staff a school over ten years",
          "Emergency food after an earthquake",
          "Tents for people displaced by fighting",
          "Medical supplies flown in after a flood",
        ],
        accept: [
          "Funding to build and staff a school over ten years",
        ],
        answer: "Humanitarian aid keeps people alive now; development aid changes the situation over years. Both matter, and they answer different questions.",
      },
      {
        question: "What are economic penalties used to pressure a country without military force called?",
        choices: [
          "Sanctions",
          "Peacekeeping",
          "Tariff relief",
          "Intervention",
        ],
        accept: [
          "Sanctions",
        ],
        answer: "Sanctions avoid war but often affect ordinary citizens more than the leaders they target, which is the standard criticism of them.",
      },
      {
        question: "In which city is the United Nations headquartered?",
        choices: [
          "Geneva",
          "Brussels",
          "New York",
          "Paris",
        ],
        accept: [
          "New York",
        ],
        answer: "The UN's headquarters is in New York. Geneva hosts several UN offices and agencies, and Brussels is a base of the EU and NATO.",
      },
      {
        question: "What is the voluntary association of countries, mostly former British territories, called?",
        choices: [
          "NATO",
          "The Commonwealth",
          "The UN",
          "The Council of Europe",
        ],
        accept: [
          "The Commonwealth",
        ],
        answer: "The Commonwealth is a voluntary association, most of whose members were once part of the British Empire. NATO is a military alliance.",
      },
      {
        question: "Which of these is a permanent member of the UN Security Council?",
        choices: [
          "Germany",
          "Japan",
          "India",
          "The UK",
        ],
        accept: [
          "The UK",
        ],
        answer: "The five permanent members are the UK, US, France, Russia and China, each with a veto. Germany, Japan and India can only hold temporary seats.",
      },
      {
        question: "Which of these is an NGO?",
        choices: [
          "Oxfam",
          "NATO",
          "The UN",
          "The WTO",
        ],
        accept: [
          "Oxfam",
        ],
        answer: "Oxfam is a charity independent of any government, so it is an NGO. NATO, the UN and the WTO are made up of member states' governments.",
      },
      {
        question: "In which city is the International Criminal Court based?",
        choices: [
          "Strasbourg",
          "The Hague",
          "New York",
          "Geneva",
        ],
        accept: [
          "The Hague",
        ],
        answer: "The ICC sits in The Hague and tries individuals for genocide and war crimes. Strasbourg is home to the European Court of Human Rights.",
      },
      {
        question: "What kind of aid is emergency food and shelter after an earthquake?",
        choices: [
          "Development aid",
          "Military aid",
          "Humanitarian aid",
          "Tied aid",
        ],
        accept: [
          "Humanitarian aid",
        ],
        answer: "Humanitarian aid is short-term emergency relief that saves lives. Development aid is long-term, such as building schools or clean water systems.",
      },
      {
        question: "Who provides the troops for UN peacekeeping missions?",
        choices: [
          "The UN's own army",
          "NATO only",
          "Member states",
          "Private companies",
        ],
        accept: [
          "Member states",
        ],
        answer: "The UN has no standing army, so member states volunteer troops, the 'blue helmets'. NATO is a separate alliance.",
      },
      {
        question: "Which UN court settles legal disputes between states rather than trying individuals?",
        choices: [
          "The ICJ",
          "The ICC",
          "The ECtHR",
          "The WTO",
        ],
        accept: [
          "The ICJ",
        ],
        answer: "The International Court of Justice settles disputes between countries. The ICC, also in The Hague, tries individuals for crimes such as genocide.",
      },
      {
        question: "What is the title of the person who heads the United Nations' staff?",
        choices: [
          "President",
          "Secretary-General",
          "High Commissioner",
          "Chancellor",
        ],
        accept: [
          "Secretary-General",
        ],
        answer: "The Secretary-General leads the UN Secretariat and is appointed by the General Assembly on the Security Council's recommendation, so a veto can block a candidate.",
      },
      {
        question: "In which UN body does every member state have one equal vote?",
        choices: [
          "Security Council",
          "Secretariat",
          "General Assembly",
          "Human Rights Council",
        ],
        accept: [
          "General Assembly",
        ],
        answer: "Every member state sits in the General Assembly with one vote. The Security Council has fifteen members, and only the five permanent ones have a veto.",
      },
      {
        question: "In which year did the UK formally leave the European Union?",
        choices: [
          "2016",
          "2019",
          "2021",
          "2020",
        ],
        accept: [
          "2020",
        ],
        answer: "The UK voted to leave in the 2016 referendum and left on 31 January 2020. The transition period then ran until the end of 2020.",
      },
      {
        question: "In international trade, what is a tariff?",
        choices: [
          "A limit on imports",
          "A tax on imports",
          "A subsidy to farmers",
          "A loan to a country",
        ],
        accept: [
          "A tax on imports",
        ],
        answer: "A tariff is a tax on imported goods, which makes them dearer. A limit on the amount that can be imported is called a quota.",
      },
    ],
    misconceptions: [
      {
        wrong: "The European Convention on Human Rights is an EU institution.",
        right:
          "It belongs to the Council of Europe, which is separate from the EU. Leaving the EU did not leave the Convention.",
      },
      {
        wrong: "The Universal Declaration of Human Rights is legally binding on all countries.",
        right:
          "It is a declaration, not a treaty. Its influence is enormous but its legal force comes from later binding agreements.",
      },
      {
        wrong: "The UN can force any country to do what it decides.",
        right:
          "It has no army of its own and its Security Council can be blocked by a single permanent member's veto.",
      },
      {
        wrong: "Globalisation only benefits rich countries.",
        right:
          "It has lifted large numbers out of poverty in developing economies while also costing jobs in richer ones. The effects are uneven, not one-directional.",
      },
      {
        wrong: "All aid is emergency relief.",
        right:
          "Development aid is long-term work on schools, infrastructure and institutions, and makes up a large share of the total.",
      },
    ],
  },

  "citizenship/money-and-the-citizen": {
    summary:
      "Public services have to be paid for, and so do you. This topic covers where government money comes from and where it goes, how the welfare state works, your rights as a consumer and an employee, and the practical financial skills — payslips, budgeting, credit — that everyone needs and few are taught.",
    keyFacts: [
      {
        heading: "Where government money comes from",
        points: [
          "TAXATION is money collected by the state to pay for public services.",
          "A DIRECT TAX is paid straight to the government on income or wealth: income tax, National Insurance, corporation tax.",
          "An INDIRECT TAX is paid on spending and collected by a business: VAT, fuel duty, alcohol and tobacco duties.",
          "INCOME TAX is charged in bands, so higher earnings are taxed at higher rates — this is PROGRESSIVE taxation.",
          "NATIONAL INSURANCE contributions fund the state pension and some benefits.",
          "COUNCIL TAX is paid to your local council for local services, based on the value band of the property.",
        ],
      },
      {
        heading: "Where it goes",
        points: [
          "PUBLIC SPENDING covers health, education, pensions and welfare, defence, transport, policing and debt interest.",
          "Health, pensions and welfare together make up the largest share by a wide margin.",
          "The BUDGET is the annual statement in which the Chancellor sets out tax and spending plans.",
          "A DEFICIT means spending more than is raised in a year; the NATIONAL DEBT is the total owed over time.",
          "Interest on the national debt is itself a significant item of annual spending.",
          "Arguments about tax are usually arguments about this trade-off: lower taxes leave people more of their own money, higher taxes fund more public provision.",
        ],
      },
      {
        heading: "The welfare state",
        points: [
          "The WELFARE STATE is the system providing support to those who need it, largely established after 1945.",
          "The NHS provides healthcare free at the point of use, funded through general taxation.",
          "Benefits include support for people who are unemployed, on low incomes, disabled or caring for others.",
          "UNIVERSAL CREDIT combined several working-age benefits into a single monthly payment.",
          "The STATE PENSION is paid from state pension age and depends on your National Insurance record.",
          "Debates concern how generous support should be, how to avoid discouraging work, and how an ageing population will be paid for.",
        ],
      },
      {
        heading: "You, your money and your rights",
        points: [
          "A PAYSLIP shows gross pay, deductions for tax and National Insurance, and net (take-home) pay.",
          "The NATIONAL MINIMUM WAGE sets a legal floor on pay, with different rates by age.",
          "The Consumer Rights Act 2015 requires goods to be of satisfactory quality, fit for purpose and as described.",
          "Faulty goods returned within 30 days entitle you to a full refund.",
          "INTEREST is the cost of borrowing or the reward for saving, and APR lets you compare borrowing costs.",
          "BUDGETING means planning income against outgoings; debt becomes dangerous when borrowing is used to cover ordinary living costs.",
        ],
      },
    ],
    flashcards: [
      { term: "Taxation", definition: "Money collected by the state from individuals and businesses to fund public services." },
      { term: "Direct tax", definition: "A tax paid straight to the government on income or wealth, such as income tax." },
      { term: "Indirect tax", definition: "A tax paid on spending and collected by a business, such as VAT." },
      { term: "Income tax", definition: "A direct tax on earnings, charged in bands so higher earnings are taxed at higher rates." },
      { term: "National Insurance", definition: "Contributions from workers and employers that fund the state pension and some benefits." },
      { term: "VAT", definition: "Value Added Tax, an indirect tax added to the price of most goods and services." },
      { term: "Council tax", definition: "A tax paid to your local council for local services, based on the property's value band." },
      { term: "Progressive tax", definition: "A tax that takes a larger proportion of income from those who earn more." },
      { term: "Public spending", definition: "Government expenditure on services such as health, education, welfare and defence." },
      { term: "Budget (government)", definition: "The annual statement in which the Chancellor sets out tax and spending plans." },
      { term: "Deficit", definition: "The amount by which government spending exceeds what it raises in a year." },
      { term: "National debt", definition: "The total amount the government owes, built up over many years of borrowing." },
      { term: "Welfare state", definition: "The system of state support for those who need it, largely established after 1945." },
      { term: "Universal Credit", definition: "A single monthly payment that replaced several separate working-age benefits." },
      { term: "State pension", definition: "A payment from state pension age, based on your National Insurance record." },
      { term: "Gross pay", definition: "Pay before any deductions such as tax and National Insurance." },
      { term: "Net pay", definition: "Take-home pay after tax, National Insurance and other deductions." },
      { term: "National Minimum Wage", definition: "The legal minimum hourly rate an employer may pay, varying by age." },
      { term: "APR", definition: "Annual Percentage Rate — the yearly cost of borrowing, used to compare credit deals." },
      { term: "Consumer Rights Act 2015", definition: "The law requiring goods to be of satisfactory quality, fit for purpose and as described." },
    ],
    examTips: [
      {
        tip: "Direct and indirect tax is the core distinction",
        detail:
          "Direct comes off income or wealth; indirect is added to spending. Give an example of each and the mark is secure.",
      },
      {
        tip: "Do not quote exact tax rates or thresholds",
        detail:
          "They change every Budget. Describe the structure — bands, progressive rates — rather than risking an out-of-date number.",
      },
      {
        tip: "Know the three consumer standards",
        detail:
          "Satisfactory quality, fit for purpose, as described. Those exact phrases come from the Consumer Rights Act 2015.",
      },
      {
        tip: "Deficit and debt are different",
        detail:
          "The deficit is one year's shortfall; the debt is the accumulated total. Swapping them is a very common error.",
      },
      {
        tip: "Gross before, net after",
        detail:
          "Payslip questions turn on this. Gross pay is before deductions, net is what actually reaches your account.",
      },
      {
        tip: "Tax debates are trade-offs, not right answers",
        detail:
          "Higher taxes fund more provision; lower taxes leave people more of their income. Present both and judge, rather than asserting.",
      },
    ],
    practice: [
      {
        question: "What is a tax paid straight to the government on income or wealth called?",
        accept: ["direct tax", "direct", "a direct tax"],
        answer:
          "A direct tax — income tax, National Insurance and corporation tax are examples. Indirect taxes are paid on spending instead.",
      },
      {
        question: "What is a tax added to spending and collected by a business called?",
        accept: ["indirect tax", "indirect", "an indirect tax"],
        answer:
          "An indirect tax. VAT and fuel duty are the clearest examples, since you pay them through the price of what you buy.",
      },
      {
        question: "Which tax is added to the price of most goods and services in the UK?",
        accept: ["vat", "value added tax"],
        answer:
          "VAT — Value Added Tax. It is indirect, because the business collects it from you and passes it to the government.",
      },
      {
        question: "Which contributions fund the state pension and some benefits?",
        accept: ["national insurance", "ni", "national insurance contributions"],
        answer:
          "National Insurance. Your record of contributions determines what state pension you eventually receive.",
      },
      {
        question: "Which tax is paid to your local council based on the property's value band?",
        accept: ["council tax"],
        answer:
          "Council tax. It funds local services such as refuse collection, libraries, social care and local roads.",
      },
      {
        question: "What word describes a tax that takes a larger proportion of income from higher earners?",
        accept: ["progressive", "progressive tax", "progressive taxation"],
        answer:
          "Progressive. Income tax is progressive because it is charged in bands with higher rates on higher earnings.",
      },
      {
        question: "Which area of public spending is the single largest, alongside pensions and welfare?",
        accept: ["health", "healthcare", "nhs", "health and social care"],
        answer:
          "Health. Health, pensions and welfare together dominate public spending, which is why they dominate the political argument about it.",
      },
      {
        question: "What is the amount by which government spending exceeds income in a single year called?",
        accept: ["deficit", "the deficit", "budget deficit"],
        answer:
          "The deficit. The national debt is the accumulated total of past borrowing, which is a different thing entirely.",
      },
      {
        question: "What is the total amount the government owes, built up over many years, called?",
        accept: ["national debt", "the national debt", "public debt"],
        answer:
          "The national debt. Interest on it is itself a significant annual item of public spending.",
      },
      {
        question: "What is the annual statement of tax and spending plans called?",
        accept: ["budget", "the budget", "the annual budget"],
        answer:
          "The Budget, delivered by the Chancellor of the Exchequer. It is where tax rates and thresholds are usually changed.",
      },
      {
        question: "What single monthly payment replaced several separate working-age benefits?",
        accept: ["universal credit"],
        answer:
          "Universal Credit. Combining benefits was intended to simplify the system and make work always pay more than not working.",
      },
      {
        question: "What is pay BEFORE any deductions called?",
        accept: ["gross pay", "gross", "gross income", "gross salary"],
        answer:
          "Gross pay. Net pay is what remains after income tax, National Insurance and other deductions — the amount that actually arrives.",
      },
      {
        question: "Under the Consumer Rights Act, name one standard goods must meet.",
        accept: ["satisfactory quality", "fit for purpose", "as described", "quality", "described"],
        answer:
          "Satisfactory quality, fit for purpose, and as described. Those three phrases come straight from the Consumer Rights Act 2015.",
      },
      {
        question: "What does APR stand for?",
        accept: ["annual percentage rate"],
        answer:
          "Annual Percentage Rate — the yearly cost of borrowing including fees, which lets you compare credit deals fairly.",
      },
      {
        question: "Explain why the government collects taxes, and give two examples of what they fund. Write three or four sentences.",
        answer:
          "Taxes fund services that either could not be provided by individuals buying them separately or that society has decided everyone should have regardless of ability to pay. The NHS is the clearest example: it is free at the point of use and funded from general taxation, so treatment does not depend on what you can afford at the moment you fall ill. State education is another, since a country with universal schooling benefits everyone, including people without children. Taxes also fund things nobody could buy individually at all, such as defence and policing, and they redistribute through pensions and benefits to people who cannot earn. Mark this one yourself: a clear reason plus two named, explained examples is what earns full marks.",
      },
      {
        question: "Discuss whether taxes should be raised to increase spending on public services.",
        answer:
          "For raising them: demand on health and social care is rising as the population ages, and services under strain deliver worse outcomes for everyone; public services are used most by those least able to buy private alternatives, so underfunding them widens inequality; and some spending, such as on early education or preventative healthcare, reduces costs later. Against: tax takes money from people who earned it and may spend it better themselves; higher taxes on work and business can reduce the incentive to work, hire or invest, so revenue may not rise as much as expected; and extra money does not automatically produce better services if the underlying problems are organisational. There is also the question of which taxes — raising VAT hits lower earners hardest as a share of income, while raising income tax rates affects higher earners more. A defensible conclusion is that the honest disagreement is less about whether services matter and more about how much of national income should pass through the state, and that reasonable people weigh that differently. Mark this one yourself: both sides, some mention of which taxes, and a judgement rather than a preference stated as fact.",
      },
      {
        question: "Which of these is an INDIRECT tax?",
        choices: [
          "VAT",
          "Income tax",
          "National Insurance",
          "Corporation tax",
        ],
        accept: [
          "VAT",
        ],
        answer: "Indirect taxes are paid on spending and collected by a business. Direct taxes come straight off income or wealth.",
      },
      {
        question: "What is the difference between the deficit and the national debt?",
        choices: [
          "The deficit is one year's shortfall; the debt is the accumulated total",
          "They are two names for the same figure",
          "The deficit is money owed abroad; the debt is money owed at home",
          "The debt is one year's shortfall; the deficit is the total",
        ],
        accept: [
          "The deficit is one year's shortfall; the debt is the accumulated total",
        ],
        answer: "Swapping these two is one of the most common errors in the topic, and it changes the meaning of the whole answer.",
      },
      {
        question: "Under the Consumer Rights Act 2015, you are entitled to a refund when goods are:",
        choices: [
          "Faulty, unfit for purpose or not as described",
          "Simply not wanted any more",
          "Bought at a higher price than elsewhere",
          "Out of stock in another branch",
        ],
        accept: [
          "Faulty, unfit for purpose or not as described",
        ],
        answer: "Change-of-mind returns are a shop's own policy, not a legal right. The legal right covers the three standards in the Act.",
      },
      {
        question: "What is the figure on a payslip BEFORE tax and National Insurance called?",
        choices: [
          "Gross pay",
          "Net pay",
          "Take-home pay",
          "Disposable income",
        ],
        accept: [
          "Gross pay",
        ],
        answer: "Gross is before deductions, net is what reaches your account. Payslip questions almost always turn on this distinction.",
      },
      {
        question: "Which area, together with pensions and welfare, makes up the largest share of UK public spending?",
        choices: [
          "Health",
          "Defence",
          "Transport",
          "Overseas aid",
        ],
        accept: [
          "Health",
        ],
        answer: "Health, pensions and welfare dominate public spending, which is why they dominate the political argument about tax.",
      },
      {
        question: "What is net pay?",
        choices: [
          "Pay before deductions",
          "Pay plus bonuses",
          "Pay after deductions",
          "The hourly pay rate",
        ],
        accept: [
          "Pay after deductions",
        ],
        answer: "Net pay is what you take home after income tax and National Insurance are taken off. Gross pay is the figure before deductions.",
      },
      {
        question: "Which tax do companies pay on their profits?",
        choices: [
          "VAT",
          "Corporation tax",
          "Council tax",
          "Income tax",
        ],
        accept: [
          "Corporation tax",
        ],
        answer: "Corporation tax is a direct tax on company profits. Income tax is paid by individuals on what they earn, and VAT is added to spending.",
      },
      {
        question: "Who presents the government's Budget to Parliament?",
        choices: [
          "The Prime Minister",
          "The Chancellor",
          "The Bank of England",
          "The Speaker",
        ],
        accept: [
          "The Chancellor",
        ],
        answer: "The Chancellor of the Exchequer presents the Budget of tax and spending plans. The Bank of England is independent and sets interest rates.",
      },
      {
        question: "Which body collects most taxes in the UK?",
        choices: [
          "HMRC",
          "The Treasury",
          "DWP",
          "Ofcom",
        ],
        accept: [
          "HMRC",
        ],
        answer: "HM Revenue and Customs collects taxes such as income tax and VAT. The Treasury decides tax policy; the DWP pays out benefits.",
      },
      {
        question: "Which 1942 report laid the foundations of the UK welfare state?",
        choices: [
          "Leveson Report",
          "Beveridge Report",
          "Black Report",
          "Magna Carta",
        ],
        accept: [
          "Beveridge Report",
        ],
        answer: "The Beveridge Report named five 'giant evils' such as want and disease, leading to the welfare state. Leveson was a 2012 report on the press.",
      },
      {
        question: "Which tax-funded service was founded in 1948?",
        choices: [
          "The BBC",
          "The police",
          "State pension",
          "The NHS",
        ],
        accept: [
          "The NHS",
        ],
        answer: "The NHS began in 1948, free at the point of use and paid for from taxes. The state pension began in 1909 and the BBC in the 1920s.",
      },
      {
        question: "What does a higher APR on a loan mean?",
        choices: [
          "Borrowing costs more",
          "Borrowing costs less",
          "The loan is shorter",
          "No interest is paid",
        ],
        accept: [
          "Borrowing costs more",
        ],
        answer: "APR is the yearly cost of borrowing including interest and fees, so a higher APR means you pay back more. It lets you compare loans fairly.",
      },
      {
        question: "What is a tax that takes a larger share of income from poorer people called?",
        choices: [
          "Progressive",
          "Regressive",
          "Proportional",
          "Direct",
        ],
        accept: [
          "Regressive",
        ],
        answer: "A regressive tax hits lower earners harder as a share of their income; VAT is often given as an example. A progressive tax does the opposite.",
      },
      {
        question: "Which tax may be charged on the money and property someone leaves when they die?",
        choices: [
          "Capital gains tax",
          "Stamp Duty",
          "Inheritance tax",
          "Council tax",
        ],
        accept: [
          "Inheritance tax",
        ],
        answer: "Inheritance tax is charged on an estate above a tax-free threshold. Capital gains tax is on the profit when you sell something that has risen in value.",
      },
      {
        question: "What is a benefit paid only to people below a certain income or savings level called?",
        choices: [
          "Universal",
          "Contributory",
          "Progressive",
          "Means-tested",
        ],
        accept: [
          "Means-tested",
        ],
        answer: "Universal Credit is means-tested, so it depends on income and savings. A universal benefit is paid to everyone who qualifies, whatever their income.",
      },
      {
        question: "Under the Consumer Rights Act 2015, how long do you have to reject faulty goods for a refund?",
        choices: [
          "14 days",
          "30 days",
          "7 days",
          "90 days",
        ],
        accept: [
          "30 days",
        ],
        answer: "The short-term right to reject lasts 30 days. The 14-day period is a different right: cancelling most things bought online.",
      },
      {
        question: "Which tax raises the most money for the UK government each year?",
        choices: [
          "VAT",
          "Council tax",
          "Income tax",
          "Corporation tax",
        ],
        accept: [
          "Income tax",
        ],
        answer: "Income tax is the largest single source of government revenue. Council tax is collected by local councils to fund local services.",
      },
    ],
    misconceptions: [
      {
        wrong: "The NHS is free.",
        right:
          "It is free at the point of use, but funded through taxation. Everyone who pays tax is paying for it.",
      },
      {
        wrong: "The deficit and the national debt are the same thing.",
        right:
          "The deficit is one year's shortfall between spending and income. The debt is the accumulated total of past borrowing.",
      },
      {
        wrong: "Only workers pay tax.",
        right:
          "Indirect taxes such as VAT and fuel duty are paid by anyone who buys things, whatever their income or age.",
      },
      {
        wrong: "Your salary is what arrives in your bank account.",
        right:
          "That is net pay. Gross pay is the figure before income tax, National Insurance and pension deductions are taken off.",
      },
      {
        wrong: "If you change your mind about something you bought in a shop, you are legally entitled to a refund.",
        right:
          "The legal right to a refund covers goods that are faulty, unfit for purpose or not as described. Change-of-mind returns are a shop's own policy, not a legal right.",
      },
    ],
  },

  "citizenship/crime-and-justice": {
    summary:
      "Year 9 covered how the legal system is built. This topic covers what it does: why people commit crime, what powers the police have and what limits them, the range of sentences available, and the long argument about whether prison works. It also covers youth justice and the rights of victims.",
    keyFacts: [
      {
        heading: "Crime and its causes",
        points: [
          "Explanations for crime include poverty and inequality, poor education, unemployment, addiction, family breakdown and peer pressure.",
          "No single cause explains crime, and most people facing these pressures never offend — correlation is not cause.",
          "A HATE CRIME is an offence motivated by hostility to race, religion, disability, sexual orientation or transgender identity, and attracts a higher sentence.",
          "ANTI-SOCIAL BEHAVIOUR covers persistent nuisance that harms a community without necessarily being a serious crime.",
          "Some crimes, such as fraud and cybercrime, are now far more common than traditional acquisitive crime.",
          "The CRIME SURVEY FOR ENGLAND AND WALES asks the public about their experience, capturing crimes never reported to police.",
        ],
      },
      {
        heading: "Policing and its limits",
        points: [
          "The police investigate crime, keep order, protect the public and gather evidence for prosecution.",
          "STOP AND SEARCH requires reasonable grounds for suspicion, and the officer must give their name, station and the grounds.",
          "PACE — the Police and Criminal Evidence Act 1984 — sets the rules for arrest, detention, questioning and evidence.",
          "Evidence obtained in breach of the rules can be excluded, which is what makes the safeguards real.",
          "POLICING BY CONSENT is the principle that police authority depends on public approval, not force.",
          "Complaints about police conduct can be investigated independently, and disproportionate use of stop and search remains contested.",
        ],
      },
      {
        heading: "Sentencing",
        points: [
          "A CUSTODIAL SENTENCE means imprisonment; a SUSPENDED sentence is imprisonment not served unless the offender reoffends.",
          "A COMMUNITY SENTENCE requires unpaid work, a curfew, treatment or supervision instead of prison.",
          "Fines, discharges and compensation orders deal with less serious offending.",
          "Judges follow SENTENCING GUIDELINES, considering seriousness, harm caused, previous convictions and any guilty plea.",
          "PROBATION supervises offenders in the community; PAROLE is early release under conditions.",
          "RECIDIVISM — reoffending — is the main measure used to judge whether a sentence worked.",
        ],
      },
      {
        heading: "Youth justice, victims and alternatives",
        points: [
          "YOUTH OFFENDING TEAMS work with young offenders, combining police, social services, health and education.",
          "Youth sentences focus more heavily on preventing reoffending than adult sentences do.",
          "RESTORATIVE JUSTICE brings an offender and victim together so the offender confronts the harm caused.",
          "Victims have a right to information about their case, to support services, and to make a VICTIM PERSONAL STATEMENT.",
          "A MISCARRIAGE OF JUSTICE is the conviction of an innocent person, and can be corrected on appeal.",
          "JURY SERVICE is a legal duty for eligible adults, and is one of the few times ordinary citizens exercise state power directly.",
        ],
      },
    ],
    flashcards: [
      { term: "Hate crime", definition: "An offence motivated by hostility towards a protected characteristic, attracting a higher sentence." },
      { term: "Anti-social behaviour", definition: "Persistent nuisance that harms a community without necessarily being a serious crime." },
      { term: "Crime Survey for England and Wales", definition: "A survey asking the public about their experience of crime, capturing offences never reported." },
      { term: "Stop and search", definition: "A police power to search a person, requiring reasonable grounds for suspicion." },
      { term: "PACE 1984", definition: "The Police and Criminal Evidence Act, setting the rules for arrest, detention, questioning and evidence." },
      { term: "Policing by consent", definition: "The principle that police authority rests on public approval rather than force." },
      { term: "Custodial sentence", definition: "A sentence of imprisonment." },
      { term: "Suspended sentence", definition: "A prison sentence that is not served unless the offender breaks its conditions or reoffends." },
      { term: "Community sentence", definition: "A sentence served in the community through unpaid work, curfew, treatment or supervision." },
      { term: "Sentencing guidelines", definition: "The framework judges follow, weighing seriousness, harm, previous convictions and any guilty plea." },
      { term: "Probation", definition: "Supervision of an offender serving a sentence in the community." },
      { term: "Parole", definition: "Early release from prison under conditions, which can be revoked." },
      { term: "Recidivism", definition: "Reoffending after a sentence — the main measure of whether a sentence worked." },
      { term: "Youth offending team", definition: "A multi-agency team working with young offenders to prevent reoffending." },
      { term: "Restorative justice", definition: "A process bringing offender and victim together so the offender confronts the harm caused." },
      { term: "Victim personal statement", definition: "A statement allowing a victim to describe the impact of the crime before sentencing." },
      { term: "Miscarriage of justice", definition: "The conviction of a person who did not commit the offence." },
      { term: "Jury service", definition: "The legal duty of eligible adults to serve on a jury when summoned." },
    ],
    examTips: [
      {
        tip: "Never give one cause of crime",
        detail:
          "Examiners want several factors and the recognition that most people facing them do not offend. Single-cause answers cap low.",
      },
      {
        tip: "Stop and search needs reasonable grounds",
        detail:
          "That phrase is the mark. Officers must also give their name, station and the grounds for the search.",
      },
      {
        tip: "Learn three types of sentence",
        detail:
          "Custodial, suspended and community, plus fines. Being able to name and distinguish them is worth several marks.",
      },
      {
        tip: "Use recidivism in prison answers",
        detail:
          "Reoffending rates are the strongest evidence in the prison debate, and using the term correctly signals real understanding.",
      },
      {
        tip: "Restorative justice is not a soft option",
        detail:
          "Facing the person you harmed is difficult. Present it as an alternative approach with evidence behind it, not as leniency.",
      },
      {
        tip: "Youth justice has different aims",
        detail:
          "Youth offending teams and youth sentences prioritise preventing reoffending. Say why that differs from the adult system.",
      },
    ],
    practice: [
      {
        question: "What is an offence motivated by hostility to race, religion or sexual orientation called?",
        accept: ["hate crime", "a hate crime"],
        answer:
          "A hate crime. The motivation is treated as an aggravating factor, so the sentence is higher than for the same act without it.",
      },
      {
        question: "What is persistent nuisance that harms a community, without necessarily being a serious crime, called?",
        accept: ["anti-social behaviour", "antisocial behaviour", "asb", "anti social behaviour"],
        answer:
          "Anti-social behaviour. It is dealt with partly outside the criminal courts, through injunctions and community remedies.",
      },
      {
        question: "What must a police officer have before carrying out a stop and search?",
        accept: ["reasonable grounds", "reasonable suspicion", "reasonable grounds for suspicion", "grounds"],
        answer:
          "Reasonable grounds for suspicion. The officer must also give their name, station and the grounds for the search.",
      },
      {
        question: "Which 1984 Act sets the rules for police arrest, detention and questioning?",
        accept: ["pace", "police and criminal evidence act", "police and criminal evidence act 1984"],
        answer:
          "The Police and Criminal Evidence Act 1984, usually called PACE. Evidence gathered in breach of it can be excluded at trial.",
      },
      {
        question: "What principle holds that police authority depends on public approval rather than force?",
        accept: ["policing by consent", "consent"],
        answer:
          "Policing by consent. It is why public trust is treated as an operational necessity rather than a nice extra.",
      },
      {
        question: "What is a sentence of imprisonment called?",
        accept: ["custodial", "custodial sentence", "a custodial sentence", "custody"],
        answer:
          "A custodial sentence. A suspended sentence is one that is not actually served unless the offender reoffends or breaches conditions.",
      },
      {
        question: "What is a sentence served through unpaid work, curfew or supervision rather than prison called?",
        accept: ["community sentence", "community order", "a community sentence"],
        answer:
          "A community sentence. It keeps the offender in work, housing and family life, which are the things that most reduce reoffending.",
      },
      {
        question: "What is a prison sentence that is not served unless the offender reoffends called?",
        accept: ["suspended", "suspended sentence", "a suspended sentence"],
        answer:
          "A suspended sentence. It works as a conditional threat: comply and it is never served, breach it and it is.",
      },
      {
        question: "What is reoffending after a sentence called?",
        accept: ["recidivism", "reoffending", "re-offending"],
        answer:
          "Recidivism. It is the main measure used to judge whether a sentence achieved anything beyond punishment.",
      },
      {
        question: "What is early release from prison under conditions called?",
        accept: ["parole", "on parole"],
        answer:
          "Parole. It can be revoked if the conditions are broken, which distinguishes it from simply finishing a sentence.",
      },
      {
        question: "What is the process bringing an offender and victim together to confront the harm caused?",
        accept: ["restorative justice", "restorative"],
        answer:
          "Restorative justice. Evidence suggests it improves victim satisfaction and can reduce reoffending, though it is not suitable for every case.",
      },
      {
        question: "What is a multi-agency team working with young offenders called?",
        accept: ["youth offending team", "yot", "youth offending service"],
        answer:
          "A youth offending team, combining police, social services, health and education — reflecting that youth offending has multiple causes.",
      },
      {
        question: "What is the conviction of an innocent person called?",
        accept: ["miscarriage of justice", "a miscarriage of justice", "wrongful conviction"],
        answer:
          "A miscarriage of justice. The possibility of one is the strongest argument for strict rules on evidence and for a right of appeal.",
      },
      {
        question: "What survey asks the public about their experience of crime, including offences never reported?",
        accept: ["crime survey", "crime survey for england and wales", "csew", "the crime survey"],
        answer:
          "The Crime Survey for England and Wales. It matters because police-recorded figures miss crimes nobody reported.",
      },
      {
        question: "Explain why police recorded crime figures might not show the true level of crime. Write three or four sentences.",
        answer:
          "Many crimes are never reported: victims may feel embarrassed, may not think the police will act, may fear the offender, or may not realise an offence has occurred. Some categories are especially under-reported, including domestic abuse, sexual offences and fraud. Recording practices also change over time, so a rise in recorded crime can reflect better recording or greater willingness to come forward rather than more offending. This is why the Crime Survey for England and Wales is used alongside police figures — it asks the public directly and so captures the crimes that never reached a police station. Mark this one yourself: reasons for under-reporting, the effect of changing recording practice, and the role of the survey are the three things being credited.",
      },
      {
        question: "Discuss whether prison is an effective response to crime.",
        answer:
          "For prison: it protects the public by removing dangerous offenders; it delivers a punishment proportionate to serious harm, which victims and society expect; and the prospect of it may deter some offending. Against: reoffending rates after short sentences are high, suggesting prison often fails at the thing it is meant to prevent; imprisonment breaks employment, housing and family ties, which are the very factors that most reduce reoffending; prison is expensive per place compared with community alternatives; and the effect falls on families and children who committed no offence. Alternatives such as community sentences, treatment programmes and restorative justice show better reoffending outcomes for lower-level offending, but they are less visible and can look lenient. A reasonable conclusion is that prison is necessary for serious and dangerous offending, where public protection outweighs everything else, but is a poor tool for low-level repeat offending where the underlying causes are addiction, poverty or mental ill health. Mark this one yourself: both sides with evidence, alternatives named, and a conclusion that distinguishes between types of offending rather than judging prison as a whole.",
      },
      {
        question: "Which of these is required before a stop and search can lawfully take place?",
        choices: [
          "Reasonable grounds for suspicion",
          "A warrant signed by a judge",
          "Permission from a senior officer",
          "A complaint from a member of the public",
        ],
        accept: [
          "Reasonable grounds for suspicion",
        ],
        answer: "The officer must also give their name, station and the grounds for the search. Those safeguards are what make the power lawful rather than arbitrary.",
      },
      {
        question: "A suspended sentence means:",
        choices: [
          "A prison sentence that is not served unless the offender reoffends",
          "A sentence that has been cancelled",
          "A fine paid in instalments",
          "Early release from prison under conditions",
        ],
        accept: [
          "A prison sentence that is not served unless the offender reoffends",
        ],
        answer: "It is a real sentence held in reserve. Early release under conditions is parole, which is a different thing.",
      },
      {
        question: "Why might police recorded crime figures understate the true level of crime?",
        choices: [
          "Many crimes are never reported to the police",
          "The police are not allowed to record most offences",
          "Only crimes that reach court are counted",
          "Recorded crime excludes anything committed at night",
        ],
        accept: [
          "Many crimes are never reported to the police",
        ],
        answer: "Domestic abuse, sexual offences and fraud are especially under-reported, which is why the Crime Survey for England and Wales is used alongside police figures.",
      },
      {
        question: "What does restorative justice involve?",
        choices: [
          "Bringing offender and victim together so the offender confronts the harm caused",
          "Reducing a sentence in exchange for a guilty plea",
          "Returning stolen property to its owner only",
          "Releasing an offender early for good behaviour",
        ],
        accept: [
          "Bringing offender and victim together so the offender confronts the harm caused",
        ],
        answer: "It is not a soft option — facing the person you harmed is difficult, and evidence suggests it improves victim satisfaction and can reduce reoffending.",
      },
      {
        question: "Which measure is used to judge whether a sentence worked?",
        choices: [
          "The reoffending rate",
          "The length of the sentence",
          "The number of arrests made",
          "The cost of the trial",
        ],
        accept: [
          "The reoffending rate",
        ],
        answer: "Recidivism is the standard measure, and high rates after short custodial sentences are the strongest evidence in the debate about prison.",
      },
      {
        question: "What is the supervision of offenders in the community called?",
        choices: [
          "Parole",
          "Probation",
          "Remand",
          "Custody",
        ],
        accept: [
          "Probation",
        ],
        answer: "The Probation Service supervises offenders serving sentences in the community or after release. Parole is the decision to release a prisoner early.",
      },
      {
        question: "Which body decides whether certain prisoners are released on parole?",
        choices: [
          "The jury",
          "The CPS",
          "The Parole Board",
          "The police",
        ],
        accept: [
          "The Parole Board",
        ],
        answer: "The Parole Board decides whether it is safe to release some prisoners early under conditions. The CPS decides whether to prosecute.",
      },
      {
        question: "People called for jury service are chosen at random from the:",
        choices: [
          "Census",
          "Electoral register",
          "Phone book",
          "Tax records",
        ],
        accept: [
          "Electoral register",
        ],
        answer: "Jurors are picked at random from the electoral register, so being on the register means you can be picked. The census is anonymous and not used.",
      },
      {
        question: "Which aim of sentencing is about discouraging others from committing crime?",
        choices: [
          "Rehabilitation",
          "Reparation",
          "Retribution",
          "Deterrence",
        ],
        accept: [
          "Deterrence",
        ],
        answer: "Deterrence uses the sentence to put people off offending. Retribution is punishment the offender deserves; reparation is repaying the harm.",
      },
      {
        question: "Which body issues the guidelines that courts in England and Wales follow when sentencing?",
        choices: [
          "Sentencing Council",
          "Parole Board",
          "Home Office",
          "The CPS",
        ],
        accept: [
          "Sentencing Council",
        ],
        answer: "The Sentencing Council sets guidelines so similar cases get similar sentences. The Home Office runs policing and the CPS prosecutes.",
      },
      {
        question: "What is the formal warning police give when they arrest you called?",
        choices: [
          "A warrant",
          "A summons",
          "The caution",
          "An injunction",
        ],
        accept: [
          "The caution",
        ],
        answer: "The caution says you need not say anything, but it may harm your defence if you don't mention something you later rely on in court. A warrant allows an arrest or search.",
      },
      {
        question: "What is being held in custody while awaiting trial called?",
        choices: [
          "Parole",
          "Bail",
          "Probation",
          "Remand",
        ],
        accept: [
          "Remand",
        ],
        answer: "A defendant on remand is kept in custody until trial. Bail is the opposite: being released until trial, sometimes with conditions.",
      },
      {
        question: "Which aim of sentencing means the offender paying back the victim or the community?",
        choices: [
          "Retribution",
          "Deterrence",
          "Reparation",
          "Rehabilitation",
        ],
        accept: [
          "Reparation",
        ],
        answer: "Reparation might mean unpaid work or compensation. Retribution is the punishment the offender deserves for what they did.",
      },
      {
        question: "What is the most senior officer in most police forces in England and Wales called?",
        choices: [
          "Chief Inspector",
          "Chief Constable",
          "Superintendent",
          "Sergeant",
        ],
        accept: [
          "Chief Constable",
        ],
        answer: "Most forces are led by a Chief Constable; the Metropolitan Police is led by a Commissioner. A Chief Inspector is a much lower rank.",
      },
      {
        question: "Which body investigates serious complaints about the police in England and Wales?",
        choices: [
          "The CPS",
          "IPSO",
          "The Parole Board",
          "The IOPC",
        ],
        accept: [
          "The IOPC",
        ],
        answer: "The Independent Office for Police Conduct investigates serious complaints. The CPS decides on prosecutions, and IPSO handles complaints about the press.",
      },
      {
        question: "What does a victim personal statement let a victim tell the court?",
        choices: [
          "How it affected them",
          "What sentence to give",
          "Who the offender is",
          "Why it happened",
        ],
        accept: [
          "How it affected them",
        ],
        answer: "It shows the court the crime's impact before sentencing. The victim cannot choose the sentence; that is for the judge or magistrates.",
      },
      {
        question: "What sentence must a court give an adult convicted of murder?",
        choices: [
          "Ten years in prison",
          "A suspended sentence",
          "Life imprisonment",
          "A community order",
        ],
        accept: [
          "Life imprisonment",
        ],
        answer: "Murder carries a mandatory life sentence. The judge sets a minimum term before parole can be considered, and any release is on licence for life.",
      },
    ],
    misconceptions: [
      {
        wrong: "Poverty causes crime.",
        right:
          "Poverty is strongly associated with offending, but the overwhelming majority of people in poverty never offend. Association is not cause.",
      },
      {
        wrong: "Police can stop and search anyone they like.",
        right:
          "They need reasonable grounds for suspicion, and must give their name, station and the grounds for the search.",
      },
      {
        wrong: "A suspended sentence means no punishment.",
        right:
          "It is a real prison sentence held in reserve. Reoffending or breaching conditions activates it.",
      },
      {
        wrong: "Restorative justice is an easy option for offenders.",
        right:
          "Meeting the person you harmed and hearing the effect is difficult, and evidence suggests it can reduce reoffending.",
      },
      {
        wrong: "Rising recorded crime always means more crime is happening.",
        right:
          "It can reflect better recording or more people reporting. That is why survey data is used alongside police figures.",
      },
    ],
  },

  "citizenship/citizenship-exam-practice": {
    summary:
      "Citizenship is not marked on how strongly you feel. It is marked on whether you use the right terms, apply them to a situation, and argue both sides before reaching a judgement. This topic covers command words, how marks are actually awarded, how to handle sources, and mixed practice pulling every earlier topic together.",
    keyFacts: [
      {
        heading: "Command words",
        points: [
          "STATE, GIVE or NAME wants a short fact with no explanation — do not waste time expanding it.",
          "DESCRIBE wants what something is or how it works, with detail but no argument.",
          "EXPLAIN wants reasons: use 'because', 'which means', 'so that' to link cause to effect.",
          "ANALYSE wants you to break something down and show how the parts connect.",
          "EVALUATE, DISCUSS, JUSTIFY or 'to what extent' all want BOTH SIDES plus a supported conclusion.",
          "The command word tells you the structure of the answer before you have read the topic.",
        ],
      },
      {
        heading: "How marks are awarded",
        points: [
          "Roughly one mark per developed point on short questions — so a 4-mark question needs four things, not one long paragraph.",
          "Long-answer questions are marked by LEVELS, not by counting points.",
          "To reach the top level you almost always need: correct terminology, both sides, evidence or examples, and a conclusion that follows from your argument.",
          "A conclusion must actually decide something and give a reason. 'There are arguments on both sides' scores nothing.",
          "Naming specifics — an Act, an organisation, a process — lifts an answer above vague generalisation.",
          "Answers that argue only one side cannot reach the top band, however well written.",
        ],
      },
      {
        heading: "Working with sources",
        points: [
          "Source questions require you to USE the source — quote or refer to it directly, not just mention that it exists.",
          "Check who produced the source, when, and why: a campaign group and a government department have different purposes.",
          "Distinguish FACT from OPINION within a source; both can appear in the same sentence.",
          "Look for what the source leaves out as well as what it says.",
          "If asked to compare two sources, identify a point of agreement and a point of difference.",
          "Combine the source with your own knowledge — most mark schemes require both.",
        ],
      },
      {
        heading: "Common ways students lose marks",
        points: [
          "Writing an opinion piece instead of a balanced argument.",
          "Confusing Parliament with government, or the Council of Europe with the European Union.",
          "Naming a right without naming where it comes from.",
          "Ignoring the number of marks and writing three sentences for one mark, or one for six.",
          "Quoting figures that change — tax rates, party leaders, exact debt totals — and getting them wrong.",
          "Running out of time on the long questions because the short ones were over-answered.",
        ],
      },
    ],
    flashcards: [
      { term: "Command word", definition: "The instruction word in a question that tells you what kind of answer is required." },
      { term: "Evaluate", definition: "A command word requiring both sides of an argument and a supported conclusion." },
      { term: "Analyse", definition: "A command word requiring you to break something down and show how its parts connect." },
      { term: "Justify", definition: "A command word requiring you to give reasons in support of a view, having considered alternatives." },
      { term: "Levels marking", definition: "Marking that places a whole answer in a band by quality, rather than counting separate points." },
      { term: "Supported conclusion", definition: "A judgement that decides something and gives a reason drawn from the argument above it." },
      { term: "Fact", definition: "A statement that can be checked against evidence." },
      { term: "Opinion", definition: "A statement expressing a belief or judgement that cannot be verified in the same way." },
      { term: "Source provenance", definition: "Who produced a source, when, and for what purpose — all of which affect how far it can be trusted." },
      { term: "Own knowledge", definition: "Material you bring to a source question from the course, which most mark schemes require alongside the source." },
      { term: "Balanced argument", definition: "An answer presenting the strongest version of both sides before reaching a judgement." },
      { term: "Terminology", definition: "The correct subject vocabulary, which distinguishes a top-band answer from a vague one." },
    ],
    examTips: [
      {
        tip: "Read the command word first, twice",
        detail:
          "It fixes the structure. 'Explain' and 'evaluate' on the same topic need completely different answers.",
      },
      {
        tip: "Match length to marks",
        detail:
          "Roughly a point per mark on short questions. Writing a paragraph for one mark costs you time on the six-markers.",
      },
      {
        tip: "Steelman the side you disagree with",
        detail:
          "Present the opposing argument at its strongest, then answer it. A weak version of the other side reads as bias and loses marks.",
      },
      {
        tip: "Name things",
        detail:
          "The Human Rights Act 1998, the Consumer Rights Act 2015, Ofcom, a select committee. Specifics lift the level.",
      },
      {
        tip: "Conclusions must decide",
        detail:
          "Say which argument is stronger and why. Restating that both sides exist is the most common way to lose the final marks.",
      },
      {
        tip: "Plan long answers in thirty seconds",
        detail:
          "Three bullets — for, against, conclusion — before you start. It costs almost nothing and stops you drifting.",
      },
    ],
    practice: [
      {
        question: "Which command word requires both sides of an argument and a conclusion?",
        accept: ["evaluate", "discuss", "justify", "to what extent", "assess"],
        answer:
          "Evaluate, discuss, assess, justify and 'to what extent' all require both sides plus a supported conclusion. One-sided answers cannot reach the top band.",
      },
      {
        question: "Which command word asks for reasons, using links such as 'because' and 'which means'?",
        accept: ["explain", "explain why"],
        answer:
          "Explain. It wants causal links, not just description — every point should answer 'and why does that matter?'",
      },
      {
        question: "Roughly how many developed points should a 4-mark question have? Give the number only.",
        accept: ["4", "four"],
        answer:
          "4 — roughly one per mark on short questions. Writing one long point for four marks throws away three of them.",
      },
      {
        question: "What is marking that places a whole answer in a band by quality, rather than counting points, called?",
        accept: ["levels marking", "levels", "level marking", "levels of response"],
        answer:
          "Levels marking. It is why structure and balance matter on long answers more than the sheer number of facts.",
      },
      {
        question: "What must a conclusion do, beyond stating that both sides exist?",
        accept: ["decide", "give a judgement", "judgement", "reach a decision", "say which is stronger", "give a reason", "justify"],
        answer:
          "It must decide which argument is stronger and say why, drawing on what you argued above rather than introducing something new.",
      },
      {
        question: "In a source question, must you also use your own knowledge? Answer yes or no.",
        accept: ["yes", "y"],
        answer:
          "Yes. Most mark schemes require both the source and your own knowledge, so an answer using only one caps below the top band.",
      },
      {
        question: "What term covers who produced a source, when, and for what purpose?",
        accept: ["provenance", "source provenance", "origin"],
        answer:
          "Provenance. A campaign group and a government department may report the same event with very different emphases.",
      },
      {
        question: "What is a statement that can be checked against evidence called?",
        accept: ["fact", "a fact"],
        answer:
          "A fact, as opposed to an opinion. Sources often mix both in a single sentence, which is exactly what source questions test.",
      },
      {
        question: "Which body should you name as the broadcasting regulator in a media answer?",
        accept: ["ofcom"],
        answer:
          "Ofcom. Naming the specific regulator instead of writing 'there are rules' is the difference between a vague answer and a credited one.",
      },
      {
        question: "Which Act should you name when writing about rights being enforceable in UK courts?",
        accept: ["human rights act", "human rights act 1998", "the human rights act"],
        answer:
          "The Human Rights Act 1998. Naming the source of a right, not just the right itself, is what lifts the answer.",
      },
      {
        question: "Which Act should you name when writing about faulty goods?",
        accept: ["consumer rights act", "consumer rights act 2015", "the consumer rights act"],
        answer:
          "The Consumer Rights Act 2015 — goods must be of satisfactory quality, fit for purpose and as described.",
      },
      {
        question: "Is it a good idea to quote exact current tax rates in an exam answer? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No. Rates change at every Budget. Describe the structure — bands, progressive rates, direct and indirect — which stays true.",
      },
      {
        question: "What should you do before starting a long-answer question?",
        accept: ["plan", "plan it", "make a plan", "bullet points", "outline", "read the command word"],
        answer:
          "Plan it in about thirty seconds: for, against, conclusion. It costs almost no time and stops the answer drifting into one side.",
      },
      {
        question: "Name one common confusion that loses marks in Citizenship exams.",
        accept: ["parliament and government", "council of europe and eu", "echr and eu", "fact and opinion", "deficit and debt", "criminal and civil", "misinformation and disinformation", "gross and net", "collective and individual responsibility"],
        answer:
          "Parliament with government, the Council of Europe with the EU, deficit with debt, criminal with civil, and gross with net pay are the classic five.",
      },
      {
        question: "A question says: 'Explain two ways Parliament holds the government to account. (4 marks)'. Write an answer.",
        answer:
          "One way is through select committees. These are cross-party groups of MPs that investigate the work of a particular department, can summon ministers and officials to give evidence, and publish reports which the government must formally respond to — which means failures are put on the public record rather than dealt with privately. A second way is through Prime Minister's Questions and written questions, where the Prime Minister and ministers must answer MPs directly, so a minister who cannot defend a decision has to do so in public and on the record. Mark this one yourself: two named mechanisms, each with a developed explanation of HOW it creates accountability, gives you the four marks — naming them without explaining only gets you two.",
      },
      {
        question: "A question says: 'Evaluate the view that young people should be given the vote at 16. (12 marks)'. Write a full answer.",
        answer:
          "In favour: 16-year-olds can work and pay income tax and National Insurance, and the principle of no taxation without representation suggests those who contribute should have a say. They are directly affected by decisions on education, training and youth services, yet have no vote on them. Scotland and Wales already allow 16- and 17-year-olds to vote in devolved and local elections, so the practical objections have been tested rather than merely assumed. Voting earlier, while still in full-time education, may also build the habit at a point when schools can support it — and turnout is lowest among the youngest voters who currently start at 18. Against: many other legal thresholds — including some restrictions on work, and the age of majority — sit at 18, and moving the vote alone creates inconsistency. Critics argue that political judgement benefits from experience of paying rent, holding a job or using public services independently, which most 16-year-olds have not yet had. There is also a concern about influence from parents or teachers on students still in compulsory education. Conclusion: the strongest argument for is the tax and representation point combined with the evidence from Scotland and Wales, where extending the franchise did not produce the problems predicted. The strongest argument against is consistency across legal ages, which is a real objection but is an argument for aligning the thresholds rather than for keeping the vote at 18. On balance the case for votes at 16 is stronger, though it would be more coherent as part of a wider review of where the line between childhood and adulthood is drawn. Mark this one yourself: check that you gave at least three developed points on each side, used correct terminology, drew on real evidence such as Scotland and Wales, and finished with a conclusion that decided and gave a reason.",
      },
      {
        question: "A question begins with 'Evaluate'. What does the answer need?",
        choices: [
          "Both sides of the argument and a supported conclusion",
          "A list of facts with no argument",
          "Your personal opinion only",
          "A definition of every key term",
        ],
        accept: [
          "Both sides of the argument and a supported conclusion",
        ],
        answer: "Evaluate, discuss, assess and 'to what extent' all need both sides plus a judgement. One-sided answers cannot reach the top band.",
      },
      {
        question: "Roughly how much should you write for a 4-mark 'explain two ways' question?",
        choices: [
          "Two developed points, each explained",
          "One long paragraph on a single point",
          "Four separate one-word answers",
          "A full essay with a conclusion",
        ],
        accept: [
          "Two developed points, each explained",
        ],
        answer: "Two ways, each developed, gives you the four marks. Naming them without explaining how they work only earns half.",
      },
      {
        question: "In a source question, what does a top-band answer use?",
        choices: [
          "The source AND your own knowledge",
          "The source only",
          "Your own knowledge only",
          "Neither, as long as the argument is strong",
        ],
        accept: [
          "The source AND your own knowledge",
        ],
        answer: "Most mark schemes require both, so an answer that uses only one of them is capped however well written it is.",
      },
      {
        question: "Which conclusion would score highest?",
        choices: [
          "The case for is stronger, because the evidence from Scotland and Wales answers the main objection",
          "There are good arguments on both sides",
          "It depends on your point of view",
          "In conclusion, I have discussed both sides of this issue",
        ],
        accept: [
          "The case for is stronger, because the evidence from Scotland and Wales answers the main objection",
        ],
        answer: "A conclusion has to DECIDE and give a reason. Restating that both sides exist is the most common way to lose the final marks.",
      },
      {
        question: "Why should you avoid quoting exact tax rates in an exam answer?",
        choices: [
          "They change at every Budget, so a memorised figure may be out of date",
          "Numbers are never credited in Citizenship",
          "Examiners are not allowed to accept figures",
          "Tax is not part of the Citizenship course",
        ],
        accept: [
          "They change at every Budget, so a memorised figure may be out of date",
        ],
        answer: "Describe the structure instead — direct and indirect, progressive bands. That stays true regardless of which year you sit the exam.",
      },
      {
        question: "Which command word asks you to say exactly what a term means?",
        choices: [
          "Evaluate",
          "Define",
          "Justify",
          "Analyse",
        ],
        accept: [
          "Define",
        ],
        answer: "Define means give the precise meaning of a term. Evaluate needs both sides and a judgement, which takes far longer.",
      },
      {
        question: "Which of these statements is an opinion rather than a fact?",
        choices: [
          "The UK has a monarch",
          "MPs are elected",
          "PR would be fairer",
          "Juries have 12 people",
        ],
        accept: [
          "PR would be fairer",
        ],
        answer: "'Fairer' is a judgement people disagree about, so it is an opinion. The others can be checked against evidence, so they are facts.",
      },
      {
        question: "What does the command word 'analyse' ask you to do?",
        choices: [
          "Just list facts",
          "Give only your opinion",
          "Break down and explain",
          "Copy out the source",
        ],
        accept: [
          "Break down and explain",
        ],
        answer: "Analyse means break an issue into parts and explain how they link or cause each other. Listing facts with no explanation scores low.",
      },
      {
        question: "Which command word asks you to back a decision or view with reasons and evidence?",
        choices: [
          "Describe",
          "Identify",
          "Outline",
          "Justify",
        ],
        accept: [
          "Justify",
        ],
        answer: "Justify means support a view or choice with reasons and evidence. Describe and outline only ask what something is like, with no argument.",
      },
      {
        question: "Why should you check who produced a source and why?",
        choices: [
          "To judge reliability",
          "To date the events",
          "To find its argument",
          "To find more evidence",
        ],
        accept: [
          "To judge reliability",
        ],
        answer: "Provenance (who, when and why) shows how far a source can be trusted. A campaign group's leaflet, for example, may be one-sided.",
      },
      {
        question: "Which command word asks you simply to pick out a point, with no explanation?",
        choices: [
          "Evaluate",
          "Discuss",
          "Identify",
          "Assess",
        ],
        accept: [
          "Identify",
        ],
        answer: "Identify needs only a short answer naming the point. Evaluate, discuss and assess all need both sides and a judgement.",
      },
      {
        question: "Writing 'the government made a law' confuses the executive with which branch?",
        choices: [
          "The judiciary",
          "The legislature",
          "The monarchy",
          "The civil service",
        ],
        accept: [
          "The legislature",
        ],
        answer: "The government proposes bills, but Parliament, the legislature, makes the law. Mixing up the two is a common way to lose marks.",
      },
      {
        question: "Which command word asks you to give the features of something, without saying why?",
        choices: [
          "Explain",
          "Describe",
          "Evaluate",
          "Justify",
        ],
        accept: [
          "Describe",
        ],
        answer: "Describe means saying what something is like. Explain goes further, giving reasons why, using links such as 'because'.",
      },
      {
        question: "Which command word asks for both similarities and differences?",
        choices: [
          "Contrast",
          "Describe",
          "Identify",
          "Compare",
        ],
        accept: [
          "Compare",
        ],
        answer: "Compare covers similarities and differences, such as between two voting systems. Contrast focuses only on the differences.",
      },
      {
        question: "In a 'discuss' answer, what is a point that challenges the view in the question called?",
        choices: [
          "A conclusion",
          "A counter-argument",
          "A definition",
          "A summary",
        ],
        accept: [
          "A counter-argument",
        ],
        answer: "A counter-argument shows the other side, which a balanced answer needs. The conclusion comes at the end and weighs both sides up.",
      },
      {
        question: "What do examiners credit when you use words like 'devolution' accurately?",
        choices: [
          "Source provenance",
          "Supported conclusion",
          "Balanced argument",
          "Specialist terminology",
        ],
        accept: [
          "Specialist terminology",
        ],
        answer: "Accurate specialist terms show precise knowledge. Provenance is about who made a source, when and why, which matters only in source questions.",
      },
      {
        question: "What is an answer that considers points for and against before judging called?",
        choices: [
          "A balanced argument",
          "A supported claim",
          "A source analysis",
          "A developed point",
        ],
        accept: [
          "A balanced argument",
        ],
        answer: "A balanced argument considers both sides fairly. It should then end with a supported conclusion: a clear judgement backed by reasons.",
      },
    ],
    misconceptions: [
      {
        wrong: "A longer answer always scores more marks.",
        right:
          "Long answers are marked by levels, not length. A short balanced answer with a conclusion beats a long one-sided one.",
      },
      {
        wrong: "'Evaluate' means say what you think.",
        right:
          "It means present both sides fairly, then reach a judgement supported by the argument you have just made.",
      },
      {
        wrong: "In a source question you only need to use the source.",
        right:
          "Most mark schemes require the source AND your own knowledge. Using only one caps the mark.",
      },
      {
        wrong: "A conclusion should summarise both sides.",
        right:
          "It should decide which side is stronger and say why. Restating both sides without judging scores nothing extra.",
      },
      {
        wrong: "Strong feelings about an issue will impress the examiner.",
        right:
          "Marks come from terminology, application, balance and judgement. Conviction without the other side reads as an unfinished argument.",
      },
    ],
  },
};
