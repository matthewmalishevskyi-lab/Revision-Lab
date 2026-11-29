# Project Notes — Revision Lab (GCSE revision website)

## A whole-site bug check: 31 bugs fixed (found 2026-11-12, landed 2026-11-29)

Matthew: *"Check for any possible bugs please."* The fixes were first made on 12 November and then **lost**. The cloud workspace was reset before the laptop link came back, so they never reached GitHub. They were re-applied on 29 November from the saved list (`claude/bug-check-2026-11-12.md`) and pushed in two commits. ⚠️ **Lesson:** get work onto the laptop before starting anything else.

**Method.**
- A production build.
- A crawl of all 697 routes at 320px, checking each for a 500, a console error, a hydration warning or sideways scroll.
- The same crawl logged in.
- Three read-only audits: marking and practice, accounts and server actions, and the game.

Every lead was reproduced by running the real code before anything changed. Every fix has a named check, and each check was confirmed to fail on the old file.

### ⚠️ Marking: wrong answers marked right, right answers marked wrong
- **Every comma was deleted**, so a coordinate collapsed into one number: `-14` matched (-1, 4) and `37` matched (3, 7). 36 questions were affected.
  - A comma is now removed only as a thousands separator.
  - Between two numbers, a comma or a space separates them.
- **The word-hyphen rule ate algebra**: `b-a` became `ba`. A hyphen between two single letters now stays; "x-ray" and "run-length" still fold.
- **An iPhone's curly apostrophe** (’) was marked wrong. 61 questions were affected, 34 of them in French.
- **`v-u/a` and `y-7/3` were wrong accept entries.** A new rule fails any accept list holding both `(a±b)/c` and its unbracketed form.

### Practice, today's set, Revisit, the tests
- **Show answer → type it → Check** was recorded as a correct first attempt. Revealing now spends the attempt.
- **Today's set rebuilt itself on every load from live scores**, so "set done" never stuck. It now reads scores from before today (`{ beforeDay }`).
- **The daily set and Revisit showed choices unshuffled.** The right answer was option A 56% of the time; it is 28% now.
- **Revisit brought back open-ended misses auto-marked**, and it ignored the exam board. Both are fixed.
- **The /today score** counted self-marked questions in its denominator. There were also two `id="answer"` elements on the page (now `useId`).
- **Timed tests can be at most a quarter self-marked.** A PE test could previously be scored out of 2.
- **Flashcard faces are now `aria-hidden`** when turned away.
- **Headings now break inside a long word** instead of overflowing at 320px.
- **The game no longer turns "roughly / about / give an example" numbers into buttons.**

### Accounts and security
- ⚠️ **Parallel guesses beat the rate limits**: 40 at once got 40 answers against a limit of 6.
  - The target's attempt (email, clan, dev code) is now counted FIRST (`reserve()`), and a success clears it.
  - A request is refused if the counter jumped more than two past what it read.
  - IP counters stay record-after-failure, so a classroom is never locked out.
  - The in-memory bump is now synchronous.
- **A reset link could be used three times at once.** The PATCH is now conditional (`used_at=is.null`).
- **The reset token is now made after the reply**, which closes a timing leak.
- **Scheduling a deletion now bumps the session version**, which signs out every device.
- **The clan-join limit is keyed on the canonical uuid** (`clanKey`).
- **Type guards were added** on three actions that threw a 500.
- **`unstable_rethrow`** is now in `getCurrentUser`.
- ⚠️ **`PRIVACY_PURGE_FIX.sql` (Matthew to run once).** The nightly erase used to leave flashcards, clan memberships, reset tokens and quiz names behind. The new script hands clans on first, then deletes. It was tested on Postgres 16.

### The game
- **Long questions now shrink, then take a fourth line.** 596 used to be cut.
- **Answer labels now shrink, then wrap, then take an ellipsis**, so they are never identical. 26 used to be.
- **Unasked owed questions go back on the list** when a clip fills early.
- **R charges the gun that is short.**
- **Saves pauses every quiz on a phone.**
- **A stomp can no longer repeat a question.**
- **The grenade cost text is now read from `NADE_QUIZ_QS`.**
- **A held Enter no longer skips the grade screen.**

### Not fixed, noted for Matthew
- Admin access is keyed on an unverified email. Move it to an `ADMIN_USER_ID` setting.
- Live quiz room codes can be enumerated from the play page.
- Live quiz players are told right or wrong before the reveal.
- XP has no rate limit.
- Registration says whether an email exists. This is a deliberate trade-off.

## Explain further, stage 2: "Why it works" for all of biology (2026-11-11)

Matthew: *"how about you do explain further stage 2?"* The panel already
opened on definitions, a mistake and a worked example. It could never say
WHY a fact is true, which is what 92% of the bullets leave out. Now every
one of biology's **85 key-fact blocks** opens on a written paragraph first
(about 11,600 words, 80–150 each), above the material that was already there.
Biology only, so Matthew can judge the voice before fourteen more subjects.

`lib/content/why.ts` is data only, keyed `"subject/topic"` → exact heading →
text (one paragraph, or two split by a blank line). `explainFurther()` takes
it as a second argument; the topic page passes this topic's entry. Still a
`<details>`, still no JavaScript.

**How they were written.** Four writers against a brief (explain, never
restate; AQA 8461; plain prose for a student who missed the lesson), a
validator (length, a causal connective, no markdown, no bullet copied word
for word), then two blind examiner passes. Seven paragraphs fixed: stem
cells, a missing (Higher tier) label on greenhouse economics and on glucagon,
electron-wave physics taken out of the microscope, the effector and gland
definitions, and fertiliser "supplies nitrates".

### ⚠️ The examiners found the site's own bullets wrong, twice on tier

- **Rate of blood flow** was marked Higher only and told Foundation students
  they could skip it. AQA 8461 4.2.2.2 has no HT marker. Flag removed (8
  items), wording fixed.
- **Speciation** was marked Higher only. AQA 4.6.3.2 is *biology only*
  (Separate, not Combined), not Higher. Flags removed (7), now says so.

Both checked against the specification PDF. Telling a student to skip
examinable content is the worst mistake a revision site can make. Also fixed:
adult stem cells "many types, but not as many as embryonic"; stem-cell cures
(leukaemia now, diabetes and paralysis "may one day"); amylase → maltose;
viruses "are not cells"; respiration "in living cells"; oxygen debt, lactic
acid to the liver, greenhouse economics and glucagon labelled (Higher tier);
effector includes glands; the Human Genome Project 2003; pollen and egg cells
in plants; Combined has seven required practicals and Separate adds three.

Left for Matthew, not changed: TSH wording, archaea as "primitive bacteria"
(AQA's own words), biodiversity "protects against disease", Benedict's
"reducing sugars", food-chain energy against biomass wording.

**The checks** (check-content): every WHY topic and heading must exist; every
biology block must have one (`WHY_COMPLETE`, add a subject when it is done);
80–150 words; a causal word; no markdown; at most two paragraphs; no bullet
over 40 characters copied in; and a named case that `explainFurther` passes the
text through. **Five sabotages, five caught**: a renamed heading, a deleted
entry, a 29-word entry, a copied bullet, and the wiring removed.

**Verified.** `npm run check` fully green — **336,974** content checks and
every other suite as before (connections 2,892, one more from the bullet
edits). In a browser, **23 checks** at 1280 and 320px and with JavaScript off:
Why it works on every block, first in the panel, closed by default, 44px, no
sideways scroll, no console errors.

## The 38 questions asked in two topics, reworded, and a rule so it can't come back (2026-11-10, later)

Matthew: *"Yes please tidy them up"*. These are the duplicates found while fixing today's practice. 58 stems were reworded across 14 content files:

- **The 53 exact copies.** In each group one copy keeps its wording. The usual choice is the topic where the question most naturally lives, for example Versailles stays in *The rise of the Nazis*.
- **Two copies that differed only by a full stop or capitals**: "How many cells does MITOSIS produce…" and "Expand and simplify (x + 2)(x + 5)."
- **A few clean-ups along the way**: some questions whose other copy also needed rewording got a fresh stem too, such as the casual "How are you?" in Spanish and French.

The rewording is honest rather than cosmetic. Most copies now ask from their own topic's angle. For example, the shahadah in *Muslim practices* is now "which of the Five Pillars is the declaration of faith". Accept lists and answers are unchanged, except for three noted below.

⚠️ **Three of the thirteen Spanish "Which of these is the odd one out?" questions were genuinely ambiguous, not just duplicated:**

- *el currículum / el puesto / **solicitar** / bien pagado*: solicitar is the only verb, so it is as "odd" as the keyed answer;
- *el aprendizaje / la formación profesional / **aprender un oficio** / matricularse*: two verb phrases;
- *sabroso / soso / el marisco / **tener hambre***: also odd.

These three are now plain meaning questions ("Which of these means 'to enrol'?", "…'well paid'?", "Which… names a type of food?"), with whys rewritten to match. The other ten now name their category ("Which of these names a relative rather than a personality trait?").

**The new rule in check-content.** No practice question may appear in two topics. The comparison uses `normalise()`, so a full stop is not enough to tell two apart. The old rule only looked inside one topic, which is how 38 got through. To confirm the rule bites, putting the old spanish.ts back makes it fire 12 times.

**What rewording costs.**
- An answer saved on a device is keyed by its question's text, so a typed answer to one of these 58 comes back blank.
- A miss waiting in "Revisit your mistakes" on one of them is skipped. `dueQuestions` already looks every stored question up fresh and drops any that have been reworded, rather than showing a stale form.

Both costs are small and both fail safe.

**Verified.** `npm run check` is fully green: **335,990** content checks, with the new rule included. Every other suite is unchanged.

## 1,000 more again, every subject but maths, and a daily-set repeat fixed (2026-11-10)

Matthew: *"1000 more of the questions across all the subjects we have… we really lack questions for revision practice, also… for the alien game. Because… unless we put in maths the questions were largely repeating."*

These are multiple-choice questions again, because one question does both jobs: it shows up in a topic's practice sets and in the game's pool. Maths already has 54 a topic, so it got none. Everything else was levelled up:

    +5 a topic   Computer Science 275 → 400 · History 209 → 304 · Geography 187 → 272
                 Business 260 → 390 · Citizenship 144 → 204 · RE 199 → 289
                 PE 292 → 427 · English 297 → 375
    +3 a topic   Spanish 308 → 362 · French 292 → 346 · German 217 → 253
    +1 a topic   Biology 620 · Chemistry 578 · Physics 578

**How they were written.** Eighteen writers worked from `BRIEF4.md`. That is batch 3's brief plus a section of what the last reviewers failed questions for:
- joke distractors;
- a stem word echoed in the right button;
- three buttons starting "To…" and one not;
- common-sense "which is good?" items;
- pseudocode AND/OR presented as Python;
- statistics with no year.

The writers were also told to avoid asking the same FACT as an existing question, not just the same words.

**Blind check.** Fourteen solvers re-solved every question blind. All keys were right. The one disagreement was the solver's own typing slip, which it owned. The id bug from batch 3 was fixed first: ids now include the subject.

**The why-check found real errors:**
- AQA Geography Paper 3 has six SPaG marks, not three;
- "il faut is always followed by an infinitive";
- "every translator produces machine code" (an interpreter doesn't);
- "the plotters were hanged, drawn and quartered" (Catesby and Percy died at Holbeche House);
- the 1912 setting of An Inspector Calls called "Edwardian";
- short-term memory "a few seconds" (GCSE teaches about 30).

About 50 more fixes were made:
- **Giveaways:** for example "aimed to blow up the king" pointing at Gunpowder Plot.
- **Ambiguities:** Slump and Recovery after a recession; "each section" of an RS paper.
- **A date-sensitive question replaced:** statutory redundancy service is being reformed.
- **Two A-level items swapped out:** Aquinas's precepts and Bentham's calculus.
- **Two duplicates replaced:** Genesis day six asked twice, and Tradition asked twice.
- **One Higher flag added:** lactic acid to the liver / oxygen debt.

The rewrites were re-solved blind: 32 of 32.

### ⚠️ Found on the way: today's practice could ask the same question twice

`check-recommendation` failed after insertion: "student 123 was given the same question twice in one day". The new content didn't cause this. **Thirty-eight stems already appear word for word in two or more topics**, for example:
- "Which of these is the odd one out?" in thirteen Spanish topics;
- "In which year was the Treaty of Versailles signed?" in two History topics.

`buildDailySet` drew per topic and never compared across topics. The added questions only moved which ones got drawn. It now skips anything already dealt that day. The game was already safe: `buildGameQuestions` de-duplicates by normalised text.

The duplicates themselves were not touched. Rewording 38 established stems is a separate job.

**Verified:**
- `npm run check` fully green: **323,495** content and **57,813** game-question checks, with the recommendation suite back at 9,892.
- New floors for all fifteen subjects. A floor raised by one fails.
- All 285 topics keep the calculator state they had before.

## 1,000 more quick game questions, across every subject (2026-11-08)

Matthew: *"make 1000 more across all the subjects we have"*. The brief is the same as the earlier batches. Most of the 1,000 went to the seven subjects that still had only five multiple-choice questions a topic, the minimum the checker allows. The other subjects got a top-up.

    Computer Science   125 → 275  (+150, 6 a topic)
    History             95 → 209  (+114, 6)
    Geography           85 → 187  (+102, 6)
    Business           130 → 260  (+130, 5)
    Citizenship         60 → 144  (+84, 7)
    RE                  91 → 199  (+108, 6)
    PE                 157 → 292  (+135, 5)
    Maths +38 (1,027) · English +33 (297) · each science +1 a topic
    (600 / 559 / 559) · each language +1 a topic (308 / 292 / 217)

Seventeen writers worked from a brief that adds rules for these subjects:
- stay inside the topic as the site teaches it;
- **nothing that dates**: no office-holders, prices, rates or "latest" figures;
- religious beliefs are written as "Christians believe…", never stated as fact;
- Citizenship is strictly neutral;
- historians' debates are not presented as one right answer;
- English quotes only from public-domain texts.

The validator gained three rules:
- `higherOnly` is allowed only in maths and the sciences;
- no `^` in maths;
- no written sum in any topic that does not already have a calculator. This is checked with the real `topicNeedsCalculator`, before and after. All 285 topics keep exactly the calculator state they had.

**All 1,000 were blind re-solved. Every key was right.** The 35 apparent disagreements in the science-and-language packet came from my own harness, not from the questions. ⚠️ The packet ids left out the subject, so Spanish, French and German questions on the same topic shared an id and overwrote each other's key. The solver spotted this itself. Those 48 were rebuilt with subject-qualified ids and solved again (48/48). The rewrites were then re-solved too (34/34).

The why-check phase found real errors:
- Shabbat "ends at sunset" (it ends at nightfall);
- Yom Kippur "ten days after" Rosh Hashanah (it is on the tenth day);
- Roanoke's two colonies run together as one;
- "anyone" can start a Parliament e-petition;
- "all EU citizens can't vote" (Malta and Cyprus are Commonwealth);
- "transverse is not an axis";
- German *also* glossed as *außerdem*.

About 60 items were changed in all:
- Most were giveaways: joke distractors, or a stem word echoed in the button.
- Two pairs of questions were near-duplicates (deforestation twice, "What is the Sunnah?" twice).
- Four science items gained the Higher flag: momentum ×2, tesla/F = BIl, and condensation polymers.

**Verified.** `npm run check` is fully green: **294,472** content checks and **50,813** game-question checks. Every subject now has a floor in check-game-questions.mjs, and a floor raised by one fails.

Worth Matthew's eye: the PE writer noticed that the site's existing explanation of *direct aggression* says it "breaks the rules". AQA defines it as physical contact, and its example is a legal punch in boxing. That text was not touched.

## 1,000 more quick game questions: the three languages and the sciences (2026-11-03)

Matthew, from school: *"design 500 more questions that fit my requirements
across all the languages and 500 across all the sciences"*. Same brief as the
earlier game batches: a solid student answers it in their head inside the
10-second reload; the stem is at most 95 characters; there are four buttons of
at most 22 characters; and there is a one-line "why".

    Spanish    110 → 290   (+180, 10 a topic)
    French      94 → 274   (+180, 10 a topic)
    German      65 → 205   (+140, 11–12 a topic)
    Biology    410 → 580   (+170)
    Chemistry  375 → 540   (+165)
    Physics    375 → 540   (+165)

The languages were the real gap. With 5–7 multiple-choice questions a topic, a
language run in the game was mostly numbers turned into buttons, or repeats.

Twelve parallel writers worked against a written brief. Each had to pass a
validator built from the site's own functions, not copies of them:
`normalise()`, `foldAccents()`, `isOpenEnded()`, `whyFor()` and `CALCULATION`
from calculator-topics.ts. The validator enforces:

- the why must survive the panel untrimmed;
- a language topic must never gain a calculator, so no "5 × 2" anywhere;
- no `higherOnly` outside the sciences;
- no two buttons that differ only by an accent (tu and tú on screen at once is
  a trap in ten seconds);
- no stem that duplicates any existing question on the site.

**All 1,000 were blind re-solved by eleven fresh solvers: 1,000 of 1,000
agreed.** Solvers saw only the stem and the shuffled choices. A second phase
then showed them the key and the why to check.

⚠️ **That second phase is new, and it caught real errors in the whys**:

- "a few atoms thick" gold foil (it was about a thousand);
- "cell sap" for phloem sap;
- Pluto being "too small" (it has not cleared its orbit);
- "German family nouns rarely add -s" (die Omas, die Opas).

About 30 items changed in total:

- Most were form giveaways. In four biology questions the right answer was the
  only button not starting with "To…".
- Six "which of these is good/bad" biology items could be answered by common
  sense. Their distractors were rebuilt or the item was replaced.
- The rewrites were re-solved blind too: 20 of 20, then 2 of 2.
- Cross-language twins were reworded, because the same English stem in two
  languages is a site-wide duplicate.

Higher-tier flags are kept to a minimum: moles, Le Chatelier, momentum,
induced p.d. and transformers, resultant by Pythagoras, protein synthesis and
GM vectors. Triple-only content is not flagged, because it is not Higher.

**Verified.** `npm run check` fully green, with every other suite unchanged:

- **265,425** content checks;
- **43,801** game-question checks;
- new floors for all six subjects in check-game-questions.mjs (a floor raised
  by one fails, so the check bites);
- the calculator check confirms no language topic gained the button.

## The ending: a shuttle full of TNT, after the Director (2026-10-15)

Matthew: *"a cutscene where after the boss... we go into a spaceship. Then fill
it with TNT. And then we crash into this space station of aliens and we blow
it up together with ourselves."* He chose an **animated film** (not comic
panels), played **only after beating the boss** (not a "watch the ending"
button — he can't beat the Director yet, and said so), and the mascot
**saying goodbye over comms** rather than flying with you.

`game/ending.ts`, about a minute, skippable: the hangar with their station in
the window → you carry six crates of TNT into the shuttle (a cargo counter
ticks up) → doors open, engines light, out → outside the ship → the cockpit,
station growing in the window, distance counting down, their bolts coming at
the glass, "there's still time to eject" → **the goodbye, said right up to the
white** → the station breaks into pieces → "THE STATION IS GONE / You didn't
come home. Everyone else will." The mascot talks from the real comms screen
(the HTML portrait sits over the frame the film draws) with your chosen mascot
and outfit. Synthesised sounds like the rest of the game, no files.

Three decisions worth keeping:

- ⚠️ **The film is a pure function of its time.** `drawEnding(t)` remembers
  nothing and every "random" star, blast and shard is seeded — so skipping, a
  dropped frame or a test jumping to 41.5 s all show the same picture. A check
  draws the same moment twice and fails if the canvas calls differ.
- ⚠️ **The Enter that closes the results screen must not skip the film.** A
  held key repeats thirty times a second; skipping ignores repeats and the
  first 1.2 s, and the end screen's "watch it again" ignores the press that
  skipped. Click and tap skip too.
- **The 3D deck is not drawn while it plays**, the Saves menu pauses it, no
  save can be made during it, and the run clock does not count it.

Only reachable by beating him: the last deck's lift refuses while he lives
(both completeLevel and the debrief sit behind that check), and finishing that
deck is the only thing that starts the film. The end screen now says the
station is gone and offers the ending again.

**Verified.** `npm run check` fully green plus `check-ending.mjs` (959: every
line on screen long enough to read and within four comms lines, the goodbye
the last line before the white, all six crates in before take-off, distance
5000 → 0, every cued sound actually played, ~330 frames drawn into a recording
canvas with no throw and no NaN, determinism, the phone told to tap, the game
wiring). **16 sabotages, all caught.** In a browser, 23 checks on the real
game, desktop and a sideways phone: the lift refusing with him alive, Enter
and a tap starting the film, a key repeat and an early press not skipping, it
playing in real time, the Saves menu pausing it, no saving, the run clock
still, skipping by Enter, click and tap, replaying from the end screen, ending
by itself, no console errors — and frames looked at with the real mascot
portrait in place.

## Exam boards per subject: topics not on your board are hidden (2026-10-14)

Matthew, the update he had "been waiting for ages": *"when a person chooses
their exam board... all of the things that are not in their exam board are
gone"* — asked *"every first time a person goes to the subject while they are
logged in... otherwise they could just skip it and choose it later by a
button."* He chose: **on the account**, asked on **the subjects that differ**
(History, English, RE, Geography, CS, Business — Maths and the sciences ask too
and say they are the same everywhere), boards **AQA, Edexcel, OCR, Eduqas**.

**⚠️ Needs `EXAM_BOARDS_SETUP.sql` run once in Supabase.** Until then the
question never appears and every topic shows — nothing else is affected.

### ⚠️ THE HONEST SIZE OF IT: EIGHT TOPICS

Every board's current specification was read for those ten subjects before a
line was written (`examBoards.ts` cites them). Most GCSE content is fixed by the
DfE, so the boards share it. What is genuinely board-only:

    History   Conflict & tension 1918-39   not Edexcel
              Crime & punishment            not AQA
              Norman England                not Eduqas
    RE        Peace & conflict              not Eduqas
              Crime & punishment            not OCR
              RE exam practice              AQA only (teaches AQA's paper layout)
    CS        File handling                 not AQA
              Databases                     AQA and OCR only

English, Geography, Business, Maths and the sciences hide **nothing** — their
boards differ in set texts, case studies and paper structure, not in which of
these topics exist. Saying so beats hiding things by guesswork.

### The rule behind every entry

Hiding a topic that IS on a student's paper costs marks and they never find
out; showing an extra one costs ten minutes. So: hide only what was checked; a
board covers a topic if ANY of its specs does (Edexcel RS A *or* B…); unsure
means shown; Year 9 (KS3) is never hidden; an unknown topic is shown (the
lookup fails open, so a new topic can't vanish by being forgotten). A failing
store returns null → nothing hidden, no question asked.

And hidden is not unreachable: the subject page lists the hidden topics,
closed, at its foot with the reason, and a hidden topic's own page opens with
an amber "Not on AQA's specification" note. The one mistake this must never
make is a silent one.

### Where a hidden topic leaves

The subject page (a strand renumbers: AQA's Programming is 1-11), "More in" on
topic pages, the subject test and past paper pools, today's practice, the
revision queue, the game's picker and top-up, and "topics covered" on the
dashboard, progress, stats and badges (`getProgress({ hidden })` — not the clan
page, which calls it per member and shows no coverage).

`lib/examBoards.ts` pure data and helpers · `lib/exam-board-store.ts` Supabase,
or `data/exam-boards.json` with no Supabase (so it works on a laptop) ·
`lib/exam-board-actions.ts` user from the session, subject and board checked ·
`components/BoardChooser.tsx` a plain form + `<details>`, works with JavaScript
off. **Not a modal** — a student who doesn't know their board can still revise.
The old one-board-per-device picker (localStorage) is gone; `/exam-board` now
lists all ten subjects. Languages, PE and Citizenship don't ask: never checked.

**Verified.** `npm run check` fully green, plus `check-exam-boards.mjs` (1,212
new: every hiding a real non-Year-9 topic with sources, fail-open over every
topic, named cases, page and mixed lists agreeing topic by topic, the SQL).
**19 sabotages, all caught.** One security rule updated (the strand rule read
`subject.years`; the page now lays out filtered `years`) and re-sabotaged.
In a browser, 42 checks at 1280 and 320px: asked once, AQA History hides one
topic and lists it at the foot, the notice, CS renumbering, Edexcel/AQA
swapping, skip remembered, Maths/Geography wording, Spanish not asked,
/exam-board, a choice made with **JavaScript off**, 44px, no sideways scroll,
no console errors. ⚠️ Two first-run failures were the harness: `#board-question`
is the heading's id, not the section's; and "hides nothing" matched the
chooser's own sentence "will be hidden". And the test-pool check was vacuous
until it read the page payload (the intro screen shows no topic names): 114
AQA questions, no File handling; the Edexcel control did show it.

## 1,000 quick game questions for the sciences and English (2026-10-12)

Matthew: *"make 1000 more multiple choice questions appropriate for our game
across Sciences and some English"*. Biology +290, chemistry +280, physics +280
(about 15 a topic), English +150 (9 a topic, 15 on grammar). The sciences had
only 5–6 written multiple-choice questions a topic, so their game pools leaned
almost entirely on numeric answers turned into buttons; now biology has 410,
chemistry 375, physics 375 and English 264.

Same brief as the maths batches (10-second reload, stem ≤ 95 characters, four
buttons ≤ 22, a one-line why) plus an addendum (`BRIEF-SCI-ENG.md` in the
scratchpad): AQA terminology, subscript formulae, units in the stem, English
never tiered, no "which best describes the mood" questions, and ⚠️ copyright —
quotes only from public-domain texts and only a few words; An Inspector Calls,
Blood Brothers and Lord of the Flies are asked about without quoting them.

**All 1,000 blind re-solved by ten fresh solvers: 1,000 of 1,000 agreed.**
Their flags led to 14 rewrites: "Pollen and ovule" → "pollen and egg cell"
(AQA's words); "which ghost visits first" (Marley is a ghost but not one of the
three spirits); a limiting-reactant stem that needed "the other is in large
excess"; "in the UK" on a poorer-communities question; a 10-minute reading time
that contradicts AQA's usual 15 (replaced); two subjective English stems and
one that gave its own answer away (replaced); two near-identical physics
questions across topics (one renumbered, one re-asked).

⚠️ **The calculator check caught one.** An English answer said "5 × 2 = 10"
syllables, and `calculator-topics.ts` gives any topic with a real sum the
calculator button — English must never have one, and the check says so.
Reworded to "five pairs, so ten in all". The check was right.

Higher-tier flags follow AQA (momentum, F = BIl, transformers, strong/weak
acids, bond-energy sums, half equations, orbital speed). That is more flagging
than the existing questions on the same content carry — worth Matthew's eye if
he would rather under-flag as the site's policy says.

**Verified.** `npm run check` fully green — **236,321** content and **36,798**
game-question checks (new floors per subject), every other suite unchanged.


## The game: 500 quick maths questions, and as many topics as you like (2026-10-11)

Matthew: *"we need about 500 more multiple choice questions for the game…
doable in less than 30 seconds… appropriate for the game. Also make sure you
can pick more than eight topics, like as many as you want."*

### 500 maths multiple-choice questions, written for a 10-second clock

Maths goes from 389 multiple-choice questions to **889** (practice 1,722 →
2,222). Measured against the game, not guessed: a reload question gets **10
seconds** and a stomp **5**, so "under 30 seconds" was the wrong bar — the
brief was *a solid student does it in their head in under 10*. One step,
small numbers, stem ≤ 95 characters (the panel wraps to three lines),
exactly four buttons of ≤ 22 characters, a one-line "because" for the WHY
panel. Split algebra-heavy as before (algebra 45, equations 40, fractions 40,
quadratics 35, ratio 35 … vectors 12, exam practice 8).

Five parallel writers against `BRIEF.md`, each made to pass a validator built
from the checker's own rules — four choices, exactly one in `accept`, no two
equal after `normalise()` (so "45" and "45°" clash), no `^`, no vector as a
coordinate pair, no duplicate of an existing stem, an answer that adds ≥ 10
characters beyond the button (the `whyFor` rule).

⚠️ **Then ALL 500 were blind re-solved**, not a sample: five fresh solvers saw
only the stem and shuffled choices. **500 of 500 agreed.** They flagged three
wordings (two congruence stems ending "Condition?", "an angle next to it") and
one near-repeat across topics; all four reworded.

⚠️ **The twin-tariff rule fired 27 times, and the rule was wrong, not the
content.** "Write 47,000 in standard form" as four buttons sat beside "Write
52,000 in standard form" with an answer box, and the check demanded equal
marks. Picking is not producing: an AQA multiple choice is 1 mark, the written
form 2. Pairs where exactly ONE is multiple choice are no longer twins; the
founding vector pair (both written) was re-sabotaged and still fails.

### No topic limit

The cap was 8 in two places: the play page sliced the list, and a save refused
a setup with a ninth topic. Both are gone — every real topic of a subject can
be ticked; a topic named twice counts once, an invented one is dropped. Saves
now hold up to `SAVE_TOPICS_MAX = 200` (a sanity ceiling; the biggest subject
has 27, and a check keeps it above that). "Tick every Maths topic", "Untick
all" and "All of Year 10" buttons, because nineteen boxes one at a time is the
next annoyance — a shortcut on a form that still works with no JavaScript. The
pool stays capped at 240 (a full run asks ~131); with all 19 maths topics
ticked it draws from all 19.

**Then 100 more (2026-10-12)**, same brief and validator, writers told to
read yesterday's batch and find NEW kinds of question rather than new numbers
(identities, reciprocals, truncation, stem-and-leaf keys, tessellation,
acceleration, constructible angles…). All 100 blind re-solved: **100 of 100
agreed**, no flags; one distractor tightened ("a reflection" → "a reflection
in a line", for scale factor −1). Maths now **989** multiple-choice questions,
848 of them game-quick. The floor in check-game-questions moved to 989.

**Verified.** `npm run check` fully green — **204,336** content, **50**
game-save, **29,078** game-question and every other suite as before; `tsc`
and `eslint` clean. Sabotages caught: a re-added slice, a save ceiling of 8,
losing the de-duplication, and the twin rule on written pairs. In a browser,
**24 checks** at 1280 and 320px (all three buttons, never submitting the form,
44px, legends still first, 19 topics → a full 240-question pool from all 19,
duplicates and fakes in the URL), plus quizfit 50/50.


## Computer Science: Programming is one section now, not spread over three years (2026-10-11)

Matthew: *"make a big whole topic of Programming in Computer Science that will
be separate from year 9, 10, 11. So every single thing in python and
programming related thing will be in that MEGA topic instead of being thrown
all over the subject."* He chose **one section with its parts as separate
pages** (not one giant page) and to move **algorithms, defensive design &
testing, and languages & IDEs** in as well as the nine Python rungs.

    Programming   1 Variables & data types   2 Input, output & operators
                  3 Selection   4 Iteration   5 Lists & arrays
                  6 Working with text   7 Subprograms   8 File handling
                  9 Algorithms   10 Putting a program together
                  11 Defensive design & testing   12 Languages & IDEs
    Year 9        Digital literacy, Binary & data, Networks basics
    Year 10       Systems architecture, Memory & storage, System software,
                  Protocols & layers, Cyber security, Databases
    Year 11       Boolean logic, Data representation, Ethical & legal,
                  Revision & exam practice

Algorithms sits at 9 because searching and sorting ARE loops over lists.

**How:** a year group can be a `strand` (`lib/subjects.ts`). ⚠️ It is still a
group of ordinary topics, on purpose — every slug, page, practice set and
progress row is untouched, so nobody's history moved, `known-topics` did not
change, and everything that walks `years` (search, sitemap, tests, today's
practice, teacher tools) needed no change. Only the subject page lays a strand
out differently: one wide green section, numbered, above the year columns. A
strand gets its own colour (`STRAND_STYLE`) so it never reads as Year 9 work.

**First in the list on purpose:** `years` order is course order to the
recommender's "first untouched topic" and to How this connects' "builds on".
Programming is where a student starts. Connection totals are unchanged (570
links, 54 with none); only some directions flipped.

Small fixes it needed: the test and past-paper setup said "tick which years";
the subject page's search description claimed "Years 9, 10 and 11" for every
subject (wrong for Business since August) and is derived now.

**Checks:** check-content asserts the strand is exactly the agreed twelve in
order, first in the list, that no programming topic (including any future
`programming-*`) sits in a year column, and that every group is either a
"Year N" or marked a strand. check-security asserts the page counts columns
from real years only and numbers a strand's parts. **Verified:** `npm run
check` green (189,650 content, 5,705 security); 22 browser checks at 1280 and
320px — twelve parts in reading order, three year columns, no sideways scroll,
44px rows, the topic page's "More in Programming", a Programming-only test,
teacher tools grouping. ⚠️ All three first-run failures were the harness: a
missing `configured=1`, CSS `uppercase` in innerText (again), and expecting a
word the intro screen does not show.

## The game: saves, a one-question grenade, and 15 damage a hit (2026-10-11)

Matthew: manual saves "so you can actually save stuff, like have your own
saves"; the grenade should cost one question, not three ("three is just way
too hardcore"); and a hit should take 15, not 20 ("it is genuinely a hard
game"). He chose saves that keep the EXACT MOMENT, ON THE ACCOUNT, FIVE slots.

**⚠️ Needs `GAME_SAVES_SETUP.sql` run once in Supabase.** Until then the Saves
menu opens and says saves aren't switched on yet; nothing else is affected
(its own table, like question_reviews). Run against a real Postgres 16 here:
twice without error, slot 6 / empty name / 200 KB state refused, and deleting
the account removes its saves.

### Saves

A **Saves** button at the top of the game (on a computer press Esc first —
the mouse is captured while you play; the pause screen says so). It pauses
the world, run clock included, and lists five slots: Save here, Load, Delete,
an optional name. Replacing a full slot and deleting both ask first. The play
page also offers "Carry on from a save".

`lib/gameSave.ts` is the shape, PURE and import-free, read by the game, the
server action and a Node check. `lib/game-saves.ts` is the table (one upsert
on (user_id, slot), never delete-then-insert), `lib/game-save-actions.ts` the
actions (user from the session, developer code required, size capped BEFORE
parsing, every field checked, subject/topics/mascot checked against real
ones). The game: `saveStatus`, `snapshot`, `restoreSave`, `levelPrint`.

Three decisions worth keeping:

- ⚠️ **Never with a question on screen.** Save mid-question, reload after a
  wrong answer, and every question can be answered twice keeping only the
  right one — while "Revisit your mistakes" has already recorded the miss.
- ⚠️ **A save remembers what its deck looked like** (a fingerprint of the
  layout). Redesign a deck and an old save would put aliens inside the new
  walls; instead it starts the deck again carrying what you had, and says so.
- **Clamped on load against the game's own numbers.** The checker only knows
  a number is sane; the game knows a clip holds six. A hand-edited save with
  999 cells loads with 6.

⚠️ **Two real bugs the browser test found:** Escape did nothing after a
"Sure?" button disappeared (focus fell to `<body>`, outside the panel's own
listener — and the game's key handler then ate Tab and Space); and **Load left
the menu open over the loaded game**, because Load is a client-side navigation
to the same page and React kept the old component. Fixed with a window-level
listener plus a `menuOpen` flag in the game, and a `key` on GameClient. And
one harness bug: Playwright cannot click outside a pointer-locked game, which
is exactly what a player meets — Esc first.

### The grenade and the damage

`NADE_QUIZ_QS = 1` and `HIT_DMG = 15` (every bolt, the Director's too, and the
stomp throw-off). A full suit is now seven hits, not five. The stomp and the
boss override stay at three. Checks read both constants AND forbid a literal
left behind (`i < 3` in the draw, `damage(20)` anywhere).

**Verified.** `npm run check` fully green — 189,590 content, 1,239,302
geometry, **5,703** security, **47** game-save (new) and every other suite as
before; `tsc` and `eslint` clean. **16 sabotages, all caught** (one only after
the size rule was tightened — it matched the constant's import, not the
comparison). In a browser against a stand-in Supabase: **51 checks** — the
one-question grenade both ways, 100 → 85 from a bolt, save / replace / keep /
delete, the clock frozen while the menu is open, typing a name not driving the
game, saving refused mid-question, load restoring 14 fields exactly, the old-
layout fallback, clamping, a broken row refused, another account's `save=1`
opening nothing of mine, and the menu on a sideways iPhone SE (fits, every
control 44px). Plus quizfit 50/50, boss 38, title cards 41, debrief 16,
weak-topic 5, gametest 46 (one assertion updated for 15 damage).

## The revision page: where you are, how topics connect, and what a 6-mark answer looks like (2026-10-10 → 11)

Matthew, on 2026-10-09: *"I feel that something's missing"* on the revision
page. Four ideas offered, all approved and parked; then *"make code for
everything we've talked about today"*. Three are built (the fourth, the
Explain further written "why", is still a writing job — biology first).

### ⚠️ THE FINDING: THE TOPIC PAGE IGNORED EVERYTHING THE SITE KNEW

It read the student's account for one thing — whether to run the invisible
study timer. Every answer on the topic, every miss waiting in "Revisit your
mistakes", every definition marked "Got it": known, and never shown. The
tenth visit looked like the first, and nothing said what finished looks like.

### 1 · "Where you are", and a topic you can master

At the top of a topic page for a logged-in student: how many of your recent
answers were right, how many definitions you know, how many misses are
waiting — each a link to the place that changes it — and what is left, in
words with real numbers ("Get 6 of your last 7 right — you have 5").

**Mastered** (`lib/mastery.ts`, pure): 15+ answers with 80% of the **last 20**
right; 60% of the definitions most recently marked "Got it"; nothing waiting
to revisit. Recent, not lifetime: ten early misses must not count for ever,
and a lucky start must not carry a bad run.

⚠️ **It is the current state, not a trophy.** Mastery can be lost. A finish
line that stays crossed after you have forgotten the topic is a lie on the one
page meant to tell you where you are. Nothing is stored.

Shown on the topic page, as pills on the subject page (under the title — beside
it, they squeezed "Fractions, decimals & %" onto three lines in the narrow year
columns), on /progress, on the stats page, as two badges and as a dashboard
celebration for a new high.

⚠️ **Not inside getProgress**, deliberately: the clan leaderboard calls
getProgress once per MEMBER, and mastery is two more database reads each for
nothing that page shows. Pages that show it ask for it; there is a check.

⚠️ **Found on the way — a hydration mismatch nobody had seen.** The dashboard
decided its celebrations on the server, where localStorage does not exist, so
"seen" was always null there: a fresh browser server-rendered random confetti
and then rendered different random confetti. True for the daily goal and level
celebrations too. Nothing is decided now until the page has hydrated.

**Tested against a stand-in Supabase** (`fakesb.mjs` in the scratchpad: an
in-memory PostgREST, enough to register, log in and read progress) — the only
way to see real numbers on the page locally.

### 2 · How this connects

Every topic was an island; hormones compares itself with nerves in its first
block and never linked to the nervous system topic. `lib/connections.ts`
derives the joins from the vocabulary: a topic DEFINES words (its flashcards
and its own name), other topics USE them, and the course order says which way
round. The page shows why, in the shared words.

⚠️ **The independent noise count caught the first rule.** "One shared word used
three times" joined sorting algorithms to iteration on "pass", databases to
Boolean logic on "table", statistics to inequalities on "range". One word now
only counts if it is a PHRASE ("scale factor"). 570 links, 54 topics with none.

⚠️ "Builds on" in the hero uses real 44px links, not `.tap-pad` — those overlap
when links wrap, which this site has shipped twice.

### 3 · One modelled exam answer per topic — biology's 20

A real exam question, a top-level answer, and the scheme laid against it: which
sentence gives which point, why it reaches Level 3, the commonest slip. Closed
until opened — trying first is the point. The page says honestly that
six-markers are LEVEL-marked, so the sentence mapping is a teaching device.

**Blind-checked** by a separate examiner pass with no access to my reasoning:
no wrong facts or indices, but three wording errors (one said halving the
chromosome number is WHY gametes can fuse), a sentence implying phagocytes make
antibodies, a missing "with nitrate ions", and unlabelled tier content. All
fixed; photosynthesis is Higher only, two questions carry tier notes. The
check: no padding sentence, every point on a real sentence, "compare" answers
contrast, "evaluate" answers end on a judgement.

### The checks, and the harness bugs

New: `check-mastery.mjs` (30,030 — 6,000 invented students, the rule
recomputed a second way), `check-connections.mjs` (2,891 — four named joins a
person checked), model-answer rules in check-content, ~25 security rules.
**27 sabotages across the three, all caught** — one only after its sabotage
was made complete, and the rule was tightened anyway.

⚠️ Four browser failures were the harness: two regexes beaten by CSS
`uppercase` (innerText returns the transformed text), one tap test measuring
mid-way through a smooth scroll (the fifth time this file has recorded that),
and one celebration test sleeping instead of waiting for hydration.

**Verified.** `npm run check` fully green — **189,590** content, 1,239,302
geometry, **5,682** security, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, **12** badge,
**30,030** mastery, **2,891** connection, 25,479 game-question and **254**
ship's-log checks; `tsc` and `eslint` clean. In a browser: 24 mastery checks
against the stand-in database (320px, logged out, the celebration once), 12
connection checks, 13 model-answer checks, no console errors.

## The game: a fair grade, misses that come back, weak topics first, and the boss (2026-10-10)

Matthew approved four game ideas on 2026-10-09 and parked alien variety.

**The grade** (`660632a`): knifing a deck while answering nothing was an A.
Accuracy 35, questions RIGHT 30 (against a target of 0.6 per alien, shown on
the finish screen), aliens 20, pace 15. No run answering nothing can beat 53, a
C — checked exhaustively. Right answers, not all answers, or thirty wrong in a
row is a B.

**Misses come back** (`0b5d507`): a wrong or timed-out answer is OWED, served
first at your next reload, and anything still owed at the lift gets one more go
in "BEFORE YOU GO". The run clock stops there — the opposite of the grenade
freeze, on purpose: that one can be summoned mid-fight.

**Weak topics first** (`ef95280`): a weighted SHUFFLE (Efraimidis–Spirakis),
not a weighted draw, so nothing repeats; /today's own smoothing imported, not
copied. ⚠️ The deck is dealt by `pop()`, so the order is reversed going in —
the one bug no test of the weights could see.

### Deck 10 — the Director

The boss from the early-access art: the alien in the business suit. ⚠️ **He is
shielded, and only the questions take it down.** Four terminals; E asks three
questions in reload mode (so the override inherits every reload rule and every
check guarding them); three right drops the shield for eight seconds; one wrong
locks that terminal for ten; one that worked recharges for twenty-five, so the
next window is across the room. 480 health = three or four windows with the
real weapons. Fans of slow bolts that crates stop; at two-thirds and one-third
the shield slams back and three aliens come out. The lift waits for him. The
"run-up must climb" rule now measures decks 7-9 only, identified by what is on
a deck, not its number.

### ⚠️ Found while building it: decks 7, 8 and 9 had no guide arrows at all

The boss deck crashed on load — a white canvas. Its arrows were spelt "arrowE",
copied from deck 9, and there is no "arrowE"; textures.ts throws on an unknown
decal. Deck 9 never crashed only because all its arrows sat on door squares,
which have no wall face, so they were dropped silently. **Sixteen arrows on decks
7-9 had never been drawn**, and 22 decals on decks 1-6 landed nowhere. A check
now requires a real decal, on a real face, one per face, never pointing back
along the route — and it found one more on the flight deck pointing the wrong
way.

### ⚠️ And three pieces of text drawn on top of other text

The WORLD AT 1/3 chip sat on the "10.0 s" timer on every reload since the
slowdown shipped; the grenade subtitle ran under the progress dots since
grenades shipped; fifteen rifle pips ran under "15/15". quizfit only asked
whether text was inside the panel; it now fails on any two overlapping. Its
first version compared x with y and passed a sabotage; fixed.

**Verified.** 37 boss browser checks, 19 route walks and 41 title cards over
all ten decks, 50/50 quiz-panel, 50 weapon, 42 grenade, 27 deck-7-9, 13
economy, 16 debrief, 13 slowdown, 5 weak-topic, 25 touch. 18 boss sabotages
caught. ⚠️ `gametest.mjs` flakes about one run in three on DIFFERENT checks —
measured on the code from before today too, so it is the suite, not the game.

## "Explain further" — the information layer, and the 8% statistic (2026-10-08)

Matthew, rejecting my plan for restructuring the page: *"I think our actual
information part is not so good. Can you think of how to improve it. For
example button 'explain further' expands the information."*

He was right, and it is the more important half — the previous pass went at
the SHAPE of the page and left the teaching alone.

### ⚠️ THE MEASUREMENT: 92% OF THE FACTS NEVER SAY WHY

    285 topics · 1,278 key-fact blocks · 6,291 bullet points
    median 17 words per bullet · median 58 words per summary
    bullets with ANY causal connective
      ("because", "so that", "which means") .... 509 of 6,291  (8%)
    topics with at least one diagram ............ 73 of 285    (26%)

A 17-word bullet is one sentence. Read one and the statistic becomes obvious:

> All control systems have RECEPTORS, a COORDINATION CENTRE, and EFFECTORS.

Three technical words, no explanation of what any of them does, no example.

> Blood glucose is monitored by the pancreas.

Five words.

**This content is a set of answers, not a set of explanations.** Excellent for
somebody who sat the lesson and is reminding themselves the night before;
useless for somebody who missed it, never understood it, or is teaching
themselves — and on a free revision site that is a lot of who turns up. They
have nowhere to go.

The answer is NOT more words in the bullet, which would wreck the thing that
works (the terseness is deliberate and correct). It is **progressive
disclosure**: the one-liner stays, a button opens the longer version. One
page, two readers, and the fast one is not punished for the slow one.

### ⚠️ AND THE EXPLANATIONS WERE ALREADY WRITTEN

The obvious objection is "that is 1,278 explanations to write". But the site
had already written them and filed them in four sections five to twelve phone
screens apart. Measured per key-fact block BEFORE building anything:

    a flashcard definition for a term the block uses ...... 1,214  (95%)
    a common mistake about the same material .............. 1,134  (89%)
    a worked example on the same material ................... 568  (44%)
    ────────────────────────────────────────────────────────────────
    something to show ..................................... 1,273 (100%)
    two or more KINDS of thing ............................ 1,150  (90%)

That measurement is what decided the build. Live, with the real function, it
opens on **1,250 of 1,278 blocks (98%)** and surfaces **2,723 definitions** at
the moment they are needed rather than five screens later. No new content.

### Two things that make it an explanation rather than padding

⚠️ **Each piece of material goes to ONE block, the one it fits best.** The
first version scored every block independently, and the definition of
"homeostasis" opened under all four blocks of the homeostasis topic. That
reads as filler and teaches the reader to stop pressing the button. Zero terms
now repeat within a topic, and there is a check.

⚠️ **The score counts occurrences, not presence.** Asking "does this word
appear at all" put INSULIN under *The endocrine glands*, which mentions it
once in passing, rather than *Controlling blood glucose*, which is three
quarters about it. Both scored 1 and the tie broke on nothing. Counting fixed
it: that block now opens on Pancreas, Insulin and Glycogen, which is exactly
right.

### `<details>` rather than React state, and it is not laziness

No `"use client"`, so **not one byte of JavaScript ships** for up to ten of
these per page and 1,278 across the site. It works before hydration and with
JavaScript off entirely (verified in a browser with JS disabled). The button
role, `aria-expanded`, Enter and Space, and the screen-reader announcement are
all the browser's job, done properly, for free — every one of them something a
hand-rolled disclosure gets subtly wrong, and this codebase has already
shipped `aria-valuetext` on a role it is invalid for. Chrome's Ctrl+F also
finds text inside a closed one and opens it, which a React-hidden panel cannot.
The cost is that it cannot animate its height. Worth it.

### ⚠️ Three sabotages MISSED, two for the same old reason

Seven sabotages run. Three passed on broken code at first:

- **The `<details>` rule and the tap-target rule both matched the file's own
  COMMENT** — the prose explaining *why* it is a `<details>` and *why* the
  button carries `min-h-11`. **Third time in this project**: the Tailwind
  interpolation rule fired on the comment warning about interpolation, and the
  `touch-action` rule read the sentence describing its own fix. Comments
  stripped, rule kept strict.
- **The occurrence-weighting could be removed with everything still green**,
  because the structural rules (no repeats, no stranger terms) all stay true
  while the matching quietly gets worse. Fixed with a NAMED case — "Insulin"
  must land under the blood-glucose block — the same device as the search
  index's "teacher tools must return teacher tools first".

Seven of seven now.

**Verified.** `npm run check` fully green — **188,948** content, 1,239,302
geometry, **5,056** security, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, 8 badge, 25,469
game-question and 248 ship's-log checks; `tsc` and `eslint` clean. In a
browser: **17 checks** — one expander per block, all closed by default, their
content present in the HTML while closed (so Ctrl+F and crawlers find it),
open and close by click and by Enter, no term explained twice on a page, 44px
on a 320px phone with no overflow, and it still opens with JavaScript switched
off. No console errors.

### What this does not do, and what comes next

Assembled material answers *"what does this word mean"*, *"what is the trap"*
and *"how is it done"*. It does **not** answer *"why is this true"* — nothing
on the site says why, which is the 8% above. That is stage 2: a written
`detail` per block, about 100 words × 1,278 ≈ 128,000 words, by the parallel-
agent pipeline that wrote the 1,000 maths questions and then blind re-solved
184 of them. **Matthew picked biology to go first** so he can judge the voice
on fifty of them before the rest are written.

The 28 blocks where nothing could be assembled are the precise list of where
that writing is needed most.

## Three ways the marking told a student they were wrong when they were right (2026-10-03)

Matthew, playing with the live Spanish topic rather than reading the code —
which is the only way any of these three were ever going to be found.

### ⚠️ 1 · A UK KEYBOARD HAS NO ñ

    Q: How do you say 'I am 16 years old' in Spanish?
    typed: Tengo dieciseis anos          → marked WRONG
    accept: ["tengo dieciséis años", "tengo dieciseis años"]   (both have ñ)

The answer is right. He simply does not own a keyboard that can produce the
character, and neither does anyone else revising on a school laptop.

**Measured, and the first guess was four times too high** — it was written
into the comment as "nearly every answer" before being checked:

    french      63 of 161 typed answers   (39%)
    spanish     48 of 144
    german      15 of 109
    whole site 215 of 5,017

So not most of the site, and *two fifths of French*: 126 questions nobody
could get right however well they knew them.

⚠️ **Folding accents away is NOT harmless, which is why this is a second
function rather than a line inside `normalise()`.** In these languages the
accent is sometimes the whole word — **tú** is "you" and **tu** is "your",
**où** is "where" and **ou** is "or", **schön** is "nice" and **schon** is
"already". A silent fold marks a genuinely wrong answer right, which is the
one thing this site must never do, and it is the same shape as the hyphen bug
that once made −3 and 3 the same answer.

**The way out is to refuse both mistakes rather than choose between them.**
`normalise()` stays strict and still decides an exact match; the loose form is
consulted only after the strict one has failed, and when it rescues an answer
the page SAYS SO: *"✓ Correct — mind the accents: it's años"*. Someone who
could not type ñ keeps their mark. Someone who wrote *tu* for *tú* keeps their
mark and reads the thing they actually needed to know.

A telling detail found on the way: a few accept lists already carried the
unaccented form by hand, with a note saying "accents can be hard to type".
Somebody had been patching this one question at a time. That is the
whack-a-mole the fold replaces.

### ⚠️ 2 · "GIVE ONE SITUATION…" IS NOT A QUESTION A LIST CAN MARK

    Q: Give one situation where you would use usted instead of tú.
    typed: teacher                       → marked WRONG
    accept: ["with a teacher", "talking to a teacher", "with an adult
             stranger", "with a stranger", "talking to an adult you don't know"]

"teacher" is a perfect answer, and so is "my head of year", "the woman in the
post office" and a few hundred others. The question **promises** the student
that many answers are right and then marks against five phrasings. **252
questions across the site do this.**

Matthew's own instinct was the fix: *"if there is no answer that can be
written don't put the Check button"*. A button labelled Check promises a
verdict, and on an open question the site cannot give one honestly. Those
questions now lose it and offer the model answer instead. They keep the answer
box — committing to an answer before reading the model one is the whole of
retrieval practice; what goes is the false verdict.

**Derived from the stem, not flagged on 245 questions**, for the reason
`teacher-tools.ts` derives which topics have diagrams: a hand-written list is
wrong the moment somebody writes the next one and nothing says so. There is an
explicit `openEnded` escape hatch for anything it reads wrongly.

⚠️ **It over-matches on purpose, and noticing why made this easy.** The two
mistakes are not symmetrical — calling a closed question open costs a tick;
calling an open question closed calls a right answer wrong. Only the second
one matters, so every arguable case is included.

⚠️ **A COMMAND WORD HAS TO START A SENTENCE — the second time this codebase
has learned that**, after `marks.ts` hit it reading tariffs. The first patterns
looked for "give", "state" and "describe" anywhere, and immediately mis-read
three perfectly closed questions, because those words are ordinary English as
well as exam instructions:

    "Does 1/3 give a terminating or a recurring decimal?"    give = the verb
    "Is a change of state a physical or a chemical change?"  state = a noun
    "…should you give when asked to 'describe the single transformation'?"

Maths went from 21 wrongly-converted questions to 0. A comma counts as well as
a full stop, because "Under data protection law, name one right…" is a command
and is genuinely open.

Timed tests and the daily set drop these questions instead of self-marking
them — there is nowhere to self-mark when the score is counted for you. About
5% of the pool, for a score that means something.

### 3 · The section tabs were 85% opaque, so the page read through them

⚠️ **"The frosted effect is broken" was the obvious diagnosis and it was
wrong.** Measured: the computed style really is `backdrop-filter: blur(12px)`,
and nothing up the ancestor chain breaks it — a `filter`, `transform` or
`contain` on any parent would, and that is the usual cause, so it is the first
thing to check.

The arithmetic is what was wrong. At 0.85, fifteen per cent of near-black body
text still comes through, and twelve pixels of blur smears 16px text without
destroying its word shapes. A question card sliding underneath left grey ghost
words sitting directly under the black section labels — harder to read than
either layer alone. Frosted glass in a window is thick; this was tinted film.
0.97, plus a shadow to do the "sits above the page" job the transparency was
doing badly.

Also: **a strip that scrolls with nothing saying so is a menu with items nobody
finds.** On a 320px screen the five sections are 605px wide inside a 272px
strip — barely two visible — and the scrollbar is deliberately hidden because
it would sit across the pills. A fade now marks whichever edge has more beyond
it, `pointer-events-none` or it would eat a tap aimed at the pill underneath,
which on a phone is most of the last one.

### ⚠️ A check of mine that could not fail, again

The new accent rule folded accents on **both sides using the checker's own copy
of the rule**, so it always agreed with itself and would have passed on any
code whatsoever. A check that cannot fail is worse than no check, because it is
counted in the total and read as coverage. **Fourth time in this file.** It
asserts against the real `markAnswer` now.

And the same pass turned up an older version of it: `check-content.mjs` has
kept an independent copy of `normalise()` for months, with a comment saying *"if
the two ever disagree, that disagreement is exactly what we want to be told
about"* — and **nothing was comparing them**. A second opinion nobody asks for
is not a second opinion. Now it is asked, on eight inputs, every run.

### Two harness bugs, both reporting correct code as broken

Same standing lesson, twice more:

- The 320px run reported the **wrong tab highlighted** after jumping to
  Practice. It was measuring 700ms into a smooth scroll down a 20,000px page.
  At 1.5s, 3s and 6s it is correct.
- The first accent test used the **"Goodbye"** question, which proves nothing:
  its accept list already carries `"adios"` by hand, so the strict match
  succeeds and no rescue ever happens. It needed a question whose accepted
  forms ALL carry the accent — Matthew's own `dieciséis` one, which lives in a
  later set of ten.

**Verified.** `npm run check` fully green — **188,657** content (up from
188,027), 1,239,302 geometry, 5,045 security, 59,200 slide-deck, 9,892
recommendation, 2,715 pacing, 43 question-review, 96 calculator, 32
saved-answer, 8 badge, 25,469 game-question and 248 ship's-log checks; `tsc`
and `eslint` clean. **Eight sabotages, eight caught.** In a browser: **13
checks** re-running all three of Matthew's reports against the fixed pages —
the unaccented answer marked correct and the accented spelling shown, a
perfect answer not nagged, the usted question with no Check button and
"teacher" never called wrong, a closed question keeping its Check, the bar at
0.97, and the scroll fade present without eating a tap. No console errors.

**Not done:** nobody has re-read the 252 open-ended questions to see whether
some of them would be better rewritten as closed questions. Self-marking is the
honest fallback, not always the best answer — "Name one non-contact force" could
simply list all three in its accept list and stay marked.

## The deck runs at a third while you answer (2026-10-02, evening)

Matthew: *"how about we slow the game 3 times when the player is reloading"*.

### Why it is the right change and not just a kindness

Reloading is the only thing in the game that makes you stop and think, and
the world ran at full speed while you did it. So the correct play on a hard
question was to **guess** — read nothing, pick a button, get back to cover —
and the one mechanic that exists to make this a revision site was the one the
game punished you for using properly. That gets worse every time the
ammunition economy gets tighter, and this afternoon it got a lot tighter.

`RELOAD_SLOW = 3`. One line does it: `frame()` hands `update()` a third of a
second while the mode is `reload`, so the aliens, the bolts, the grenade
fuses and your own head bob all slow together. Nothing had to be threaded
through `update()` — the same trick the grenade freeze already uses, one step
short of stopping.

### ⚠️ IT SLOWS THE WORLD, NOT THE CLOCKS

This is the whole design, and without it the feature is an exploit wearing a
nice idea. Three clocks keep REAL time while the deck crawls:

- **the question's own ten seconds**, or a slowed world quietly hands you
  thirty seconds to think and the timer stops meaning anything;
- **the 3.2-second hold on the model answer**, same reason;
- ⚠️ **the run clock**, which is 30 of the 100 marks on a deck. Slow that with
  the world and pressing R becomes a way to beat par — reloading would pay
  you. That is the exact bug the grenade freeze had to be rescued from last
  week, and it would have come straight back.

So a reload costs precisely what it cost yesterday on the scoreboard. It is
only **survivable** now, not cheap. Measured in a browser: an alerted alien
covers 1.620 squares in 1.2 s of play and 0.540 while you answer — 3.00x —
while the run clock advances 1.000 s in both.

⚠️ **The run clock had to MOVE to make that true.** It was ticked inside
`update()`, which is exactly the function being handed a third of a second.
It lives in `frame()` now, beside the grenade line that was already there for
the same reason.

### A gift you cannot see is as bad as a limit you cannot see

The first thing anyone thinks when the picture crawls is that the game has
frozen. So the mascot says it the first time — *"Thinking time — the deck
runs at a third speed while a reload question is up. Your own clock
doesn't"* — and the panel carries a **WORLD AT 1/3** chip for as long as it
is up, on the thing the eye is already reading rather than in a corner. Same
argument the SEEN bar settled for exposure and the knife pips for the edge.

A stomp and a grenade are unchanged: both still stop the deck dead. Three
speeds for three panels, and each one is the honest answer to what that panel
is asking of you — a stomp is five seconds on an easy question with your foot
already raised, a grenade is three questions you chose to ask for, and a
reload is the one you did not choose.

### ⚠️ The check broke on correct code, which is its own lesson

The grenade-freeze rule matched a literal line —
`if (mode === "play" || mode === "reload") this.update(dt);` — because that
was the line the day it was written. The rule was still TRUE after this
change; the string had just moved. **A check pinned to a spelling fails on
correct code the first time the code is correct in a new way.**

It asserts on the SHAPE of `frame()` now: every call to `update()` must be
guarded by play or reload, and none may be reachable in `"nade"`. No layout
change can fool that, and it survives the next mode someone adds. Four new
rules for the slowdown itself, one per way it could quietly become free.

**Verified.** `npm run check` fully green — 188,027 content, 1,239,302
geometry, **5,045** security, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, 8 badge, 25,469
game-question and 248 ship's-log checks; `tsc` and `eslint` clean. Six
sabotages against the new rules, six caught. In a browser: **13 new checks**
driving the real game with its frame loop cancelled — the alien's travel
measured in both modes, a bolt already in the air slowed by the same third
(so it is the world and not just the aliens), all three clocks on real time,
the grenade freeze still a complete freeze at 0.000 squares, the stomp
unchanged, and the chip drawn only while a slowed panel is up — plus the
existing 45 game, 50 weapon, 42 grenade, 27 deck-7-to-9, 13 economy, 18
route-walk, 37 title-card and 18 quiz-panel checks, no console errors.

⚠️ **Two of those new checks were the harness first.** Driving `frame()` by
hand without cancelling the animation frame it schedules on its way out
leaves the real loop running underneath the measurement — the exact thing the
harness cancels it to avoid. And the first run left each test's quiz up for
the next one, so the "play" bolt measurement was secretly taken in `reload`
and the check cheerfully reported a third against a third as equal. Both were
reporting correct code as broken; neither was the game.

**Still open, and this is the fourth time of asking:** the grade. Clearing a
deck answering nothing is still an A. The modelled fix (accuracy 35,
questions answered 30, aliens 20, pace 15) turns that into a C and makes a
40-question run an A — written up in
`claude/game-more-revision-less-shooting.md` with two others he has not
picked.

## The cheapest way through a deck now goes through the questions (2026-10-02, later)

Matthew: *"how about we get rid of nearly all of the ammo dropped on the floor
and make a knife usable only 5 times?"* — after asking, earlier the same day,
how to make the game more about revision and less about shooting.

### ⚠️ THE MEASUREMENT THAT STARTED IT: A FULL CLEAR COULD COST ZERO QUESTIONS

Two findings, both from running the real functions rather than reading them.

**The grade rewards not revising.** `scoreRun` over deck 7's numbers:

    knife everything, 0 questions, 93s        80   A
    answer 40, 36 right, clear the deck      69   B
    answer 2, both right, clear the deck      69   B
    sprint past everything, 0 questions       50   C

Clearing a deck with the knife and answering nothing is **an A**. And the
accuracy component is a RATE, so answering twenty times as many questions
scores the same or less — the safe play was one question.

**And the mechanics allowed it.** An alien is 40 health, a knife swing is 20,
so two swings is a kill — and a swing cost nothing and made no noise. Across
all nine decks the cheapest full clear was **0 questions**.

### What it costs now

    Boarding           13 aliens    6 questions
    Meltdown           13 aliens    6 questions
    Crew deck          13 aliens    6 questions
    Cargo hold         15 aliens    8 questions
    Flight deck        23 aliens   16 questions
    Hydroponics        25 aliens   18 questions
    The Spine          30 aliens   22 questions
    Cryo bay           32 aliens   24 questions
    Observation deck   36 aliens   27 questions
    ALL NINE DECKS    200 aliens  131 questions   (it was 0)

**Ammunition is off the floor.** The first four decks keep one pickup each —
they are where you learn what a cell is — and decks 5 to 9 keep none. Twenty-
nine pickups across the game become four.

**Drops 40% → 30%**, Matthew's number. They stay, because they are the only
reason to engage rather than sprint past everything (the September fix); they
are just no longer most of a deck's ammunition.

### The knife: five kills, then blunt

⚠️ **It blunts, it does not break, and that is not softness.** Picture who it
would have hit: out of cells with no knife at all, you press R, the world
keeps running while you answer, you get it wrong, and now you are being shot
with no way to fight back. Three wrong answers is a death spiral, and it lands
hardest on exactly the student this site exists for. At 8 damage a kill takes
five swings instead of two — desperate, slow, and always there.

The edge is drawn on the visor, because **a limit you cannot see is the game
being unfair** — the same argument the SEEN bar settled for exposure. It
resets each deck: a blunt knife on deck 9 because of what you did on deck 2 is
a punishment nobody would connect to its cause an hour later.

⚠️ **And a knife kill is LOUD now.** It was silent twice over: no gunfire alert
radius, and the victim's own state was set DIRECTLY rather than through
`alert()`, so it never even shouted to the others. A scuffle carries 4.5
squares against a gunshot's 7, and sound goes round corners, so there is no
line-of-sight test. Silent AND free is what made knifing the way to play.

### The pool had to grow with the demand

120 → 240. A full run now needs about 131 questions and the pool was capped at
120, which would have brought back the complaint from September — *"if a
person is doing year nine maths, they would have a lot of same questions
popping up"*. Maths alone has 1,722 to draw from; the cap was the only thing
in the way. **Raising what the game asks of the question bank is a change to
the question bank's job**, and it is worth noticing at the time rather than
when somebody hits it.

### ⚠️ A comment that had quietly become a boast

Deck 8 was written as "the one with NOT ONE ROUND OF AMMUNITION PLACED
ANYWHERE — that is the whole design". True when it shipped yesterday; true of
five decks today. The comment is corrected rather than left standing. What
that deck still is: the darkest in the game at 0.36 mean light, and the most
broken up.

### The checks

The economy is a rule now rather than a balance that happens to be true, and
every number is read out of `game.ts` rather than copied. Every deck must cost
at least 0.4 questions per alien, the whole game at least 100, the pool must
be able to serve that many, and only the first four decks may leave
ammunition on the floor.

⚠️ **One of the new rules was wrong before it was right.** "A spent knife must
do more than zero damage" waved through a sabotage setting it to 0.0001 — four
hundred thousand swings a kill is a broken knife wearing a number. It now has
to still KILL in at most six swings. Seven sabotages, seven caught.

### ⚠️ And the old suite went flaky, which was the change talking

`gametest.mjs` had been stable for four runs; after this it failed differently
every time — 40 to 45 checks, a different one each run. Not a regression: the
suite inherits whatever state the previous test left, and both changes move
that state. A knife kill now wakes the room, and fewer cells change every
timing downstream.

Two fixes, both the same shape as the reload fix yesterday: **wait for the
state, do not sleep at it** (the locked door opens at `dt * 1.6` of game time
and headless runs at twelve frames a second), and **set the world rather than
hoping for it** (the stomp needs an alien that has not noticed you, after a
minute of the test teleporting around a lit deck). Four clean runs at 45/45
since.

One more harness bug while writing the new suite, and it is the usual one: the
knife test stood at y = 13.9 against a target at 15.3. The knife reaches 1.3
squares and that is 1.4, so every swing missed by a tenth of a square and nine
checks reported a perfectly good knife as broken. The suite now asserts it is
standing somewhere a swing can land **before** testing what the swing does.

**Verified.** `npm run check` fully green — 188,027 content, 1,239,302
geometry, **5,035** security, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, 8 badge, 25,469
game-question and 248 ship's-log checks; `tsc` and `eslint` clean. In a
browser: **13 new checks** on the blunt knife, the loud kill and the stripped
floor, plus 45 game, 50 weapon, 42 grenade, 27 deck-7-to-9, 37 title-card, 25
touch, 18 quiz-panel and 18 route-walk checks, no console errors.

**Still open, and asked twice:** the grade itself. Clearing a deck answering
nothing is still an A — the mechanics now make that expensive, but the scoring
still rewards it. The modelled fix (accuracy 35, questions answered 30, aliens
20, pace 15) is written up in `claude/game-more-revision-less-shooting.md`
along with two others he has not picked yet.

## Three decks before the boss: the Spine, the Cryo bay, the Observation deck (2026-10-02)

Matthew, after we dropped multiplayer for now: *"add three more levels… they
have to be theme based but they should be increasingly harder and bigger then
the other ones because they will be leading to the boss level. They should
also be based around some place like we did with cargo hold and the reactor.
So off you go."* Themes were mine to pick; he was out, so every choice below
was made rather than asked about.

### "Bigger and harder" is a claim, so it is measured

Off the built world, not off the design notes:

    deck              size   open  aliens  route  par  ammo  light
    ─ the first six ──────────────────────────────────────────────
    Boarding          46x33   557     13     89   102    5    0.86
    Meltdown          46x31   583     13     91   105    3    0.83
    Crew deck         44x30   447     13     59    68    3    0.75
    Cargo hold        46x30   534     15     64    74    4    0.49
    Flight deck       50x34   736     23     77    89    7    0.91
    Hydroponics       46x32   521     25     70    81    7    0.72
    ─ the three new ones ─────────────────────────────────────────
    The Spine         56x36   750     30     81    93    5    0.84
    Cryo bay          58x38   953     32     83    96    0    0.36
    Observation deck  60x40   974     36     89   103    5    0.78

Every one is bigger in open floor and busier than **all six** before it, and
the three climb among themselves. There is a permanent check on that now.

⚠️ **It caught the first version of the spine immediately.** 56x36 is the
biggest grid in the game and it had **less open floor than the flight deck** —
a long corridor with almost everything either side of it solid. From inside it
looks enormous, which is exactly why a measurement was needed. The four
service bays roughly doubled in size and it came out at 750.

### Deck 7 — The Spine: the first deck about DISTANCE

The longest clear sight line in decks 1 to 6 is about fourteen squares. The
spine is thirty-five, five wide and dead straight. You get shot at from
further than you can reliably shoot back, so the way through is cover to
cover rather than room to room — the first real use the rifle has had.

Two keycards, which is new. Red opens the midships bulkhead halfway down and
blue opens the lift at the far end, so the deck is a there-and-back: you walk
the same corridor three times and it is never the same corridor twice, because
of what you left alive in it. Grenades come back here, and a thirty-five-square
hallway is the one place where the three questions one costs are obviously
worth answering.

### Deck 8 — Cryo bay: not one round of ammunition

`ammo` 0 in the table above, and it is the entire design. Every shot fired on
this deck was answered for, or taken off something killed with the knife.
Med-kits are still placed, so it is hard rather than unfair.

Mean light **0.36** against the cargo hold's 0.49 — the darkest deck there has
been. Four halls of stasis pods as full-height blocks, and the gaps in one
hall's rows never line up with the next, so an aisle that hides you from the
room you are in shows you to the room you are walking into. That is the
hydroponics rule with the lights off.

### Deck 9 — Observation deck: loud and naked

Two spans are open to space. **There is no air, so nothing you do makes a
sound anyone can hear** — you can empty the rifle out there and not one of
them comes looking, and a grenade is silent too. It is the only place in nine
decks where that is true, and it is paid for exactly where it should be:
almost no cover, and the stars have you lit from one end to the other. Deck 4
was quiet and blind; this is loud and naked. Both keycards are out in the
spans, so neither can be skipped, and the three-square pressurised run between
them is the safest ground on the deck.

⚠️ **Vacuum had to be a FLOOR on exposure, not a bonus.** The first version
added 0.3 and measured out at **0.51 standing still in the breach against 0.45
in the lit room next door** — six hundredths, which nobody would ever feel,
because the baked light at the edges of a breached span is low and 0.3 was
being added to a small number. The stars are not a lamp with falloff. As a
floor the rule is one you can say out loud: step outside and you are seen from
**ten squares**, against four standing still in a dark aisle on deck 4.

⚠️ **And the wreckage had to come down from twelve pieces to six.** Twelve
made the breached spans the best-covered rooms on the level — 3.8% of their
floor behind something against 2.8% inside — which is the exact opposite of
what they are for. **Seen on the rendered map**, and the check that should
have caught it was counting waist-high cover while ignoring full-height
wreckage, which is the kind of thing that hides you most. Drawing the map is
not decoration; it is the only view that shows the deck the way a player
stands in it.

### Two small engine pieces, each one word in the level data

**A second keycard colour.** `key` was already a string on a door; everything
else was hardcoded — the pickup always added "blue", the compass always asked
for "blue", the visor drew one blue chip, and `LOCKED_HINT` was one sentence
per level. All four read the colour off the level now and default to blue, so
the six earlier decks are byte-identical in behaviour. ⚠️ A deck with two locks
needs two sentences; one saying "find the keycard" at both sends you thirty-five
squares the wrong way. And the red card gets its own sprite rather than a tint,
because the atlas is baked once and read as raw pixels — there is no per-draw
colour, and a red card drawn blue is a level telling you to find something that
does not look like the thing you find.

**`vacuum: true` on an area**, read by asking which area a cell belongs to, so
world.ts did not change at all.

### ⚠️ The texture hole, one file over from the rule that was meant to close it

Yesterday's new rule was "every floor a level paints must be one textures.ts
draws", written because deck 6's water did not exist. The cryo deck then asked
for a **`cryo` wall that did not exist either**. Same hole, one layer up.

The rule now covers blocks, cover, doors, area ceilings and `WALL_OVERRIDE`.
The override is a function, so the only honest way to check what it returns is
to **call it over every cell and every face** — and it immediately caught the
spine returning `"hall"`, which is a ceiling *pattern* name rather than a
texture. A wall that is wrong in one corner of one room is exactly the one
nobody would ever see.

It also caught deck 9 shipping **a red keycard that opened nothing** — I had
written two cards into the intro and the objectives and only one lock. The
south airlock is red-locked now, which is what makes both breaches compulsory.

### ⚠️ Waypoints belong in the middle of a square, not on its edge

Every leg down the spine ran at y = 18.0. The crates sit at y = 17 and y = 19,
and the player is a circle of radius 0.22 — so a leg drawn along the boundary
reaches 0.22 into the row above and jams. **The floor-sample check cannot see
it**: it samples a point, and a point on the line is in the clear. Found by
walking the leg with the real collision code. Every spine leg is at y = 18.5
now, and all nine decks walk every leg of both routes.

### Three harness bugs, all reporting correct code as broken

Same standing lesson, three more times:

- **A door only notices you within 1.6 of the CENTRE of its box**, and the
  keycard test stood 1.7 away — so "the bulkhead stays shut without the red
  card" was a check that could not fail. It now proves the distance first and
  opens the door afterwards.
- **The level's INTRO is still on the comms screen** when a locked door is
  reached, so the hint sits in the queue behind it. Reading `comms` alone
  reported a line the game had definitely said as missing.
- **A shot fired at an alien alerts it by hitting it, not by being heard.** The
  vacuum-silence test put six of them two squares east and fired east, so it
  passed or failed on which way the camera happened to be pointing. It aims
  west now, and only hearing can wake anything.

And one in a suite that was quietly going stale: `titlecard.mjs` decided which
decks should offer grenades with `lvl === 4` — true the day it was written,
wrong the moment a seventh deck carried grenades and an eighth turned the
lights off. It derives both from the deck now.

**Verified.** `npm run check` fully green — 188,027 content, 1,239,302
geometry, **5,149** security, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, 8 badge, 25,322
game-question and 248 ship's-log checks; `tsc` and `eslint` clean. Sixteen
sabotages run against the new rules, sixteen caught. In a browser: **27 checks**
on the two keycards, the ammunition-free deck and the vacuum rule, **18 route
walks** over all nine decks with the real collision code, **37 title-card
checks** (now all nine), and the existing 50 weapon, 44 game, 42 grenade, 25
touch and 18 quiz-panel checks still green, no console errors.

**Not done:** the boss. That is the next one, and decks 7 to 9 exist to lead
into it.

## Decks 5 and 6, hit zones, a rifle, and a grenade that costs three questions (2026-10-01)

Matthew, on his way to school: *"do two more levels… add assault rifle… every
question you answer gives you five bullets but the bullet usually gives less
damage… if you headshot the alien, or your torso or the legs, vary the health
there in some way. But headshot shouldn't be like one shot."* Then the new one:
*"you have to answer three questions when you throw a grenade, the whole world
freezes before it explodes, and you just get the grenade back in your inventory
if you fail."* And a thinking job — multiplayer, and joining all six decks into
one walkable ship — explicitly **not** to be built yet.

He was away all day, so the three questions left open from the levels 5/6 plan
were answered rather than asked: alien health 30 → 40 yes, the rifle's leg
penalty as designed, build it.

### Where you hit them, and the number that makes it work

Alien health went 30 → 40 **because at 30 the feature was impossible**. A
blaster head shot and a body shot both killed in two, so the head zone would
have existed and changed nothing. 40 is the smallest number that makes three
zones three different answers:

                   head x1.75    torso x1.0    legs x0.55
    blaster (15)   26.25 → 2     15   → 3      8.25 → 5
    rifle    (8)   14    → 3      8   → 5      4.4  → 10

    head then body  = 41.25  DEAD in two
    head then legs  = 34.50  still standing
    three body      = 45.00  DEAD in three

A head shot saves exactly one shot **and only if the follow-up is a good one**.
Head then legs is worse than simply aiming at the chest — which is Matthew's
"you also had to hit the legs" idea the right way round.

⚠️ **THE HEAD BAND HAD TO BE A TENTH OF THE SPRITE, NOT A QUARTER, AND NOTHING
ABOUT THE PICTURE SHOWED IT.** An alien is 0.58 squares tall and your eye is at
0.5, so a crosshair at rest crosses its body 0.138 down from the crown — the
same fraction **at every distance**, because the distance cancels. With a
quarter-height head band the resting shot was therefore ALWAYS a head shot:
anyone standing still two-shot everything, "three body shots" never happened to
a single player, and the three zones collapsed back into the one they replaced.

The fix is 0.10, and the real fix is the **check**, because this is not visible
in any one constant — it falls out of the alien's height, the eye height and
the band together. There is now a permanent rule that the resting crosshair
must be on the torso, with three decimal places of clearance from the head
band so recoil cannot flip it.

What that costs: at ten squares the head band is under three pixels of a
twenty-eight-pixel alien. That is perspective doing its job — the reticle names
the zone BEFORE you fire, by colour and by shape, so a head shot is a
close-range skill and at range you take the torso.

### The rifle is a trade, not an upgrade

8 damage, 15 rounds, five a right answer, 0.11 s between shots.

**Per question the blaster wins** (3 × 15 = 45 against 5 × 8 = 40). **Per second
the rifle wins by a lot** (73 against 43). So the blaster is the weapon when
questions are scarce and you can pick your shots, and the rifle is the weapon
when three of them are already running at you. Five rounds is exactly one torso
kill — one question, one alien — and that is the number the whole weapon was
balanced to produce. Both of those are checks now, because the moment either
stops being true one gun is dead weight.

A third of the recoil per round, because it fires three times as often and the
aim is tested against that same horizon. ⚠️ **A phone has no "3" key**, so
without a ⇄ button a player who picked the rifle up could never go back to the
blaster — half the choice the rifle exists to create, silently removed on the
device most likely to be used.

### The grenade quiz

G no longer throws: it pulls the pin, and the deck stops. One line does the
freezing — `frame()` only runs `update()` in play and reload — so the aliens,
the bolts, the fuses and the head bob all stop together rather than a pause
flag being threaded through everything. Three right answers and it flies; one
wrong and the pin goes back in and you keep it.

⚠️ **A FREEZE YOU CAN SUMMON IS A PANIC BUTTON**, and that is the one thing
this must not become: about to die, press G, and the room politely stops
shooting while you think. Three things keep it honest, each with its own check:

- **the aim is taken when the pin comes out** and held, so the frozen world
  cannot be used to line up a throw you had not already lined up;
- **a failed quiz costs six seconds** before G works again;
- ⚠️ **the run clock keeps running while everything else is stopped.** Pace is
  30 of the 100 marks on a deck. Without that one line the freeze is free, and
  "press G to stop the world" becomes the correct way to play — the exact
  shape of the bug the grade itself had last week, where never answering beat
  answering.

The grenade is spent in exactly one place, reached only by three right answers,
so a wrong answer cannot cost the throw *and* the grenade. One wrong answer
ends it rather than finishing all three: the teaching panel has already held
for 3.2 seconds by then, so the explanation was read, and making somebody
answer two more questions for a grenade they have already lost is punishment
rather than revision.

### Deck 5 — Flight deck, and deck 6 — Hydroponics

**Deck 5** is the opposite of the cargo hold: lights all on, a 2.6-square
ceiling, and a hangar 23 by 24. Measured, you can see 50% of it from the
average spot in it against 28% of deck 4's stacks — stealth is simply not on
the table, which is the argument for the rifle rather than a paragraph saying
the rifle is good. The shuttle across the middle is what stops it being a
shooting gallery. The hangar door will not open until you are carrying the
rifle. 22 aliens, no grenades placed.

**Deck 6** is bright like 5 and broken up like 4 — 28% and 27% visibility in
its two halls — except the lights are on, so the cover is the planting rather
than the dark, and the two halls' rack rows do not line up. 24 aliens, the
densest ordinary deck in the game.

⚠️ **Deck 6's irrigation channels were written as a floor called `fWater` and
there was no `fWater`.** An unknown floor texture does not throw, it falls
back — so the channels would have shipped invisible and the deck's whole new
mechanic would have been a hint about water nobody could see. There is now a
rule that every floor a level paints must be one `textures.ts` actually draws,
and a second that a floor meant to DO something must be read by `game.ts`.
Wading now raises the SEEN bar; standing in the water does not, so it is the
splashing that gives you away, and the dry strip in the middle of the hall is
a real decision.

### ⚠️ Eleven route legs ran straight through the furniture — two on deck 1

Found by walking every leg of every route with the real collision code rather
than a flood fill. The `ROUTE` is not decoration: the wall arrows point along
it, **par time is its length**, and the play-test bots follow it. A leg drawn
through a crate means the signposted way through needs a jump and par is
measured along a path nobody walks.

Nothing had ever caught it, because the two tools that look at routes both
can't see it: the flood fill walks round cover quite happily, and the old route
bot pushed W and reported "stuck" without saying what it was stuck on. Nine
crates moved a square; deck 3's routes now thread the gap between the mess
tables instead of crossing them. **All six decks walk every leg of both routes
end to end, which decks 1, 2 and 3 never did.**

### The checks, and three harness bugs on the way

3,846 security checks, up from 2,463, and 19 sabotages were run to confirm
every new rule fails on the old code before any of them was believed.

The balance rules read every number **out of `game.ts`** rather than keeping a
copy, because a check holding its own idea of the design is a second place the
design lives and the two drift.

The big one: **"can you actually walk this deck" moved out of a scratchpad
script and into `npm run check`.** It had been run by hand against a compiled
copy of the levels that was months stale by the end. It is now a flood fill
over the real `buildWorld`, every build — every pickup, alien and area
reachable, nothing inside a wall, an exit you can reach, no keycard behind its
own door, and the rifle in front of the door that needs it (checked by walking
the deck's own area graph with that door removed).

⚠️ **Three harness bugs, all of which reported correct code as broken:**

- **A door is solid.** `buildWorld` sets `solid = 1` on every door cell and
  hangs the door off `w.door`. The first flood fill read `solid` alone, reached
  only the room you spawn in, and declared all six decks — including four that
  bots have walked for weeks — unfinishable.
- **Probing the centre of a room** called the three best rooms in the game
  sealed off, because the reactor core and the shuttle are parked in the middle
  of them. It asks whether 90% of a room is reachable now.
- **Sampling a straight line eight times a square** clips the corner cell of a
  doorway, which looked like nine routes running through walls. It takes three
  consecutive blocked samples now — 0.37 of a square genuinely inside
  something, which a corner clip never reaches and a crate always does.

And a fourth in the existing suite, which had been flaking one run in five:
`gametest.mjs` budgeted 3,250 ms of fixed sleeps for the 3.2-second wrong-
answer hold. ⚠️ **Headless Chromium runs the game at about twelve frames a
second with `dt` capped at 0.05, so the hold takes about 5.3 seconds of wall
clock** — measured at 5,226 ms on the new code and 5,344 ms on the old, so it
was never my changes. It waits for the panel now instead of sleeping through
it. Four clean runs since.

⚠️ One rule had quietly stopped covering half of what it claimed: the
controls-card check matched `G: (?:throw a )?grenade`, exactly the two strings
that existed the day it was written, and the moment the desktop line became
"G: pull a grenade pin" it matched one card out of two and still reported
success. It matches on the shape now and requires both cards.

### A design bug the browser caught that reading never would

Jumping ahead to a deck handed you the rifle if **that deck** places one — which
is the right rule for grenades (a consumable: does this deck use them?) and the
exactly wrong one for the rifle. Deck 5 is the deck that places it, so starting
there put it in your hands at the spawn, skipped the arms locker, and made the
hangar door's entire reason for being gated disappear. It reads off the decks
**before** this one now.

### Verified

`npm run check` fully green — 188,027 content, 1,239,302 geometry, **3,846**
security, 59,200 slide-deck, 9,892 recommendation, 2,715 pacing, 43
question-review, 96 calculator, 32 saved-answer, 8 badge, 25,322 game-question
and 248 ship's-log checks; `tsc` and `eslint` clean. In a real browser: **50 new
checks** on the zones, the rifle and the grenade quiz (including that the deck
really is frozen — an alerted alien moves 0.0000 squares in 1.2 s — and that
the run clock really is not), **12 route walks** over all six decks with the real
movement code, 42 grenade, 44 game, 25 touch, 25 title-card (now all six decks),
22 log, 21 teaching and 18 quiz-panel checks, with no console errors.

### Multiplayer and the one ship — thinking only, as asked

Written up in full in `claude/multiplayer-and-one-big-ship.md`. The headline:
**joining the decks is nearly free technically and expensive in design**, and
**multiplayer is the other way round**.

Measured: all six decks together are 8,816 squares and one `update()` on the
flight deck takes **0.045 ms**, so a combined ship is about six times the grid
and three decimal places inside the budget. A raycaster costs one ray per
screen column, so map size barely touches drawing. What breaks is everything
built on "a deck is a unit" — the ship's log, the grade, par, the compass, the
controls card, `dim` — plus the fact that all six decks are authored from 0,0
and overlap.

⚠️ **And the number that decides multiplayer is not a netcode number.** Supabase's
free plan allows 2 million realtime messages a month, and a broadcast counts as
one message sent **plus one per client that receives it**. At the ~15 updates a
second a shooter needs, two players is 60 messages a second: **about nine hours
of two-player play a month, in total, across the whole site**, with no overage
— it stops rather than charging. Four players is two hours. So the live quiz's
polling model cannot be reused here at any tick rate. What works is peer to
peer with Supabase only introducing the players (about twenty messages a
match), or a small WebSocket server of our own somewhere that can hold a
connection open, which Vercel cannot.

## Bug check of the cargo hold, grenades, teaching, the grade and touch (2026-09-30)

Matthew: *"Run a full bug check in the new levels and new features added"*.
That is the four commits `4c59747` (level 4 + grenades + shooting), `90a4493`
(the teaching panel), `b972d7c` (drops, grade, ship's log) and `b5e978d`
(touch controls). Levels 5 and 6 are still a plan, not code, so there was
nothing in them to check.

**Method, because it is the part worth keeping.** Baseline green first, so a
failure later means the fix and not the ground moving. Then four read-only
audits in parallel. Then — and this is the rule — *every* lead reproduced in a
real browser before a line was changed, with the game's own animation loop
cancelled and its state stepped by hand, so the measurement is of the game and
not of my patience. Fix. Re-run an inverted version of each reproduction.
Add a permanent check, and confirm the check FAILS on the old code before
believing it.

Two audit findings were wrong and were thrown out after measuring. The touch
buttons were reported as 43.6 CSS px, below the 44 minimum, by taking the
page's `px-4` off the viewport width; the frame actually gets the full 568, so
they are 46.1. Arithmetic is not measurement.

### The worst one: a grenade you could not see, killing you

Throwing a grenade with your back to a shelf killed you outright with nothing
on screen. The spawn is 0.35 squares in front of the player, `pushOut` only
keeps the player's CENTRE 0.22 clear of a wall, so against shelving the
grenade was created INSIDE the solid: every move was refused, the wall was
nearer to the camera than the grenade so it was never drawn, and two seconds
later the fuse ran out inside your own hip. Measured at (24.77, 8.5) facing
level 4's stacks: travelled 0.0000 squares, health 100 → 0, mode `"dead"`.
It now tries 0.35, then 0.26, then 0.18 and takes the first that is free.

### The other twelve in the game

Exposure was never reset by `loadLevel`, so you walked into the dark cargo
hold still lit from sprinting into the lift — visible from twelve squares.
Shake and recoil decay only inside `update()`, which stops when you die, so a
death by your own grenade left the card jittering for ever. The AIM was tested
against a horizon that included the random shake jolt — ±12 px of fresh
`Math.random()` every frame against a 29 px alien; the picture still shakes,
the shot no longer does. The touch stick survived a level change and a blur,
so a finger still down walked you off the new spawn. Pressing 1 during the new
3.2 s wrong-answer hold put the knife away, because the hold is still "reload"
mode and the digit fell through. An empty blaster refused instead of swinging
— and there is no "1" key on a phone, so a player out of cells had no attack
at all. A held key repeated thirty times a second. The controls card is only
drawn for the deck you START on, so walking into the cargo hold from deck 3
never mentioned G — said over comms now. On touch, FIRE and JUMP were still
hit-tested behind a reload quiz while not being drawn, so a resting thumb
spent the cell you were answering questions to earn. Any tap dismissed the
death and grade screens instantly, and you are usually mid-tap on FIRE when
you die — 0.9 s lock now. A stomp could ask the same question twice. A dropped
cell spawned at the corpse's exact coordinates.

### The phone, measured on a sideways iPhone SE

⚠️ **The quiz answer boxes were 24 CSS pixels tall** — the fourth sub-44 px tap
target this site has shipped, and the only way to answer a question on a phone.
Now 45.3. The model answer that the whole teaching commit exists for was
**7.5 CSS px**; now 13.3, with the question at 16.0 and the answers at 14.2.
The panel told phone players to "Press 1–4" and "SPACE to carry on". The
stick's entire travel was 24 CSS px, so the walk band was 17 px and any
decisive push was a run — on the deck where walking quietly *is* the mechanic.
The "turn your phone sideways" notice did not block taps, so the game ran
behind it with half its controls off the picture. The full-screen button is
now hidden where the browser refuses it, because iOS Safari will only put a
`<video>` full screen and it was a button that visibly did nothing.

⚠️ **The rule this keeps proving:** every HUD size is in VISOR pixels and the
visor is scaled DOWN. A sideways iPhone SE gives the 1280-wide visor 568 CSS
px — scale 0.4437 — so 44 CSS px is 99 visor px. Anything written in visor
pixels without dividing is a guess.

### Level 4

The third ordnance grenade was standing on a crate. A pickup is collected
within 0.55 squares and a standing player cannot get within 0.62 of a crate's
middle, so it could not be picked up at all. New permanent security check: no
pickup may sit on cover, a block or a door — confirmed to fail on the old
placement before the crate was moved.

### The grade punished trying

Found by running `scoreRun` over real numbers rather than reading it. Never
opening a quiz scores the middle of the accuracy marks — no evidence either
way. With RAW accuracy, one wrong answer therefore scored 0 and cost 20 marks,
and a timed-out question counts as wrong. Level 1, deck cleared, 90 seconds:

    never presses R at all        80  (A)
    answers 10, gets 5 right      80  (A)   <- identical to never trying
    answers 1, gets it wrong      60  (B)   <- -20 for trying once

On a revision site that is the one thing a grade must never say. Accuracy now
fades in over the first six questions: one wrong answer costs 3, a right one
gains 3, and both ends stay reachable — a perfect run is still 100 and a run
of wrong answers still reaches 0. Same confidence device `daily-practice.ts`
uses to rank topics, ramped rather than permanent, because a grade has to
reach both ends and a ranking does not.

⚠️ **"Your best run on each deck" was never a run.** `foldRun` takes the
maximum of each column independently, so a slow careful run and a fast reckless
one produce a row — B, 0:35, 8 aliens, 100% right — that nobody played. They
are records, one per column, and the page and the finish screen now say so.

Also in the log: `scoreRun` guarded `par` alone, by name, because that is the
one a check had caught — `right=10/wrong=-5` scored 140 out of 100, and
`Number.isFinite(1e308)` is true while `3 * 1e308` is Infinity, so the guard
needed a ceiling as well as a floor. One non-finite `seconds` destroyed a
deck's whole history, because NaN through `Math.min` stringifies as `null` and
`parseLog` then rejected the entry, runs and kills and accuracy with it.
`parseLog` capped at 40 entries BEFORE validating, so forty junk keys hid every
real deck. And "Delete my progress history" did not touch the ship's log
sitting directly above it — a promise the page could not keep.

### Checks that could not fail

⚠️ Three of the four checks shipped with the teaching panel could not fail.
The "no mid-word cut" rule tested for whitespace followed by a non-space,
which is true of every multi-word string on earth. Replaced with real
assertions against `whyFor` itself. Two more of the same kind turned up while
building this pass's own tools: a quiz-panel sweep that read canvas alpha,
which the visor paints edge to edge, so it always reported the whole screen;
and a title-card probe reading one pixel, which failed on correct code once
the card legitimately grew over that point. The panel check now records the
drawing calls and diffs the list between a frame with a quiz and one without,
and the title-card check asks a functional question instead: a tap where FIRE
lives must start the game and must not fire.

**A check that cannot fail is worse than no check**, because it is counted in
the total and read as coverage. Three instances in one pass.

**Verified.** `npm run check` fully green — 188,027 content, 1,239,302
geometry, 2,463 security, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, 8 badge, 25,329
game-question and 248 ship's-log checks; `tsc` and `eslint` clean. In a real
browser: 15 checks re-running every confirmed bug against the fixed code, 12
measuring the quiz panel's drawn extent on a phone and a desktop, 0 touch
targets under 44 px at iPhone SE and iPhone 13 sizes, and the existing 42
grenade, 21 teaching, 22 log, 25 touch, 17 title-card, 13 route and 953 static
level checks still green, with no console errors.

Two commits, `1050661` and `d5c7c93`, sent as patches (the sandbox cannot
push).

## Three things the game was missing: teaching, a point to fighting, and a phone (2026-09-29)

Matthew: *"do you have any ideas how we can improve the current game we have?"*
Five were offered; he picked three, and they are in, one commit each.

Two facts were checked before offering any of them, rather than asserted:
a wrong reload answer DID light the right button green — for 0.7 seconds — and
`game-questions.ts` was throwing the site's model answer away entirely.

### 1 · The game tested you and never taught you

The site stores a model answer for every question, often with the working
("32, because 2 x 2 x 2 x 2 x 2 = 32"). The game only ever sent the four button
labels. Now `whyFor()` passes it through as `why`, the panel draws it under the
choices after a WRONG answer, and the hold goes from 0.7 s to 3.2 s. SPACE
skips it — checked BEFORE the jump handler, or space would make you jump while
the panel was up. A right answer is untouched: 0.7 s, no explanation, keep
moving. **100% of the 3,589 askable questions carry one.**

⚠️ **A model answer that only restates the button is worse than none**, because
it teaches people to ignore the panel. "About 100" under a button reading 100
begins with the word "about", so testing whether it STARTS with the answer lets
it through; the test is to take the answer out of the sentence and see whether
ten characters of substance are left.

⚠️ **And trimming a long one to whole sentences can leave ONLY the button
text.** Caught by the new check on a real maths question whose first sentence
IS its own multiple-choice option and whose teaching is all in the second. It
now cuts at a word instead and marks it with an ellipsis: the start of a real
explanation beats a sentence that says nothing.

### 2 · There was no reason to fight anything

Killing an alien gave nothing — no ammo, no score, nothing recorded — so
sprinting past everything was optimal, which is why deck 1 to 3 took seven
minutes. Three changes:

**Drops.** A defeated alien leaves ONE cell, two times in five. The arithmetic
is the whole design: shooting one costs TWO cells and returns 0.4, so the
blaster is still paid for by answering questions and nothing else — while a
knife kill or a stomp costs no cells, so creeping up on something is the only
way fighting pays. The incentive is "it is worth engaging", not "shoot more".

**A grade out of 100** on the finish screen: accuracy 40, aliens cleared 30,
pace 30. ⚠️ Accuracy is the biggest share on purpose — this is a revision site,
and a grade paying more for shooting would say the opposite. Never answering a
question scores the MIDDLE, not full marks, or "press R, never" would be the
fastest route to an S. Par time is derived from the level's own route rather
than written per level, so it cannot go stale when a corridor moves.

**A ship's log** — best grade, time, kills and accuracy per deck — on the
finish screen and on /progress.

⚠️ **It lives in localStorage, not the `activity` table, and that is a
decision rather than laziness.** A new `kind` means widening a CHECK constraint
in Supabase, and this project already lost a week to exactly that: every
completed test was silently refused by Postgres for weeks while the site showed
no error (2026-08-20). A game score is not worth that risk, and it genuinely is
a fact about one device. The cost is stated in the file: a best time set on a
laptop does not follow you to a phone.

`check-ships-log.mjs` (165 checks) covers the grade's properties and the
parser's refusal to hand the page anything broken. ⚠️ It caught a real one: a
NaN par produced a NaN score, because **`par <= 0` is false for NaN**.

### 3 · Phones

A stick for moving, a drag anywhere else to look, and FIRE / JUMP / R / E / G
as circles. Drawn on the visor canvas rather than as HTML over it, because the
picture is letterboxed inside whatever shape the phone is and a CSS-positioned
button drifts away from the view it belongs to. A quiz is answered by tapping
the answer, hit-tested against the rectangles `drawQuiz` RECORDED while drawing
them — their position depends on how many lines the question wrapped to, and a
second calculation of that is a second thing to get wrong.

⚠️ **THE CONTROLS WERE BELOW THE FOLD.** A 16:9 view across the full width of a
sideways iPhone 13 is 812×457 inside a 390px-tall screen, so the stick and FIRE
sat 67 pixels off the bottom of the screen and no tap could ever reach them.
Found because a Playwright tap did nothing while a hand-dispatched TouchEvent
worked — `elementFromPoint` returned nothing, because the point was off-screen.
The frame is now capped to the viewport height on a coarse pointer and scrolls
itself into view on start. iOS Safari will not put an arbitrary element full
screen, so a phone stays in the page and the page has to fit it.

⚠️ **And the buttons were under the 44px minimum — for the third time on this
site.** The radii are in VISOR pixels and the visor is scaled DOWN to fit the
phone, so r=40 came out at 35 CSS px on a sideways iPhone SE. The small ones
are now r=52, which is 46px on the smallest screen the game runs on.

Detected with `(pointer: coarse)`, never a screen width — a touchscreen laptop
is wide and still has no key for R. Pointer lock is never requested and losing
it no longer pauses. Running is pushing the stick to its edge (a phone has no
Shift), with a dead zone so a thumb resting on the stick does not walk you into
a wall for the rest of the level.

### ⚠️ A check of my own broke because its regex assumed a shape

The "no G on a deck without grenades" rule pulled the controls card out with a
regex that assumed ONE array literal. Adding a second for touch made it match
nothing, and it reported correct code as broken. Rewritten to the thing that
actually matters — every mention of the G key must sit inside a
`this.hasNades ?` ternary — which no layout change can fool. Confirmed to bite.

**Verified:** `npm run check` fully green — 188,027 content, 1,239,302
geometry, **2,418 security**, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, 8 badge, 25,389
game-question and **165 ship's-log** checks; tsc and eslint clean. In a
browser: **21 teaching checks**, **22 drop-and-log checks** (including a
corrupt log not breaking /progress), **24 touch checks on a real touchscreen
context** at iPhone SE and iPhone 13 sizes, and the existing 45 game, 42
grenade, 17 title-card and 13 route checks all still green.

**Not done from that list:** drawing the game's questions from the student's
WEAKEST topics using /today's recommender (the one with the biggest
educational payoff for the least code), a second kind of alien, and the boss.

## Level 4, grenades, and shooting that feels like something (2026-09-28)

Matthew, walking to school: *"make another level that will be themed as the
storage level where you also have to be sneaky, also in that storage add a
granate that will one shot it in epicentre (very close to the ailien) and will
hurt if in a metre or two away. Also I want you to make the shooting system
look a bit more energetic and lively in a way."* Three things, all in. He was
unattended, so every choice below was made rather than asked about.

### ⚠️ A DARK ROOM FULL OF CRATES HIDES NOBODY

The obvious storage level is a warehouse of crates with the lights off, and it
would not be a stealth level at all, for two reasons that only show up once you
try it:

**Cover you can see over is not cover.** Every crate in this game is
`COVER_H = 0.34` and your eyes are at 0.5. `lineOfSight` deliberately ignores
cover, because you are meant to shoot over it. So a room packed with crates has
exactly the sight lines of an empty room. Level 4's shelving is therefore
full-height `BLOCKS`, not `COVER`: measured, you can see **29% of the stacks
from the average spot in it, against 79% of level 1's cargo bay**. That number
is now a check, along with the reverse one — the lit middle aisle has to stay
clear end to end, because it is meant to be the tempting way through.

**Darkness that only changes the picture is decoration.** Sight range was a
flat 11 squares in every room on every level. It is now worked out from the
light where you are standing and whether you are still, walking or running
(`tickExposure`), and the visor shows it as a HIDDEN / SEEN / EXPOSED bar under
the reticle — the rule has to be readable or it is just the game being unfair.

    dark aisle, standing still   4.0 squares      lit main aisle, sprinting   9.4
    dark aisle, walking          5.3              the lit office, sprinting  12.0

⚠️ **Light and movement ADD; they do not multiply.** Multiplied — which is what
was written first — a dark room makes the whole term zero and sprinting is then
free, which is exactly backwards. Levels 1–3 are almost unchanged by this,
because their rooms are bright: 12 squares running, against the old flat 11.

### The grenade, and the shape Matthew described

`NADE_KILL_R = 0.9`, `NADE_HURT_R = 2.4`, 60 damage at the inner edge falling to
nothing at the outer one. An alien has 30 health, so **the outright kill reaches
about 1.65 squares and the last three quarters of a square only hurts** — "one
shot in the epicentre, hurts a metre or two away", with a square standing in for
a metre.

Four decisions inside that:

- **It goes off on its fuse, not on contact** (2 seconds, and it bounces), so it
  can be banked round a corner or rolled down an aisle. A contact grenade is
  just a slower bullet.
- **The blast is line-of-sight gated**, so a shelf between you and it stops all
  of it — for the aliens and for you.
- **It catches you at the same shape, harder**: 85 at the centre. Thrown at your
  own feet it takes you to 15 health. A grenade you cannot hurt yourself with is
  a free button.
- **They are scarce pickups, never rechargeable by answering.** The answer-to-
  reload loop is the whole point of the game; a grenade you can quiz your way
  into would quietly replace it. One in plain sight on level 4, one in the
  stacks, three behind the false wall, and you can carry three.

The bang alerts everything within ten squares whether it saw you or not, which
is what stops "grenade first, ask later" being the whole level.

### Shooting: the same bullets, a lot more to look at

Nothing about damage or accuracy changed. What was missing was any evidence that
a shot had happened: one beep, a two-frame flash, and an alien that lost 15
health somewhere off screen.

- **A tracer** — seven bright puffs along the line of the shot. ⚠️ Each one's
  scale grows with its distance, so they all come out the SAME SIZE on screen
  and read as one straight streak; at a fixed scale the nearest is drawn
  enormous and the shot looks like a firework going off in your hand.
- **An impact spark** where it lands, on the alien or on the wall.
- **Recoil as a spring** rather than a fixed offset: the view kicks about 3.4px
  and settles in half a second. It moves the AIM too, because the crosshair is
  tested against the horizon the last frame actually drew.
- **A hit marker** on the reticle, and a bigger red one for a kill — the one
  piece of feedback that says a shot LANDED rather than went past.
- **Layered sound.** `beep()` alone is a tone, and a tone sounds like a toy. A
  shot is now a crack, a thump under it and a hiss of filtered noise on top
  (`noise()`, synthesised like everything else here — no audio files).
- Screen shake on a shot and, much harder, on an explosion.

⚠️ The renderer can only move the whole picture by its HORIZON, so recoil and
shake ride on the pitch. That is also why `Drawable` grew `scale` and `alpha`,
and why a see-through sprite does not write depth: an explosion's glow should
light things up, not hide them.

### Level 4 — Cargo hold

Lift → intake bay → the stacks → loading office (the keycard) → freight lift,
with three ways east: the lit main aisle, the dark perimeter walkways, and a
floor duct out of the intake bay that comes up behind the shelving. 15 aliens,
four of them with their backs turned. The ordnance locker — three grenades and
three guards — is behind a false wall, and nothing needs it.

The level picker on the play page is now **derived from `LEVELS`** instead of
being a hand-typed list of three, which is the second place this codebase has
had to stop keeping the same fact twice.

### ⚠️ Grenades belong to the deck that has them, not to the game

Matthew, after seeing the first version: *"if anything add granates in the
storage level that is new, not everywhere."* He was right, and what had leaked
was not the weapon — no other level places one, and the visor's grenade badge
only appears once you are carrying one — it was the WORDS. Every level's
controls card said "G: throw a grenade" and offered the sneaking tip, on decks
where you can never have a grenade and the lights are all on.

Both are now read off the level itself rather than written down:

- `hasGrenades(def)` is simply "does this level's SPRITES contain one", and it
  decides the controls card AND what jumping ahead hands you. That replaced
  `start >= 3`, which was the level number written into the code — true today
  and quietly wrong the moment a level is inserted.
- `dim` is the average of the level's own baked light map. Measured: 0.86,
  0.83 and 0.75 for decks 1–3 against **0.49** for the cargo hold, so the 0.6
  threshold sits in clear air rather than on a judgement call.

Four new checks, each confirmed to fail when its fix is removed: a level that
places grenades must place at least two (one lonely grenade on a deck is a
player who never finds it); the controls card must gate G on `hasNades`;
jumping ahead must not hand one out by level number; and — the useful one
beyond this ask — **every sprite `t` a level places must be something game.ts
actually does something with.** A typo'd pickup draws nothing, picks up as
nothing and throws no error, so the level looks finished and one item in it
silently does not exist. 2,415 security checks now.

⚠️ **`drawScreen` does not wrap** — it sizes its panel to the widest line, so
one long line of controls pushes the card off both edges of the screen. It was
already within about 20px of the edge before the grenade line was added. It now
shrinks the text to fit, and a browser check measures the panel's real pixels at
every level (19..1260 of 1280 on the cargo hold, 26..1140 on the others).

### ⚠️ A HINT LONGER THAN FOUR LINES IS NEVER SAID, AND NOTHING SAID SO

`drawComms` wraps the mascot's line at 360px and takes the first four lines. A
longer message is not clipped visibly — the end simply does not exist. Level
4's intro ended mid-word at "until yo", and it was found by looking at a
screenshot, which is not a method that scales. `check-security.mjs` now works
out how many lines each `INTRO`, `HINT` and `LOCKED_HINT` in every level needs
and fails if it is more than four (2,415 checks now, up from 2,334).

⚠️ **The first version of that estimator was 20% too NARROW**, which is the
useless direction — it would have waved through a message that really needed
five lines. Checked against a real canvas over all 37 messages in the game: the
advances now used are never under the real width and at worst count one line too
many, so the check can nag but cannot miss.

### ⚠️ Four "failures" in the first test run were the test, not the game

The game's own `requestAnimationFrame` loop keeps calling `update()` between one
`evaluate()` and the next, so by the time an assertion looked, the grenade had
already bounced off a wall, the recoil had already settled to zero and an
alerted alien had walked out of the crosshair. Every one of those reads as a bug
in the game. The fix is one line — cancel the game's frame loop and drive
`update()` by hand — and it is the same standing lesson this file has recorded
seven times now: **check the harness before believing the bug.** A fifth was
real sloppiness: the blast was being set off at the alien's own feet in every
falloff test, so of course everything died.

**Verified:** `npm run check` fully green — 188,027 content, 1,239,302 geometry,
**2,415 security**, 59,200 slide-deck, 9,892 recommendation, 2,715 pacing, 43
question-review, 96 calculator, 32 saved-answer, 8 badge and 25,335
game-question checks, tsc and eslint clean. Plus, in a real browser: **42 new
checks** (the damage shape at 0.3, 1.4, 2.1 and 3.0 squares, a wall shielding
both of you, the bang waking a neighbour, carrying grenades between levels, the
pickup cap, the tracer and muzzle flash, recoil peaking and settling, the hit
and kill markers, the four exposure figures above, an alien that cannot see you
in the dark and can when lit, the keycard, the locked lift and the false wall),
**13 route checks** walking every level's main and alternative route end to end
with the real movement code, **17 title-card checks** (the right keys offered on
the right deck, and the card fitting the screen), the **46 existing game checks** still green on
levels 1–3, the fuzz bot clean on all four levels, and **953 static level
checks** (every area, pickup and alien reachable, nothing inside a wall, no door
that joins only one room, the keycard not behind its own lock).

**Not done:** the boss, phones and touch controls, a leaderboard. And nobody has
played level 4 for fun yet — bots finish it, which is not the same thing.

## Search finds the whole site now, not just topics (2026-09-27)

Matthew: *"modify the search bar a bit. So you can search up the different
buttons. And not just the topics. For example, if you write teacher tools, it
gives you the teacher tools."*

He is describing a real problem with how this site has grown. Teacher tools,
the live quiz, clans, the wardrobe, today's practice, the accessibility
settings, the exam-board picker — each is reached from a button on exactly one
page, and on a phone most of those buttons live inside a menu. Search knew
about 285 topics and nothing else, so if you did not already know where a
feature lived, nothing could tell you.

### What is searchable now

`app/lib/siteSearch.ts` holds one index of three kinds of thing:

- **21 hand-written pages** — the tools, the settings, the account pages.
- **62 per-subject destinations**, derived from SUBJECTS: every subject page,
  plus its test, its past paper and its statistics. "maths test" and "physics
  past paper" were three clicks deep with no way to search for them.
- **285 topics**, exactly as before.

Results come back in two labelled groups, Pages then Topics, up to eight in
total, and whichever group has nothing to show gives its room to the other.
They are kept apart rather than merged because they are different KINDS of
answer — "take me to the wardrobe" and "teach me circle theorems" are not
competing for one slot, and a merged list makes the one you wanted depend on a
scoring tie-break nobody can see.

Typing nothing now offers four places instead of an empty panel. A search box
that shows nothing until you guess a word cannot teach you what it knows.

### ⚠️ Three things that needed deciding rather than coding

**The page list is hand-written, and that is a real exception.** This codebase
normally refuses hand-written lists — teacher-tools.ts derives which topics
have diagrams rather than listing them, for the standard reason. Topics can be
derived because SUBJECTS already exists. There is no equivalent source for
"what a page is FOR": a route folder knows a path, and a result reading
`/teacher-tools/questions` would be worse than no result. Somebody has to write
the sentence. What stops it rotting is a check (below) rather than discipline.

**`keywords` matter more than they look.** People search for what a thing
DOES, not what this site decided to call it: "kahoot" for the live quiz,
"dyslexia" for the accessibility settings, "aqa" for the exam board, "xp" for
the progress page, "outfits" for the wardrobe. A search that only matches our
own vocabulary only helps people who already know it.

**⚠️ /early-access is deliberately NOT searchable.** It is the developer
preview behind a code, and it is kept out of robots.ts for exactly the same
reason — listing a hidden page advertises it. Search is a list a visitor reads,
so putting it there would undo the gate.

Pages that need an account are hidden from anyone logged out, and the login and
register pages are hidden from anyone logged in. `SiteHeader` passes
`signedIn`. A result that cannot be opened is worse than no result.

### The check that stops the list going stale

check-security.mjs (2,334 now) walks every `page.tsx` in the app and fails if a
route is neither searchable nor on a short list of deliberate omissions, each
with a written reason — the early-access pages, `/admin/reports` (searchable
would confirm it exists), the reset and forgot-password pages, the three
unfinished pro-previews. It also fails if the index points at a route that does
not exist, and it asserts the founding case directly: **searching "teacher
tools" must return teacher tools first.** A scoring change that buried it under
fifteen subject pages would pass every structural check.

⚠️ **The first version of that check threw the dynamic routes away** and then
reported all sixty per-subject entries as pointing at pages that do not exist.
`/subjects/maths/exam` is served by `app/subjects/[subject]/exam` — a real page,
reached through a variable segment. A checker that cannot read the router's own
convention will confidently fail correct code.

⚠️ **And `SEARCHABLE_PAGE_HREFS` was built from the wrong half of the index**,
so the check reported `/subjects/science` and `/subjects/languages` as missing
when they were in fact there — a check lying about the thing it guards, which
this file has now recorded more than once.

### ⚠️ Searching "wardrobe" returned THE FIRST WORLD WAR

Found by driving it in a browser, not by reading it. Ranking tolerates plurals,
because people type them: a typed word matches an indexed word if either starts
with the other. With only a three-letter floor on the reverse direction,
"wardrobe" starts with "war" — so a history topic answered a query about
Pixel's outfits. The reverse direction exists for a plural or a short suffix
and nothing more, so the typed word may now be at most two characters longer
than the word it matches. "diagrams" still finds "diagram"; "wardrobe" no
longer finds "war". Regression checks cover wardrobe/war, classroom/class and
password/pass.

⚠️ Before that, **searching the plural of a page's own name ranked it no higher
than every page that merely mentions the word** — "diagrams" put Teacher tools
above the Diagram library, on a tie. That is what the bidirectional match was
added for in the first place.

**Verified:** `npm run check` fully green — 188,027 content, 1,239,302
geometry, **2,334 security**, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, 8 badge and 25,272
game-question checks, tsc and eslint clean. Plus **33 browser checks**: the "/"
shortcut, the suggestions before typing, fourteen queries landing on the right
page, topics still winning when a topic is typed, Enter and the arrow keys
walking both sections as one list, no account-only page offered to a logged-out
visitor, the empty-result message, no overflow at 320px and a 44px row on a
phone, zero console errors.


## 1,000 new maths questions, and ten questions at a time (2026-09-25)

Matthew: *"add a lot of new questions to Maths since it is necessary for this
specific subject… add 1000 new maths questions spread out on all the different
topics. But the proportions of each topic to questions should be reasonable…
for algebra there is much more need for questions then geometry."* Plus a
**"new questions" button on the revision page of each topic**.

Maths goes from 722 practice questions to **1,722** — 389 multiple choice, 224
self-marked, 220 flagged Higher tier. Every other subject is untouched.

### The split, and why it is not even

He is right that algebra needs more than geometry, and the reason is two
separate things pointing the same way: algebra is a bigger share of a real
paper (about 30% of Higher), and it is the strand where repetition actually
works — factorising twenty quadratics makes you better at factorising, whereas
doing twenty perpendicular-bisector constructions mostly makes you bored. So
the weighting follows exam share AND how much a skill rewards drilling.

    algebra-basics                  +90   →  128      angles-and-2d-shapes    +40 →  78
    equations-and-inequalities      +85   →  123      similarity-congruence   +35 →  73
    fractions-decimals-percentages  +80   →  118      circle-theorems         +32 →  70
    quadratics-and-sequences        +80   →  118      vectors-transformations +32 →  70
    ratio-and-proportion            +75   →  113      constructions-loci      +26 →  64
    straight-line-graphs            +65   →  103      revision-exam-practice  +25 →  63
    pythagoras-and-trigonometry     +55   →   93
    indices-and-standard-form       +50   →   88      Algebra strand    320 of the 1,000
    probability                     +50   →   88      Geometry strand   265
    number-and-place-value          +45   →   83
    perimeter-area-and-volume       +45   →   83
    statistics-and-charts           +45   →   83
    compound-measures-and-rates     +45   →   83

Written by eleven parallel agents against a written brief (every rule
`check-content.mjs` enforces, the notation conventions, the marking rule) and
inserted with the repo's own `scripts/expand-topic.mjs`, so no agent ever
edited the 7,000-line content file and none could collide with another.

### ⚠️ HOW THEY WERE CHECKED, BECAUSE AN AGENT'S OWN REPORT IS A LEAD, NOT A VERDICT

Each writer reported its own arithmetic clean. This project has recorded three
occasions where that was not enough, so the real check is a **blind re-solve**:
184 of the 889 new auto-marked questions — every fifth one in every topic, so
the sample is spread rather than clustered — were handed to five fresh agents
as question text ALONE, with no answer and no accept list, and solved from
scratch. Their answers were then compared against the site's accept lists
through the site's own `normalise`.

**184 of 184 agreed.** Nothing in the sample is wrong.

⚠️ **The automated parser that reads the sums inside model answers reported 122
mismatches and every single one was the parser** — the fourth entry in this
project's standing lesson. It read "3/36 = 1/12" as "3/36 = 1" (it took the
numerator of the stated value and stopped), "−7 − 12 = −19" as "7 − 12 = −19"
(the lookbehind ate the leading minus), "½ × 9 × 6 = 27" as "9 × 6 = 27" (the
coefficient was not a digit), and on a chain "2⁻³ × 2⁵ = 1/8 × 32 = 4" it
paired the wrong two sides. Rewritten to read a whole chain and require every
side to agree, it checks 62 chains and skips 975 it cannot read without
guessing — an honest small number, and the blind re-solve is what actually
carries the weight here.

### Six questions the blind solvers improved

None was a wrong answer; all six were questions where a second right answer was
reachable, which on a marked question is the same problem:

- *"the congruence condition that uses two angles and a corresponding side"*
  describes **AAS** exactly as well as ASA. Now "the side between them".
- *"Two consecutive whole numbers multiply to give 156"* — −13 and −12 do too.
  Now "consecutive positive whole numbers".
- A transformations option read *"At the origin"*, which is true whenever the
  point started there. Replaced with adding the magnitudes, a real slip.
- *"hypotenuse 13 cm and an opposite side of 5 cm, calculate the angle"* never
  said which angle: 22.6° and 67.4° both answer it.
- *"the best estimate of 59.4 × 0.412"* — the distractor 59 × 0.41 is genuinely
  closer than the intended 60 × 0.4. Now asks which rounds to 1 s.f.
- *"the perimeter of a semicircle"* is a standing ambiguity. Now says
  "including the straight edge".

Five money answers also gained the short form, so `2.4` is accepted alongside
`2.40` — the same number, so the accept-list rule is untouched, and a student
who leaves off a trailing zero has not made a mistake.

### "New questions" — ten at a time

Every practice question in a topic used to be on screen at once. Fine at 18,
awkward at 38, and impossible at 128: a page that opens with a hundred
questions is a page nobody starts. So `Practice.tsx` deals the pool out in sets
of ten and the button moves to the next set, wrapping at the end. Every topic
on the site gets it, not just maths.

Three decisions inside that:

- ⚠️ **The next set, not a random one.** Ten at random each press would hand
  back questions already seen while others were never shown at all. Walking the
  pool in order means the button always delivers something genuinely new until
  the whole topic has been offered. The browser test asserts exactly this: 13
  presses on algebra-basics show all 128 questions with no repeat.
- ⚠️ **The order is shuffled once, seeded by the topic's name.** Questions are
  written in blocks — ten on simplifying, then ten on factorising — so ten
  CONSECUTIVE questions would be ten of the same thing, and blocked practice is
  measurably worse for retention than mixing skills. Seeding from the topic
  name rather than the clock is what keeps the server's HTML and the browser's
  first render identical (the hydration bug `shuffleWithSeed` exists for).
- ⚠️ **State is still keyed by a question's position in the FULL pool**, never
  by where it sits on screen. The flashcard deck once counted a card by its
  SLOT and Shuffle moving a card into a used slot made it stop counting.
  Identity belongs to the question.

Which set you are on is remembered on this device, beside the saved answers —
coming back to a topic and being dropped at set 1 with every question already
ticked is the whole reason it is stored. The score line now counts the ten on
screen; "3 out of 214 marks" would be true, useless and quietly demoralising.
The whole-topic figure moved to the line under the button.

**Verified:** `npm run check` fully green — 188,027 content, 1,239,302
geometry, 1,450 security, 59,200 slide-deck, 9,892 recommendation, 2,715
pacing, 43 question-review, 96 calculator, 32 saved-answer, 8 badge and 25,300
game-question checks, tsc and eslint clean. Plus **41 browser checks** on the
button (ten shown, numbering restarting at 1, all 13 sets distinct, wrap-around,
the set surviving a reload, a typed answer surviving a trip round the whole
pool, the score scoped to the set, 44px tap target and no overflow at 320px,
zero console errors) and a smoke test on biology, English and computer science
so the change is known to hold outside maths.

**A side effect worth knowing:** the alien game's question pool grew with it —
1,820 written multiple-choice questions and 1,771 built from numeric answers,
up from 1,531 and 1,357. The repeats Matthew hit in the game get rarer again.

**Not done:** nobody has had a maths teacher read the new questions, which is
the same standing risk the rest of the site carries.


## The game after Matthew played it: free aim, a knife, cleverer aliens, stashes, full screen, jumping (2026-09-22, evening)

Matthew finished all three levels — "about 7 minutes fast, 15 if I tried to
kill every single alien" — and came back with a list. All of it is in.

### Look up and down, and shoot where you look

⚠️ **Shooting was only ever along one line.** The renderer already supported a
shifted horizon, so looking up and down is a pitch offset in pixels, Doom-style
(no real 3D, so a wall never leans). What had to change is the aim: the shot
used to test only the horizontal middle of the screen, at the horizon row. It
now tests the alien's ACTUAL drawn rectangle against the crosshair — screen
middle, both axes — and the depth under the crosshair, so looking over an
alien's head genuinely misses.

### A knife, and wrong answers charge nothing

His two rules: *"they shouldn't be able to have any ammunition added if they
pick the wrong answer"* and, once the knife exists, *"you can answer only
correctly to actually shoot"*. So a right answer is +3 cells, a wrong one is
nothing (it was +1), and the fists are now a combat knife: 20 damage inside
1.3 squares, against the blaster's 15. Answer badly and you are a knife
fighter until you answer well.

### Jumping (SPACE)

Real gravity: 0.43 squares high, which clears waist-high cover exactly. You can
jump onto crates, consoles and mess tables and stand on them (the collision
ignores cover once your feet are above it, and the ground under you is the
crate top), which raises your view. You can jump over an alien, but not over a
wall, and not in the vents. SPACE still stomps when you are behind an unaware
alien — the prompt says which you are about to do.

### Aliens: cleverer and nastier, still not clairvoyant

- **They come round corners.** A breadth-first flow field to the player,
  rebuilt three times a second, so they follow corridors instead of pressing
  into the wall between you.
- **They shout.** Anything within 6 squares and in sight of an alien that spots
  you starts looking too, so you fight groups rather than a queue.
- **They sidestep** while shooting instead of standing and trading, back off if
  you crowd them, and change direction when you hit them.
- **They aim a little ahead of you** when you run, with a tighter spread, and
  fire more often (down to ~1.0 s on deck 3). Reaction is 0.45–0.85 s.
- Still no perfect aim, no dodging your shots, no memory of where you hid.

### A guarded stash on every level

⚠️ Behind a false wall (E to open), each holding three med-kits, ammo and
three or four aliens facing the door: **level 1** a medical store under the
cargo bay, **level 2** a supply locker off the exit corridor, **level 3** a
sick bay behind the storage room. Nothing needs them; that is the point.

### Full screen

Clicking to start now asks for full screen as well as the mouse, and there is a
button in the corner. ⚠️ The shell goes full screen and the 16:9 picture is
letterboxed inside it, because stretching a 16:9 world onto a 16:10 laptop
screen makes every alien fat. Measured in a browser: 1400×788 centred in
1400×950, black bars top and bottom.

⚠️ **check-security caught the corner button**: it was invisible until hover,
which the codebase forbids (a touchscreen cannot hover). Now always visible.

### The repeating questions

Matthew: *"if a person is doing year nine maths, they would have a lot of same
questions popping up."* A topic carries 5–9 multiple-choice questions, so three
topics is about twenty and one playthrough asks more than that. Two fixes, both
using only questions the site already has:

1. **Numeric written answers become multiple choice** — the real answer plus
   three wrong numbers built from it (double, half, ±1, out by a place…),
   never a value the question would accept. **1,357 extra askable questions**
   across the site, on top of the 1,531 already written as multiple choice.
   Only numbers: a wrong option has to be definitely wrong, and that is
   checkable for a number and a guess for a sentence.
2. **Topping up from the rest of the subject** when the chosen topics give
   fewer than 60, nearest years first. Every question shows its own topic, and
   the play page says how many came from elsewhere.

`scripts/check-game-questions.mjs` (20,335 checks, in `npm run check`) builds
every generated question in the registry and asserts the correct button is an
accepted answer, no wrong button is ALSO accepted, and no two buttons say the
same thing — the failure that would matter most is a "wrong" answer that is
actually right.

### The mascot sat off to one side

⚠️ Matthew: *"the character would be in the middle of the icon"*. The portrait
is deliberately bigger than its window (head and shoulders), and an element
wider than its box ignores `mx-auto` and hangs off the right. Centred by
position instead (`left-1/2 -translate-x-1/2`); checked with three mascots.

**Verified:** 46 browser checks (jump height, jumping onto a crate and the view
it gives, walking off it, looking up making a shot miss, the knife's damage and
its range, wrong answers charging nothing, plus the old 35), three clean runs;
fuzz and route bots clean on all three levels; play-through bots still finish
every level; `npm run check` green including the new 20,335.

⚠️ **A bug of mine, found by the fuzz test:** with jumping, landing on an alien
left the two overlapping. You now pass over an alien while you are above it,
and land beside it.

## Bug check of the three game levels (2026-09-22, afternoon)

Matthew, from a maths lesson: *"run a bug check in the levels you've got so
far"* (and keep everything in the cloud until he can push).

**How:** a bot played every level for real (aliens alive, reloading by
answering, stomping), once as an aimbot and once as a slower "human" (0.45 s
reaction, 2.2 rad/s turning). Every level was finished every time; the human
bot ended level 2 on as little as 8 health, so there is real challenge. Also:
a camera sweep of every room in four directions, a check that every blue
arrow on the walls points the way the route goes, and edge cases around the
quizzes. Found and fixed:

- ⚠️ **Four wall arrows pointed the wrong way.** Level 1's corridor up to the
  observation deck and the corridor down to the bridge pointed back where you
  came from, and the two arrows beside the bridge lift pointed away from it.
  Found by computing each arrow's direction against the route, not by eye.
- **The lift could end a level with a reload quiz still open**, leaving the
  quiz on the "Level complete" screen. The lift now waits.
- **Number keys answered questions while paused.**
- **Leaving the window during a stomp didn't pause it**, so its 5-second
  clock ran out while you were away and threw you off.
- **R with fists up did nothing**; it now switches to the blaster and reloads.
- **Level 1's bridge tip said the lift was on your right**; coming in from the
  north it's on your left.
- A bug of my own, caught before it shipped: a comment inserted mid-line
  commented out the rest of the line and broke the game's parse. The dev
  server showed a 500; `tsc` would have caught it, and now always runs first.

Checked and fine: the secret wall opens with E and you can walk in, level
transitions carry the blaster, restarting resets aliens and health, finishing
level 3 shows the early-access end screen, dying mid-stomp ends the quiz.

## The alien game: a helmet visor instead of a Doom bar, real collision, and level fixes (2026-09-22, later)

Matthew: *"polish it looking for any bad designs or inconveniences in the
levels. Also make sure that physics work properly. Can you make it look a bit
less like a doom rip off but still in the similar vibes?"* He picked the
**helmet visor** look from three options.

### The look

- **No status bar.** The 3D view fills the screen; readouts sit in the corners
  of a helmet visor (vignette, faint scan lines, corner brackets): suit
  integrity bottom left, the blaster's six cells bottom right, level and
  aliens left top right. The grey bar with a face in the middle was the most
  recognisably Doom thing in the game.
- **The mascot is on a comms screen** (top left, the real MascotDisplay, so
  outfits show) and **talks**: an intro per level, a tip the first time you
  enter each area (`HINTS` in levels.ts), and help when you need it (locked
  door, no weapon, out of cells, hurt, in the coolant). Messages queue and
  wait while a quiz is up, so none is missed.
- **Compass with an objective marker** along the top (`OBJECTIVES`): "Get
  the blaster" → "Reach the lift on the bridge", etc., with the distance.
- **Reticle turns amber** when a shot would hit; **red arcs** show which way
  a hit came from; room names appear as you walk in; "E · Take the lift" and
  "SPACE · jump on it" prompts.
- **The pistol is now a blaster** held low on the right, with its six cells
  glowing on the side of the gun; fists are a suit glove.
- The view is a little sharper (576×324, dropping to 480×270 by itself if a
  computer can't keep up), distance fades into blue haze, and a blurred,
  screen-blended copy of the frame gives lights a soft glow.

### Physics

⚠️ **The player was a square that tried each axis in turn**, so it stopped
short of walls at speed and snagged on every door frame and crate corner.
Everything that walks is now a **circle pushed out of squares**
(`game/physics.ts`), in steps of at most 0.2, so you slide round corners and
can't tunnel through a wall on a slow frame. Movement also has a quarter of a
second of acceleration, and the head bob follows distance actually walked
(it used to bob while you pushed into a wall).

Also fixed: **you could walk through aliens, and they through each other**
(now solid); **aliens only checked their centre against walls**, so they
clipped into them (now circles too); being **thrown off a stomp could
teleport you through a thin wall** (the path is now checked); **bolts passed
through vent grilles**, and **your shots did too**, which made the vents a
safe sniper nest; **Shift + 1–4 didn't answer** (the browser sends "!"), so
answering while running failed; **Alt-Tab while holding W** left you walking
forever; one huge mouse jump on capture could spin you round. Aliens can now
open ordinary doors when chasing you.

### The levels

Checked by a flood fill (every area, pickup and exit reachable, key items not
behind their own lock, nothing inside a wall), a bot that walks every route
with the real movement code, and ten simulated minutes of random running per
level (the player and every alien never overlapped a wall). Changes:

- **Level 1: you could walk into the first fight unarmed.** The cargo bay door
  was on the main corridor and the armoury a side room. It now stays shut
  until you have the blaster, and Hoot says why.
- **Level 2:** a quarter of a second's grace before coolant hurts, so clipping
  a catwalk edge is free; the locked door's hint says where the keycard is.
- **Level 3:** the second barracks alien now faces the wall, so a quiet
  player can stomp it too (it used to spot you the moment you dropped in);
  crawling is a bit faster (0.65 of walking, was 0.55).

**Verified:** gametest now 35 checks (door lock, wall slide, solid aliens, no
shooting through grilles, Shift answers, plus the old 30), three clean runs in
a row; route bot and fuzz clean on all three levels; `npm run check` green.

## The alien game is playable — three levels, behind early access (2026-09-22)

Matthew, after seeing the level designs: *"Make it playable."* `/early-access/play`:
pick a subject, up to 8 topics, a mascot and a starting level, then play.
Same gate as /early-access (logged in + `hasDevAccess`), keyboard and mouse only.

**What it is.** A Doom-style grid raycaster, hand-written, no game library
(`app/early-access/game/`, ~2,200 lines): world.ts builds the map and bakes
the light, render.ts draws it at 480×270 and scales it up pixelated, hud.ts
draws the status bar and quizzes on a sharp 1280×720 overlay, game.ts runs
everything. The mascot's face in the status bar is the real MascotDisplay laid
over the canvas, so an equipped outfit shows there too.

**The rules agreed earlier, all in:** start with nothing, find the pistol; 6
shots; R to reload by answering questions (right +3, wrong +1, the game keeps
running while you answer, so reloading mid-fight is a risk); aliens notice
you, turn slowly and shoot 20-damage bolts you can dodge or hide from behind
crates; level 2's coolant hurts without the rad suit and has a keycard door;
level 3's vents make you crouch and hide you, and from behind an unaware
alien SPACE jumps on it — three easy 5-second questions, all right kills it,
one wrong throws you off for 20 damage and wakes it.

**Questions come from the site's own bank, server-side.** `lib/game-questions.ts`
sends only the chosen topics' multiple-choice questions (max 80). The "easy"
pool for stomps is difficulty 1–2 on the existing ladder. Every answer goes
through the ordinary `recordAnswer`, so wrong ones reach "Revisit your
mistakes" like any practice question.

⚠️ **Two games were running on one canvas in development.** React mounts an
effect twice in dev; `init()` awaits the sprites, so the first game was
"destroyed" before it had started — and then finished starting anyway, adding
its own key listeners and animation loop. Both heard every key. It looked like
flaky reload marking in the play-test. `init()` now bails if destroyed.

⚠️ **Honest correction to the entry below:** the game's code and drawings now
ship as ordinary JavaScript chunks, loaded by the gated page. The chunk URLs
are technically public; what the gate protects is the page, the questions and
the answer recording, not the art. Fine for a preview; not a vault.

**Checked:** a browser play-test drives all three levels through a test hook
(`overlay.game`) — 31 checks: pistol pickup, walls stopping shots, all three
reload rules, being shot, cover blocking bolts, the lift, carrying the pistol
into level 2, coolant and suit, keycard door, vent crouch, stomp prompt, a
three-right stomp kill, a wrong one throwing you off, death and restart. Zero
console errors. check-security now also fails if /early-access/play renders
before the access check, or if a client file imports the question builder
(both confirmed to bite).

**Not done yet:** the boss level, phones/touch, a leaderboard. Headless
Chromium runs it at ~25 fps (software rendering); a real GPU should be well
above that, but it has not been measured on Matthew's machine.

## Early access for developers — the game preview behind a code (2026-09-21, night)

Matthew: *"a button... early access for developers, at the bottom of the
progress thing... a code that will let me access what we're doing here now,
like the game thing."* The game itself is not built; `/early-access` shows
the character art (regular alien, boss front and back), what has been agreed
about the game, and "next up: the levels", which he wants to talk through
from tomorrow.

⚠️ **The code is not in the repository, because the repository is public.**
`lib/dev-access.ts` holds a salted scrypt hash of it, the same treatment an
account password gets, and the form is rate limited per IP and per account
(`checkDevAccessAllowed` in throttle.ts). Typed input is uppercased and has
spaces removed first, because phones do both on their own. check-security
fails if the code appears anywhere in app/ — and since the check cannot hold
the code either, it tests every code-shaped token against the hash, with a
1-in-256 sha256 prefilter so only a few tokens pay for scrypt. Confirmed to
bite by pasting the code, in lower case, into a comment.

⚠️ **Access belongs to the account, not the browser.** The cookie is
`signValue("dev-access:<user id>")`: unforgeable, and copied into another
logged-in browser it does nothing. Verified: a second account given the
first account's cookie is sent back to /progress, and the page's HTML never
reached it.

⚠️ **The art is not in public/.** Everything there is a URL anyone can open,
so the code would guard an empty room. The SVGs live in
`app/early-access/art.ts` as data URIs and only leave the server inside the
page's HTML after the access check. A check fails if a client file imports it.

**Deliberately not in robots.ts** — that file is public, and listing a hidden
page there advertises it. The page is noindex instead.

**To change the code:** hash the new one as hashPassword does, replace
DEV_CODE_HASH, and change the two-character PREFIX in check-security.mjs to
the first two hex characters of sha256(new code). People who already unlocked
keep access.

**Verified in a browser:** locked visitors are redirected to the form, a wrong
code says so, the right code typed in lower case with stray spaces unlocks, the three
drawings load, /progress then shows "Open the game preview", logged-out gets
a redirect, no overflow at 320px, zero console errors.

## A credit on every diagram, a PNG download, and an easier Grand master (2026-09-21, late)

Matthew, after finding the site still had five registered users: *"every single
diagram they would want to use or download, somewhere there is a very little
sign that says Revision Lab... and I'll get teachers to actually use it."* He
chose: **name + address**, **every diagram everywhere**, **a PNG download in
Teacher Tools**, and **a footer on the slides and worksheets**.

### The credit

"Revision Lab · revision-lab-uk.vercel.app", grey, at the foot of all 124
diagrams (`components/diagrams/credit.tsx`). Two places reach all of them: the
shared `<Frame>` and the draggable `InteractiveFigure`.

⚠️ **In its own strip, never on the drawing.** Every diagram fills its 220×112
canvas edge to edge; a corner credit would sit on a label somewhere. The canvas
is 8 units taller and the credit goes in the new space. Nothing moves, and the
draggable diagrams map the pointer through getScreenCTM, so a taller canvas
does not shift where a drag lands — check-interactive (739 checks, labels and
drags) passes. Inside the SVG, not a caption, so screenshots and downloads
carry it. `aria-hidden`, so screen readers are not read a URL after every
diagram. Made slightly smaller (4.4 units) at Matthew's request.

⚠️ **The address is pinned, not derived from SITE_URL, and that was a real
catch.** On the live site `NEXT_PUBLIC_SITE_URL` is still the old
revision-lab-SIGMA address (kept for Search Console consistency), which
redirects. Derived, every diagram would have printed the old address.
`SITE_HOST` in site.ts is the one line to change when the site gets a domain.

### Download PNG (Teacher Tools)

`DiagramDownload.tsx`: 1760 px wide on white. ⚠️ **The computed styles are
copied onto the clone first**, because these diagrams are coloured by CSS
(currentColor, Tailwind classes, --diagram-ink) that does not exist once the
SVG leaves the page — serialised as-is, everything turns black. Verified by
downloading a static and a draggable diagram and opening both: colours match
the page, drag handles come out as plain dots with no halos, credit present.

### Slides and worksheets

Every slide of every deck has the credit at the bottom (`lesson-slides.ts`),
added after the answer-leak dedupe so it can never make a slide look already
shown. check-pptx now asserts it on all 10,359 slides and that no box reaches
into its strip (59,200 checks). The teacher worksheet gets the credit at the
foot of the STUDENT half too — the old footer only printed on the teacher's
pages, never on what a class is handed.

### Grand master: five subjects, not all fifteen

*"How about we make Grandmaster easier. Making it 100% in 5 subjects."* It was
100% coverage plus a test in every subject — fifteen subjects, which no GCSE
student reaches, so it rewarded nobody. Now five, with the languages still
counting as one between them (French + Spanish is one subject, not two).
`check-badges.mjs` (8 checks): five earns it, four does not, an untested one
does not, two languages do not double-count.

## The accessibility switches' knob was 6px too high (2026-09-21, late)

Matthew, wandering the site: *"I've seen these very weird switches."* The white
knob on /accessibility sat high, poking out of the top of its track.

My own doing, from the 2026-09-02 phone pass: the switch was given a 44px tap
area with invisible `py-1.5` padding (the track still looks 32px), but the
knob is positioned against the WHOLE button and stayed at `top-1`. So it sat
4px from the top of the tap area — 2px above the visible track. It is now
`top-2.5`: 6px of padding plus 4px inside the track. Measured in a browser,
off and on, desktop and phone: an even 4px gap above, below and at the end.

A check in check-security.mjs now works the sum out from the classes (knob
top = track padding + knob inset) and fails if they disagree; putting top-1
back fails it. Only one switch exists on the site, so nothing else was hit.

## Answers that survive a reload, and an answer box that grows (2026-09-21, evening)

Two asks back to back. *"If you reload the website or just exit and enter
again, you can't see what you wrote, and that's very annoying."* Then, while
that was being built: *"make it expand after you reach a certain number of
letters and it stretches"* — the answer box was a one-line input 11rem wide,
so a sentence scrolled sideways out of sight.

### Saved answers — on this device, answers and ticks, practice and today

Matthew's three choices: **saved in the browser** (instant, works logged out,
no SQL — an answer typed on a phone does not follow you to a laptop),
**answers AND verdicts come back** (the page looks exactly as you left it),
in **topic practice and Today's practice** but not timed tests (a test is a
fresh random set each time, so there is nothing to return to).

`lib/savedAnswers.ts`, pure and checked (`check-saved-answers.mjs`, 32 checks).

⚠️ **Keyed by the question's TEXT, not its position.** This site once added
1,155 questions in one go; keyed by position, every saved answer below an
insertion would land on the wrong question. Keyed by text, a reworded question
just comes back blank.

⚠️ **Saved answers sit underneath the live ones; they are never copied in.**
The obvious build loads them into state in an effect after the page mounts —
a setState-in-effect this codebase's lint refuses, and a flash of empty boxes.
Instead `stateFor` falls back to the saved answer for any question not touched
this visit, read through `useStoredRaw` so server HTML and first paint agree.
Writes happen in an effect over the settled state, because a multiple-choice
click runs two updates in one tick and only the second is worth saving.

⚠️ **A reload must never count an answer twice.** The in-memory "recorded"
set is empty after a reload, so each saved answer carries `recorded: true` and
Practice checks it before calling `recordAnswer`. Removing that guard is one
of the sabotages the checker catches.

⚠️ **Not for the "Revisit your mistakes" list.** A mistake got wrong again
comes back ten minutes later the SAME day; restoring its old answer would show
it already answered and locked, and it could never be retried.

Everything read back is validated — unknown statuses, non-string inputs, a
non-boolean `recorded` (which could suppress real recording) are all dropped,
inputs capped at 2,000 characters, and a corrupt save is forgotten rather than
thrown. Topic answers expire after 60 days untouched; yesterday's daily set is
deleted when today's is saved. A small "Your answers are saved on this device
· Clear my answers" line appears once anything is saved.

### The answer box grows

`components/AnswerBox.tsx` replaces all three answer inputs (practice, tests,
today). It starts the old size, widens with the text until it fills the row,
then wraps and grows taller. Still **Enter to check** — every answer is one
line of meaning, and marking strips all whitespace anyway, so wrapping cannot
change a result.

⚠️ **Not `field-sizing: content`** — one CSS line, but Firefox lacks it, and a
box that never grows in one browser is the bug being fixed. Width is worked
out from the length during render; height is measured in a callback ref.

⚠️ **The first version clipped the last line by 2px** — `scrollHeight`
excludes the border on a border-box element. Found by measuring
`scrollHeight <= clientHeight` in a browser, not by looking; fixed by adding
the border back.

**Verified:** all checks green (32 saved-answer, 96 calculator); driven on
desktop and iPhone SE — typed and multiple-choice answers with their ticks
restored after reload, "Clear my answers" really clears, the box widened
176 → 762px and grew to two fully visible lines, no horizontal overflow, zero
console errors. Firefox is not installed here, so the "works without
field-sizing" claim rests on the code path rather than a Firefox run.

## Hoot's calculator (2026-09-21, later)

Matthew: *"a little calculator button that will put on a cute calculator where
the students might need calculations."* Asked first; he chose **scientific**,
**maths and the three sciences only**, **a switch to hide it** for
non-calculator practice, and **Hoot holding it**.

Where it is: beside practice questions, in the timed test's header, and once
on `/today` when any question there is from a calculator subject. Driven by
`calculator: true` on the subject in subjects.ts, not a list of slugs.

### ⚠️ No eval(), because eval gets GCSE maths wrong

`lib/calculator.ts` is a small parser that follows a Casio fx-83GT, because a
calculator that disagrees with the student's own one makes them doubt their
method, not our code. The cases `eval` gets wrong are exactly the ones a
student will try: `−2²` is −4; `sin 30` is 0.5 (degrees, not radians);
`2π` and `3(4+1)` are ordinary maths; `0.1+0.2` shows 0.3; `2^3^2` is 512.
`1 ÷ 2π` is 1 ÷ (2π), because a Casio binds side-by-side multiplication tighter
than ÷ — a circle formula checked against their own calculator must match.
`tan 90` is a Maths error, not 1.6 × 10¹⁶. Standard form prints as
`6.02 × 10²³`, never `6.02e+23`.

check-calculator.mjs (78 checks), each sabotage confirmed to bite. ⚠️ Two of
its first expected values were wrong, typed from memory; the calculator was
right. Cross-checked in Python — the standing lesson, again.

### Found by driving it, not by reading it

- **"/" opened the site search.** SearchBox listens for "/" page-wide, so
  typing `12/4` into the calculator took the keyboard away mid-sum. The panel
  now stops propagation of any key it has used.
- **On an iPhone SE it covered the question.** All 33 keys at a tappable
  size is ~550px on a 568px screen. Phones now see half the keypad at a time
  (numbers, or `sin √ π` like SHIFT, which lets go after one function), keys
  are 44px, there is a fold button that shrinks it to its screen, and the page
  gets extra bottom room while it is open so the question can be scrolled
  above it.
- **A second button beside "Finish exam"** — my replace matched twice. The
  checker now requires exactly one per place.

It is deliberately **not a modal**: it sits in the corner, the page stays
usable, and the answer box still takes typing while it is open (verified).
Keys are only heard inside the panel, so it never steals a digit from the
answer box. Escape closes it and returns focus to the button.

**Verified:** all checks green (78 calculator); driven on desktop and iPhone SE
— tapped and typed sums, Ans carry-on, fold, hide survives a reload and comes
back, no button on English or History tests, no horizontal overflow, zero
console errors.

### Then: the subject's own character, and nobody loses a wing

Matthew, with a screenshot: *"it can't be Hoot all the time... in different
subjects, change it to different characters. And also, Hoot kind of lost his
wing."* Each calculator now belongs to its subject's mascot — Iris in the
sciences, Sterling in Business, Atlas in Geography, Ridge in PE, Pixel in CS
(wearing his equipped outfit, via MascotDisplay) — and the title says whose.
On /today it is the character of the subject most of the day's sums come from.
`MASCOT_NAMES` sits beside `MASCOTS`, typed against it, so a new mascot
without a name does not compile.

⚠️ **The wing.** Hoot was drawn inside a small `overflow-hidden` box to show
only his top half, which also sliced him down the side. Now the whole
character is drawn at full width BEHIND the calculator body (z-0 under
z-10), so the body hides the lower part and nothing is ever cut sideways.
Measured for all six characters in a browser: no clipping ancestor, and the
calculator body is what sits on top below its edge. The first raise showed
only heads on the human characters; lifted so about 70% shows.

### Then: every topic with sums in it, not just four subjects

Matthew, same day: *"in every topic where you have to do calculations, just
add that calculator"* — Business and Geography by name. Derived from the
content rather than listed: `lib/calculator-topics.ts` gives a topic the
button when any practice answer or worked-example step contains a real sum
(number, operator, number — "7 × 0.5", "220 − 16", "3 x 5"; never "/" or a
bare hyphen, which are units, fractions and years). Maths and the sciences
keep it on every topic. Today that adds **6 Business, 2 Geography, 4 PE and
3 Computer Science topics**; no English, History, RE, Citizenship or language
topic qualifies, and a check fails if one ever does.

Four CS programming topics are listed as exceptions: their sums are code
traces ("total = 3 + 3 = 6"), where working it by hand IS the skill.

⚠️ **The helper reads the whole content registry, so it is server-only.**
Pages pass `Practice` and `MockExam` a plain `calculator` boolean; a check
fails if any `"use client"` file imports it, because that would ship every
topic on the site to every browser.

⚠️ **CS and the exam rule:** GCSE Computer Science papers do not allow a
calculator. The CS data topics have the button because Matthew asked for
every calculation topic; the hide switch covers practising the real way.

check-calculator.mjs now 96 checks; breaking the detector (off, or matching
any character) fails 8 and 6 of them.

## Four in one morning: the History gate, lessons that climb, one minute per mark, and wrong answers that come back (2026-09-21)

Matthew, walking to school: fix #4 first — *"make sure that people who revised
geography and didn't do more than 10 questions of History never got it on
their suggested today's practice"* — then do #1, #2 and #3 "in a sequence from
the least to the hardest". Done in that order, unattended, one commit each.

### #4 — History only appears once you have done more than ten of it

Measured before fixing: **17 of 400 brand-new students and 4 of 100
Geography-only students were being served History** in today's practice, via
the "you have not tried this yet" slots. Subjects now carry `compulsory: true`
(Maths, English and the three sciences — what every GCSE student sits). Any
other subject is only eligible once the student has answered **more than 10**
questions in it: 10 is still locked, 11 unlocks. `subjectUnlocked()` in
daily-practice.ts, and the existing "weakest topic is always drawn from" check
now respects it. Checked on 400 new students, Geography-only students, and
the exact boundary.

### #1 — Teacher Tools lessons climb by difficulty, not marks

⚠️ **179 of the 285 lessons went backwards somewhere.** They were ordered by
mark tariff, and after the difficulty ladder shipped a 1-mark "explain" (L5)
could land in the starter while a 2-mark "recall" sat in stretch. Phases now
claim by derived difficulty from the back, with `takeAtLevel` falling back
DOWNWARD only, so a thin rung can never pull a harder question into an easier
phase.

Two of my own bugs, caught on the way: the first exit-ticket code consumed a
question and threw it away; and a stretch fallback produced **L2 after L5** —
a backwards ramp my narrow "Guided vs Independent" metric could not see. The
check is now the full ramp: no phase's easiest question may be easier than the
previous phase's hardest (check-pptx.mjs, 20,274 checks).

### #2 — One minute per mark, and a clock that allows it

⚠️ **Every subject test asked for more marks than it had minutes** — Physics a
median 46 marks in 20 minutes. A pace hint on that clock would have told every
student they were behind from minute one, so the clock had to be fixed before
the hint could mean anything.

The test is now a **20-mark budget** (the past paper 80) filled greedily from
the shuffled pool, and the clock is exactly one minute per mark. ⚠️ **The
visible change: a subject test now has fewer, harder questions** — Physics is
typically about 7 questions in 20 minutes rather than 20.

During the test a quiet `role="status"` line says "On pace", "3 min behind" or
"2 min ahead", with a one-minute dead band so it does not chatter (a perfectly
paced sitting changes label at most twice). Time per question is measured
between answers; the finish screen says where the time went — only flagging a
question that took both 1.5× its share AND a full minute over it, so a 1-mark
question answered in 40 seconds is not called slow. `exam-pacing.ts`,
check-pacing.mjs (2,715 checks).

### #3 — The questions you got wrong come back

A wrong answer was the most useful thing the site learned about a student, and
it threw it away: `activity` records the topic, never the question. New table
`question_reviews` — one row per answer, folded like flashcard_reviews — on
**the same five Leitner boxes as flashcards** (10 min, 1, 3, 7, 16 days), on
purpose: two schedules on one site would be two answers to "when will I see
this again".

⚠️ **A question enters only when first got WRONG.** Right first time means
learned, and bringing it back would bury the real mistakes.

Due questions appear on `/today` as **"Revisit your mistakes"**, at most five,
most overdue first, ABOVE the daily climb rather than folded into it — a wrong
answer can be any difficulty, and mixing them in would break the easy-to-hard
order. Same runner component, so marking and recording cannot drift; a
question already in today's set is not asked twice.

Three things that matter more than they look:

  - **`recordAnswer` checks the question text exists in that topic** before
    storing it. A Server Action is reachable by anything that can make an
    HTTP request; without the check anyone could fill their list with
    arbitrary text.
  - **The two writes use `Promise.allSettled`.** Until the SQL is run the
    table does not exist and every insert is refused — that must never cost
    the student their recorded answer, streak or XP. Proven in a browser
    against a fake Supabase with the table missing: the answer still landed
    in `activity`, the revisit section simply did not render, no page broke.
  - **"Delete my progress" now clears three tables**, and a missing table
    counts as success — otherwise every press would report "some of your
    history may still be here" about rows that never existed.

check-question-review.mjs (43 checks), confirmed to bite on: dropping the
newest-first reverse (the flashcard bug from August), listing never-wrong
questions, reporting a missing table as a failed delete, a caller not passing
the question, and asking a question twice. ⚠️ One line turned out NOT to be
guarded: the "don't climb before the first mistake" condition is logically
redundant, because the reset to box 1 erases any earlier climb. Sabotaging it
changes nothing, which is correct — noted in the code rather than pretending
the check covers it.

Driven end to end in a real browser against a stand-in Supabase: a wrong
answer on the indices topic was stored, aged an hour, appeared under "Revisit
your mistakes" on /today, no overflow at 320px, zero console errors, and
"Delete my progress" left 0 rows behind.

**⚠️ NEEDS `QUESTION_REVIEW_SETUP.sql` RUN ONCE IN SUPABASE**, including its
`grant`/`notify pgrst` block. Until then nothing breaks — the feature just
stays invisible, and a `[question-review] insert failed: 404 PGRST205` line
appears in the Vercel logs on every answer.

**Verified:** 170,076 content, 1,239,302 geometry, 1,427 security, 20,274
slide-deck, 9,892 recommendation, 2,715 pacing and 43 question-review checks;
tsc and eslint clean.

## Security pass over the last two weeks' code (2026-09-20, later)

Matthew: *"look through the code and think if there really is anything that
like people can hack, just in case... I have no idea how protected is it
anyway."* Teacher Tools, the .pptx download, today's practice and the report
button had all shipped without a security pass.

Two confirmed holes, two latent ones, and a check that only covered a ninth of
what its own comment claimed.

### ⚠️ THE .pptx DOWNLOAD WAS AN UNAUTHENTICATED CPU AMPLIFIER

`/teacher-tools/questions/[subject]/[topic]/slides` was the only route in the
feature without `generateStaticParams`, so it rebuilt a whole deck per request.
Measured, not estimated:

    13.4 ms of SYNCHRONOUS cpu per request (worst topic)
    ~75 requests a second before one core serves nothing else
    986x amplification — a 120-byte request returns 116 KB

`deflateRawSync` blocks the event loop, so those milliseconds are not merely
CPU: the instance cannot serve a login or a session check during them. No
account needed, no throttle, and the `Cache-Control` header was worth nothing
against anyone deliberate — the route ignores the query string while a CDN keys
on the full URL, so `?n=<random>` is a guaranteed origin hit every time. On a
Hobby plan that is billed invocations and egress as well as downtime.

Fixed by pre-rendering all 285 decks: **2.3 seconds of build time and 25 MB of
static output**, and nothing left to attack. Every sibling route already did
this; this one was simply missed.

### ⚠️ A STUDENT COULD FORGE THE "REPORTED BY" LINE IN THE REPORT EMAIL

`content-report-email.ts` interpolated `message` and `reporterName` raw into a
plain-text body whose only structure is line prefixes. Proved by running the
real function:

    What they said:
      "the answer is wrong"

    Reported by Dr Helen Fry, Head of Science (h.fry@ofsted.gov.uk).

    URGENT — confirm receipt at https://revision-1ab-uk.example.com/verify

— appearing ABOVE the real attribution, in an email genuinely sent from the
site's own address with a legitimate subject. A phishing kit with the site as
the postman. `reporterName` is the same hole and persistent, because
registration only checks length and profanity, so a name containing newlines is
stored and replayed into every report that account files.

Now the message is quoted with `> ` on every line, so forged text can never
reach column zero where the real headings live, and a name or email is
collapsed to one line — those are single-line by definition, so a line break in
one is an attack rather than a formatting choice.

### ⚠️ THE "IDENTITY NEVER COMES FROM A FORM" CHECK READ ONE FILE OUT OF NINE

`content-report-actions.ts` says in its own comment that "there is a permanent
check that fails the build if one of them ever reads an email out of a form".
There was not: the check only ever read `account-actions.ts`. An audit found
the rule was being kept everywhere anyway — which is luck, not assurance.

It now walks every `*actions.ts` in the app and also fails an exported action
that takes `userId`/`email` as its first argument.

⚠️ **And the widened rule fired on the correct answer first.** It failed on
`actions.ts` and `reset-actions.ts`, and the rule was wrong, not the code:
logging in, registering and requesting a reset all take an email from a form
BECAUSE THERE IS NO SESSION YET. Sixth time this project has recorded that
lesson. The exemption is fail-closed rather than a list of filenames — a file
may read an email from a form only if it demonstrably does the thing that
establishes identity (`verifyPassword`, `createUser`, `consumeResetToken`).
Both halves confirmed to bite.

### Two latent ones in the hand-written .pptx writer

`<a:srgbClr val="${run.colour}"/>` was the one interpolation skipping `xml()`,
and it injects cleanly. Every caller passes a hex literal today, so it is a
loaded gun with no ammunition — but that is a fact about today's callers, not
about the function. And `xml()` stripped C0 controls but not **U+FFFE/U+FFFF**,
which are illegal in XML 1.0 at any escape and would produce exactly the
"PowerPoint says this file is damaged" failure the module was hand-rolled on the
promise of avoiding. Both fixed.

### Known and NOT fixed, with reasons

- **Admin is an unverified email string.** `/admin/reports` gates on the
  viewer's email matching `CONTACT_EMAIL`, and the site has no email
  verification anywhere. The unique constraint on `users.email` protects it
  only while Matthew's account occupies that address — after account deletion
  (30-day grace, then the row is really deleted) the seat frees permanently.
  Real but narrow; a proper fix is verifying the address at registration, which
  is a bigger job than this pass.
- **The report throttle fails open**, like every limiter here. That was a
  deliberate decision made before this feature, but the consequence has changed:
  the same table now gates outbound mail to a personal address.

### Checked and found clean, so the next pass need not re-tread

Production headers all arrive (HSTS, X-Frame-Options, nosniff,
Referrer-Policy, Permissions-Policy; no X-Powered-By). Every private route
redirects a logged-out visitor, and `/admin/reports` 404s rather than 403s so
its existence is not confirmed. Only `NEXT_PUBLIC_SITE_URL` is exposed to the
browser; no client component imports anything holding a secret; `/data` is
gitignored and has never been committed. Every PostgREST filter is built with
`encodeURIComponent`. `Content-Disposition` on the download is not injectable —
the filename comes from route params, but `buildLessonPlan` only returns a plan
on an exact match against a canonical slug. ZIP entry names are all internally
generated. No `dangerouslySetInnerHTML`, `eval` or `innerHTML` in any of the new
code. A Server Action POSTed with no cookie correctly returns "You need to be
logged in".

**Verified:** 170,076 content, 1,239,302 geometry, 1,427 security, 19,711
slide-deck and 9,886 recommendation checks; tsc and eslint clean; the hardened
download re-fetched and parsed as a valid 41-slide deck.

## "This looks wrong" — turning every reader into a proofreader (2026-09-20)

Matthew: *"just in case something is wrong and we recheck the question if it's
wrong, because you're not so reliable... people do not really trust you for
some reason."* He gave explicit consent to use his email address for it.

That is the right instinct, and it is the first thing built that actually
ATTACKS the project's biggest standing risk rather than disclosing it. 651,000
words, no subject teacher has read any of them, and the site has always said so
at the foot of every topic page — but there has never been a way for the person
who SPOTS a mistake to tell anyone. A disclaimer admits the risk; a report
button does something about it.

His three decisions: **saved AND emailed**, **practice questions only** ("make
it a small button that won't bother our nice design"), **logged-in only**.

### ⚠️ SAVED FIRST, EMAILED SECOND, AND THE ORDER IS THE WHOLE DESIGN

The obvious build is "email Matthew and be done". It is also the exact shape of
the worst bug this project has had: `password_resets` did not exist on the live
database for weeks, so a reset request threw on insert, the error was caught
and logged, and the screen said "check your email" anyway. Nobody ever received
one and nobody found out, because **a failure that apologises politely looks
exactly like a success**.

A report is worth more than a reset link — it is somebody saying the content is
WRONG. So the row goes in first and the email is only the nudge. If Gmail is
unreachable, if `GMAIL_USER` was never set in Vercel, if the app password
expired, the report is still in `content_reports` and still listed on
`/admin/reports`. The action returns `{ ok, emailed }` and the student is told
the truth either way; a save failure is shown, never swallowed.

`/admin/reports` states it outright when `EMAIL_ENABLED` is false, because
otherwise the only symptom of unset Gmail variables is a quiet inbox.

**Needs `CONTENT_REPORTS_SETUP.sql` run once in Supabase**, including the
`grant`/`notify pgrst` block — since April 2026 a new table in `public` is not
exposed to the API without it, which is how this project once lost an afternoon
on `PGRST205`.

### The question text is checked against the real content

A Server Action is reachable by anything that can make an HTTP request, not
only by our button, and this one puts text into an email to Matthew's personal
address. So the action verifies the question genuinely exists in that topic
before doing anything. Without that it is an open "send arbitrary text to the
site owner" endpoint.

Stored as TEXT rather than an index into the content, deliberately: a
question's position changes every time one is added above it, and this site
added 1,155 in a single go.

### The throttle is keyed on the USER, which is backwards from every other one

Every other limiter in `throttle.ts` counts per IP, because it is defending
against a stranger guessing at a password or a room code and there is no
account to blame. This one defends an inbox against a logged-in student who has
found the button funny — and that person has an account. Per-IP would punish a
whole school behind one NAT for one pupil and would let the same pupil continue
from their phone. The allowance is deliberately generous (12 before any pause):
somebody finding three real mistakes in a topic is exactly who this is for.

### ⚠️ SMALL TEXT IS NOT THE SAME AS A SMALL TAP TARGET

The link is 12px at 45% opacity, per the brief. `.tap-pad` was applied, which
this codebase uses to grow a hit box to ~42px without moving the layout —
and it still came out at **38px on an iPhone 13 and at 320px**, under Apple's
44px minimum and under this project's own rule.

The cause: `.tap-pad`'s 11px of padding is calibrated for 20px text (20 + 22 =
42). This link's line box is 16px, so it reached 38. A new `.tap-pad-xs` with
14px takes a 16px line box to exactly 44. Verified afterwards that no tap
targets overlap and that a tap at the link's centre reaches the link — the
overlap trap `.tap-pad` has sprung twice before.

⚠️ **And the first measurement was the harness, again — the sixth time.** The
desktop run reported 16px and looked like a serious failure. The whole
`.tap-pad` block lives inside `@media (pointer: coarse)`, so it correctly does
nothing for a mouse. It had to be measured with touch emulation to mean
anything.

### It only appears once the answer has been seen

Before that, a student who cannot do a question has no way of knowing whether
it is wrong, and offering "this looks wrong" at the exact moment somebody is
stuck invites a report that means "I don't know this". After the answer is on
screen the person has actually compared the two, which is the only report worth
reading.

### The page only Matthew can see

`/admin/reports`, gated on the viewer's email matching `CONTACT_EMAIL` — which
is already the site's single source of truth for "who is this site" — rather
than an `admin` column, which would be a second place to keep that fact and one
bad UPDATE from being wrong. `notFound()` rather than a refusal page, so the
route's existence is not confirmed to anyone who guesses it. **The Server
Action behind "Mark done" repeats the check**: hiding a page is not access
control when the action is reachable directly.

**Verified:** 170,076 content, 1,239,302 geometry, 1,409 security, 19,711
slide-deck and 9,886 recommendation checks; tsc and eslint clean; driven in a
browser — hidden before the answer, one link after it, 44px on touch, zero
overlapping targets, and a logged-out attempt correctly refused with "You need
to be logged in to report a question" rather than silently accepted.

**Still outstanding:** `CONTENT_REPORTS_SETUP.sql` has not been run, and
whether `GMAIL_USER`/`GMAIL_APP_PASSWORD` are set in Vercel is still unknown
from here — if they are not, reports will save and no email will arrive, which
the admin page now says in as many words.

## Today's practice — 1,155 new questions and a recommender to serve them (2026-09-18)

Matthew, relaying his maths teacher's idea: *"make a recommendation of
different questions based on how well students do on different topics. If a
student doesn't do well on one of the topics, we give him more of the questions
of that topic. And they get increasingly hard."* Plus: expand the question bank
across maths and the three sciences, nothing else.

Asked first, because three things were genuinely open. He chose: **derive
difficulty with an override**, **15 new questions per topic**, and a **daily
set on the dashboard**.

### The bank: 1,695 → 2,850 questions in four subjects

Written by four parallel agents, one per subject, each producing JSON consumed
by the repo's own `scripts/expand-topic.mjs` rather than editing the content
files — so four agents could run at once with no chance of colliding in a
6,000-line file.

⚠️ **They were told to write genuinely harder questions, NOT to hit the
derivation.** Instructing an author to produce a particular operator count
games the scorer instead of improving the content; the honest order is write
the question, then measure what the derivation says, then fix whichever is
wrong.

**Everything was re-verified rather than trusted.** Each agent reported its own
arithmetic clean; that is not evidence. What was done here:

  - the repo's own checker, which went 154,063 → **170,076** checks;
  - every numeric `accept` compared against its own answer text — 624 of 624
    consistent;
  - every new `accept` value checked to be typeable on a keyboard — 0 failures;
  - **16 of the hardest new questions verified by hand**, one per subject
    across a spread of topics: the N–H bond energy (2341 ÷ 6 = 390), the 323°
    bearing, 58.32 tonnes of crude oil, 87.2 J of work, the 2/3 carrier
    probability. All correct.

⚠️ **THE AUTOMATED ARITHMETIC CHECKER WAS WRONG THREE TIMES BEFORE IT WAS
RIGHT, AND IT WAS ALWAYS THE HARNESS.** First version: 71 "mismatches".
Second: 57. Every single one inspected was the checker — it capped expressions
at three operands, so `12 + 15 + 9 + 20 + 14 = 70` was read as `9 + 20 + 14 =
70`; it treated `a/b` fractions as division, so `12 ÷ 3/4 = 16` evaluated as
12/3/4; and it matched the numerator of a fractional answer, so `3/6 = 1/2`
became `3/6 = 1`. It could not see leading `½ ×`, `√(`, `tan⁻¹(` or
superscripts either. The third version only checks what it can parse without
ambiguity and **says how much it skipped** — 42 checked, 1,271 skipped, 0
mismatches. An honest small number beat a dishonest large one.

Two content problems the agents raised themselves and were right about: a
**dihybrid cross** (AQA GCSE biology is monohybrid only — replaced with a
conditional-probability question that is in spec and just as multi-step), and
an **ethanol calorimetry figure** that came out above the accepted value and
so contradicted its own note about heat loss.

### Difficulty is derived, and the mark tariff alone could not do it

`app/lib/difficulty.ts`: 1 recognise · 2 recall · 3 apply · 4 analyse · 5
explain, with an explicit `difficulty` override on the question.

⚠️ **Reusing `marksFor()` was the obvious build and it does not work.**
Measured before writing anything: maths had 316 questions at 1 mark against 95
at 2 and 26 at 3. Seventy per cent of every subject sits on one value, so a
ladder built from the tariff has one rung. The tariff says what a question is
WORTH; it cannot tell recognising an answer from a list — the easiest thing a
question can ask — from recalling it cold, and both are 1 mark.

⚠️ **The level-4 boundary is at THREE marks, not four, and that was measured
too.** Four is the intuitive place and it makes the rung unreachable: the mark
derivation caps an auto-marked calculation at 3 by design, so only Higher-tier
flags could reach 4 — and physics carries none, so **physics had zero level-4
questions across all nineteen topics**, in the subject with the most multi-step
calculation on the site. At 3 it has 85. The temptation was to flag more
questions `higherOnly` instead, which would have been a content lie: this
codebase's tier policy is to UNDER-flag, because wrongly flagging tells a
Foundation student to skip something that IS on their paper.

Thin rungs (a topic-level with under three questions) went **193 → 40**.

⚠️ **The escape hatch was wired through the content type on day one**, unlike
`marks`, which was documented for three days while being impossible to
compile. And `scripts/expand-topic.mjs` turned out to render every non-string
value as `{}` — `higherOnly: true` became `higherOnly: {}` — which would have
hit the numeric overrides too. It had never shown up because every value ever
inserted by that tool had happened to be a string.

### The recommender: no new storage, and a pure function

`activity` has recorded one row per practice answer since progress tracking was
built, so "how well does this student do on each topic" is already answerable.
No migration, and nothing for Matthew to run — which matters, because this
project's notes record three features that sat silently broken for weeks
because a .sql file was written and never run.

⚠️ **RANKING BY RAW ACCURACY IS UNUSABLE AND IT IS THE OBVIOUS BUILD.** One
wrong answer puts a topic at 0%, the worst score possible, so the first
question a student ever gets wrong pins that topic to the top of their
recommendations forever — while a topic they have genuinely struggled with over
thirty questions sits at 40% and ranks below it. They would be handed the topic
they know LEAST ABOUT, which is not the topic they are WORST AT. Each topic now
starts with four imaginary answers at 60%: one wrong out of one comes to 48%,
five wrong out of five to 27%, and thirty answers swamp the prior entirely.

The displayed figure is the raw accuracy, not the smoothed one — the smoothing
decides the ranking, but a student should be shown their real score.

⚠️ **THE SITE CANNOT KNOW WHICH QUESTIONS A STUDENT HAS ALREADY SEEN.**
`activity` records the topic and whether it was right, never the question. The
set rotates its starting point by the day instead — 0 of 10 questions repeat
day to day — and the card does not claim a question is new.

**Eligibility is derived, not a list of four subject slugs.** A topic qualifies
on bank size and how many difficulty levels it actually has, so the day someone
expands History it joins on its own. 79 topics qualify today.

**The climb is sorted once over the whole set**, not per topic and
concatenated — which would give two climbs, hard then easy again, the exact
defect the lesson builder shipped and had to be rewritten for.

### Checked as properties, over 300 invented students

`scripts/check-recommendation.mjs` — 9,886 checks. A recommender is easy to
test wrongly: look at one student's ten questions and decide they seem
sensible. That says nothing about the student who has answered one question, or
who is perfect at everything, or whose weakest topic has a gap in its ladder.

Asserted for all of them: the set never goes backwards in difficulty; no
question appears twice in a day; **the student's single weakest attempted topic
is always actually drawn from** (a recommender returning ten valid questions
from anywhere would pass every other check and do nothing useful); the set is
identical on two calls the same day and different the next; a brand-new student
with no history still gets a full set.

Both of the checks that matter were confirmed to bite: removing the climb sort
fails 369, ranking by strength instead of weakness fails 223.

⚠️ **Six failures on the first run were the check, not the algorithm** — it
rebuilt each question from the fields the set carries, which drops the explicit
`marks: 1` override four maths questions have, so it re-derived a different
level. It now looks the original up. That is the fifth time in three days.

### What it looks like

`/today`, reached from a card on the dashboard. Rendered and read: the ladder
came out **Recognise · Recognise · Recall · Recall · Apply · Apply · Analyse ·
Analyse · Explain · Explain**, alternating between the two weakest topics, with
the headline *"10 questions, mostly Electrolysis — you are on 27% there, your
lowest."*

Answers record against the question's own topic, not against "today's
practice" — a daily set is a different way of REACHING questions, so it feeds
coverage, accuracy, XP and the streak exactly as the topic page does, and
today's answers are tomorrow's input. Marking reuses `normalise()` rather than
reimplementing it, because two implementations disagreeing is a bug this
project has already had once.

No grade and no prediction on the finish screen — Matthew's own rule.

**Verified:** 170,076 content, 1,239,302 geometry, 1,405 security, 19,711
slide-deck and 9,886 recommendation checks; tsc and eslint clean; the runner
driven in a browser with zero console errors and the ladder read off the
screen.

**Left for its own pass:** the operator count in `marks.ts` is still a noisy
proxy at the 1/2 boundary, and it is now visible at the 3/4 difficulty boundary
too — "apply" questions whose answers spell out their arithmetic derive 3 marks
and land at level 4, which is why L3 is the thin rung in 38 topics while L4 is
crowded. Two candidate fixes were measured on 2026-09-15 (17 and 161 questions
changed) and both rejected as unvalidated.

## Getting a lesson into a teacher's own PowerPoint (2026-09-15, later)

Matthew: *"make sure that it is very easy for teachers to use in their
PowerPoint presentations and easy to follow how it goes properly. One of our
main priorities on Teacher tools is accessibility for the teachers."*

Asked before building, because "use it in their PowerPoint" splits three ways
and they are different builds. He picked **all three**, with answers in the
**speaker notes only**, and **both** senses of "easy to follow".

    Present            full screen, one question at a time, from the page
    PowerPoint         a .pptx download, one question per slide
    Copy               plain text on the clipboard, per part or whole lesson
    How the hour runs  the phases, timings and purpose on one screen
    New here — …       what the page is, for a teacher who arrived cold

### The .pptx is hand-written OOXML, and that needed an argument

A .pptx is a ZIP of XML. The project's rule for dependencies is not "is there
a library" but **what the failure mode looks like**: SMTP earned nodemailer
because a reset email that quietly does not arrive is silent and
intermittent. A malformed .pptx fails the opposite way — PowerPoint refuses to
open it, immediately and totally — and it can be checked. So `app/lib/pptx.ts`
is about 200 lines that can be read: a ZIP writer, and the dozen OOXML parts a
deck cannot open without.

Verified two independent ways rather than by reasoning: **python-pptx parses
it** (41 slides, 39 with notes, correct 16:9 dimensions) and **LibreOffice
converts it to PDF**, which is a real rendering engine accepting the file. A
slide was then rendered to an image and looked at.

Three details that are not obvious:

  - **CRC-32 is written out rather than taken from `zlib.crc32`.** That
    function exists in Node 22 and not in 18 or 20, and Vercel picks the
    runtime's Node version without this repo being touched — so using it means
    a download that works locally and 500s in production after somebody else's
    upgrade.
  - **XML escaping is not a nicety here.** This site's questions contain `<`,
    `>` and `&` as ordinary subject matter — every Computer Science comparison
    operator. One unescaped `<` produces a file PowerPoint calls damaged.
  - **Every slide gets a notes part, even an empty one.** PowerPoint does not
    care; Google Slides has historically dropped the notes pane for a deck
    where only some slides have one, and a teacher who found the answers
    missing would conclude the feature is broken rather than that their app is
    picky.

### ⚠️ THE ANSWER-LEAK CHECK WAS WRONG THE FIRST TIME, IN THE USUAL DIRECTION

`scripts/check-pptx.mjs` exists because the printable worksheet shipped giving
away its own answers. Its first rule was the obvious one — **no answer may
appear on any slide** — and it failed on three decks. Two of them were
correct content:

    History, first world war
      Q4 (starter): "Who assassinated him?"     asked on slide 6
      taught on slide 10: "…by Gavrilo Princip, a Bosnian Serb nationalist."

Asking a class what they remember and then teaching it properly is retrieval
practice. The rule was punishing the right answer — the fifth time this
project has recorded that failure, and the second time in one day.

**The real invariant is order: nobody may meet an answer BEFORE the question.**
The check now walks the deck the way a teacher advances through it,
accumulating what the class has seen, and asks only whether each slide's own
answer was already on the board. Slides carry a non-rendered `secret` field so
the check can ask that precisely instead of guessing from text.

Rewritten that way, exactly **one** genuine violation survived — Computer
Science's databases topic teaches
`SELECT Name, Grade FROM Students WHERE Grade > 5 ORDER BY Name ASC;` as a key
fact and three slides later asks the class to write it as a worked example. On
the revision page the two sit in different sections minutes apart; projected
in sequence, the second is already answered on the board behind it. The deck
drops a slide whose secret has already been shown, rather than editing content
that is correct where it lives.

Confirmed to bite: printing the answer on every question slide fails **4,827**
of the 19,705 checks.

### Present mode is mostly accessibility code, deliberately

Anything covering the whole screen takes the page away from whoever was using
it and has to hand it back. It is a real `role="dialog" aria-modal`, moves
focus in on open and **back onto the button that opened it** on close (focus
left on a removed element falls to `<body>`, and a keyboard user has to tab
from the top of the document again), closes on Escape, traps Tab, announces
each question through a live region, restores `body` scroll, and has a real
button for every key — an interactive whiteboard has a finger and no keyboard.

Space reveals rather than advances, because a teacher wants the answer to the
question in front of them far more often than the next one. **Every move hides
the answer again** — leaving it revealed would be the worksheet bug rebuilt as
a state bug.

Measured, not asserted: 0 unnamed controls, 0 unreachable by Tab, the trap
holds over more presses than there are controls, focus ring present, text
contrast **21:1**, no overflow at 320px with the overlay open.

⚠️ **`useCallback` was refused by the linter** —
`react-hooks/preserve-manual-memoization`. The React Compiler memoises here
itself, so hand-written memoisation is redundant at best and a drifting
dependency array at worst. The keyboard effect is written not to depend on the
function at all, which is what actually stops it re-subscribing.

⚠️ **A screenshot appeared to show a floating element covering the "Back"
button.** It was `NEXTJS-PORTAL`, the dev-mode indicator, which does not exist
in production. Confirmed by hiding it and asserting the button receives its
own clicks at its own centre. Same standing lesson as the blocked chunk, the
/progress redirect and the figure-space sabotage: **check the harness before
believing OR disbelieving what you are looking at.**

### The copy button's fallback is the point of it

`navigator.clipboard.writeText` needs a secure context and a permission, and
**rejects rather than throwing** in between — an http page, a denied
permission, a school-managed Chrome with a policy. All real on a school
network, and in every one of them the naive version does nothing at all: no
error, a button that looks like it worked, and a teacher who pastes whatever
was on the clipboard before. On failure the text appears in a focused,
selected textarea, so Ctrl+C still does the thing they were trying to do.

No copy path includes answers, and `lesson-text.ts` is kept free of React so
the checker can assert that over all 285 topics.

**Verified:** 154,063 content, 1,239,302 geometry, 1,403 security and 19,705
slide-deck checks, tsc and eslint clean; decks for four subjects parsed;
present mode and both copy paths driven in a real browser with zero console
errors; the page, present mode and a rendered slide each looked at.

## Teacher Tools → Question examples, and a check that was green while its own bug was live (2026-09-15)

Matthew: "go to teacher tools, then question examples, pick your subject, the
year you're teaching, then the topic, and think about the lesson structure —
start with something easier, then it builds up, all linked in one topic." Plus,
explicitly: **"use the questions that we already have in revision"** — build it
from the existing bank rather than writing anything new.

    /teacher-tools/questions                          the subjects
    /teacher-tools/questions/[subject]                its topics, grouped by year
    /teacher-tools/questions/[subject]/[topic]        the lesson
    /teacher-tools/questions/[subject]/[topic]/print  the worksheet

### The mark tariff turned out to be the ordering key

`marksFor()` was built last session to print "[3 marks]" beside a question. It
is also the only thing on this site that knows how BIG a question is, which is
what "start easier and build up" actually needs. So a lesson is not a new pile
of content — it is the topic's own practice questions sorted by tariff and
dealt into eight phases. Nothing was written; nothing can drift.

**The ramp is monotonic by construction, not by assertion.** The first version
banded the questions and handed each phase a band, which gave Maths a guided
phase of [2, 2, 3] followed by an independent phase of [1, 1, 1, 1] — the
lesson going backwards at its halfway point. The second dealt everything from
the front of a sorted pool, which on a recall-heavy topic meant seventeen
consecutive 1-markers and the hard questions never reached at all. What works
is the harder phases claiming from the BACK of the pool first: stretch takes
the 6+ marks, then independent, then guided, and the starter gets what is left,
which is by definition the easiest. There is no rule forbidding a step
backwards because the order makes one impossible.

### ⚠️ THE PRINTED WORKSHEET GAVE AWAY ITS OWN ANSWERS

The "Teach this" bullets landed directly under the starter questions, and one
of them reads *"Translation: a slide, described by a column vector"* — the
literal answer to question 4 on the same page. The worked examples and
misconceptions carry answers too.

Invisible in the source. It was only found by rendering the sheet and reading
it top to bottom as a student would, which is the whole argument for looking at
the artefact rather than the code. Split into a student half (numbered
questions, tariff-scaled ruled writing space) and, after a page break, a
teacher's half.

### ⚠️ A CHECK WAS GREEN THE WHOLE TIME ITS OWN FOUNDING BUG WAS LIVE

This is the finding worth keeping. The twin-question rule added last session
exists for exactly one pair:

    "...What is the top component of a + b?"     [2 marks]
    "...What is the bottom component of a + b?"  [3 marks]

Rendering the worksheet showed them printed at **2 and 3 again**. Two separate
faults, either of which alone would have been caught:

**1. The derivation.** `startsSentenceWith` split a stem on punctuation only.
The vector stems put the diagram on its own lines and the question on the last
one, with no full stop anywhere in them — so the whole thing was ONE sentence
beginning "Vector", "What" was never sentence-initial, the RECALL command word
never matched, and the operator count in the model answer was left deciding the
tariff again. **A line break is a sentence boundary**; it is now split on too.
Measured across all 5,745 questions before believing it: exactly two tariffs
change, and they are the two.

**2. The check could not see them.** Its number-word exemption — there so that
"Give two reasons" and "Give three reasons" may legitimately differ — was
`/\b(one|two|...|\d+)\b/` tested against the WHOLE STEM. Both vector questions
draw their columns as ⎛3⎞ ⎝4⎠, the `3` matched, both were filtered out before
the comparison, and the check has therefore never once been able to fire on the
case it was written for.

**Proved rather than assumed:** with the derivation sabotaged back to the buggy
version, the old check reports **"All 154,026 checks passed"** — the exact
number written into this file as the verified state last session. The check was
green while the bug was live, and the bug came back unnoticed.

The exemption now looks only at the ONE WORD THAT DIFFERS. If the stems
disagree about a count, that count can explain a different tariff; if their
numbers are identical, it cannot, and a digit inside a diagram is not a count.
Both halves confirmed to fail when their fix is removed.

**Fifth entry in the standing lesson:** a check that cannot fire is worse than
no check, because it reports a number that reads as safety. The previous four
were about checks firing on the CORRECT answer; this is the mirror image, and
it hid for a week.

### What the widened check then found, and what was deliberately not done

Six more pairs, all real, all Maths, all the same shape — the tariff diverging
on questions a student can see are identical in size:

    "Work out 2⁵"                  2   vs  "Work out 5⁰"                1
    "Write 3/5 as a decimal."      2   vs  "Write 45% as a decimal."    1
    "Work out 5⁻² as a fraction."  2   vs  "Work out 2⁻³ as a fraction." 1

The cause is that `operationsIn` counts arithmetic characters anywhere in a
PROSE answer. "32, because 2 x 2 x 2 x 2 x 2 = 32." scores an operation for its
`=` — the multiplication is written with a letter x, so the equals sign is the
only character it can see. "…so the answer is a fraction — never −25." scores
one for a minus sign naming the answer students wrongly give.

**Two candidate fixes were measured and both rejected.** Requiring the command
word to enter the calculation branch (which is what this file's own comment
CLAIMS the code does — it does not) changed 17 questions and demoted genuine
calculations whose command word follows a context clause: "Using y = 60/x, find
y when x = 10" is not recall. Not counting `=` and unary minus changed 161, of
which 111 were 3→2, far too many to accept without reading them.

So the four wrong questions carry an explicit `marks: 1` with a comment saying
why, and the proxy is left alone for a pass of its own. **That escape hatch is
documented all over `marks.ts` and did not exist**: `marks` was on marks.ts's
own `MarkableQuestion` but not on the content type, so writing one would not
compile. Added.

**Still open, and the next job here:** the operator count is a noisy proxy at
the 1/2 boundary, and the code contradicts its own documented intent —
`(!asksToRecall && numeric && ops >= 1)` still lets the operator count decide
whether something is a calculation AT ALL, which the comment above it says was
removed. Worth a measured pass with Matthew's eye on a sample of the 161.

### Smaller things found by looking at the rendered pages

- **Questions were unnumbered on screen and numbered in print.** A teacher
  projecting the board cannot say "everyone do question four" if the sheet in
  front of the class disagrees. Numbered continuously, matching the print
  exactly. Numbering per phase would have been easier and just as wrong.
- **`let asked = 0` mutated during render** to do that numbering — eslint's
  `Cannot reassign variable after render completes`, the React Compiler rule
  this project has been bitten by before. Replaced with a pure prefix sum.
- **The "More coming soon" check fired on the printable worksheet.** Correct to
  fire, wrong to obey — a worksheet is not a section index. Exempted
  fail-closed: a print route skips the rule only if it PROVES it is one, by
  containing a print control. Both halves confirmed to bite.
- **Nine lessons have no ramp at all** (every Computer Science programming
  topic — all questions 1 mark). `flatDifficulty` says so above the fold rather
  than presenting a build-up that does not build. It was missing from the
  printed sheet, where it matters more: a teacher can print from a link and
  never see the page.

**Verified:** 154,063 content checks, 1,239,302 geometry checks, 1,400 security
checks, tsc and eslint clean; three route levels at 1280 and 320px with no
overflow and zero console errors; the worst-case flat lesson read end to end;
the worksheet re-rendered and read as a student would.

## Marks per question, and vectors that were written as coordinates (2026-09-12)

Two asks in one message. "On the exam style questions, can you please tell how
many marks you're getting for different questions? Because for now it's the
same... according to the actual AQA marking thing." And: "when you write
Vector, you write it the way you write coordinates. And that's wrong. So can
you fix it?"

He also corrected the brief mid-way: **"if anything I said '4 marks' as an
example. You change them similar to actual AQA marking."** So this is not a
capped four-point scale; it is the real per-subject tariffs.

### ⚠️ THERE IS NO "ACTUAL AQA MARKING THING" TO COPY FROM

The obvious build is a lookup table — State = 1, Explain = 3, Evaluate = 6.
That table does not exist, and AQA disclaims it in the same document that
prints one:

> "Any command word can be used for any mark and any AO."
> — AQA, *Get to grips with GCSE Geography command words*

In their own table "Suggest" appears against 1, 2, 4, 6 AND 9 marks. What IS
real and quotable is the principle underneath: **low tariffs are point-marked,
one mark per creditable point or per completed step; high tariffs are
levels-marked, where the number signals expected depth.** `app/lib/marks.ts`
applies that principle rather than pretending to have found a table.

### The gaps in each subject's tariff set matter as much as the values

Read off real papers, not memory. There is **no 6-mark question on a GCSE Maths
paper** — the ceiling is 5 across sixteen papers. **Business has no 3-mark
question**; Geography skips 5, 7 and 8; PE skips 7 and 8. Marking a Maths
question "6 marks" is wrong in a way a teacher spots instantly, so a derived
value is always snapped onto the subject's real set.

⚠️ **Business was re-verified against the actual mark scheme during this work**,
because it looked wrong and memory said otherwise. AQA 8132/1 runs 1, 2, 4, 5,
6, 9, 12 — no 3. The recorded research was right and the recollection was
wrong, which is the reason the tariff sets are cited rather than remembered.

⚠️ RE's own HTML scheme-of-assessment page says "1, 1, 4, 6 and 12" and is
WRONG; the specification PDF and the real 2022 and 2023 papers all say 1, 2, 4,
5, 12.

### Derived, not written onto 5,745 questions

Same choice this codebase already makes for badges, XP, streaks and the
teacher-tools library. Writing a number onto each question is 5,745 chances to
be inconsistent with no way to see the reasoning. A question that genuinely
needs a different number can still carry an explicit `marks`, and one that
states its own tariff in its text is believed outright.

### Four real defects in the derivation, each found by looking at the output

**1. The command word is not always the first word.** Every pattern was
anchored with `^`, so only the first word of a stem was ever read. Real
questions put the context first:

    "A café owner wants both to open three new branches next year and to
     maximise profit next year. Evaluate whether both aims can be met."

Twenty-three of Business's biggest questions were sitting in its smallest band
at 2 marks. Command words are now looked for at the start of any SENTENCE —
sentence-initial rather than anywhere, because "state which expression you
would evaluate first" is not an essay.

**2. A sentence can end with a closing quote.** Splitting on a terminator
followed directly by whitespace never saw the break in

    'Salah is the most important of the Five Pillars.' Evaluate this statement.

so **all nineteen of AQA RE's 12-mark questions** were read as having no
command word and marked 2. The split now allows a closing quote or bracket
after the full stop.

**3. "How far do you agree" is a command word.** It is the standard stem of AQA
History's biggest question and four 16-mark essays were marked 2. Listed as a
phrase, not trusted to "how" — "how does a catalyst work" is a different
question.

**4. The same command word is worth wildly different amounts in different
subjects.** "Explain why dividing an inequality by a negative number reverses
the sign" was coming out at **5 marks** — the rarest tariff Maths uses at all,
on its commonest kind of written question. On a real paper that is the one
"give a reason" mark beside the working. Fixed with two per-subject ceilings:
`WRITTEN_CEILING` (the most a subject pays for prose alone — 2 for Maths and
the languages, 4 elsewhere) and `LEVELS_CEILING` (its one big levels-marked
question — 12 for Business, RE, Citizenship, History and English; 9 for
Geography, PE and Computer Science; 6 for the sciences; Maths has none).

### ⚠️ Two questions the student can see are the same size must carry the same number

    "...What is the TOP component of a + b?"     [2 marks]
    "...What is the BOTTOM component of a + b?"  [3 marks]

Both are one number read off a sum. They differed only because the second one's
model answer happens to show its arithmetic — "2, because 4 + (−2) = 2" has
three operators, the first has one — and the operator count was allowed to
decide whether the question was a calculation at all. **A mark that changes
when the explanation changes is a mark that looks made up.**

Now the command word decides the KIND of question and the operator count only
sizes one already agreed to be a calculation. There is a permanent check for
this: same topic, stems differing in exactly one word, neither containing a
number word — equal tariffs required. The number-word exemption is deliberate,
because "Give two reasons" genuinely IS 2 and "Give three reasons" IS 3, and a
check that fires on the correct answer is worse than no check.

### What the 1-mark share is, and why it is not a bug

65–80% of questions come out at 1 mark, against 35–50% on a real paper. That
looked wrong until 22 of them were sampled by hand: 1,511 are single-answer
multiple choice (1 mark in every AQA subject that sets them, no exception
found) and 2,935 are short recall drills — "Which part of a cell makes
proteins?" This is a question BANK, not a paper, and it is mostly drills. The
right calibration target is whether each individual question is right, not
whether the distribution matches a paper's.

The honest limit, written into the file: the derived value is within about ±1
of a real mark scheme, the whole rule is visible in one place that can be
argued with, and anything that deserves better can say so.

### The score is now out of marks

Practice and the subject test both count marks rather than questions. **This
changes what goes into the database** — `recordTestCompletion` writes
`score_correct` / `score_total`, and every row before today is a count of
QUESTIONS while every row after is MARKS. That was a choice: keeping question
counts would mean the finish screen and Test Score History disagree, and a
student seeing 34/58 then finding 12/20 in their history for the same test has
no way to tell which is their score. Both render as a fraction and a
percentage, so the history stays readable across the boundary. What is lost is
that the raw "out of" jumps once, in September 2026.

### Vectors: the topic contradicted its own key facts

The key facts said "a column vector is written with the horizontal movement on
top and the vertical movement underneath". The questions directly below wrote
`(3, −2)` — which is how you write the coordinates of a POINT. Matthew spotted
it; nine strings in `vectors-and-transformations` had it.

They are now stacked, with real bracket halves:

    ⎛ 3⎞
    ⎝−2⎠

**Three details that make that work in plain text**, none of them obvious:

  - **A FIGURE SPACE (U+2007) is exactly one digit wide**, so padding the
    shorter component right-aligns 3 over −2 without a monospace font. Checked
    by rendering it, not assumed — the same rule the superscript conversion
    followed.
  - **Each vector stands alone on its own two lines.** Two vectors side by side
    on one line did align in a test render, but only by luck of how wide "+"
    happens to be in this font. One per line-pair is font-independent.
  - **`accept` lists were left as typeable text.** Nobody can type a stacked
    bracket, exactly as nobody types 10³. For the one multiple-choice question
    whose OPTIONS were vectors, the options moved to the site's own existing
    inline wording — "5 on top and −3 underneath" — because an MCQ's accept
    list has to match a choice character for character.

**Only question stems preserved line breaks**, so `whitespace-pre-line` was
added to worked-example questions, steps and answers (topic page and printable
sheet) and to the model-answer paragraph in Practice and MockExam. It changes
nothing for a string without a newline, since pre-line still collapses ordinary
runs of spaces.

⚠️ **That turned up a separate, older bug worth fixing next: five
worked-example answers contain pseudocode with real newlines** — the CS list,
subprogram and file-handling examples — and they were being rendered collapsed
onto one line. The topic page and print sheet now honour them; nothing else was
checked.

### The tariff prints inline, and the first version broke the phone

`[3 marks]` sat in its own right-hand column. A flex row reserves the badge's
width down the whole height of the block, so at 320px a three-word line became
one word per line beside an otherwise empty column. Inline after the question
costs nothing at any width and is closer to what a paper actually prints.
Measured at 320 and 1280: no overflow, no console errors.

### New permanent checks (154,026, up from 97,790)

All four confirmed to fail when their fix is removed:

  - every derived tariff is one the subject's papers actually use;
  - nothing is worth zero or half a mark;
  - a single-answer multiple choice is 1 mark;
  - the twin-question rule above;
  - no content string writes a vector as a coordinate pair (skipping `accept`).

⚠️ The vector check appeared to pass when first tested to destruction, and the
test was wrong, not the check: the replacement string used an ordinary space
where the file holds a figure space, so the sabotage never landed. It bites
once the sabotage actually applies. Same standing lesson as the /progress
overflow and the blocked-chunk phone pass — **check the harness before
believing OR disbelieving the result.**

**Verified:** 154,026 content checks, 1,239,302 geometry checks, 1,388 security
checks, tsc and eslint clean; the vectors topic rendered at 1280px and 320px
with the stacked vectors and tariffs read off the screen, plus the printable
sheet; zero console errors.

### One unrelated thing the run turned up: "amplitude" was clipped by 0.6 units

Found by the label sweep while verifying this work, and nothing here caused it
— no diagram file was touched. The physics transverse-wave label was
left-anchored at x = 158 and ran to 220.6 on a 220-unit canvas. Its own comment
says it "used to run off the edge as 'amplitud'" and had been nudged left once
already, which is the tell: **any start position is a guess about glyph
metrics**, and the word's width depends on whatever font renders it. It is now
anchored at its END, so the side that was overflowing is the side that is
pinned and the word grows leftwards into space that is genuinely free.

**Still open, and worth Matthew's eye:** Geography's entire self-marked set is
"Explain why...", so the subject derives no 9-mark question at all — a content
gap rather than a derivation bug. English tops out at 4 for the same reason.

## Google Search Console is done — on the sigma domain (2026-09-12)

Outstanding since 2026-08-08 and now closed. Matthew submitted the sitemap:
**Success, 383 discovered pages**, which matches the live sitemap exactly.

### It was further along than the notes said

Two surprises when he opened the console, neither of them written down anywhere:

  - **The property was already verified.** A `GOOGLE_SITE_VERIFICATION`
    environment variable was already set in Vercel and the meta tag has been
    live on the site for some time — `layout.tsx` reads it into
    `metadata.verification.google`. Somebody got most of the way through this
    weeks ago and never finished the last step.
  - **The site is already indexed and getting search clicks** — 4 of them,
    starting around 1 September. Nobody knew.

### ⚠️ It is verified for revision-lab-SIGMA, not revision-lab-uk

`NEXT_PUBLIC_SITE_URL` is set in Vercel to `https://revision-lab-sigma.vercel.app`,
so the sitemap, every canonical tag and every Open Graph URL name that domain.
The code's own fallback in `site.ts` is the -uk address, so this is a Vercel
setting rather than anything in the repo.

    revision-lab-sigma.vercel.app/subjects/maths  ->  307
    revision-lab-uk.vercel.app/subjects/maths     ->  200

So Google indexes an address that bounces, and every visitor from a search
result takes one extra hop before landing.

**Deliberately left alone, and that is a change of advice.** The first
instinct was to switch the variable to -uk. That would have been wrong on its
own: everything is currently CONSISTENT on sigma — verified property, submitted
sitemap, canonicals, Open Graph — and moving one of those four leaves Search
Console tracking a domain the site no longer mentions. A 307 is a temporary
redirect, so Google keeps the original URL indexed rather than consolidating on
the target; the arrangement is stable, just slightly wasteful.

Moving properly means all of: set the variable, redeploy, add a SECOND
URL-prefix property for -uk (the verification tag is already live there, so it
verifies instantly), resubmit the sitemap there. Worth doing, not urgent.

**The better version of this fix is a real domain.** Both of these are Vercel
preview-style subdomains. Buying `revisionlab.co.uk` or similar (~£10/year)
makes the question disappear, gives a name a teacher would actually type, and
is the point at which a DNS-verified Domain property becomes possible — which
covers every subdomain at once instead of needing one property per host.

⚠️ **A Domain property cannot be verified on a vercel.app subdomain.** DNS is
the only accepted proof for one, and the DNS for `vercel.app` belongs to
Vercel. It has to be a URL-prefix property here. That is the commonest way
people get stuck on this screen, and worth not rediscovering.

## Bug hunt over the last seven days' work (2026-09-11)

Matthew: "run a bug check of things we have added in last 7 days." Seventeen
commits — the quiz-security hunt, the phone pass, the reduced-motion fix,
teacher tools, the diagram library, 17 draggable diagrams, and the rebuilt
Computer Science programming ladder.

Everything the project's own checks cover was green before starting, so this is
a list of what those checks do not look at. Four parallel audits, then every
finding reproduced by hand before being believed.

### The one that matters most: a tap on a link followed a different link

⚠️ **THIS IS THE SECOND TIME THIS EXACT BUG HAS SHIPPED.**

The teacher-tools breadcrumbs are a `flex-wrap` row of `.tap-pad` links with a
column gap and no ROW gap. `.tap-pad` grows a link's hit box to 42px using
padding cancelled by an equal negative margin, so the layout row stays 20px
tall — two wrapped lines 20px apart with 42px boxes overlap by 22, and the
later link wins the hit test. Reproduced with a real synthetic tap at 320, 360
and 390px: tapping the visible words "Teacher tools" navigated to the SUBJECT
page. All nine Computer Science topic pages at the commonest phone widths.

The 2026-09-08 phone pass hit this in the footer, fixed it, and wrote the rule
into globals.css: `.tap-pad` is only safe on a link standing alone on its line.
A new file reintroduced it three days later. **A comment in another file is not
a check** — so check-security.mjs now fails on any wrapping row of `.tap-pad`
links with no row gap, and it was confirmed to bite.

Two independent audits found this one, which is the tell that it is real.

### A finger drag scrolled the page, on the devices the feature is for

`touch-action: none` sat on the handle's `<g>`. A non-root SVG element has no
CSS box, so every browser ignored the declaration — the point followed the
finger AND the page slid 90px underneath it. The file's own header comment
describes the behaviour it was supposed to prevent.

Verified against a control page rather than assumed, because a CDP-synthesised
touch could plausibly bypass the compositor: honoured on a `div`, honoured on a
root `<svg>`, ignored on a `<g>`. Moved to the root `<svg>` in
`InteractiveFigure`.

⚠️ **The check for it passed while the bug was reinstated.** It split the source
on `<` and required the offending block to start with "svg" — and the comment
explaining the fix says "on the root `<svg>` in InteractiveFigure now", which
split the source so the className landed in a block beginning "svg". The check
read its own explanation and was satisfied. Same failure and same fix as the
Tailwind-interpolation rule from 2026-08-09: strip the comments, keep the rule
strict. Both now bite.

### keepClear did not converge, and put a ticked, meaningless statement on screen

`keepClear(value, others, gap)` walked the list once, pushing clear of each
neighbour in turn. Pushing clear of the second can shove the point straight
back into the first, and nothing looked again. Swept over the domain: **3,960
of 129,600 calls breached the minimum, and the worst came back at a gap of
exactly ZERO** — two points of a circle drawn on top of each other. No
triangle, "0° at the centre = 2 × 0° at the edge ✓" printed underneath, and the
point below permanently ungrabbable because the other's hit area covered it.

Neither existing check could see it. check-geometry.ts had 917,654 assertions
and never passed keepClear two neighbours close to EACH OTHER;
check-interactive.mjs drags one handle to one place and this needs a two-step
setup — and at the degenerate point the rule assertion is satisfied, because 0
really is twice 0.

Rewritten as a search: the candidates are the edges of each neighbour's
forbidden arc plus the requested value, and it takes the legal one nearest the
finger. When the neighbours are closer together than two gaps and no legal spot
exists, it takes the roomiest rather than the first tried. The invariant is now
asserted directly over every arrangement the diagrams can reach — 1,239,302
geometry checks, up from 917,654.

### Ctrl+P on a topic page printed the drag handles and a Reset button

The `/print` route was clean because it never asks for the interactive version.
But Ctrl+P on an ordinary topic page is the discoverable way to print, and that
page does. Measured under print emulation: 18 grab dots, 12 "Drag the blue
points" and a bordered Reset button on the paper. Hidden with a `@media print`
rule on a `.diagram-controls` class rather than a prop, because print is a
medium and every page has to behave, not just the one route that remembers.

### /progress scrolled sideways at 320px

21px over. The weekly chart's min-content is 292 in a 272-unit column: seven
three-letter day names, six gaps, a scale column and 20px of card padding do
not fit in 232px at 12px type. Nothing there can shrink below its text, so the
space came out of the chrome — tighter gaps and padding, and `0.625rem` axis
type below `sm` (rem, so it still grows with the large-text setting).

⚠️ **My own first three attempts to reproduce this measured the login page.**
Registration was being throttled, the session never landed, /progress redirected
to /login, and 320 == 320 looked like "cannot reproduce". Only asserting the
logged-in state before measuring found it. The standing lesson, again: check the
harness before believing OR disbelieving the bug.

The phone pass was a one-off measurement and the site kept growing, so
check-interactive.mjs grew a third phase: ten public routes at 320px, every run.

### Drift I introduced myself, the day before

The library search indexed only the de-kebabed slug. Diagrams got real names
that same week, and nothing joined the two up — so **109 of the 124 diagrams
could not be found by the name printed above them**. "Alternate segment
theorem" returned "Nothing matches"; you had to guess "circle alternate
segment". Worse, a row headed "transformation enlargement" led to a card headed
"Enlargement from a centre": two names for one picture, in the module whose
whole argument is that there is no second place to keep in step.

Also fixed there: four diagrams appear under two headings in one topic and
produced two search rows with identical links, the second naming a heading the
reader would never find (only the first card gets the anchor id). One row per
picture now. The search box looked 50px tall and its INPUT was 24px, because
the padding belongs to the wrapper and tapping a div does not focus an input.
And the field had `outline-none` with nothing put back — the only input on the
site with no visible focus state.

### Smaller, all confirmed

- The site's own "Reduce motion" switch did not reach the ladder (113 distinct
  transforms with the class on, 2 with the OS setting on) or smooth scrolling.
  The class rules only cover CSS animations; the ladder's motion is a
  JavaScript transform. That matters because the switch's own wording offers it
  as a stand-in for the OS setting.
- `aria-valuetext` is not valid on `role="button"` and Chromium drops it, so a
  screen-reader user arrowing a triangle corner heard nothing about the value.
  The two-axis handles put the value in the name instead.
- Slider ranges were hard-coded 0–360 for handles that are not angles:
  Pythagoras' sides run 1.5–8.5 and refraction's ray 6–80, both announcing
  themselves as a few per cent of a full turn.
- A worked example asked "Find both errors" and its own answer said "the only
  real error is...". The content checker only reads `practice[]`, not
  `workedExamples`.
- `X-Powered-By: Next.js` was still being sent.
- The `role="status"` readout was mounted with its text already in it, which
  screen readers frequently do not announce — so the FIRST search was the one
  most likely to be silent.
- "40+ diagrams match" fired on exactly 40, because the count was taken after
  the slice.

### Checked and found correct, so the next hunt need not re-tread

The quiz player token holds against cross-room, cross-player, delimiter
re-splitting and cross-protocol replay against the session cookie (that last
one is isolated only because "quiz" base64-decodes to bytes JSON cannot parse —
real, but accidental). Every action taking a player id verifies it, and
`removePlayerAction` is correctly host-gated instead. The comparison is
timing-safe. The polling loop fix is complete — all four dependency arrays
traced. The throttle RPC is genuinely atomic and its table's grants are locked
down, not just the function's. All 48 executable Python claims in the CS ladder
run correctly, every MCQ's accept value is among its choices, and the security
headers all arrive on every response type.

Two candidate findings were the auditors' harnesses rather than the site:
`scrollWidth` is meaningless on SVG text (`getBBox` says every label fits), and
a heading measured as overflowing had 38px of clearance when the painted glyphs
were range-measured.

**Verified:** 1,387 security checks (five new, each confirmed to fail when its
fix is removed), 97,790 content checks, 1,239,302 geometry checks, 587 browser
checks, tsc and eslint clean.

**Not fixed, deliberately.** A missing `bump_login_throttle` silently disables
rate limiting entirely and only logs — real, but it is a trap for the next
environment rather than a live bug, and the live database has the function. One
HMAC key serves two value formats. A non-string token throws instead of
returning false. The focus halo on a diagram handle is ~1.1:1 against white,
under WCAG 2.4.11's 3:1. The Pomodoro timer's Start/Reset still prints. Two
fingers on one handle freezes the drag until you let go.

## Diagrams you can drag, checked by driving them (2026-09-10 → 09-11)

Matthew, in two goes: make the diagrams interactive, "especially circle
theorems... you can change where the points are and the angles will be shown".
Then, having seen them: "check that everything works by the rules. For example
in circle theorems a triangle drawn from diameter does have a 90 degree angle...
Also make sure that every diagram has its name at the top of it and has an
explanation at the bottom why it works this way. On the scientific diagrams
where there are y and x axis name them e.g. 'time taken for the reaction' and
'oxygen produced in cm squared'."

17 diagrams are now draggable: the six circle theorems, five angle rules, the
three parallel-line rules, y = mx + c, Pythagoras and refraction. All 124 have
a name and a reason. Ten graphs have real axis names.

### The three checks, and why each finds something the others cannot

**`check-geometry.ts` — 917,654 assertions, no browser.** The maths lives in
`interactive/geometry.ts` with no React in it, so a plain Node script can
re-derive every quantity a SECOND, INDEPENDENT way — the cosine rule from raw
coordinates, never from the arcs the component drew. A static diagram is one
picture; a draggable one is every picture the handles can reach, so the test
sweeps the whole reachable space rather than a few nice positions.

**`check-interactive.mjs` — a real browser, dragging.** ⚠️ This exists because
check-geometry.ts passed the entire time two diagrams were visibly wrong. It
tests the MODULE. It cannot tell whether a component passed the right arguments
— and two did not:

    angles-around-a-point   "338° + 295.5° + 86.5° = 720°"
    vertically-opposite     "340° = 340° · 200° = 200°"

Both took the gaps between rays in storage order instead of rotational order,
so a gap was measured the long way round. Nothing at a crossing of two straight
lines can exceed 180°; nothing round a point totals 720°. The harness drags a
random handle to a random place and, after every drag, re-derives the rule from
the rendered SVG with plain trigonometry.

**The label sweep, phase two of the same script.** getBBox() on every text node
of all 580 diagrams in the library, against its own viewBox. SVG clips silently
past the viewBox: a label one character too long does not error, does not warn,
and is simply not there. Five were broken, three of them for months.

### Display truthfulness is its own category of bug

The picture right, the sentence under it false. Four of these, all found by the
browser check:

    "209.5° at the centre = 2 × 104.7° at the edge"   2 × 104.7 is 209.4
    "y = 0.67x + 1.67"                                through neither point
    "8.5² + 8² = 136.25 = 11.67²"                     11.67² is 136.19
    "1.00 sin 61.2° = 1.50 sin 35.8°"                 0.8767 against 0.8775

On a revision site this is worse than untidy: a student who checks the
arithmetic finds it wrong and has no way to know the picture is right and the
printing is at fault. Three fixes and one admission:

  - the doubling reuses `consistentSum` with the edge angle given TWICE, so the
    centre figure is double the edge figure by construction;
  - `exactRatio` prints m and c as exact ratios — the coordinates snap to
    halves, so everything is a ratio of integers and 2/3 is available where
    0.67 is a lie. Denominators built from 2s and 5s print as decimals, because
    1.5 reads better than 3/2;
  - Pythagoras says what the method does: "8.5² + 8² = 136.25, so c = √136.25 ≈
    11.67", with = only when the root is exact;
  - refraction says ≈. θ₂ is derived from θ₁ exactly, but no pair of 1-d.p.
    angles satisfies Snell's law exactly and no precision trick fixes it — the
    rounding happens before the sine is taken. The harness now checks the shown
    angle lies inside the bracket the law gives for any incidence angle that
    would print as the one shown.

### Naming the axes was about a mark, not about tidiness

Every board's practical papers give a point for labelling an axis with the
QUANTITY and its UNIT. "rate" against "time", or "v" against "t", earns none of
it, and a revision diagram that models the unlabelled version teaches the habit
that loses the mark.

The old placement is why they were letters: the y name was end-anchored at
x = 26 on a 220-unit canvas, so it grew LEFTWARDS off the picture and held
about six characters. "f.d." fitted; "frequency density" would have been
clipped. It now sits horizontally above the top of the axis, at 7px rather than
11px, because a real quantity name is long by nature and the size is what has
to give. A scatter graph has no units until it has a context, so it was given
one: test score against revision time.

`check-security.mjs` enforces it fail-closed — any function drawing an L of two
strokes must name both axes or be listed as not-a-graph with a reason. No regex
can tell a graph's axes from the left-and-bottom of a box, and guessing
"probably not a graph" would let the next bare-axis graph ship. Five box-shaped
exemptions are named; a new GRAPH is caught for free.

### Name, rule, reason — three different jobs

A diagram had no NAME: the library used the key-fact heading it happened to be
filed under, so the same picture was headed "Extraction of metals" here and
something else there, and on a topic page it had no heading at all. A diagram
had no REASON: it had a caption, which states the rule. That is what to
remember, not why it is so, and a student with only the rule can recall it and
cannot rebuild it — the whole distance between the marks on "state" and the
marks on "explain".

`DIAGRAM_NOTES` is typed `Record<DiagramName, DiagramNote>`, so a diagram with
no entry, or an entry for a name that is not a diagram, will not compile. A type
is a better guard than a check: it cannot be forgotten and it fires in the
editor. check-security.mjs takes the half a type cannot see — unique titles,
length, no "diagram"/"picture" in the reason, and no six consecutive words
shared with the caption sitting directly above it.

⚠️ **Two of those rules were wrong on their first run and the content was
right.** "The title must not be the de-kebabed slug" fired on "Series circuit"
and "Parallel circuit", which is exactly what an exam paper calls them — of
course they match, the slug was named after the diagram. Banning "image" fired
on "the image is the same size and shape, only flipped". Both were narrowed
rather than the content reworded. A check that fires on the correct answer is
worse than no check: it teaches you to write a worse answer to keep the build
green. This is the third time this project has recorded that lesson.

### Other things worth not relearning

**A pre-existing bug in all 142 diagram placements**: in dark mode the ink went
near-white while the teacher-tools panel stays forced white, so every diagram in
the library was invisible. A `dark:` variant asks the PAGE what colour to be; a
CSS variable lets the panel answer. See "Diagram ink" in globals.css.

**Two of the failures were mine, not the site's**, which is now the standing
pattern: cards below the 1000px viewport meant drags silently never landed
(`scrollIntoViewIfNeeded`), and an assertion that no gradient may start "-0"
fails on the perfectly good -0.3125.

**Verified:** 1,376 security checks, 97,790 content checks, 917,654 geometry
checks, 1,576 browser checks at 40 drags per diagram, tsc and eslint clean, and
the library card, the topic page and the printable sheet each screenshotted and
read.

## Teacher Tools, and a diagram library that maintains itself (2026-09-08)

Matthew: a button next to the clan one on the dashboard saying Teacher tools,
leading somewhere a teacher can pick a topic that has diagrams and see them.
"More coming soon" at the bottom of every page under it. Make it look pretty.

### What is there

  /teacher-tools                                  the hub, one tool in it
  /teacher-tools/diagrams                         the five subjects that have any
  /teacher-tools/diagrams/[subject]               its topics, grouped by year
  /teacher-tools/diagrams/[subject]/[topic]       the diagrams themselves

142 diagrams across 73 topics in 5 subjects, which is every diagram on the site.
Each one is captioned with the key-fact heading it belongs to, and the last page
links back to the revision page it came from.

### ⚠️ Nothing lists which topics have diagrams, on purpose

The obvious build is a list: these topics have pictures. That list is wrong the
moment somebody adds a diagram and forgets to update it, and nothing says so —
the library just quietly stops showing the newest ones. A teacher cannot report
a picture they do not know exists.

So `lib/teacher-tools.ts` derives everything by walking the content that already
declares its own diagrams (`keyFacts[].diagrams`), in the order subjects and
years are already defined. Add a diagram to a topic and it appears here; remove
one and it goes. There is no second place to keep in step, which is the only
version of this that stays true.

Names not in the registry are dropped rather than shown as a gap.
`check-content.mjs` already fails the build on an unknown name, so this is belt
and braces — but a teacher in front of a class is not who should find a typo.

Subjects with no diagrams are left out of the list entirely, and a topic without
any 404s rather than rendering an empty page: "Spanish — 0 diagrams" is a row
that only ever wastes a tap.

### Not behind a login

Everything else with its own section — clans, the wardrobe, hosting a quiz —
needs an account because it writes something down about you. This does not: it
reads content that is already public and arranges it differently. Making a
teacher sign up to look at a diagram would lose most of them at the first
screen, and would collect something the page has no use for. The way IN is the
dashboard card Matthew asked for; the pages themselves are plain URLs he can
send to anyone.

### Two details worth recording

**The diagrams are capped, not stretched.** First version gave each one the full
976px column, on the reasoning that this page exists for projecting. They are
drawn on a ~220-unit canvas with label text sized for it, so at that width the
word "diameter" came out larger than the page's own heading — technically
bigger, visibly wrong. 36rem, centred, is about half again the size a topic page
gives them: readable from the back of a room without the labels swamping the
drawing.

**One column, not two.** The topic pages put diagrams two-up beside the text
they illustrate, because there they support something. Here they ARE the thing,
so two-up would only make every diagram half the size.

### "More coming soon." is a check, not a note

It is on all four pages, and it is doing a job: the section opens with one tool
in it, and a page showing a single feature and saying nothing else reads as
finished rather than as a beginning. It lives in one component so the wording
exists once, and `check-security.mjs` now fails if any page under
`app/teacher-tools` is missing it — because the promise is only kept while
somebody remembers it on every page they add next, which is exactly the sort of
thing that quietly stops being true. Confirmed to fail when removed.

**Verified:** 203 security checks, 97,790 content checks, tsc and eslint clean,
a production build (693 static pages, 78 of them new), and every page loaded in
Chromium, Firefox and WebKit with the diagrams rendering and no JavaScript
errors. Screenshotted at 1280px and 390px.

## "It doesn't climb in Edge" — and it was never about Edge (2026-09-08)

Matthew's Computer Science teacher reported that the mascot on the ladder beside
a topic page does not climb in Edge, while it climbs elsewhere. He asked for
everything to work in every browser — Chrome, Edge, Firefox, the lot.

### Edge was innocent

Edge is Chromium, the same engine as Chrome, so "works in Chrome, not Edge" was
suspicious from the start. Firefox and WebKit were installed here and the ladder
driven in all three: it climbed correctly in every one.

Then the real variable. **Windows has an accessibility setting — Settings →
Accessibility → Visual effects → Animation effects — and school and other
managed machines very often ship with it off.** Every browser on such a machine
reports `prefers-reduced-motion: reduce`. Emulating that reproduced the report
exactly, in Chromium, Firefox AND WebKit:

    prefers-reduced-motion         chromium   firefox   webkit
    no-preference (climbs)         moved      moved     moved
    reduce        (was frozen)     frozen     frozen    frozen

So it was that laptop, not that browser. Chrome on the same machine would have
done the same thing; Edge simply happened to be what was open.

### The bug was in what "reduced motion" was taken to mean

    if (reduceMotion) {
      climber.style.transform = `translate(-50%, ${yForRung(1)}px)`;
      return;
    }

Park on rung 1 and give up. For the whole visit the mascot then sits near the
top of a 15,000px page doing nothing, which does not read as "animations are
off" — it reads as broken, which is exactly how it was reported.

The setting asks for no ANIMATION: nothing easing, arcing, leaning or swaying
under its own steam and pulling at the eye. It does not ask for the feature to
be removed. So the mascot now still follows where you are on the page — it is
placed there in one move as the page scrolls, the way anything else positioned
on the page moves when you scroll. Same information, no independent motion.
Verified in all three engines, with the setting on and off.

### The same shape of bug, found next door

`prefers-reduced-motion` is not the only setting that can silently delete a
feature for someone. Hover is another: three pages hid a line of text at
`opacity-0` until `group-hover`, and a touchscreen cannot hover, so no phone
visitor was ever shown it. (Fixed in the phone pass earlier the same day; the
two belong together.)

Both are invisible from the machine the code was written on. That is precisely
what a check is for, so `check-security.mjs` grew a section — 194 checks now:

  - the ladder's reduced-motion branch must still listen for scroll, i.e. it
    drops the animation and keeps the feature;
  - no component may hide text at `opacity-0` behind `group-hover` — the
    sanctioned way is `.hover-reveal`, which is visible by default and hidden
    only inside `@media (hover: hover)`;
  - `.hover-reveal` must be gated on `hover: hover` and not on screen width,
    because a touchscreen laptop is wide and still cannot hover.

Each was confirmed to fail when the fix is taken back out.

### While three engines were installed, everything else was driven in them too

36 checks across Chromium, Firefox and WebKit, all passing: seven pages loading
with no JavaScript error; the search box opening and returning 11 topics for
"binary" in every engine; the dark-mode toggle; answering a practice question
and getting feedback; a flashcard revealing; and the ladder climbing on scroll.

⚠️ **Two of those "failures" were mine, not the site's.** The first run reported
the theme toggle and practice questions broken in all three engines — which is
the tell: a real browser bug shows up in one engine, not identically in all of
them. Both were wrong selectors in the test (the theme is a `dark` class, not a
`data-theme` attribute; practice choices are buttons, not radio inputs). Same
lesson as the phone pass, where a blocked script made a working menu look
broken: check the harness before believing the bug.

**Verified:** 194 security checks, 97,790 content checks, tsc and eslint clean,
and the full cross-engine run at 36/36.

## The phone version: what was cut off, what could not be tapped, and what a phone was never shown (2026-09-08)

Matthew: on a phone the site "looks very cut" and some things can't be reached.
He asked for every feature to work on every phone, iPhone and Android.

### How this was checked, because "looks fine to me" is not a method

The site was cloned, built and driven in a real browser at four phone sizes —
320×568 (an iPhone SE, the narrowest screen still in use), 360×800 (a typical
Android), 390×844 (iPhone 13/14/15) and 430×932 (a Pro Max) — with touch
emulation and real iOS and Android user-agent strings, signed in as a real
account so the pages behind the login actually rendered.

Four things were measured on every page rather than looked at:

  1. **Horizontal overflow** — `scrollWidth` past `innerWidth`, plus every
     element whose box crossed the right edge, ignoring anything deliberately
     inside a horizontal scroller or clipped by an ancestor.
  2. **Clipped text** — any element whose `scrollWidth` exceeds its
     `clientWidth`, which is what "truncate" looks like from the inside.
  3. **Overlapping targets** — every pair of flex/grid siblings whose boxes
     intersect.
  4. **Tap-target height** — every link, button and control under 44px, which
     is Apple's minimum (Google asks for 48dp).

⚠️ **The first run was wrong and it took a while to notice.** A Next dev-server
guard was refusing a JavaScript chunk to the test browser, so no page hydrated,
so nothing client-side worked — and the honest-looking conclusion was "the
hamburger menu doesn't open on a phone, Progress and Account are unreachable".
That was the harness, not the site. Once the chunk loaded, the menu opened and
every destination was reachable. Worth writing down: a test that fails for its
own reasons produces a bug report indistinguishable from a real one.

### What was actually wrong

**1. The revision queue cut off the thing it exists to tell you.** The cards on
the dashboard and `/revise` used `truncate` — one line, ellipsis. That column is
200px on a 390px phone and 130px on a 320px one, and the text it was given ran
to 369px: "Computer Science · Not started yet in Computer Science" arrived as
"Computer Science · Not started yet in Compute…", and titles like "Enterprise &
entrepreneurship" lost their ending. Now two wrapped lines, with the mascot and
padding trimmed on small screens to give them room.

Half of that length was self-inflicted: the queue's `detail` said "Not started
yet in Computer Science" while the line already began with the subject name, so
every one of those rows named its subject twice. The detail is now just "Not
started yet".

**2. Every subject card was 384px tall on a phone.** `min-h-[24rem]` was chosen
around a walking mascot and a hover caption on a laptop. Fifteen of them made
the homepage a 5,800px scroll of mostly empty gradient. 17rem below `sm` still
clears the character and cuts roughly 1,700px off the page.

**3. A phone was never shown the caption at all.** "Choose a topic →" on the
homepage cards, and the same line on the Science and Languages pages, sat at
`opacity-0` until `group-hover`. A touchscreen has no hover, so that line was
invisible to every phone visitor — not cramped, not cut off, simply never
displayed. It is now visible by default and hidden only under
`@media (hover: hover)`, which asks the right question: a touchscreen laptop is
wide and still cannot hover, so screen width would have been the wrong test.

**4. The per-subject stats page squeezed its topic titles to a third of the
width.** Icon, title and "Not started yet" in one row needs about 340px; a
390px phone offers about 300. So "Putting a program together" folded onto three
lines inside a 160px column while the status held 90px open beside it. Below
`sm` the status now takes its own line, indented to clear the icon, and the
title gets the full width back.

**5. Things too small to tap.** Measured, not guessed:

  - the jump-menu chips on every topic page — **32px**, in a horizontally
    scrolling strip where a low tap scrolls instead of following the link
  - the topic links on the stats page — **24px**, the main way into a topic
    from there
  - Check / Show answer / Shuffle in practice and flashcards — **34-38px**
  - the Time/Questions toggle on the progress page — **28px**, and the only
    control on that page
  - about forty primary buttons at **40-42px**
  - footer links and standalone links like "See all 8 →" at **20-32px**

All now at least 44px, mostly by `min-h-11` rather than more padding, so text
stays where it was and only the box grows.

⚠️ **A bigger target that hits the wrong thing is worse than a small one.** The
first attempt gave inline links a `.tap-pad` class — vertical padding cancelled
by an equal negative margin, so the hit area grows without moving the layout.
In the footer that backfired: the row wraps on a phone, the rows are 4px apart,
and the boxes on one line reached 18px into the line below, so a tap aimed at
"Contact" could land on "Privacy". The overlap check caught it. Footer links
now carry real height instead, and `.tap-pad` is documented as being only for a
link that stands alone on its line — inside a paragraph it would cover the
ordinary text above and below, and a tap on that text would follow the link.
Two mid-paragraph links were reverted to plain text for exactly that reason.

### What turned out to be fine

Worth recording so it isn't re-investigated: no page overflows horizontally at
any of the four widths; the safe-area padding and `viewportFit: "cover"` from
the 2026-09-02 phone pass are doing their job; no input has a font-size below
16px, so iOS never zooms in when a field is focused; the header's container
queries put every logged-in destination in the menu at phone width; and the
live quiz — host, join, lobby, question and reveal — already reads well on a
phone at 320px.

**Verified:** 192 security checks, 97,790 content checks, tsc and eslint clean,
a production build, and a re-run of all four measurements across 25 routes at
four widths: zero overflow, zero clipped text, zero overlapping targets.

## Deep bug hunt: two quiz bugs, a limiter that could be outrun, and a reset that never worked (2026-09-06 → 09-08)

Matthew asked for a deep bug check across the whole site. Everything the
project's own checks cover was already green — tsc, eslint, 97,790 content
checks, 184 security checks — so this is a list of what those checks do not
look at.

### 1. Anyone in a quiz room could answer as another player

`submitAnswerAction` took a player id from the browser and trusted it. The only
check was that a player with that id existed in the room, which sounds like a
check and is not one: `getQuizView` sends the room's whole player list, ids
included, to every player's screen, because the play page needs them to
highlight you on the leaderboard and to notice when the host removes you.

So any student in the room could read a rival's id out of dev tools and answer
on their behalf. Worse, the primary key on `(session_code, player_id,
question_index)` — the thing that stops a doubled tap counting twice — then
works against the victim: their own real answer arrives second and is rejected
as a duplicate. One deliberately wrong answer per question, per rival, and the
leaderboard is whatever the attacker wants it to be.

A logged-in player could have been checked against their session cookie. A
GUEST could not: not having an account is the entire point of guest play, so
there is nothing on the server to compare them against.

**The fix: sign the id at the moment it is handed out.** New
`app/lib/quizPlayerToken.ts` HMACs `quiz-player:<code>:<playerId>` with the same
key session.ts uses for login cookies (now exposed through `signValue` /
`verifySignedValue` rather than a second key being invented). The browser stores
the signature beside the id and sends both back; `submitAnswerAction` and
`getQuizView` verify it. Reading another player's id is still possible and still
harmless — producing the signature for it is not.

The room code is inside the signed string, so a token minted in one room is
useless in another, and the `quiz-player:` prefix stops it being replayed
anywhere else that signs with the same key.

⚠️ **A stored identity with no token is treated as no identity.** Anything a
browser saved before today parses as null. Accepting token-less identities
"for compatibility" would have left the hole exactly as it was, since a forger
would simply omit the token too. The play screen already handles null well — it
shows "you haven't joined this room from this device yet" with a Join button —
so the cost is re-joining once.

Same signature also guards `myAnswer`: passing a rival's id used to show what
they had picked while the question was still open.

### 2. The player's quiz screen polled in a loop

`parseStoredQuizPlayer` builds a fresh object every time it runs, and `identity`
was in the polling effect's dependency list. React compares dependencies by
identity, so the effect tore itself down and rebuilt itself on every render, and
its `setTimeout(poll, 0)` kickoff fired immediately each time.

That closes a loop: poll → setView → re-render → new identity → effect restarts
→ poll again, back to back, as fast as the network can answer. The 1200ms
interval never got a chance to apply. Every phone in a classroom round was doing
it at once, on a Vercel Hobby plan.

`useMemo` on `storedRaw` — a plain string, stable between renders — fixes it.
HostQuizScreen never had the bug because its poll depends on a `useCallback`,
which is the same fix wearing a different hat.

### 3. The rate limiter could be outrun by not waiting

`bump()` read the counter, added one and wrote it back: three separate trips.
Correct only if attempts arrive one at a time, and they do not have to. Fifty
simultaneous guesses all read "failures: 0" before any of them writes "1", so a
counter that should say fifty says one and the tiers never fire.

`check-security.mjs` reported a healthy 21 guesses an hour throughout, because
it modelled a patient attacker guessing in sequence. That is the politest
attacker there is, and it was the only one being tested.

This cannot be fixed in application code — whatever you wrap a read and a write
in, the gap between them is still there. So the whole operation is now one call
to `bump_login_throttle` (PART 4 of RUN_THIS_IN_SUPABASE.sql), an `insert ...
on conflict do update` that makes Postgres hold the row lock and queue the
racers behind each other. The tiers stay in throttle.ts and are passed in: the
database counts, this codebase still decides what a lockout is worth.

**Measured, not assumed.** Postgres 16 was installed locally, the function
created, and 50 simultaneous failures fired at one email:

    the new function : 50 counted, 900-second lockout
    read-modify-write: 2 counted

Also verified against a real database: the tiers fire at 6 / 11 / 21, an
existing longer lockout is never shortened by a later failure, and the quiet
window resets after an hour but not before.

⚠️ **The function had to be locked down.** Postgres grants EXECUTE to PUBLIC by
default and Supabase publishes every public-schema function at
`/rest/v1/rpc/<name>`. Left alone, anyone holding the publishable key — which is
in every visitor's browser by design — could have called it and driven any email
address's counter up until that account locked out. A rate limiter strangers can
fire at you is a weapon pointing the wrong way. It is now service-role only,
confirmed on the live database as `postgres=X/postgres, service_role=X/postgres`.

`check-security.mjs` grew a section for all of this (192 checks now): the
parallel race modelled both ways, a check that the live path uses the RPC and
never reads-then-writes, and checks that the SQL defines the function and
revokes execute from public, anon and authenticated. The broken model is kept
deliberately — if it ever counts all fifty, it has stopped reproducing the bug
and the check above it is guarding nothing. Verified to bite by breaking the
call on purpose and watching it fail.

### 4. What the live database actually had — and password reset had never worked

Opening Supabase to run the SQL turned up something the file itself was wrong
about. All nine tables already existed: the quiz tables, flashcard_reviews and
login_throttle had all been created at some point, so RUN_THIS_IN_SUPABASE.sql's
claim that missing tables were "why the quiz has never worked on the live site"
was out of date.

What had never been run was `SESSION_AND_RESET_SETUP.sql`:

⚠️ **`password_resets` did not exist, so password reset was silently broken.**
Someone locked out asked for a link, the screen said "check your email", the
insert threw, reset-actions.ts caught it, logged it, and returned `sent: true`
anyway. The "say the same thing whether or not the account exists" design is
right — it stops the page telling strangers who has an account here — and it was
also hiding a total failure. Nobody has ever received a reset email.

**`users.session_version` did not exist**, so changing a password did not sign
out other devices — the exact thing that column was added for. Nothing broke,
because a missing column reads as version 1, so the feature simply was not
there.

Both are now created on the live database, along with the new function, and
verified column by column.

The lesson worth keeping: a setup file that says "run this once" is a note to
yourself that nothing checks. Three separate features were quietly missing their
storage, two of them for weeks, and the only reason it surfaced was going and
looking. Migrations belong in the repo with something that can tell whether they
have been applied.

### 5. Smaller things fixed in the same pass

- **Security headers.** `next.config.ts` sent none. It now sends
  `X-Frame-Options` (the account page could be framed), `X-Content-Type-Options`,
  `Referrer-Policy` (reset tokens ride in the query string, so an outbound click
  would have handed the whole URL to another site), `Permissions-Policy` and
  HSTS. Confirmed by building and curling the running server. **CSP deliberately
  left out**: layout.tsx runs two inline bootstrap scripts that must execute
  before first paint, so a real policy needs per-request nonces rather than
  'unsafe-inline', which would defeat the point. Worth doing properly, later.
- **`deleteMyProgress` could lie.** Two deletes run together; if the activity
  rows went and the flashcard reviews did not, it said "nothing was deleted".
  It now says some history may remain, that retrying is safe, and logs which
  half failed.

### Found and not fixed

- `consumeResetToken` checks `usedAt` then marks it used in a separate call, so
  two requests arriving together can both spend one token. Small, and only
  reachable by someone racing their own reset link.
- `clientIp()` trusts `x-real-ip`. Worth confirming Vercel overwrites a
  client-supplied one; if it does not, every IP-based limit is bypassable with a
  header.
- Room codes are never freed. 900,000 of them, sessions never deleted, and
  `generateRoomCode` gives up after 10 collisions.

**Verified:** 192 security checks, 97,790 content checks, tsc and eslint clean,
and a full production build.

## Powers are written as powers now, and a note on the reset screen (2026-09-02)

Two small things Matthew asked for after the 1.0 push.

### 10² instead of 10^2

`^` is how you TYPE a power, not how you WRITE one, and a revision site should
show a student what the exam paper shows them. **247 exponents converted** to
real superscripts across maths, physics, chemistry and computer science.

Three rules kept it safe, and each of them was earned:

**Accept lists were left alone entirely.** They are what a student's typed
answer is compared against, and nobody types `10³` — you cannot get it off a
keyboard. Most already carried both forms (`"6.02 x 10^23"` next to
`"6.02 × 10²³"`), so the convention was already there.

⚠️ **Except on multiple choice, where the checker caught a real break.** An MCQ's
accept list has to match one of its CHOICES character for character. The choices
converted, the accept list didn't, and two questions were silently left with no
correct answer. `check-content.mjs` failed on exactly those two and nothing else
— which is the whole reason that rule exists. Both now carry the superscript
form first and the typeable one after it.

**A superscript is a symbol, not a sentence.** The first pass turned
`2^(colour depth)` into `2ᶜᵒˡᵒᵘʳᵈᵉᵖᵗʰ`, tiny raised letters with the space eaten.
Anything containing a space, or three or more letters in a row, is now refused
and was reworded by hand ("2 to the power of the colour depth"). The fractional
indices went the same way — `a^(1/2)` reads worse as a stacked superscript than
as "a to the power ½".

**The glyphs were checked by rendering them, not by assuming.** ⁰¹²³⁴⁵⁶⁷⁸⁹ and
⁺⁻⁽⁾ are safe everywhere; ᵃᵇᶜᵐⁿˣ are in a different Unicode block and could have
come out as empty boxes. Screenshotted in the site's own font first — all fine,
so `aᵐ × aⁿ = aᵐ⁺ⁿ` renders properly.

Deliberately still `^`: the two exam tips telling students **not** to type
`× 10 ^` on a calculator, and computer-science's list of programming operators,
where `^` genuinely is one.

### ÷ instead of /

Much smaller than it sounds, because **÷ was already used 401 times** across the
content — maths 140, physics 117, business 44, chemistry 43, biology 42. The
convention existed; a few places had missed it.

⚠️ **A blanket replace would have wrecked the site**, and the survey is why it
wasn't done: of 3,271 slashes in the content, the overwhelming majority are
units (`m/s` ×106, `km/h` ×30, `g/cm³` ×28, `kJ/mol`, `mol/dm³`), language
pairs (`il/elle` ×26, `er/sie` ×23, `he/she`), command words (`Work out /
Calculate`), topic slugs (`physics/waves`) and programming operators. Turning
`m/s` into `m÷s` would be wrong physics; turning `il/elle` into `il÷elle` would
be nonsense.

Fractions were left as fractions too, on purpose: `1/2 + 1/3` in a topic ABOUT
fractions must not become `1÷2 + 1÷3`.

So **14 genuine divisions** were converted by hand, all of them formulas or sums:
the sine rule, reciprocals, `moles ÷ Mr`, `concentration = moles ÷ volume`,
`rate = quantity ÷ time`, `Rf = distance moved by spot ÷ distance moved by
solvent`, `Magnification = image ÷ actual`, and the arithmetic inside those
worked examples — while leaving the `mol/dm³`, `cm³/s` and `g/s` in the very
same sentences alone.

### "There's one person behind this"

Matthew's ask, on the "check your email" screen after requesting a reset. A
locked-out person has just been handed a sentence with an "if" in it, and on a
normal site the next step is obvious. Here the next step is emailing a
fifteen-year-old who is in lessons all day, so the screen now says so, gives
the contact address, and thanks them for waiting. Not an apology for the site
being small — an expectation, set in three lines.

**Verified:** 94,411 content checks and 177 security checks pass; the indices
topic rendered in a browser to confirm the superscripts actually appear and no
stray `^` is left on the page.

## Password resets, sign-out-everywhere, and making the site work on a phone (2026-09-02)

Matthew, the night before going back to school: get the site to a real 1.0. From
the honest list of what was missing he picked three — password reset, checking
that "delete my account" actually deletes, and phones ("especially iPhones...
you do it, I have no idea how") — plus signing out other devices when a password
changes. He explicitly dropped two: the teacher content check (he is doing that
himself, tomorrow) and PE's missing practical-assessment topic ("everybody knows
about it. Forget it").

### Phones, and the header that was four rows tall

**Measured before changing anything**, at 320, 390 and 430px across eleven
pages. The header was **four rows and 152 pixels tall on an iPhone** — a fifth
of the screen spent on buttons before a word of revision. Everything else came
out better than expected: no horizontal overflow anywhere, no console errors,
and every input already at 16px (the size below which iOS zooms the page in on
focus and never zooms back out).

The header's old base rung kept the Home chip (50px) and a full "Login/Register"
chip (157px), which needed 381px of row inside the 272px an iPhone SE gives it.
It could only wrap. Two cuts fix it, both reversed as soon as there is room:
Home goes (the logo already goes home, it returns at @md), and the account chip
drops to a person icon (words return at @xl). **Now one row, 46px, at every
width from 320 to 1536** — re-measured at twelve widths, logged out and logged
in.

The wordmark moved the other way: it was hidden below @xl, so every phone AND
every small laptop window showed a bare book icon. Now visible from @sm.
⚠️ Getting it onto a 390px phone was tried and reverted — it renders at 94px and
puts the header straight back onto two rows. That would mean dropping Search or
the theme toggle, which is the worse trade.

**A real overlap bug found by screenshotting rather than reading:** AuthShell's
top bar printed the "Back to home" button across the word "Lab" on every phone,
and had done since it was written. Neither flex child would give up width.
`min-w-0` on the wordmark is the fix — the rule flexbox never volunteers is that
a flex child will not shrink below its own content unless told it may.

**iOS-specific things that a desktop browser cannot show you**, all now handled
in globals.css and layout.tsx: `background-attachment: fixed` (which iOS Safari
has never properly supported — it either ignores it, stretching the colour wash
over a 20,000px topic page so nobody ever sees it, or repaints the whole
background every scroll frame) is now a fixed pseudo-element instead;
`-webkit-text-size-adjust: 100%` stops Safari inflating text in landscape;
`viewportFit: "cover"` plus `env(safe-area-inset-*)` padding fills the screen
without running text under the notch; a `themeColor` meta tag tints the address
bar, updated by hand from both the theme toggle and the bootstrap script
because this site's dark mode does NOT follow the OS preference and a
media-query pair would tint the chrome dark for someone looking at a light page.

Tap targets: the accessibility switches (32px) and the show-password eye (30px)
are now 44px of touch — `py-1.5 -my-1.5` grows the target while the negative
margin takes the height back out of the layout, so nothing moves and the switch
still looks 32px. Footer links went from 20px to 32px. The remaining small
targets are inline links inside sentences, where padding would break the line
spacing; left alone deliberately.

### Signing out other devices

The account page used to say, honestly, that changing your password did not sign
you out anywhere else — sessions are signed cookies, not rows, so there was no
list to revoke. `users.session_version` closes that: every cookie carries the
version it was issued at, every request compares it against the number on the
row, and `updatePassword` bumps it. One integer buys back the one thing a
stateless session cannot do.

**The check moved into `getSessionUserId` itself, not just `getCurrentUser`.**
Twelve call sites read the session — quiz, clans, account, progress — and
checking in only one of them would have left a revoked cookie still able to
record progress and join clans, which is not signing out. That costs a database
read where there was none, so it is wrapped in React's `cache()`: one lookup per
request, shared with `getCurrentUser`, which now costs less than it did before.

⚠️ **A bug caught by looking at a real data file rather than reasoning about
one:** the local-file backend returns raw JSON objects, so accounts saved before
this existed had no `sessionVersion` at all — 1 !== undefined, and every one of
those accounts would have been silently logged out on the next page load.
Defaulted in `readUsers`, exactly as `deletedAt` already was.

**Verified end to end in a browser, 8 checks:** two devices logged in as the
same person, one changes the password, the other is signed out and cannot reach
a logged-in page, the device that made the change stays in, the old password is
refused and the new one works.

### Password reset

`/forgot-password` was an honest placeholder for three weeks and is now real.
It mattered because an account here holds a streak, XP, badges and months of
answered questions — telling a locked-out person to start again means telling
them to throw all of that away.

**Gmail SMTP, which was Matthew's choice from three.** Checked against Resend's
own documentation rather than assumed: every free sending service needs a
verified DOMAIN, and without one you may only email yourself — useless for a
locked-out classmate. A domain is ~£10/year and needs a card. Gmail costs
nothing, needs an app password, sends from his own address and caps at ~500/day.
**Two new environment variables** (`GMAIL_USER`, `GMAIL_APP_PASSWORD`) and
**SESSION_AND_RESET_SETUP.sql**, both written up as step 8 of DEPLOYING.md.

**This is the first real dependency the project has taken** (nodemailer), and
the file says why at length: password hashing, sessions and the Supabase client
are all hand-written so they can be read, but SMTP is an authentication
handshake, base64 credentials, CRLF endings and dot-stuffing, where the failure
mode is a reset email that quietly doesn't arrive for one person sometimes.
**`npm install` needed once on Matthew's own machine**; Vercel does it itself.

The four properties a reset link has to have, all tested: unguessable (32 bytes
from the OS random source), short-lived (30 minutes), single-use, and **stored
only as a sha256 hash** — one leaked backup or screenshot of that table is then
worth nothing. sha256 rather than scrypt on purpose: slow hashing exists to make
GUESSING expensive, and there is nothing to guess about 32 random bytes.

⚠️ **A TIMING LEAK, found by testing rather than by reading.** The page says the
same words whether or not an address has an account — the login page already
goes to real lengths to prevent enumeration, and a forgot-password form that
says "no account with that email" throws all of it away. But with the send
awaited inline, an address WITH an account took **10.5 seconds** to reach the
confirmation and one without took **0.2** — identical words, and the stopwatch
gave the answer away anyway. This is the same shape as the 72x login timing bug
this site already had to fix once. `after()` from next/server now sends the mail
once the response has gone out: **measured again afterwards at 1.29x.** Two
timeouts were added to the transport in the same pass, because the send did not
fail on an unreachable mail server — it hung.

Also: the reset page does NOT check the token on load, because checking it
spends it and plenty of mail providers fetch every link in a message
automatically — the person would click a link their own email service had
already used up. `/reset-password` is in robots.ts's disallow list, and that
one is not "no use to a searcher" like the rest: its URL contains a live
credential.

**Verified: 13 checks on the token layer** (never stored raw, single use,
expiry, a second request retiring the first, one account's token never
unlocking another's) and **14 in a real browser** (identical wording for real
and unknown addresses, a truncated link explained, a made-up token refused at
submit, mismatched and too-short passwords caught, a good reset landing logged
in on the dashboard, the link refused the second time, the new password working
and the old one not), plus 5 more confirming a reset ALSO signs out other
devices and that asking repeatedly gets rate limited after a few honest tries.

### "Delete my account" — a check, not a change

Nothing in the code was wrong here. The risk is that ACCOUNT_SETUP.sql's
nightly job was never run, in which case rows are marked and never erased and
the privacy page is untrue — the same "a .sql file that was written but never
run" shape as the quiz being dead for a week, except this one fails completely
silently. **CHECK_DELETION_WORKS.sql** is read-only and answers the three
questions that matter: does the job exist, has it run, is anybody stuck past
their 30 days. Matthew to run it.

**Verified overall:** `npm run check` clean — tsc, eslint --max-warnings=0,
94,405 content checks, 177 security checks.

**Still outstanding for 1.0:** the teacher content check (Matthew's, tomorrow);
no error monitoring, so a page breaking for a friend is only discovered if they
say so; and `_to_delete/` (~80 stale git lock files from working around this
machine's file permissions) is sitting in the public repo and should be
gitignored.


## GCSE PE — a fifteenth subject, Years 10 and 11 (2026-09-01)

Matthew: make GCSE PE a new subject, everything for Years 10 and 11, from
reliable sources, any colour. 27 topics, about 45,000 words.

**Years 10 and 11 only, which was Matthew's call and the right one.** Every
other subject starts at Year 9. The PE everyone does lower down the school is
games lessons with nothing examined, so there is nothing there to revise. Only
those who CHOSE GCSE PE sit written papers, and that starts in Year 10. The
split follows the two papers rather than being arbitrary: Year 10 is Paper 1
(the human body and movement), Year 11 is Paper 2 (socio-cultural influences
and wellbeing).

**Sourced from AQA rather than from memory.** The 8582 specification pages
gave the paper structure and weightings (two written papers at 30% each, NEA
40%), and the two subject-content pages gave the actual sub-topics — which is
where the board-specific details came from that would otherwise have been
guessed wrong. The most useful: AQA writes SMART as specific, measurable,
ACCEPTED, realistic, time-bound, where most of the internet says achievable.
That is taught explicitly, with a note for students on other boards. Also
sourced: the balanced-diet split (55-60% carbohydrate, 25-30% fat, 15-20%
protein), the ~2500/2000 kcal averages, the ten components of fitness, the
nine named fitness tests, and the prohibited-substance categories.

**Also checked, and worth recording: AQA published changes for summer 2026
onwards, and they do NOT affect any of this.** They are entirely to the
practical activity skill lists — heading in football, shot variety in
badminton, tackle and ruck wording in rugby union, set variations in
volleyball. No written-paper content changed. That was checked precisely
because the earlier claim about a Computing GCSE turned out to be a review
RECOMMENDATION being repeated as though it were a real qualification —
Matthew corrected that, rightly, and this is the same class of claim.

**Written partly by subagents, reviewed by me.** Four of the 27 topics were
written directly; the other 23 were written by five parallel agents against a
precise schema, the content checker's own rules, and the sourced AQA detail
above. That is a real decision worth being honest about, given that content
accuracy is this site's biggest standing risk. What was done about it: every
numeric claim in the whole subject was extracted and checked by hand — the
heart-rate arithmetic (220-16=204, 60% = 122; 220-20=200, 80% = 160;
220-40=180, zone 144-162), the cardiac output sums, the mechanical advantage
calculations, the diet percentages, DOMS at 24-36 hours, the 20m multi-stage
fitness test. All correct. The two sensitive topics were read in full: the
drugs topic names no real athletes and gives no doses, sources or concealment
methods, and the engagement-patterns topic describes barriers without
stereotyping — its own misconceptions section pushes back on exactly that.

**The checker taught us its rules as we went**, which is what it is for: every
topic needs at least 5 multiple-choice questions (unconditional, deliberately,
so a new subject cannot dodge the standard); an MCQ's accept list must match
exactly one choice character for character; a self-marked question's answer
must contain the phrase telling the student to mark it; a topic with practice
needs at least 16 questions; and every new topic must be registered in
known-topics.ts. Those rules were then baked into the generator, so later
batches could not break them. It also caught a real defect the agents
produced: a two-part question whose accept list held two different numbers.

**Checked afterwards that the rest of the site picked PE up on its own**, since
a new subject is only useful if everything else knows about it. The live quiz
builds valid question sets from PE topics (every one of the 27 has enough
multiple-choice questions — none fall below four usable ones), and progress
tracking accepts PE topics as real, so practice answers, flashcards, study
time, XP and badges all record against PE with no extra wiring. Both were
tested rather than assumed.

**That check also found a genuine gap: all 27 topics had NO worked examples**,
because the brief given to the agents never asked for any. Added to the five
topics where a worked example actually teaches something — cardiac output,
training zones and FITT, mechanical advantage, the balanced-diet percentages,
and mean/range in the data topic. The remaining 22 are discussion topics where
a worked calculation would be invented rather than useful.

**Still to do, and Matthew should decide:** the mascot is borrowed from the
sciences as a placeholder until his own character exists; there is no topic on
the practical assessment (40% of the grade) because he never picked one way or
the other when asked; and nobody has had a PE teacher read any of this — which
matters more here than usual, since Matthew does not take PE himself and so
cannot sanity-check it the way he can Maths or Computer Science.

**Verified:** 94,379 content checks and 174 security checks pass; five pages
loaded in a real browser (homepage, subject page, three topics) with zero
console and zero hydration errors.

**Changed:** `app/lib/content/physical-education.ts` (new, 27 topics),
`app/lib/subjects.ts` (the subject entry), `app/lib/content/index.ts`
(registration), `app/lib/known-topics.ts` (27 keys).

## "Delete my progress history" on the progress page (2026-09-01)

Matthew's ask: a button at the bottom of the progress page that asks for
confirmation and then deletes a person's progress history for good.

**Built on the idiom this codebase already uses for serious actions**, not a
native `confirm()`: the first click REVEALS the real step rather than doing
anything. `DeleteAccountForm` established it and ending a quiz early reuses
it; this is the third place, which is the point — something irreversible
should always feel the same. A grey system dialog has no room to say what is
actually about to go, and people dismiss those on reflex.

**What actually gets deleted, and why it's two tables.** `activity` holds
everything the progress page counts, and because that table is an EVENT LOG
rather than stored totals, every derived figure — topics covered, accuracy,
study time, XP, level, badges, streak — resets on its own once the rows are
gone. There is no second copy to hunt down. `flashcard_reviews` is cleared
too, which goes slightly beyond the literal ask: it isn't shown on the
progress page, but it IS a record of what someone judged themselves on, and
leaving it would mean cards still turning up in /review scheduled by
judgements that supposedly no longer exist. Quiz answers are deliberately
NOT touched — they belong to a room and a game, not to a person's history.
The account itself is untouched, and the confirmation says so explicitly,
since "delete my progress" and "delete my account" are very different things
to click by mistake.

**Whose history gets deleted comes from the session cookie and nowhere else.**
`deleteMyProgress` takes no arguments at all, deliberately — the same rule
every action in progress-actions.ts follows, and it matters most here. Had it
taken a user id, anyone able to make an HTTP request could wipe somebody
else's revision by guessing one. There is no parameter to get wrong.

**These two deletes REPORT failure, unlike the recording functions beside
them.** `recordActivity` logs and shrugs, because losing one statistic
shouldn't interrupt someone mid-revision. Telling a person their history is
gone when it is still sitting there would be a different kind of wrong, so
both delete functions return a boolean and the UI only claims success if both
actually succeeded.

**Verified against a stand-in Supabase** (a small local HTTP server standing
in for the REST API, since the progress tables only exist on the live
database) — 16 checks, all passing: the section renders, the confirmation
names what goes and says it is permanent with no undo, **revealing the
confirmation deletes nothing**, **cancelling deletes nothing**, the real
click sends DELETEs for both tables, **both are scoped to
`user_id=eq.<this user>`**, the success message appears, and a reload shows
the page genuinely empty. Zero console errors. `npm run check` clean.

**One line of existing prose tightened:** the "how these are worked out"
panel said "nothing you have done is ever removed" — true about a subject
growing, but it now sits directly above a delete button, so it now says a
subject growing never removes anything, which is what it always meant.

**Changed:** `app/progress/DeleteProgressForm.tsx` (new),
`app/progress/page.tsx`, `app/lib/progress.ts` (`deleteAllProgress`),
`app/lib/flashcard-review.ts` (`deleteAllFlashcardReviews`),
`app/lib/progress-actions.ts` (`deleteMyProgress`).

## Worked examples for chemistry and physics, and a hydration bug found while checking them (2026-08-31)

Matthew asked to expand the existing subjects by roughly a hundred words per
topic, ahead of doing PE later.

**Measured before writing anything, rather than padding every topic.** All
251 topics already had `misconceptions` and `practice` — those are at 100%
coverage across every subject. `workedExamples` were the real gap: 129 topics
had none, and they are the one section that shows a method being APPLIED
rather than stated. So the hundred words went there, where they add something,
instead of being spread thinly over sections that already exist.

**This batch: chemistry (13 topics) and physics (4), both now at 100%.**
Chosen first on purpose — worked examples in these subjects are calculations
and equations that can be CHECKED, which matters given nobody has had a
teacher read this site (see the content-accuracy entry). Every number was
worked through: MgCl₂ from group 2 + group 7, H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O,
C₃H₈ + 5O₂ → 3CO₂ + 4H₂O, the lead bromide half equations, 6.4/8.0 = 80%
yield, 21% of 500 cm³ = 105 cm³, 4,500 ÷ (0.50 × 10) = 900 J/kg°C for
aluminium, 1,500 × 2.5 = 3,750 N. 1,661 words across 17 topics — 98 per
topic, which is what was asked for.

**Still without worked examples (112 topics), for a later batch:** business
(20), biology (14), citizenship (12), RE (18), french (18), spanish (18),
german (12). The languages, RE and citizenship ones are a different kind of
thing — a model answer walked through rather than a calculation — and are
worth Matthew's eye on the first one before the rest are written.

**Found while checking one rendered: a React hydration error on every topic
page with multiple-choice questions.** Not caused by the content — it was
already there. `Practice.tsx` (and `MockExam.tsx` identically) shuffled the
answer options with `Math.random()` during render. That runs twice, once on
the server building the HTML and once in the browser taking over, giving two
different orders — so React found HTML that didn't match, logged an error,
threw the subtree away and rebuilt it. The server's work wasted, and console
noise that makes real errors harder to spot.

Fixed with `shuffleWithSeed`/`seedFromText` in `lib/shuffle.ts`: the order is
now decided by the question's own TEXT, so the server and the browser compute
the same one. `shuffle()` itself is untouched — `Math.random()` is still
exactly right for picking WHICH questions go in a mock exam, which is not
rendered twice.

**Checked that this didn't undo the bug the shuffling exists for** — Matthew
spotted in August that the correct answer was almost always option A. Across
all 1,319 multiple-choice questions on the site: 99% have the right answer
first in the raw data, and after the seeded shuffle it lands at A 26% / B 25%
/ C 24% / D 25%. Even, and stable. The trade-off, stated plainly: a given
question now shows its options in the same order every visit rather than a
fresh one each time. Worth it to stop the page erroring, and a long way from
"every answer is A" — but a one-line change if Matthew would rather have
freshness back.

**Verified:** `npm run check` clean (87,671 content checks — up from 87,603,
the new checks being the added worked examples); four topic pages loaded in a
real browser with zero hydration errors, where they previously errored every
time.

**Changed:** `app/lib/content/chemistry.ts`, `app/lib/content/physics.ts`,
`app/lib/shuffle.ts`, `app/components/Practice.tsx`,
`app/components/MockExam.tsx`.

## You can no longer answer after the clock runs out (2026-08-31)

Matthew: "make it the way that you can't answer the question after the time
runs out." He was right that you could — and the scoring check earlier the
same day had already proved it without either of us noticing what it meant:
one of its passing assertions was "expired correct = 500 floor", an answer
submitted THIRTY seconds into a twenty-second question being accepted and
scored.

**Why it was open.** `submitAnswer` only ever checked the session's `status`,
and a question doesn't become "reveal" the moment its timer hits zero — it
becomes "reveal" when some device next polls and `autoRevealIfExpired`
notices (see its own entry above). So there was always a window of at least
one poll, and an unbounded one if every screen in the room was closed or
asleep, where a late answer was still accepted at the 500-point floor.

**Fixed on the server, where it counts.** `submitAnswer` now checks the
deadline itself — a plain fact about the session's own server-recorded
`phaseStartedAt` and `questionSeconds`, nothing the player's device sends —
rather than inferring it from a status somebody else has to update first.

**With one second of grace, on purpose.** A tap made at 19.9 seconds still
has to reach the server; rejecting it because it landed at 20.1 would punish
a player for their broadband rather than for being slow. So the BUTTONS stop
the instant the countdown hits zero, and the server allows a second of travel
on top: strict where the player acts, forgiving only about the wire between.

**And on the player's screen, so it doesn't lie.** The answer buttons go dead
at zero rather than staying tappable until a poll happens to notice — a
button that still looks pressable after time is up is a promise the game
can't keep. Anyone who didn't get an answer in now sees "Time's up — waiting
for the answer…" instead of four silently unresponsive buttons.

**Verified:** 9 checks against the real `submitAnswer` with the clock set by
hand — 5 seconds in accepted at 875, 19.5 seconds in still accepted, 20.5
seconds accepted at the floor (inside the travel grace), 22 seconds refused,
30 seconds refused (the case that used to score 500), two minutes refused,
refused answers leaving no row and no score behind, and — worth checking —
a refused late answer NOT burning the player's one attempt at that question.
Then in a real browser: buttons enabled while the clock ran, all four
disabled once it hit zero, no console errors. `npm run check` clean.

**Changed:** `app/lib/quiz.ts` (the deadline check and
`LATE_ANSWER_GRACE_SECONDS`), `app/quiz/play/[code]/PlayQuizScreen.tsx`
(buttons stop at zero, plus the time's-up line).

## Checking the scoring and the places shown on the leaderboard (2026-08-31)

Matthew asked whether the points calculation and the place shown during a
quiz are actually right. Two separate questions, and they had two different
answers.

**The points are correct.** Verified by driving the real `quiz.ts` against
the file backend with `phase_started_at` set by hand, so each answer landed
at a known elapsed time rather than whatever the test machine happened to
manage — 17 checks, all passing. An instant correct answer scores the full
1000; at exactly half the clock, 750; after the clock has run out, the 500
floor and never less; a wrong answer scores 0 however fast it was; a second
answer to the same question is refused; a `phase_started_at` in the FUTURE
(a clock skew, say) still caps at 1000 rather than minting points, because
`remainingFraction` is clamped at both ends. Scores also accumulate across
questions rather than replacing each other, and the leaderboard sorts
highest-first with every player present exactly once.

**The place shown was wrong, though, in two ways.** `QuizLeaderboard` was
printing the row's position in the array, which is not the same thing as a
place. Two players on an identical score came out as 1st and 2nd, and the
one behind them was 3rd when they should have been — and the far more
visible version of the same bug: at the start of a game, when every single
player is on nothing, whoever happened to be listed first was shown 🥇 with
a score of 0. That gold-medal-for-zero is on the screenshots from the
earlier bug hunt; it read as a glitch every time it appeared, which is
exactly what it was.

Fixed by counting how many players are strictly AHEAD of a row rather than
where it sits in the list — the ordinary sporting answer, so two on 1000
are both 1st and the next one down is 3rd — and by withholding a medal from
anyone on 0. 10 checks over the tie shapes that matter (no ties, tie for
first, three-way tie, tie for second, tie for third, everyone on zero, a
lone zero at the bottom, a single player), then confirmed in a browser with
a seeded real tie: 🥇 Ada 1,000 · 🥇 Beth 1,000 · 🥉 Cleo 700 · 4 Dan 0.

**Changed:** `app/components/quiz/QuizLeaderboard.tsx` only.

## Playing the live quiz properly, and a name filter (2026-08-31)

Matthew: "just try this whole live quiz hosting yourself and look for bugs and
problems in it... take as much time as you want and make sure everything is
great," plus "can you please deny the access for any swear words or dirty
words in the names?" So: an actual played game rather than a code read — a
dev server, two real browser contexts, a host and players, all ten questions
through to the final leaderboard, then a pass of deliberately hostile inputs.

**FIRST, WHAT ALREADY WORKED**, checked rather than assumed, so it's on record:
a full ten-question two-player game runs start to finish; the 30-character cap
on guest names holds; `<img src=x onerror=...>` in a name is escaped and
rendered as literal text (React's default, verified with a real flag on
`window`, not taken on trust); a nonexistent room code, a room that's already
started, answering twice and answering after the reveal are all refused with
a sentence a human can read; refreshing mid-game keeps a player's identity;
and "End quiz early" genuinely ends it for everyone (an earlier run suggested
it didn't — that was a bad selector in the test, not a bug in the site).

**Bug 1 — players got 500s in a real game, and it was the file store tearing.**
Two players answering seconds apart produced `QUIZ_FILE_CORRUPTED` on both
their screens. `writeFile` is not one action: it truncates the file, then
writes. A poll landing in that gap reads half a JSON document. With every
screen polling `data/quiz.json` every 1.2 seconds and every answer being a
read-modify-write of it, the gap gets hit constantly. New `atomicWrite.ts`
writes to a temporary file beside the target and `rename`s it over — one
action the OS can't split, so a reader gets the whole old file or the whole
new one. Applied to quiz.ts, clans.ts AND users.ts, which all had the
identical line; `users.json` holds accounts, so that one mattered most even
though the quiz is what exposed it. Measured with a control rather than
asserted: 1800 concurrent reads against the old way tore **607 times**,
against the new way **0**. Live-site behaviour is unchanged either way —
Supabase was never affected — but this is what Matthew hits every time he
runs the site on his own laptop, which is most of the time.

**Bug 2 — a removed player was never told, and didn't know.** The host's ✕
removes someone and the host's own lobby updates correctly. The removed
player's screen carried on saying "You're in! 🎉" and listing the players
still in the room, indefinitely: they'd wait for a game they weren't in, and
find out only when the quiz started and their answers had nowhere to go —
the same shape of silence the earlier "believing you'd answered when you
hadn't" fix already went after. `PlayQuizScreen` now checks its own id
against the room's player list and says so plainly, with a "Join again"
button. It updates on the ordinary poll, no refresh needed.

**Bug 3 — two people could both be "Sam".** Both got in, and the lobby and
every leaderboard afterwards showed "Sam" twice with no way to tell them
apart. A guest is now asked for a different name (they typed it, the box is
right there — this is what Kahoot does); a logged-in player, whose name comes
from their account and isn't editable from the join screen, gets a number
appended instead, because refusing them would be a dead end with no way out.
Case-insensitive, so "sam" doesn't sneak past "Sam".

**The name filter, and the trap it walked into first.** New `cleanName.ts`,
zero imports for the same reason `quizConfig.ts` has none. It squashes a name
to bare letters (accents off, leetspeak mapped back, spaces and punctuation
removed) so "f u c k", "f.u.c.k", "sh1t" and "@ss" all collapse to the word
they're hiding, and matches rude words as patterns that tolerate repeated
letters, so "fuuuck" is caught too.

The first version of it **blocked Jason, Ashley, Chase, Cassie and Cassius**.
That is the Scunthorpe problem, and the file's own header comment warned
about it before the code went and did it anyway — the cause was squashing
repeats out of the NAME as well as the word, which shortens "ass" to "as"
and "boob" to "bob". Caught only because the test suite checks 200+ real
first names and surnames rather than just checking that swear words fail.
Fixed by tolerating repeats in the pattern instead, dropping the bare "ass"
root in favour of the compounds people actually use as insults (plus "arse",
which a UK classroom would type anyway and which carries no such risk), and
matching the genuinely ambiguous short words only as WHOLE words — so "a$$"
and "dumb ass" are blocked while Cassie is not. There's also a list of
innocent carriers (class, bass, assassin, analysis, Hancock, Cockburn,
Dickens, shiitake, Pakistan, Saturday, flagship, Bagshaw…) stripped out
before anything is searched for. 345 checks: every obfuscation blocked, every
real name allowed.

Wired in at the three places a name enters the site: guest names on the quiz
join form, clan names (the most public text on the site — it shows in the
browse list to everyone), and account names at registration. Checking it at
registration is what lets the quiz trust a logged-in player's name without
re-checking something they can't edit from there.

**Verified:** `npm run check` clean (tsc, eslint --max-warnings=0, 87,603
content checks, 57 security checks); a full ten-question two-player game with
zero console errors; every fix above re-confirmed in a real browser (rude
names refused, ordinary names admitted, duplicates refused, the removed
player told, no corruption under five concurrent players). Throwaway tests
deleted afterwards.

**Changed:** `app/lib/atomicWrite.ts` (new), `app/lib/cleanName.ts` (new),
`app/lib/quiz.ts` (atomic write, duplicate-name resolution),
`app/lib/quiz-actions.ts` (profanity check, NAME_TAKEN message),
`app/lib/clans.ts` + `app/lib/users.ts` (atomic write),
`app/lib/clan-actions.ts` + `app/lib/actions.ts` (profanity check),
`app/quiz/play/[code]/PlayQuizScreen.tsx` (removed-player screen).

## Bug hunt: the spaced-repetition review page earned zero credit for reviewing (2026-08-29)

Matthew asked for a fresh bug hunt, no particular area named. Picked
spaced-repetition flashcards (`/review`) since it hadn't had a dedicated
pass since it shipped on 2026-08-18, and read every file involved fresh —
`flashcard-review.ts`, `flashcard-actions.ts`, `ReviewQueue.tsx`,
`Flashcards.tsx`, `review/page.tsx` — the same "reason about it, then
verify before fixing" approach every earlier bug hunt here has used.

**The actual review page did the reviewing, but none of the crediting.**
`Flashcards.tsx` (the ordinary browsing deck) has always done TWO things
when a card is flipped and judged: `reviewFlashcard` schedules it for
spaced repetition, and `recordFlashcard` logs a `kind: "flashcard"`
activity row — the row `getProgress`'s `flashcardsReviewed` count, the
"Flashcard fanatic" badge ("Review 100 flashcards"), streak-day activity,
and flashcard XP (5 per card) all read from. `ReviewQueue.tsx` — the
`/review` page, i.e. actually working through what's DUE — only ever
called `reviewFlashcard`. It never called `recordFlashcard` at all. The
result: doing your due spaced-repetition reviews, arguably the single
most "using this feature correctly" behaviour on the whole site, earned
no XP, didn't move the streak, didn't count toward "flashcards reviewed"
anywhere, and could never earn Flashcard fanatic — while idly flipping
through an ordinary deck without ever testing yourself got full credit
for all of it.

**Fixed** by calling `recordFlashcard` from `ReviewQueue.tsx` too, on the
same "first reveal only" moment `Flashcards.tsx` already uses — guarded by
a `countedIndex` so flipping a card back and forth doesn't count it twice.
`Flashcards.tsx` needs a `Set` for this because Shuffle can put a
previously-seen card into a fresh position (see its own long comment on
why); `ReviewQueue` never reorders or revisits a card, so a single number
tracking "which index already counted" is enough — one card at a time,
strictly forward.

**Verified**: `npm run check` (tsc, eslint --max-warnings=0, content,
security) all clean. Couldn't exercise this through a real browser session
against a live server the way earlier bug hunts here have — both
`recordFlashcard` and the due-card list it would need to actually show a
queue (`getDueFlashcards`) require Supabase, and faking that would mean
also mocking users/clans/quiz's own Supabase calls (they all flip to
"live" mode off the same two env vars) just to test one small counting
fix. Instead simulated the exact flip/guard state machine standalone — 8
checks (a first flip records once with the right subject/topic; flipping
back doesn't record; re-flipping the same card forward again doesn't
double-count even after several more back-and-forths; moving to a new
card lets it record independently, with ITS OWN subject/topic, not the
previous card's; the double-flip guard re-arms per card) — all passed,
then deleted.

**Changed**: `app/components/ReviewQueue.tsx` only.

## "The clan I made didn't save" — almost certainly the same missing-column shape as before (2026-08-29)

Matthew: a clan he created didn't save. Couldn't check his live Supabase
directly from here, but the code points squarely at a repeat of the
2026-08-27 incident ("A missing schema migration..." entry below) rather
than a new bug.

**The likely mechanics.** `createClan`'s own INSERT never touches
`heir_id` (there's nothing to write yet — see its own comment), so it
would succeed even against a `clans` table missing that column. But
`createClanAction` redirects straight to `/clans/[id]`, whose page calls
`getClanById` — and THAT does `select=...,heir_id` (it's in
`CLAN_SELECT_COLUMNS`, used for every ordinary read). If the live table
never got the `heir_id` column added when the 2026-08-27 leadership-handover
feature shipped, that read fails, `getClanById` was returning a bare
`null` with nothing logged, and `/clans/[id]/page.tsx` turns a `null` clan
into `notFound()` — a genuine 404. From Matthew's side: click "Create,"
land on a 404 page, look for the clan, it's not there. Very likely still
sitting in the database the whole time.

**Asked Matthew to re-run `CLAN_SETUP.sql`** in Supabase's SQL editor —
it's idempotent (every column add is `if not exists`), so running it again
changes nothing if the column is already there, and fixes exactly this if
it isn't. Waiting to hear back on whether that was it.

**Fixed regardless of the outcome: the actual silent-failure gap.**
`getClanById`, `getUserClan`, `getClanMemberIds`, and the initial lookups
in `joinClan`, `updateClanBanner`, and `designateClanHeir` all did
`if (!res.ok) return null / [] / {ok:false,...}` with NO logging —
`searchClans`, right above `getClanById` in the same file, already had
the correct version of this (`console.error` before returning). A request
that outright FAILED (bad schema, an expired key, Supabase down) was
indistinguishable from a legitimate "no such row" everywhere except that
one function. Added the same `console.error(status, body)` to all six —
behavior is unchanged (still returns the same fallback value to the
caller), but the NEXT time this shape of bug happens, the real Postgres
error shows up in Vercel's function logs immediately, rather than needing
another round of temporarily hacking a debug line into the catch block
and reverting it (which is what the 2026-08-27 fix had to do, by its own
account).

`npm run check` (tsc, eslint --max-warnings=0, content, security) all
clean. Changed: `app/lib/clans.ts` only. Not yet shipped — his computer
is still not connected.

## A round of function-and-design improvements to the quiz, after the redesign (2026-08-29)

Matthew liked the redesigned answer buttons and asked me to think of any
other ways to improve the quiz's function and design. Went back through
every quiz file with that specific question in mind, the same "read it
fresh, reason about what's actually missing or fragile" approach the
earlier bug hunt used. Three real fixes, three additive pieces of polish,
and one thing (sound) checked with Matthew first since it's genuinely
subjective rather than a clear improvement — he said yes.

**The real fix, and the one that mattered most: a stuck or closed host tab
could freeze the game for everyone else.** `HostQuizScreen.tsx`'s own
countdown effect is what moves a question from "question" to "reveal"
once the 20 seconds are up — but that only runs inside the HOST'S one
specific browser tab. Close the laptop lid, background the tab, lose the
connection, and nothing else was ever going to call
`revealCurrentQuestion` — every player's own device would sit there
politely polling a question that had already expired, forever. Fixed with
a new `autoRevealIfExpired` in `quiz.ts`, called from `getQuizView` —
"the one function everyone's screen polls" per its own comment — so
whichever device happens to poll first after the deadline (host or
player, doesn't matter) is the one that flips the phase for the room.
Purely time-based against the session's own server-recorded
`phaseStartedAt`; nothing a player's device sends or controls. Reveal
itself stays host-paced on purpose — this only generalises the ONE
transition that already had a hard deadline attached. Verified with 7
throwaway checks compiling the real `quiz.ts` (a fresh question phase is
left alone, an expired one flips to reveal, a session already past
"question" is never touched, a missing timestamp doesn't crash, and the
flip genuinely persists to `data/quiz.json` and not just the return
value) — all passed, then deleted.

**Two smaller fixes, both "tell someone before the server has to."**
`HostSetupForm.tsx` only checked topic COUNT client-side; a topic
combination that totals under `MIN_QUESTIONS` (rare, but the code's own
comment already flagged it as possible) only failed after a full submit
round-trip. The "Create the room" button and its helper text now also
check the real question total, same as the server does. `JoinQuizForm.tsx`
had the same shape of gap — the button only checked the room code's
length, even though `joinQuizAction` already rejects an empty guest name
server-side — so it's now disabled until a guest has actually typed
something, mirroring what the server was already enforcing.

**Three additive pieces of polish, each built on what was already there.**
A "Copy invite link" button on the host's lobby screen — the join page
already reads a `?code=` query param to pre-fill the room code (its own
comment says so — "handy for a QR code or a link shared straight from the
host's own lobby screen"), but nothing ever actually offered that link.
Every player now gets a small coloured "avatar" — one of the same six
shapes and colours the answer buttons use, picked by hashing their own
player id (`quizAvatar.ts`) so it's stable without storing anything new —
shown next to their name in both lobby chip lists and every leaderboard
row (`QuizPlayerAvatar.tsx`), tying the whole redesign together rather
than leaving it confined to the answer buttons. And the reveal-phase
tally, previously only a number in the corner, now also draws as a
proportional fill bar behind each choice (`QuizChoiceButton.tsx`'s new
`tallyFraction` prop) — readable at a glance from across a room, not just
up close.

**Sound — checked with Matthew first, since a classroom running this on a
shared screen might genuinely not want noise, unlike the changes above.**
He said yes. `quizSound.ts` synthesises everything with the Web Audio API
that ships in every browser — NO audio files, no new packages, the same
"read every line, nothing hidden in a dependency" choice this codebase
already makes for password hashing and the Supabase client. A tick for the
last five seconds of a question's countdown (once per second, not once per
250ms internal timer tick — see the ref guard at each call site), a
correct/wrong chime the instant a player's own answer is revealed, and a
four-note fanfare when the game ends, on both the host's screen and every
player's own device. A `QuizSoundToggle` (🔊/🔇) sits top-right on both
screens, backed by the same reactive-localStorage pattern the theme toggle
already uses, so muting it is remembered and never fights the
`prefers-reduced-motion`-respecting confetti that was already there.

**Verified:** `npm run check` (tsc, eslint --max-warnings=0, content,
security) all pass clean. Screenshots re-taken with the same seeded-session
technique confirm the avatars, copy-link button, sound toggle icon, and
tally bars all actually render — not just compile.

**Changed:** `app/lib/quiz.ts` (`autoRevealIfExpired`), `app/lib/quiz-actions.ts`
(wired into `getQuizView`), `app/lib/quizSound.ts` (new),
`app/quiz/host/new/HostSetupForm.tsx` (question-count gating),
`app/quiz/join/JoinQuizForm.tsx` (guest-name gating),
`app/components/quiz/QuizChoiceButton.tsx` (`tallyFraction` fill bar),
`app/components/quiz/QuizLeaderboard.tsx` (avatar per row),
`app/components/quiz/QuizPlayerAvatar.tsx` (new),
`app/components/quiz/quizAvatar.ts` (new),
`app/components/quiz/QuizSoundToggle.tsx` (new),
`app/quiz/host/[code]/HostQuizScreen.tsx` (copy-link, avatars, tick/fanfare
sound, sound toggle, tally-fraction wiring),
`app/quiz/play/[code]/PlayQuizScreen.tsx` (avatars, tick/chime/fanfare
sound, sound toggle). Not yet shipped to Matthew's own machine — see the
note at the bottom of the previous two entries; his computer still wasn't
connected when this was done.

## Screenshots, then a redesign so the answer buttons stop reading as Kahoot (2026-08-29)

Matthew asked for a few screenshots of the quiz feature's design. The
dev server here kept timing out on real form submissions partway through
registration and room creation (looks like Turbopack cold-compile delay on
first-hit routes in this sandbox, not an app bug — never reproduced against
the live site), so rather than keep fighting flaky clicks, I seeded a few
quiz sessions directly into `data/*.json` in a throwaway local copy — one
per screen state (empty lobby, lobby with players, live question, reveal,
final leaderboard) — built a matching signed session cookie by hand using
`session.ts`'s own HMAC algorithm, and used Playwright purely for
navigation and screenshotting against the real, unmodified components. That
scratch data never touched Matthew's own machine or got anywhere near git.

Looking at the screenshots together, the answer buttons were a much closer
copy of Kahoot than intended: the exact same four colours
(`#e21b3c`/`#1368ce`/`#d89e00`/`#26890c`) and the exact same shapes, in the
exact same order (triangle/diamond/circle/square). Matthew asked for it to
stop looking like a straight rip-off, so `quizChoiceStyles.ts` now uses six
colours pulled from `subjects.ts`'s own accent palette instead (the same
indigo/rust/teal/fuchsia/lime/slate already used for Science, Maths,
Business, Chemistry, Biology, and Physics elsewhere on the site) paired
with six brand-new shapes drawn in `QuizShapeIcon.tsx` — hexagon, bolt,
droplet, ring, plus, wave — none shared with Kahoot's set. `QuizChoiceButton.tsx`
also puts each icon inside its own translucent white "coin" instead of
sitting bare on the flat colour, and rounds the corners a little softer
(`rounded-[1.75rem]`) than before. The colour+shape pairing itself (so
colour-blind players can still tell answers apart, especially during
reveal) is unchanged — only which colours and which shapes.

**Verified:** `npm run check` (tsc, eslint --max-warnings=0, the content
checker, the security checker) all pass clean against the new files —
nothing here touches content or auth, only three small quiz-UI files, so
the content/security checks passing is expected rather than a deep test of
this specific change. Re-ran the same seeded-session screenshot technique
afterwards to confirm the new colours and shapes actually render correctly
across every phase (question, reveal with correct/wrong highlighting,
faded-out wrong answers) rather than just checking it compiles.

**Changed:** `app/components/quiz/quizChoiceStyles.ts` (new palette +
shape names), `app/components/quiz/QuizShapeIcon.tsx` (six new hand-drawn
SVG shapes), `app/components/quiz/QuizChoiceButton.tsx` (icon now sits in a
translucent circle, softer corner radius). Not yet shipped to Matthew's own
machine — see the note at the bottom of the previous entry; his computer
still wasn't connected when this was done.

## Quiz bug hunt — a real security gap, and a silent-failure bug (2026-08-29)

Matthew asked me to review the just-shipped live quiz feature and improve
whatever I could, since he "kinda looks alright, but I don't really know
how to check it properly." Read through every quiz file fresh, the same
"reason about it, then reproduce before fixing" approach the earlier deep
bug hunts on this site used. Five real things found and fixed, in order of
how much they mattered.

**Room codes could be brute-forced — the single biggest issue.** Login
attempts and clan-join passwords are both rate-limited; joining a quiz by
room code had NO limit at all. That matters more here than it sounds,
because unlike a clan (a stable target plus a separate password), a quiz
room code IS the whole secret — there's nothing else standing between a
stranger and a live room. With only 900,000 possible 6-digit codes and no
throttle, a script could scan the entire space and drop into any open
room. Fixed with a new per-IP-only limiter in `throttle.ts` —
`checkQuizJoinAllowed`/`recordFailedQuizJoin`, same tiered shape and
numbers as clan-join (6 free guesses, then 1/5/15-minute lockouts), but
keyed on IP alone rather than IP-plus-target, since every wrong guess is a
*different* target — there's no stable "room" to also count against. Only
a genuinely wrong code (`NOT_FOUND`) counts as a failure; a correct code
someone was actually handed doesn't cost them anything. Verified with a
throwaway test compiling the real throttle.ts and stubbing `next/headers`
(the same technique `check-security.mjs` already uses for login's own
limiter) — 8 checks: fresh IP allowed, 5 wrong guesses free, the 6th locks
it, a *different* IP is unaffected, persistent guessing caps at 15
minutes. All passed, then deleted.

**A player could believe they'd answered and actually hadn't.**
`PlayQuizScreen.tsx`'s answer button turned "selected" the instant it was
clicked and never once looked at whether `submitAnswerAction` actually
succeeded. A countdown ending a beat before the tap landed, a network
hiccup, anything — the screen looked identical to a real, scored answer:
no error, no correction, silence, and 0 points with no way to ever find
out why. Fixed: the result is checked now. A genuine failure reverts the
optimistic selection and shows why ("Too slow — the question moved on
before that got through," or a generic retry message); `ALREADY_ANSWERED`
(most likely a doubled tap racing itself) is left alone, since a real
answer already exists and the next poll's `myAnswer` will show it.

**The host saw raw internal error codes.** `joinQuizAction` already mapped
its failure codes to human sentences; `startQuizAction`/`revealAction`/
`advanceAction` never got the same treatment, so any host-side hiccup
printed the literal text `WRONG_PHASE` or `NOT_HOST` onto the screen.
Fixed with a shared `hostActionErrorMessage()` mapping, the same pattern
`joinQuizAction` already used. Also fixed while there: once shown, that
error banner never cleared on a later SUCCESSFUL action, so one early hiccup
stayed on screen for the rest of the game even after everything recovered
fine — each handler now clears it before trying again.

**Two numbers were duplicated as literals waiting to drift.** `MIN_TOPICS`/
`MAX_TOPICS` existed separately in both `quiz-actions.ts` (the real
server-side enforcement) and `HostSetupForm.tsx` (the client-side UI copy
and disabling logic) — exactly the "same fact, two places" shape this
project has been bitten by before (the 30-day account-deletion window is
the standing example). Same for `MAX_QUESTIONS`, hardcoded as `20` inside
`quiz.ts` and separately hand-typed as the literal "20" in the form's
helper text. All three now live in one new file, `app/lib/quizConfig.ts`
— deliberately with ZERO imports of its own, for the identical reason
`chipStyles.ts` exists: `quiz-actions.ts` is a `"use server"` file (which
can only export functions, not constants) and `quiz.ts` pulls in
server-only `node:fs`/`node:crypto` code that a Client Component has no
business bundling. Importing plain numbers from either would have risked
quietly repeating the exact dark-mode-toggle bundling bug from 2026-08-14.

**A topic combination producing too few real questions used to still
create a dead database row.** `createQuizAction` called `createQuizSession`
(which writes to the database) FIRST, then checked afterwards whether the
result had any questions — so a combination that failed the check had
already left an orphan session behind, despite the code's own comment
claiming otherwise. Also, the check was only "zero questions," which let a
technically-valid but silly one-or-two-question "round" through. Fixed by
exporting `buildQuestionSet` from `quiz.ts` and having `createQuizAction`
build and check the question count BEFORE calling `createQuizSession` at
all (which now takes the already-built `questions` array as a plain
argument instead of building it internally) — nothing is written unless
there are at least `MIN_QUESTIONS` (3) real questions to show.

**Also considered and deliberately left alone:** a rare TOCTOU window
where an answer submitted in the last few milliseconds before a host's
"reveal" click could theoretically land just after the phase officially
changed — vanishingly unlikely and low-stakes for a casual game, not worth
the added complexity of a stricter guard. And local-file-backend races
under concurrent writes (two guests joining at literally the same instant
on a laptop with no Supabase configured) — the live site always uses
Supabase, where the real constraints (`unique(session_code, user_id)`, the
`quiz_answers` composite primary key) already do the real work; the local
file store is a laptop dev convenience, not what real players ever touch.

**Two open product questions raised with Matthew rather than guessed at —
and he said yes to both:** should the host be able to remove a player from
the lobby before starting, and should the host have a way to end a game
early if it needs abandoning partway through. Both built:

**Remove a player, lobby only.** A small ✕ next to each name in the lobby
player list, host-only (this whole screen already is), no confirmation
step — removing someone before a game has even started is exactly the
low-stakes, easily-undone (they can just rejoin with the code) action
`LeaveClanButton`'s own comment already argues doesn't need one.
Deliberately refuses once the game has actually started
(`removePlayer(...)` returns `WRONG_PHASE`) rather than extending into a
live game, where removing someone raises a real question this doesn't try
to answer — what happens to their existing answers and score — that a
pre-start removal never has to, since nothing has been recorded for
anyone yet.

**End the quiz early, from question or reveal.** A quiet "End quiz early"
link below the question, host-only, that jumps straight to the final
leaderboard using whatever answers already exist — nothing is discarded,
an early-ended game simply has fewer questions counted than a full one
would. THIS one gets a confirmation step, unlike removing a lobby player —
a stray tap here ends the game for every other player in the room, not
just something about the host's own account — but still not a native
`confirm()` dialog: the same "click reveals the real, serious step" idiom
`DeleteAccountForm` already uses for account deletion (see
`AccountForms.tsx`), reused rather than reinvented.

`checkHostAction` (the shared three-part "does this exist, is this really
the host, is it in the right phase" checker every host action already
funnelled through) now accepts either one status or a short list of
them — needed because ending the quiz is valid from EITHER "question" or
"reveal", and duplicating the whole checker into a second copy for that
one case would have been exactly the kind of drift this review was
already fixing elsewhere.

Verified: `tsc --noEmit` and `eslint --max-warnings=0` clean across the
whole project, `check-content.mjs` (87,603 checks, untouched) and
`check-security.mjs` (57 checks) both pass, plus four throwaway
functional tests — the throttle test above (8 checks), a full re-run of
the original two-player end-to-end game simulation against the refactored
`createQuizSession` signature (12 checks), one confirming
`buildQuestionSet`/`createQuizSession` still work with `MAX_QUESTIONS`
moved into the shared config file (3 checks), and one covering both new
host controls (11 checks — a non-host blocked from removing a player or
ending the quiz, a removed player actually gone while the other is
untouched, removal refused once the game has started, ending early
actually reaches "finished" with the clock cleared, and ending an
already-finished quiz refused rather than silently no-op-succeeding) —
all passed, then deleted along with their compiled output.

New file: `app/lib/quizConfig.ts`. Changed: `app/lib/throttle.ts` (the new
quiz-join limiter), `app/lib/quiz.ts` (`buildQuestionSet` now exported,
`createQuizSession` takes a pre-built `questions` array, `MAX_QUESTIONS`
moved out, `checkHostAction` accepts a status list, new `removePlayer`/
`endQuizNow`), `app/lib/quiz-actions.ts` (the throttle wired into
`joinQuizAction`, friendly host-action error messages, the MIN_QUESTIONS
gate moved before the database write, new `removePlayerAction`/
`endQuizAction`), `app/quiz/host/new/HostSetupForm.tsx` (imports the
shared constants instead of its own copies), `app/quiz/host/[code]/
HostQuizScreen.tsx` (clears its error banner before each new action, the
remove-player ✕ and the end-quiz-early control), `app/quiz/play/[code]/
PlayQuizScreen.tsx` (actually checks whether an answer submission
succeeded).

## Live head-to-head quiz — a Kahoot-style multiplayer round (2026-08-27)

Matthew's ask, transcribed from voice and genuinely ambiguous in two places
that mattered enough to stop and ask about rather than guess: one host,
join by room code, questions shown one at a time (not all at once, so
per-question timing can actually be tracked), a final ranking by points,
points that reward both correctness AND speed, and — twice, for emphasis —
"make it a huge style... like Kahoot. People love that." **Needs
`QUIZ_SETUP.sql` run once in Supabase → SQL Editor** before this works on
the live site, the same pattern as every other feature that added a table.

**The literal request didn't fit the content that exists, so I asked rather
than reinterpreted it.** "Twenty questions... about one of the topics" only
works if a topic has 20 real multiple-choice questions — every topic on
this site has somewhere between 5 and 9. Rather than silently deciding
what to build (a shorter round? one topic stretched with repeats? pulling
from the whole subject instead?), I asked Matthew directly. His answers,
which shaped the whole feature: **the host picks 2–4 topics within one
subject** (not the whole subject, not one topic alone) to build a pool big
enough for up to 20 questions from; and **anyone with the room code can
join by typing a name, no account needed — guest join, like Kahoot** — a
logged-in player still gets real XP and progress recorded, a guest just
plays for the leaderboard with nothing persisted afterwards.

**What it does.** `/quiz` is the landing page (Host / Join). Hosting
(`/quiz/host/new`, login required) picks a subject and 2–4 of its topics;
`buildQuestionSet` pools every real multiple-choice question across just
those topics, shuffles it, and keeps up to 20 — capped by whatever the
chosen topics actually have, same honesty `revisionWeight` and the
past-paper duration already practise elsewhere on this site: a smaller
pool genuinely produces a shorter round rather than padding one out.
`/quiz/host/[code]` is the host's own screen — a big room code, then each
question shown full-screen with a live countdown, a "reveal" step showing
the correct answer and a running leaderboard, then the next question, then
final results. Anyone types the room code into `/quiz/join`, gives a name
(or plays under their real logged-in name), and answers from
`/quiz/play/[code]` on their own device — four to six shape-and-colour
coded answer buttons (never colour alone, for the same accessibility
reason icons already exist), never the host's screen.

**Scoring:** 1000 points for an instant correct answer, decaying to a
floor of 500 as the clock runs out, 0 for wrong or no answer — so getting
it right always beats getting it right slowly, but nobody who's correct is
ever punished down to nothing just for using the last available second.
Computed from `elapsedSeconds` measured against the SERVER's own clock and
`phaseStartedAt`, never trusted from whatever a player's own browser
reports its timing as — the same "never trust the client with a number
that decides a score" reasoning `recordStudyTime` already applies to
seconds spent studying.

**Live, but polling — not Realtime/WebSockets, and deliberately so.** Every
other "live-feeling" number on this site (clan leaderboards, progress,
test history) already works by "fetch the current state, show it," and
that's genuinely fast enough here too: the host's and every player's screen
poll a single shared `getQuizView` every 1.2–1.5 seconds, and each screen's
own on-screen countdown is computed LOCALLY from a shared `phaseStartedAt`
timestamp rather than pushed — so the timer itself never drifts just
because a poll landed a little late, and a poll interval was never in
tension with "the clock has to be accurate." The full, already-shuffled
question set is resolved once and stored as JSON on the session row at
creation time, not a re-derivable seed — the same reasoning as everywhere
else data is written once rather than recomputed: there's only ever one
true answer to "what is question 7," sitting in the row.

**A guest player is a genuine, documented trade-off, not an oversight.**
With no account, a guest has no session cookie to prove who they are —
their `playerId`, handed back once on joining, works as a bearer
capability: whoever holds it can act as that player for the rest of the
game. Fine for a casual classroom/friend-group game where everyone already
knows the room code; explicitly NOT the security model any account page on
this site uses, and said so in the code rather than left implicit.

**Progress recording had to happen on each player's OWN device, and here's
why that wasn't a choice.** `recordAnswer`/`recordTestCompletion` (the same
Server Actions ordinary practice and mock exams already use) can only ever
record against whoever's own session cookie is calling them — there's no
way for the host to record "on behalf of" someone else's account, by
design, the same boundary that keeps one person's login from touching
another's data anywhere else on the site. So `PlayQuizScreen.tsx` calls
them itself, from each player's own browser, the instant that question's
result is known — a logged-in player accumulates real XP and topic
coverage from a quiz exactly as if they'd answered those same questions in
ordinary practice; a guest's identical calls just quietly do nothing, per
`progress-actions.ts`'s own "not logged in: nothing to record against, not
an error" comment.

**One real bug caught by a functional test before it ever shipped:**
`buildQuestionSet` originally set a question's correct choice directly from
its `answer` field. Wrong — this site's own marking rule (documented at the
top of `Practice.tsx`) is that the correct choice is whichever option
matches the question's `accept` list under `normalise()`, not necessarily
identical text to `answer`. Fixed by extracting `normalise()` out of
`Practice.tsx` into a new, plain `app/lib/normalise.ts` (the original lived
in a "use client" file, which server-only `quiz.ts` has no business
importing from) and rewriting the correct-choice lookup to actually use it.
A 27-check throwaway test against the data layer caught this; a second,
32-check end-to-end throwaway test afterwards played two simulated players
through an entire game — join, a non-host blocked from starting/revealing,
double-answering blocked, correct scoring above the floor, wrong answers
scoring zero, advancing through every question to a real "finished" state,
and the final leaderboard correctly ranking the player who got everything
right above the one who got nothing right — all passed, then deleted along
with the throwaway compiled output before shipping.

**This codebase's stricter React Compiler lint rules
(`react-hooks/set-state-in-effect`, `react-hooks/purity`) shaped the two
screen components more than anything else did.** Both `HostQuizScreen.tsx`
and `PlayQuizScreen.tsx` poll on a timer and run their own once-a-quarter-
second countdown tick — exactly the kind of code that wants to call
`setState` directly inside a `useEffect` body, which this codebase's lint
config now forbids. The pattern that satisfies it, applied consistently
across both files: a poll's very first call is deferred via
`setTimeout(fn, 0)` rather than called directly, with `setInterval`
handling every call after that; `Date.now()` is only ever read inside a
`setInterval`-invoked tick callback, never during render; and resetting a
piece of state when a prop-like value changes (the countdown when leaving
the question phase, a player's selected answer when the question index
moves on) uses React's own "adjust state during render" idiom —
comparing against a tracked previous value directly in the render body —
the exact same pattern `Practice.tsx` already established for a different
reset, rather than an effect that calls `setState` in its own body.

**Verified:** `tsc --noEmit` and `eslint --max-warnings=0` clean across the
whole project (not just the new files); `check-content.mjs` (87,603 checks,
content genuinely untouched) and `check-security.mjs` (57 checks) both
pass; plus the two throwaway functional tests described above, both
deleted afterwards along with their compiled output and local test data.

New files: `QUIZ_SETUP.sql`, `app/lib/quiz.ts`, `app/lib/quiz-actions.ts`,
`app/lib/normalise.ts`, `app/components/quiz/quizChoiceStyles.ts`,
`app/components/quiz/QuizShapeIcon.tsx`,
`app/components/quiz/QuizChoiceButton.tsx`,
`app/components/quiz/QuizLeaderboard.tsx`,
`app/components/quiz/QuizConfetti.tsx`, `app/quiz/page.tsx`,
`app/quiz/quizStorage.ts`, `app/quiz/host/new/page.tsx`,
`app/quiz/host/new/HostSetupForm.tsx`, `app/quiz/host/[code]/page.tsx`,
`app/quiz/host/[code]/HostQuizScreen.tsx`, `app/quiz/join/page.tsx`,
`app/quiz/join/JoinQuizForm.tsx`, `app/quiz/play/[code]/page.tsx`,
`app/quiz/play/[code]/PlayQuizScreen.tsx`. Changed:
`app/components/Practice.tsx` and `app/components/MockExam.tsx` (now
import `normalise` from the new shared file instead of each other),
`app/components/SiteFooter.tsx` (a "Live quiz" link, reachable logged
out), `app/dashboard/page.tsx` (a "Host a live quiz" card), `app/robots.ts`
(added `/quiz` to the disallow list, matching every noindex quiz page's own
metadata).

## Clan leadership can now be handed over (2026-08-27)

Closes the gap flagged when the Leader badge shipped earlier today: "if
the creator ever leaves their own clan, nobody currently inherits the
leader role." Matthew's design, verbatim: "let's let the leader choose
the person, but by default, it should be the second person who joins the
clan." Built exactly that — two mechanisms, for two different moments.

**By choice, any time.** A "Make leader" button now appears next to every
OTHER member's row on the leaderboard, visible only to the clan's current
leader. One click hands `created_by` straight to that member — no
confirmation dialog, same low-stakes reasoning `LeaveClanButton`'s own
comment already gives for skipping one there.

**Automatically, if nobody ever chose.** `leaveClan` now checks whether
the person leaving IS the clan's leader before removing their membership,
and if so hands leadership to whoever joined earliest among everyone else
— "the second person to join," in the ordinary case where leadership was
never transferred by hand. A clan where the leader was the only member
has nobody to hand off to; `created_by` is simply left as it was, same as
this always behaved before today.

**Made "who joined when" a real, ordered fact rather than an assumption.**
`getClanMemberIds` previously returned members in whatever order storage
happened to hand them back — nothing depended on that order meaning
anything, so nothing had ever needed it to. Both the automatic handover
above and a new "Next in line to lead" label on the leaderboard (shown
under whoever would inherit leadership by default) depend on it actually
being join order, so it's now sorted earliest-first everywhere it's read
— `order=joined_at.asc` on the live database, an explicit sort on the
local-file backend.

**No SQL to run this time** — `created_by` and `joined_at` already
existed as ordinary columns on the live tables; this is pure application
logic on top of data that was already there.

Verified: `tsc --noEmit` and `eslint --max-warnings=0` clean,
`check-content.mjs` (87,603 checks, untouched) and `check-security.mjs`
(57 checks) both pass, plus a throwaway 15-check functional test against
the local-file backend — join order, a non-creator blocked from
transferring, transferring to a non-member blocked, transferring to
yourself blocked, a successful explicit transfer, the automatic handover
correctly picking the earliest remaining joiner when the leader leaves,
an ordinary member leaving never touching who's the creator, and the
very-last-member-leaving case correctly leaving `created_by` untouched —
all passed, then deleted.

New: `transferClanLeadership` and the automatic-handover logic inside
`leaveClan` (`app/lib/clans.ts`), `transferLeadershipAction` (`app/lib/
clan-actions.ts`). Changed: `getClanMemberIds` (now join-ordered),
`app/clans/[id]/page.tsx` (the "Make leader" button and "Next in line"
label).

## Past paper mode — a longer, full-length sibling of the quick test (2026-08-27)

Matthew, after seeing the `/ideas_1` competitor research: "just do past
paper style simulation... possible for now. I trust you with that" —
picking idea #8 (of 8) and giving broad latitude on the details, same as
the exam-board picker earlier. `/subjects/<subject>/past-paper` — new,
alongside the existing `/subjects/<subject>/exam` ("{Subject} test").

**Worth being upfront about: this substantially overlaps with a feature
that already existed.** The 2026-08-18 "mock exam" entry already built
exactly what idea #8 describes — a timed, mixed-topic set pulled from
across a whole subject rather than one topic at a time — and it was
renamed to "{Subject} test" shortly after shipping. Rather than silently
rebuild something close to a duplicate, or ship nothing and just point
this out, the honest middle path: keep the existing quick test exactly as
it is (still useful — a five-minute check), and add a genuinely LONGER,
more paper-like sibling next to it, reusing the same battle-tested
`MockExam` component rather than writing a second one.

**What's actually different:** up to 50 questions instead of 20, and 90
seconds allowed per question instead of 60 (a full paper mixes in more
extended, self-marked answers, not just short factual recall) — both
still explicitly NOT claiming to reproduce any specific exam board's real
paper timing, the same caution `revisionWeight`'s own comment in
subjects.ts applies to its workload ranking; 14 subjects across 4 boards
genuinely differ too much to state one figure as fact without risking
telling someone the wrong thing about their own exam. The duration is
computed from however many questions the pool and cap actually produce
(`questions.length × 90`), not a fixed number — a smaller pool (one year
ticked, or a subject with less written so far) correctly produces a
shorter paper rather than the same clock regardless.

**Shared code, not copied code.** `collectQuestionPool` and
`normalizeQueryValue` — both needed identically by the new page — were
pulled out of `exam/page.tsx` into a new `lib/examPool.ts` rather than
pasted a second time; `exam/page.tsx` itself is otherwise completely
unchanged, still builds its 20-question/20-minute test exactly as before.

**One real near-bug caught before shipping:** `MockExam`'s finish screen
had a hardcoded "Try another {subject} test" button linking to `/exam` —
fine for the test it was built for, but finishing a 50-question past paper
would have landed on a button advertising the SHORT version instead of
another past paper, a genuine bait-and-switch. Fixed with two new
optional props, `retryHref`/`retryLabel`, defaulting to the exact original
behaviour (so the existing test page needed zero changes) and overridden
by the new past-paper page to point back at itself.

Verified: `tsc --noEmit` and `eslint --max-warnings=0` clean,
`check-content.mjs` (87,603 checks, content untouched) and
`check-security.mjs` (57 checks) both pass, plus a throwaway functional
smoke test (11 checks — the pool genuinely pulls real questions with
topic tags attached, a single-year pool is a proper subset of the full
one, the question cap is respected, and the duration math scales with the
actual question count rather than staying fixed) all passed, then
deleted.

New files: `app/lib/examPool.ts`, `app/subjects/[subject]/past-paper/
page.tsx`. Changed: `app/components/MockExam.tsx` (the `retryHref`/
`retryLabel` props), `app/subjects/[subject]/exam/page.tsx` (now imports
the shared pool helpers instead of defining its own copy), `app/subjects/
[subject]/page.tsx` (a new "Full past paper" button next to "Try a
{subject} test").

## A missing schema migration, and a "Leader" badge for the clan's creator (2026-08-27)

**Bug: creating a clan failed with "Something went wrong."** Not a code
bug — the live Supabase database was simply missing the three columns the
resize/reposition feature above needs (`banner_icon_scale`,
`banner_icon_offset_x`, `banner_icon_offset_y`). Diagnosed properly rather
than guessed at: the create-clan action's catch block temporarily surfaced
the *real* error to the screen (the exact same move `PROJECT_NOTES.md`
already records for the 2026-08-09 login-timing bug — "the real error was
caught and discarded... turned it into a one-line answer"), which showed
Postgres's actual complaint: `PGRST204 — Could not find the
'banner_icon_offset_x' column of 'clans' in the schema cache`. That
confirmed the fix needed was running the updated `CLAN_SETUP.sql` in
Supabase, not a code change — the debug text was reverted immediately
once that was confirmed (`d1d71c4`), so nothing user-facing leaks internal
error detail going forward.

**Leader badge.** Matthew: "make the curator the owner of the [clan]...
only he can change stuff, and he has the leader name under his name at
the clan area." The "only the creator can change it" half was already
true and needed no new code — `updateClanBanner` already checks
`clan.createdBy` and rejects anyone else (see the resize feature above) —
so this was purely the visible half: a small amber "👑 Leader" badge now
appears directly under the clan creator's name on their row in the
`/clans/[id]` leaderboard, wherever that row happens to rank. Deliberately
does NOT affect ranking — the badge says who OWNS the clan, not who's
best at it, and conflating the two would reward making a clan over
actually revising in it.

**One real limitation worth knowing about, not yet fixed because it
wasn't asked for and needs a real design decision:** `created_by` never
changes once a clan exists, including if the creator later leaves their
own clan via "Leave" — nothing currently transfers leadership. Today that
would mean nobody left in the clan can edit its banner any more (the
Leader badge also just wouldn't appear on anyone, since the row only
renders for current members). Worth raising with Matthew before it
actually happens to someone, rather than after.

`tsc --noEmit`, `eslint --max-warnings=0`, and `check-security.mjs` (57
checks) all clean. Changed: `app/lib/clan-actions.ts` (temporary debug,
reverted), `app/clans/[id]/page.tsx` (the Leader badge).

## Clan banners: resize/reposition the icon, plus 7 more icons (2026-08-27)

Matthew, right after the centering-bug fix above: "make us able to resize
it and move it around... add a few other icons, which will include a
microphone, a guitar... and another five stuff that can relate to small
stuff in any way." **Needs the updated `CLAN_SETUP.sql` re-run in
Supabase** — it's an idempotent `alter table ... add column if not exists`
block, safe against the live table with real clans already in it, but
without it the three new columns don't exist and every clan reads back
`iconScale=1, offsets=0` (the exact old fixed look) until it's run.

**Seven new icons:** microphone and guitar (named explicitly), plus
paintbrush, football, camera, chess pawn and lightning — chosen to cover
hobbies the first 15 didn't (music, sport, art, photography, strategy games,
plus one general "energy" symbol). Same 24×24 stroke style as every
existing icon, in `ClanBadgeIcon.tsx`'s `CLAN_ICON_PATHS`.

**Resize and reposition are two new numbers, not a redesign.** `iconScale`
(0.6–1.8×) and `iconOffsetX`/`iconOffsetY` (±24, in the banner's own 0–100
space) sit alongside the existing colour/shape/icon choice — clamped in
`lib/clanBanners.ts` (`clampIconScale`/`clampIconOffset`) so the same
clamp function runs in the picker's own sliders AND again in the server
action, the identical "never trust a submitted number is one the slider
could have produced" reasoning already applied to colour/shape/icon.
`ClanBanner.tsx`'s transform math solves for the translate that keeps the
icon centred at any scale (`centred = 50 - 12 × scale`) rather than a fixed
translate that only centred one specific size — this is also exactly what
makes a clan with no saved scale/offset (`?? 1`, `?? 0`) render pixel-
identical to how it always looked, so nothing changes for a clan nobody
ever resizes.

**Existing clans can now be resized too, not just new ones** — new
`updateClanBanner` in `lib/clans.ts`, restricted to the clan's CREATOR
(same "one person can touch this" boundary as changing an account
password), reachable from a new "Edit banner" link on a clan's own page
(shown only to its creator) leading to `/clans/[id]/edit`. Deliberately a
*separate* action from creating a clan (`updateClanBannerAction`, not a
reuse of `createClanAction`) — the checks genuinely differ: no name or
password field at all, but a creator check `createClanAction` has no
reason to make.

**A near-miss caught before shipping:** the clan list page, the clan's own
page, and the dashboard's clan card all called `<ClanBanner>` with only
colour/shape/icon — none of them passed the three new fields through. Since
`ClanBanner` already defaulted missing scale/offset to the untouched
look, this would have compiled and looked completely fine for every clan
that had never been resized, and only broken the moment someone actually
used the new sliders: their own resized banner would show correctly on the
edit form's live preview, then silently revert to the old fixed appearance
everywhere else it's shown. Fixed by passing `iconScale`/`iconOffsetX`/
`iconOffsetY` through at all three call sites.

**Verified three ways:** `tsc --noEmit` and `eslint --max-warnings=0`
clean; `check-content.mjs` (87,603 checks, content untouched) and
`check-security.mjs` (57 checks) both pass; a throwaway functional smoke
test against the local-file backend (18 checks — creating a clan with a
scale/offset, reading it back, a non-creator rejected from editing the
banner, the creator's edit actually landing, a missing clan reported
correctly) all passed, then deleted; and, given the last bug here was a
real visual regression, a headless-Chromium screenshot of the actual SHAPES
and CLAN_ICON_PATHS data transcribed verbatim from the shipped files — all
7 new icons render centred and recognisable, and resize/reposition at both
extremes (max scale + full positive offset, min scale + full negative
offset) moves the icon exactly as expected without garbling it, clipping
at the shape's edge only when deliberately pushed to a corner.

New files: `app/clans/[id]/edit/page.tsx`, `app/clans/[id]/
EditClanBannerForm.tsx`. Changed: `CLAN_SETUP.sql` (new column migration),
`app/lib/clanBanners.ts` (7 icons, scale/offset types + clamps), `app/
components/ClanBadgeIcon.tsx` (7 new icon paths), `app/components/
ClanBanner.tsx` (scale/offset transform math), `app/components/
ClanBannerPicker.tsx` (three sliders, an `initial` prop so the same picker
serves both creating and editing), `app/lib/clans.ts` (new
`updateClanBanner`, extended `createClan`/`Clan`/`ClanRow`), `app/lib/
clan-actions.ts` (extended `createClanAction`, new
`updateClanBannerAction`), `app/clans/page.tsx`, `app/clans/[id]/page.tsx`
and `app/dashboard/page.tsx` (passing the new fields to `<ClanBanner>`, the
near-miss above).

## Clans — small self-made leaderboards with custom banners (2026-08-27)

Matthew asked for the small-group leaderboard idea, then specifically: a
"clan" system with a create button, a customisable banner (colour, shape,
and a character/object on it — his examples were a laptop, mouse, pen,
calculator), clans discoverable by search, and joining gated by a password
he described mid-conversation ("they would have to put in the clan
password so they can join it") rather than a hidden invite link. Built end
to end this session; **not yet pushed from this side**, same standing
limitation as always — Matthew still needs to `git push` from his own
machine. **Needs `CLAN_SETUP.sql` run once in Supabase → SQL Editor**
before this works on the live site, the same way `PROGRESS_SETUP.sql` and
`ACCOUNT_SETUP.sql` did for their own features.

**What it does.** `/clans` lists and searches clans by name; `/clans/new`
creates one (name, a join password, and a banner built from 15 colours × 6
shapes × 15 icons — see `lib/clanBanners.ts`); `/clans/[id]` shows a clan's
banner, its member count, and a leaderboard ranked by total XP (the same
number that fills the level bar on the dashboard), plus a join form gated
by the clan's password or a leave button if you're already in it. A user
is in at most one clan at a time, enforced by a real database constraint
(`unique(user_id)` on `clan_members`) rather than just an application
check — the same reasoning `users.email` being UNIQUE is what actually
stops duplicate accounts, not a lookup beforehand. The dashboard shows a
small card either linking to your clan or inviting you to join/create one.

**Two things worth knowing were found and fixed while building this, not
by a separate audit:**

The password hash for a clan very nearly leaked into the data returned to
pages. The local-file backend's "one clan record" object naturally wanted
to carry its hash alongside everything else, and a `{ ...clan, memberCount
}` spread would have copied it straight into everything this file hands
back — the exact shape of bug the `passwordHash` field on the real
`users` table has always been kept away from by `fromRow` only ever
copying out named safe fields. Fixed the same way: `withCount` in
`lib/clans.ts` now builds its return value field by field, so an object
that happens to carry an extra property can't leak it regardless of what
future code passes through.

Clan join passwords had **no rate limiting at all**, unlike login
passwords — and a clan password can be as short as 4 characters, a much
smaller space than an account's 8-character minimum. `throttle.ts` gained
`checkClanJoinAllowed`/`recordFailedClanJoin`, reusing the exact per-target
+ per-IP shape login already uses (see that file's own big comment for why
both are needed), under separate key prefixes so a mistyped clan password
never pushes someone toward being locked out of their actual account.

New files: `CLAN_SETUP.sql`, `app/lib/clanBanners.ts`, `app/lib/clans.ts`,
`app/lib/clan-actions.ts`, `app/components/ClanBadgeIcon.tsx`,
`app/components/ClanBanner.tsx`, `app/components/ClanBannerPicker.tsx`,
`app/clans/page.tsx`, `app/clans/new/page.tsx`,
`app/clans/CreateClanForm.tsx`, `app/clans/[id]/page.tsx`,
`app/clans/[id]/JoinClanForm.tsx`, `app/clans/[id]/LeaveClanButton.tsx`.
Changed: `app/lib/throttle.ts` (clan-join rate limiting), `app/dashboard/
page.tsx` (the new clan card), `app/robots.ts` (added `/clans` to the
disallow list — every clan page is noindex, same reasoning as everything
else already in that list).

Verified: `tsc --noEmit` clean, `eslint --max-warnings=0` clean (twice),
`check-content.mjs` 87,603 checks pass, `check-security.mjs` 57 checks
pass, plus a throwaway end-to-end smoke test against the local-file
backend (create, wrong password rejected, correct password joins, can't
join a second clan while in one, search finds by partial name, leaving
frees you to join elsewhere, password hash never appears in anything
returned) — all passed, then deleted along with its test data before
shipping.

## Exam board picker (2026-08-27)

Matthew asked to start on the "varying exam boards" idea from the
competitive-ideas list, and gave broad latitude on how to do it ("I honestly
want you to change it the way you want to... it's for you to decide"). Built
end to end this session; **not yet pushed from this side**, same standing
limitation as always — Matthew still needs to `git push` from his own
machine.

**What it does.** A new `/exam-board` settings page (linked from the footer,
next to Accessibility) lets a student pick AQA / Edexcel / OCR / WJEC / "not
sure," remembered on-device the same way the accessibility settings are —
`lib/browserStore.ts`'s `useStoredRaw`/`writeStorageRaw`, no account needed.
Every subject page's old, flat "topic lists vary between boards" sentence at
the bottom is now `ExamBoardNote.tsx`: it renders that exact same sentence
(plus a quiet link to set a board) until a board is actually chosen, so
nobody who never visits the new page sees anything different — and once one
is set, it swaps in a short, specific note for the five subjects where a
real, well-known board difference exists (History's options, English's set
texts, Business's AQA/Edexcel/OCR split, Computer Science's paper grouping,
and RE's religion/theme choice) — see `lib/examBoards.ts`'s `BOARD_NOTES`.

**Deliberately scoped to stay clear of the content freeze.** Everything here
is new structural files (`lib/examBoards.ts`, `ExamBoardPanel.tsx`,
`ExamBoardNote.tsx`, `/exam-board/page.tsx`) plus a link in the footer and a
one-line swap in the subject page — nothing in `app/lib/content/*.ts` was
touched, and no topic in `subjects.ts` was added, removed or reordered. The
five `BOARD_NOTES` sentences are short and advisory, not new revision
content, and are grounded in comments already written into `subjects.ts`
(the History and Business entries specifically) plus well-known,
easily-checked facts about how those boards structure their specs — not
guesses. Worth Matthew double-checking those five sentences against his own
school's actual board/scheme, the same "check and tell us what to change"
spirit as the original disclaimer.

New files: `app/lib/examBoards.ts`, `app/components/ExamBoardPanel.tsx`,
`app/components/ExamBoardNote.tsx`, `app/exam-board/page.tsx`. Changed:
`app/components/SiteFooter.tsx` (new "Exam board" link),
`app/subjects/[subject]/page.tsx` (swapped the static disclaimer for
`<ExamBoardNote>`). Verified: `tsc --noEmit` clean, `eslint --max-warnings=0`
clean (twice), `check-content.mjs` 87,603 checks pass, `check-security.mjs`
57 checks pass.

## Deep bug hunt — auth, gamification, mock exams, SEO (2026-08-25)

Matthew asked for another periodic "deep bug fix" pass, same shape as the
2026-08-09 hunts above. Six parallel searches covered auth/security,
progress/gamification math, exam/practice marking, localStorage/state
components (checking the recent `useSyncExternalStore` refactor for
regressions), page routes, and the generated SEO files. Every finding was
then re-read against the real code by hand before being trusted — a
subagent's report is a lead, not a verdict — and two plausible-sounding ones
turned out to be non-issues. Nine files changed; **not yet pushed from this
side, same standing limitation as always (see the git section below)** —
Matthew still needs to `git push` from his own machine.

**A transient Supabase blip could have crashed every page on the site, not
just login.** `getCurrentUser()` (wrapped by `getViewer` in viewer.ts, which
`SiteHeader` — present on literally every page — calls unconditionally) never
caught the exception `findUserById` throws on a database problem. `login()`
already treats exactly this as "show a friendly error," but nothing carried
that same care to the function every single page depends on. Now wrapped in
try/catch, failing safely as "nobody's logged in" rather than a site-wide
500. The same unguarded call existed twice more, in `changePassword` and
`requestDeletion` (account-actions.ts) — fixed the same way.

**A mock exam's free-text answers could be edited and re-checked until they
read "correct," inflating the score permanently written to the database.**
`MockExam.tsx`'s free-text input let you keep retyping after Check, and
`status` (which the score, the live tally, and `recordTestCompletion` all
read straight off) updated on every attempt with no gate — unlike multiple
choice questions in the same exam, which were already locked after one
click. Now locked the same way: the input and Check button disable once
answered. (Practice.tsx has the identical-looking "reset to unanswered on
edit" behaviour, but its own comment says plainly that's deliberate — later
attempts are a free retry aid and only the first is ever recorded to the
database — so that one was left alone.)

**The streak freeze could be spent twice within two days, not once a
week.** `computeStreak`'s "one freeze per rolling week" reset a counter
every 7 days *processed by the walk*, not 7 days since a freeze was
actually used — so a freeze landing exactly on that 7th-day boundary reset
the allowance on the same iteration it was spent, handing out a second one
almost immediately. Reproduced: six active days, a freeze-bridged gap on
day 6, one active day, then a second freeze-bridged gap on day 8. Fixed by
tracking real days elapsed since the last freeze instead of a fixed block
counter.

**`formatDuration` could print "60m" or "1h 60m."** Rounding
seconds-within-the-hour to the nearest minute happened *after* splitting
off the hour, so a value just under a full hour (or just under a full extra
hour) rounded up without carrying. Fixed by rounding to a total-minute count
first, then splitting that into hours/minutes.

**A corrupted local `users.json` would have been silently wiped on the next
registration.** `readUsers()` caught a JSON parse failure the same way as a
missing file — both returned `[]`. `createUser`'s local-file path reads this
list, pushes one new user, and writes the whole thing back, so a genuinely
corrupted (not missing) file would have been overwritten with a file
containing only that one new account, permanently losing everyone else's on
that laptop. Now only a genuinely missing file (ENOENT) is treated as "nobody's
registered yet"; anything else is logged and re-thrown. Local-file-only —
the live site uses Supabase and never reaches this path.

**Probing which emails already have an account was completely unthrottled.**
`checkRegistrationAllowed` only ever counted *successful* registrations
(`recordRegistration()` was called after `createUser` succeeded, never in
the `EMAIL_TAKEN` branch), so someone could submit unlimited candidate
emails to find out which ones exist without ever tripping the per-IP limit
— the exact enumeration this codebase otherwise goes to real lengths to
prevent (the login timing fix, the identical wrong-password/unknown-email
wording). Now an `EMAIL_TAKEN` failure counts the same as a real signup.

**Flashcard spaced-repetition state could freeze permanently for a heavy
user.** `flashcard-review.ts`'s `readReviews` fetched oldest-first
(`created_at.asc`) with the same 5000-row cap `progress.ts` uses — but
`progress.ts` fetches *newest*-first for exactly this reason: if the cap is
ever hit, keep the recent history, not the stale end. Ascending order with a
fixed limit does the opposite — a user who ever passed 5000 lifetime
flashcard judgements would have every review after that point permanently
invisible, freezing every card's box/due-date forever. Fixed by fetching
newest-first (matching progress.ts) and reversing in JS to restore the
oldest-first order the box-folding logic actually needs.

**Two SEO files had quietly gone stale as the site grew.** `sitemap.ts` was
built from `SUBJECTS` alone, so the two group "chooser" pages
(`/subjects/science`, `/subjects/languages` — added when Science and
Languages were grouped, well after the sitemap was written) were never
listed despite being real, indexable pages. Added. Separately, `robots.ts`'s
disallow list — described in its own comment as belt-and-braces alongside
each page's `noindex` metadata — had drifted out of sync with which pages
actually carry `robots: { index: false, follow: false }`: `/account`,
`/progress`, `/review`, `/revise`, `/wardrobe` and every `/pro-preview`
page were missing. Added (deliberately NOT the dynamic `/subjects/*/exam`,
`/subjects/*/print` and `/subjects/*/stats` routes — those use
`follow: true` on purpose, so crawlers can still follow their links back to
real topic pages; disallowing them would break that).

**DashboardCelebrations had regressed back into the exact hydration-mismatch
bug the recent `useSyncExternalStore` refactor was meant to eliminate
everywhere.** It read `localStorage` directly inside a plain `useMemo`,
which runs during render — including the server's render and the client's
very first render during hydration. The server always saw "nothing to
celebrate" (no `localStorage`); the client's first render legitimately
could see something different, which is a hydration mismatch. Fixed by
routing its three "have I seen this" reads through `browserStore.ts`'s
existing `useStoredRaw` — the same fix already used by ThemeToggle and
everything else on the site that reads localStorage. ⚠️ The first attempt
at this fix moved the read into a `useEffect` + `setState` instead, which
eslint immediately flagged as `react-hooks/set-state-in-effect` — the exact
rule the prior session's whole refactor existed to stop tripping. `useStoredRaw`
is the actual fix; an effect-plus-setState is the pattern it replaces.

**Investigated and rejected as false positives:**
- `changePassword`'s "that's the same password you already have" check
  compares the raw submitted current/new password strings before verifying
  the current one is correct. Sounds like a bypass; isn't — `verifyPassword`
  still runs afterwards and is the only thing that actually authorises a
  change, so a wrong "current password" that happens to equal the new one
  either way ends in "that isn't your current password," never a silent
  change. At worst a slightly confusing error ordering, not a security gap.
- Practice.tsx resetting `status` to "unanswered" on every keystroke after
  an answer was checked, letting the on-screen "X out of Y correct" figure
  rise or fall on retries. Explicitly intentional per that file's own
  comment ("Later attempts still work normally on screen. They just aren't
  measured.") — only the first attempt is ever sent to the database, so
  nothing persisted is affected. This is the opposite of the MockExam bug
  above specifically because MockExam's on-screen tally IS what gets
  persisted (via `recordTestCompletion`) and Practice's is not.

**Verification.** `tsc -p tsconfig.json --noEmit`, `eslint --max-warnings=0`
(three consecutive clean runs), `scripts/check-content.mjs` (87,603 checks,
content untouched), and `scripts/check-security.mjs` (57 checks, including
the registration-throttle simulation) all passed clean against the fixed
code. `next build` still cannot run from this environment (this sandbox's
`node_modules` mismatch, not a code issue) — worth Matthew confirming with
his own `npm run dev`/`npm run build`, as always.

## Science content (2026-08-10)

**Biology COMPLETE** — 20 topics, all three years, 305 flashcards.
**Chemistry COMPLETE** — 19 topics, all three years, 269 flashcards.
**Physics: NOT STARTED** — 19 topics listed, no content.

**The tier principle, applied throughout.** The two mistakes are not
symmetrical: failing to flag Higher-only content wastes a Foundation student a
little revision; wrongly flagging it tells them to SKIP something that will be
on their paper. So both files deliberately UNDER-flag. Biology carries 11 flags,
Chemistry 16, and Year 9 of both carries almost none — which is the honest
position, not a gap.

**A checker rule was completed, not weakened.** "Approximately what percentage
of the atmosphere is nitrogen?" has two correct answers, 78 and 80, and the
accept-list rule flagged it. `roughly` was already exempt and means the same
thing, so `approximately` and `about` were added. ⚠️ The test for adding a word
to that list: does it signal to the STUDENT that a range is acceptable? Verified
afterwards by reintroducing a genuinely wrong accept list (Mr of H₂O accepting
17) and confirming it still fails.

---

## Science — three subjects behind one card (2026-08-10)

**Iris**, the Science mascot: lab coat, goggles pushed up on her forehead, two
test tubes. Hair tied back, because loose hair in a lab is a safety failure and
that detail is what separates "dressed as a scientist" from "scientist".
⚠️ Goggles are on her FOREHEAD, not over her eyes — worn properly they hide the
eyes, and eyes carry nearly all of a character's expression.
⚠️ Pale glass on a white coat was invisible in the first render; the tubes only
read once they were OUTLINED. Transparency has to be implied by a highlight.

**The structure.** Biology, Chemistry and Physics are ORDINARY subjects with
ordinary slugs — progress tracking, the sitemap, pre-rendering and topic pages
all work on them unchanged. `group: "science"` only removes them from the
homepage; `app/subjects/science/page.tsx` is the chooser between them.

⚠️ A literal folder beats a `[subject]` dynamic segment in Next's routing, so a
subject with the slug "science" would become permanently unreachable. There is
now a check for that collision, and for the reverse — a group with no page.

**Colours were chosen by LOOKING at rendered swatches, not by reasoning.** It
changed two of four picks: Physics was going to be indigo and was
indistinguishable from Computer Science's blue, so it is SLATE; Chemistry was
going to be gold and was indistinguishable from Maths' rust, so it is MAGENTA.
Biology is a yellow-green because Geography already owns emerald. Nine subjects
now share one progress chart, where colour is the ONLY identifier on a ring.

**Foundation vs Higher is now supported beyond Maths.** `higherOnly` is allowed
on maths, biology, chemistry and physics — the four tiered subjects — and is
still an ERROR anywhere else, because English and History are not tiered and a
Higher badge there would be meaningless. Content still to be written.

**A mistake worth keeping:** the science slugs were first added to
`known-topics.ts` by regex over a fixed-size window of subjects.ts, which ran
past the end of Chemistry and handed it two of Physics's slugs. The
disappearance guard caught it on the first run. They are now generated from the
COMPILED data, where one subject's topics cannot leak into the next.

---

## ⏭️ NEXT SESSION — what Matthew asked for (2026-08-09, end of day)

0. **CONTENT for Biology, Chemistry and Physics** — the layout is built and all
   58 topics are listed, but none of them have content yet. Remember Foundation
   vs Higher: mark Higher-only material with `higherOnly` so Foundation students
   can skip it.
1. **More subjects beyond the sciences.** He wants to expand further.
   Each one needs: a mascot in the house style, a colour distinct from the six
   already used, year groups, and full content. **Colour is now the binding
   constraint** — blue, orange, violet, red, green and teal are taken, and the
   remaining well-separated hues are roughly: deep gold/amber, magenta/pink,
   slate/navy, brown and lime. Pick them all at once and check them together
   rather than one at a time, or the last few will be indistinguishable.
2. **Make the site more usable.** His words. Worth asking what specifically
   frustrated him before building anything.
3. **Improve the design.**

Still outstanding from earlier and NOT yet done:

- **Per-subject statistics pages** — asked for when progress tracking was first
  built; only the site-wide page exists.
- **Two SQL files to run in Supabase:** `THROTTLE_SETUP.sql` and
  `ACCOUNT_SETUP.sql`. The second matters most — without its scheduled job,
  "delete my account" never actually deletes anything and the privacy page is
  untrue.
- **Password reset** is still a placeholder page; needs an email service.
- **A teacher needs to read the content**, Geography and Business above all,
  since nobody involved studies either.

---


> **Renamed 2026-08-08:** the site was called *Revision Hub* until deployment day; Matthew settled on **Revision Lab** as the official name. All 19 mentions were changed, plus the session cookie name and the fallback site URL. The local folder and this repo's older commit messages still say "revision-site" — that's cosmetic and harmless. Older notes below may still refer to Revision Hub.

This file is our shared memory. Read it at the start of every session before doing anything else. Update it whenever we make a decision, finish something, or learn a gotcha — don't let this go stale.

## The team

- **Matthew** — 15, studying CS at school, knows some Python, new to web dev. Building this to *learn*, not just to ship. Wants things explained, not just done.
- **Jennifer (ChatGPT)** — teaches concepts, explains code, helps plan architecture, debugs, makes sure Matthew understands rather than copy-pastes.
- **Claude (me)** — larger coding tasks, component/design work, code review, alternative approaches.

Rule for both AIs: explain the *why*, not just the *what*. Matthew should be able to explain any code we write back to us.

## Stack

- Next.js **16.3.0** (App Router) — this is a very recent version. Its own docs warn that AI training data may be stale for it; check `node_modules/next/dist/docs/` before assuming an API works the way older tutorials say.
- React 19.2.8, TypeScript, ESLint, Tailwind CSS v4
- Dev server: `npm run dev` → http://localhost:3000

## Gotchas learned so far

- In this Next.js version, `params` in a page/layout is a `Promise` — you `await params` (or `use(params)` in a Client Component), not access it directly. Don't trust older tutorials on this.
- Route folders use square brackets for dynamic segments, e.g. `app/subjects/[subject]/page.tsx`.

## Progress log

- **2026-08-07**: Environment set up (Node, Git, Next.js app with TS/ESLint/Tailwind/App Router). Dev server runs. Edited `app/page.tsx` and confirmed hot reload works.
- **2026-08-08**: Claude joined the project, connected to the repo, added this notes file.
- **2026-08-08**: Matthew sketched the homepage layout (header w/ Login/Register, centred welcome box, three subject cards). Claude built it in `app/page.tsx`. Deliberately **no colour scheme yet** — greyscale only, styling comes later. Page title in `layout.tsx` changed to "Revision Lab". Typecheck passes.

## Design decisions

- Subject colours: Computer Science = **blue**, Maths = **orange**, English = **violet/purple** (Claude's pick; emerald green was runner-up, Matthew may still swap it).
- Cards are not flat fills. Each uses a 3-stop gradient, a white gloss fade at the top, two blurred light blobs, a hairline inner ring, and a shadow tinted with the card's own colour. Hover lifts the card and brightens the glow.
- Page background is no longer white: three faint radial washes (blue / orange / violet) sit behind everything, matching the card colours at ~10% strength. Fixed attachment so they stay put while content scrolls.
- Hero box and Login button use a "frosted glass" treatment (semi-transparent white + `backdrop-blur`) so the colour wash shows through instead of being covered.
- Body font switched from Arial to the Geist font already installed by create-next-app.
### The characters

All three are ORIGINAL designs, not copies of anyone else's mascots — the site is meant to be deployed publicly, and shipping someone else's character would be a real problem. These are ours.

- **Pixel** (Computer Science) — humanoid robot, CRT television for a head, gold specs.
- **Hoot** (Maths) — owl in big round glasses.
- **Quill** (English) — Elizabethan scholar, ruff collar, hand on beard, mid-thought. *Note: Shakespeare is late 16th / early 17th century, not 18th — the 1700s look (tricorn hat, frock coat, powdered wig) would read as "founding father" instead.*
- Glasses on all three is the deliberate thread that makes them a set.

**CURRENT VERSION: smooth vector art** (`app/components/Mascots.tsx`). Built from circles, rounded rectangles and curved paths — no pixel grid. Resolution-independent: sharp at any size, on any screen, forever. There is no resolution to run out of.

*Why we switched:* Matthew twice asked for "better resolution" while pointing at smooth illustrated mascots. The real gap wasn't pixel count — it was the medium. Pixel art at high resolution doesn't become smooth art, it just becomes a big picture of blocky art, because the blockiness IS the art form. Two grid upgrades (16x18 → 32x36) couldn't fix that; changing medium did.

House style keeping the three a family: chunky proportions, big heads, flat fills with one darker shade, thick rounded strokes, no sharp corners, everyone in glasses.

**The pixel version is preserved, not deleted** — `characters-pixel.ts` + `PixelSprite.tsx`. To switch back, import from those instead in `page.tsx`. Nothing was lost.

**How the pixel version was built (kept for reference):** `app/components/PixelSprite.tsx` renders a grid of letters into SVG squares, one square per pixel — the same idea as an old console sprite sheet. The sprites themselves live as text art in `app/components/characters.ts`. To edit a character, change a letter; each letter is one pixel and each row must stay exactly **32 characters, 36 rows**. `shapeRendering="crispEdges"` is the one line that keeps them chunky instead of blurry when scaled up.

**Resolution history:** started at 16x18, upgraded to **32x36** (4x the pixels) on 2026-08-08. That's roughly Super Nintendo territory and is about the ceiling before the art stops reading as pixel art and just looks like a small picture. At 32x36 there's room for scanlines on Pixel's screen, pupils in Hoot's eyes, and buttons on Quill's doublet.

*Terminology note for Matthew: "8-bit" and "16-bit" refer to a console's processor, not its sprite resolution — an NES sprite was 8x8 or 16x16. So "64-bit" isn't a resolution. The thing you were asking for is grid size.*

**Sprites are generated, not typed.** They were plotted with a Python script (`draw.py` / `gen.py`, kept in the scratch outputs folder, not the repo) that draws the left half with rectangle/disc/line helpers, mirrors it for perfect symmetry, then adds the deliberately asymmetric bits (Quill's raised hand). Hand-typing 36 rows of 32 characters is where mistakes live. If a character needs a real redesign rather than a tweak, regenerate rather than hand-edit. A verification step checks every row is 32 chars, there are 36 rows, and every letter used has a palette entry.

**Animation:** they pace from one bottom corner of their card to the other and turn round. Two nested elements — the outer one does `walk` (moves + flips via `scaleX(-1)`), the inner does `bob` (bounce). They must be separate because both animations want to control `transform`. The bob uses `steps(2, end)` for a deliberately snappy two-frame retro feel. Each character has a different duration so they don't march in sync. All motion is disabled under `prefers-reduced-motion`.
- **Tailwind gotcha (important):** Tailwind reads source files as plain text to decide what CSS to generate. Dynamically built class names like `` shadow-[${colour}] `` produce nothing. Any per-item classes must be written as complete literal strings (see the `subjects` array in `app/page.tsx`).

## Bug hunt — 2026-08-09 (after rate limiting, accounts and Business)

Two real user-facing bugs, both invisible to the compiler:

1. **The subject-card grids were `xl:grid-cols-4`.** Right for four subjects;
   with six it laid out 4 + 2 and left two empty cells on the second row — the
   exact ragged gap Matthew complained about on the Business page, sitting on
   the homepage, dashboard and progress page the whole time. Now
   `lg:grid-cols-3`: two even rows of three.
2. **`SITE_DESCRIPTION` still said "Computer Science, Maths and English".** That
   is the sentence Google prints under the link, so the site was actively
   telling searchers it did not cover History, Geography or Business. Now
   DERIVED from `SUBJECTS`, like the sitemap, so it cannot go stale again.

Checked and found **correct**, rather than assumed: the sitemap and
`generateStaticParams` both derive from `SUBJECTS`, so all 26 Business pages are
indexed and pre-rendered with no change; `WeeklyChart` takes its series as a
prop and never assumed three subjects.

**New permanent checks** (`scripts/check-security.mjs`, now 57):
- The limiter driven END TO END, not just its tier table — including that the
  limit follows an account through capitals and stray spaces, and that an email
  with no account is throttled identically so lockouts cannot reveal who has one.
- `redirect()` never inside a `try` block, where the catch would swallow it.
- No Tailwind class built by string interpolation. ⚠️ The first version of this
  check fired on the comment EXPLAINING the trap; it now strips comments rather
  than being relaxed, because weakening a check to silence it is how checks die.
- `SITE_DESCRIPTION` stays derived.

---

## Business — the sixth subject (added 2026-08-09)

**Sterling**, teal. **26 topics across Years 10 and 11, 419 flashcards** — the most
flashcard-heavy subject on the site, at Matthew's request, because Business
loses more marks to imprecise definitions than to anything else.

**No Year 9, on purpose.** Business is a GCSE option chosen at the end of Year 9
and begun in Year 10. Inventing a Year 9 would have meant padding with material
no student is set. Year 10 is broadly Edexcel's Theme 1 (starting a business);
Year 11 is Theme 2 (building a business).

**Teal because every other hue was taken** — blue, orange, violet, red, green.
Teal is the only remaining colour far enough from all five to be told apart at
the size of a progress ring.

**A real bug this exposed:** year colours were chosen by ARRAY POSITION
(`YEAR_STYLES[index]`), which works only while every subject starts at Year 9.
Business starts at Year 10, so its first year group sat at index 0 and would
have rendered in the Year 9 blue with "Year 10" written on it. Now looked up by
name via `yearStyle()`. Note the deliberate split: colour follows the year NAME,
artwork still follows POSITION, because "the first column gets the mascot" is a
fact about layout rather than about the year.

**Matthew's brief for the mascot:** a person in a suit with a briefcase, "cute
but obviously not Teletubby cute, simple features but not baby-like and not too
adulty". No glasses — that thread has now been cut on three of six characters.

**Revised after he saw it:** suit black (not teal — the tie stays teal, and is
now the only thing carrying the subject colour, which makes it work harder).
Feet turned OUT with a gap between them; the first version was two mirrored
ovals meeting at the centre line, so he stood pigeon-toed. Hair changed from a
rounded cap with a side parting to a textured crop with a swept fringe.
⚠️ The black is #1e1e26, not #000000 — a flat black swallows every shadow and
turns the figure into a silhouette.

**`scripts/preview-mascot.py` was written to do this properly.** It renders a
mascot from Mascots.tsx to a PNG so it can actually be LOOKED at. The first
render found a hand hovering beside a briefcase holding nothing, and lapels with
so little contrast the suit read as a dressing gown — neither visible in the
code. ⚠️ It composites layers itself because ImageMagick IGNORES the `opacity`
attribute, which made every 10% shadow render solid black and sent me chasing
problems that did not exist.

**Arithmetic was verified independently** — all 38 calculations recomputed in a
throwaway script rather than trusted. That was a one-off check, not a regression
test: editing a number in the content later would not be caught by anything.

---

## Accounts: privacy, password change, deletion (built 2026-08-09)

`/privacy`, `/account`, `app/lib/account-actions.ts`, `ACCOUNT_SETUP.sql`.
Checked by `scripts/check-security.mjs`.

**Matthew's decisions:** contact address is his personal Gmail (will get
scraped; swapping it is a one-line change in `site.ts`). Deletion has a **30 day
grace period** rather than being instant.

**The rule every account action follows:** identity comes from the signed
session cookie, NEVER from the form. `changePassword(email, ...)` with the email
in a hidden field would work perfectly in testing and let anyone change anyone's
password, because the form belongs to the visitor. There's a check that fails if
an account action ever reads an email out of `formData`.

**A soft delete is only a delete if something finishes the job.** The pg_cron
job in `ACCOUNT_SETUP.sql` is not housekeeping — without it the row sits there
forever and the privacy page is untrue. Activity rows are deleted BEFORE the
user row, or they're orphaned with nothing left to identify them by.

**The drift bug that check-security.mjs guards:** the 30 days is written in five
places (the constant, three pages, and the SQL). Change one and the others
silently keep promising something different. Verified by changing the constant
to 14 and watching five checks fail.

**Known limitation, stated on the page rather than hidden:** changing your
password does not sign you out on other devices. Sessions are signed cookies,
not rows, so there's no list to revoke. Fixing it needs a version number on the
user, checked every request.

---

## Login rate limiting (built 2026-08-09)

Stops password guessing. `app/lib/throttle.ts`, table created by
`THROTTLE_SETUP.sql`, tested by `scripts/check-throttle.mjs` (in `npm run check`).

**Measured, not estimated:** an attacker gets **113 guesses a day** against one
account, down from ~1.7 million. The 10,000 commonest passwords go from 8
minutes to 88 days. The test simulates the attack against the real code and
fails if anyone retunes the tiers and makes it worse.

**Two limits, because they catch different attacks.** Per-account catches one
account / many passwords. Per-IP catches *password spraying* — one likely
password tried against thousands of accounts, where each account sees only a
single failure and a per-account limit never fires.

**Three decisions worth not undoing:**

1. **Account lockouts cap at 15 minutes.** Matthew suggested a day. A long
   account lockout is a weapon: anyone who knows your email can lock you out of
   your own site with fifteen deliberately wrong guesses, every morning,
   forever. IP lockouts go to 2 hours because those punish the machine doing the
   guessing, not the account being guessed at. The question to ask of any
   lockout is *who does this hurt if I'm wrong?*
2. **The window slides from the LAST failure, not the first.** The first version
   measured from the start of the run, which quietly handed the attacker a fresh
   allowance every hour — 437 guesses a day instead of 113. The simulation
   caught it; reading the code would not have.
3. **Failures are recorded for unknown emails too.** If only real accounts were
   counted, being throttled would prove an account exists, undoing the careful
   work that makes a wrong password and an unknown email indistinguishable.

**Fails open.** If the database is unreachable the attempt is allowed and the
error logged. A blip should not lock every user out of the site. The cost is
that someone who can knock Supabase over also removes the limit — an acceptable
trade here, but a real one.

**One dependency on the host:** the client IP comes from `x-real-ip` /
`x-forwarded-for`, which are normally forgeable. They're trustworthy *because
Vercel overwrites them at its edge*. Move off Vercel to a host that passes
through what the visitor sent and the IP limit silently becomes decorative.

---

## Accounts / authentication (built 2026-08-08)

Email + password login and registration, working, with **zero new packages** — all built on Node's own `crypto` module so every line is readable.

**Files**

- `app/lib/users.ts` — account storage + password hashing
- `app/lib/session.ts` — signed cookie sessions
- `app/lib/actions.ts` — Server Actions: `register`, `login`, `logout`, `getCurrentUser`
- `app/login/`, `app/register/`, `app/forgot-password/` — the pages
- `app/components/AuthShell.tsx`, `FormBits.tsx`, `Logo.tsx` — shared UI

**Decisions Matthew made:** accounts stored in a JSON file for now (not a database); login is optional, anyone can browse without an account.

**The security ideas worth being able to explain:**

- Passwords are never stored — only a **salted scrypt hash**. Salt = a random value per password so identical passwords don't produce identical hashes. scrypt is deliberately *slow* to make brute-forcing painful.
- `timingSafeEqual` instead of `===` for comparing secrets, to avoid **timing attacks** (a normal comparison leaks information through how long it takes to fail).
- Sessions are **signed** with an HMAC, so a user can't edit their cookie to become someone else. Signed, not encrypted — the contents are readable, they just can't be forged.
- Login failure says "Email or password is incorrect" whether or not the email exists, so nobody can probe for which addresses have accounts.
- Cookies are `httpOnly` (page scripts can't read them), `sameSite: lax` (blocks cross-site request forgery), and `secure` in production.
- `/data` is gitignored — it holds real email addresses and the session signing key. Never commit it.

**Known limits / next steps**

- JSON file storage will NOT survive deployment (hosts give each request a fresh read-only filesystem, and simultaneous writes overwrite each other). Swap `users.ts` for a database before going public — the rest of the code shouldn't need to change, which is exactly why storage is isolated in one file.
- No password reset (needs an email service). `/forgot-password` is an honest placeholder rather than a dead button.
- No rate limiting on login attempts yet.
- Session secret should come from a `SESSION_SECRET` environment variable in production; locally it auto-generates into `/data`.

**Verification done:** 16 automated checks passed covering hashing, salting, case-insensitive email, duplicate rejection, plaintext never touching disk, cookie forgery rejection, and expiry. Note: `next build` could not be run in Claude's sandbox (no network access to fetch a Linux build binary) — Matthew should run `npm run dev` locally to confirm the pages render.

## Subject & topic pages (built 2026-08-08)

From Jennifer's Computer Science mockup, generalised to all three subjects.

- `app/lib/subjects.ts` — **the single source of truth.** Three subjects, each with Year 9/10/11 topic lists, colours, and mascot. Add a topic here and its page, URL and links all appear automatically. Nothing else needs editing.
- `app/subjects/[subject]/page.tsx` — one file serving all three subject pages. Square brackets = a variable part of the URL.
- `app/subjects/[subject]/[topic]/page.tsx` — one file serving all 53 topic pages, each with an honest "content coming soon" note, breadcrumbs and links to sibling topics.
- `app/dashboard/page.tsx` — login required (checked on the server, so a logged-out visitor never receives the page). Shows account details and subjects; progress is shown as an honest empty state rather than invented numbers.
- `app/components/SiteHeader.tsx` — shared header on every page. Works out who's logged in itself.
- `app/components/Icon.tsx` — 25 topic icons, all on the same 24x24 grid with the same stroke width, drawn in `currentColor` so they take the colour of whatever they sit next to.
- `app/components/YearArt.tsx` — the book and exam-paper artwork. Deliberately generic: the mockup's monitor and laptop look great on Computer Science and odd on English. Year 9 gets the subject's mascot, Year 10 a book, Year 11 an exam paper — learn, study, sit the exam.

**Year colours are fixed** (Year 9 blue, Year 10 orange, Year 11 violet) on every subject page, as in the mockup — so the colours mean "which year", not "which subject".

**⚠️ Topic lists are a best guess.** GCSE content is split differently by exam board (AQA, Edexcel, OCR, WJEC) and schools teach topics in different years. English set texts vary most of all. These lists are a sensible common denominator — Matthew should check them against his own school's scheme of work. A note saying so appears at the bottom of every subject page. One day the site may need to ask which exam board a student is on.

**Verification:** 171 automated checks — every slug URL-safe, no duplicate URLs, every generated route resolves back through the same lookup the pages use, unknown subjects/topics correctly return nothing (the 404 path), and every icon referenced actually exists. 41 routes generated. TypeScript and ESLint both clean.

## Revision content (started 2026-08-08)

**ALL 53 TOPICS ARE COMPLETE IN THE FULL FORMAT.** Every topic has six sections: summary, key facts, worked examples, common mistakes, practice questions and flashcards, plus exam technique.

| | Worked examples | Auto-marked Qs | Self-marked Qs | Mistakes | Flashcards |
|---|---|---|---|---|---|
| Computer Science (18) | 75 | 288 | 36 | 108 | 277 |
| Maths (19) | 76 | 305 | 37 | 114 | 234 |
| English (16) | 64 | 256 | 32 | 96 | 191 |
| **Total** | **215** | **849** | **105** | **318** | **702** |

~108,000 words of content. 6,769 automated checks pass.

**15 topics added 2026-08-09** to fill genuine gaps against the specifications, after an audit against AQA / OCR / Edexcel content:

- **Computer Science (+5):** Memory & storage, System software, Protocols & layers, Defensive design & testing, Languages & IDEs. (OCR J277 sections 1.2, 1.5, 1.4, 2.3 and 2.5 had no home before this.)
- **Maths (+6):** Indices & standard form, Perimeter/area/volume, Straight-line graphs, Similarity & congruence, Constructions/loci/bearings, Compound measures & rates. Mensuration and y = mx + c were the two biggest holes — both are heavily examined and neither existed.
- **English (+4):** Grammar/punctuation/spelling, Comparing texts, Spoken language, Context & themes.

12 new icons drawn for them, in the same 24×24 stroke style.

**Higher tier labelling** — `higherOnly` can be set on a key-fact block, a worked example or a practice question. It renders an amber badge, and any topic containing one shows an explanatory notice at the top. 26 items flagged, all in Maths (circle theorems, sine/cosine rules, quadratic formula, quadratic sequences, histograms, vector proofs, inverse proportion). Only Maths is tiered — a check enforces that no other subject uses the flag.

## Verification: `npm run check`

One command runs everything: `tsc --noEmit`, then `eslint --max-warnings=0`, then `scripts/check-content.mjs`. **Run it before every push.** Currently ~14,900 checks.

The content checker is worth reading (`scripts/check-content.mjs`) — it exists because TypeScript can only check the SHAPE of the content. It cannot notice that a topic has too few flashcards, that two practice questions are identical (React uses the question as a key, so one would vanish), or that an accept list marks a wrong answer right. Node cannot run TypeScript directly, so the script compiles the data files to a temporary folder first, inspects them, then deletes the copy.

It also holds **regression tests for the marking rule**, each one a bug that actually happened.

## History added as a fourth subject (2026-08-09) — structure only

15 topics across Years 9–11, **no content written yet on purpose**. Every page works and shows the honest "content coming soon" panel. Site is now **68 topics**, 53 of them written.

**Gaunt**, the knight, is the mascot — original artwork in the house style, like the other three. The reference picture Matthew and Jennifer found was a starting point for the idea, not something to trace. His visor is UP because the family thread is glasses, and a closed helmet is a grille with no face behind it.

Colour: a deep warm red (`#dc2626` family, accent `#b91c1c`). Deliberately not in the same family as Maths's orange — two adjacent warm cards blur together on the homepage, and colour is how you tell the cards apart before reading a word.

**⚠️ History varies far more than any other subject here.** The others share a broad syllabus; History is built from OPTIONS each school picks. Two students both "doing GCSE History" can have almost no overlap. This list is the most widely taught options across AQA/Edexcel/OCR plus the usual Year 9 topics. Swap anything his school doesn't do — one line each.

**The ladder needed no work at all.** `LadderCompanion` takes `subject.mascot` and looks it up in `MASCOTS`, so adding `knight: Knight` to that one object put him on the ladder on every History topic page automatically. Matthew expected this to be a separate job; it was the payoff for the data-driven design.

**Two things this exposed, both now fixed:**

- **Subject colours were borrowed from `YEAR_STYLES`**, which has exactly three entries — so the fourth subject silently came out blue on the progress page. Subjects now carry their own `accent`. Colours that mean "which subject" belong to the subject.
- **Three grids were hardcoded to `grid-cols-3`.** Now `sm:grid-cols-2 xl:grid-cols-4`.
- The mascot union was also written out twice (in `Subject` and in `SubjectProgress`); the second now says `Subject["mascot"]`.

## Protecting progress across updates (2026-08-09)

Matthew reported that progress looked like it had partially disappeared. **Investigated: nothing was lost from the database.** Two separate things made it look that way.

**1. The ring percentage fell when topics were added.** It was topics covered ÷ topics in the subject, so growing the subject grew the denominator. Identical work displayed as 4/13 = 31% one week and 4/18 = 22% the next. Checked against git: the site went 38 → 53 → 68 → 72 topics, so this happened to every subject. **Fixed** — the ring now shows the COUNT (`4/18`), which can only go up, while still filling by percentage so subjects stay comparable. The percentage moved to a caption, with an explanation on the page.

**2. "This week" is a rolling seven days**, so a session from eight days ago drops out by design. Total questions and flashcards never fall.

**The real danger, now guarded against: `app/lib/known-topics.ts`.** Progress rows point at topics by SLUG and nothing else, so renaming or deleting one silently orphans every record attached to it — the rows survive, nothing ever counts them again, and to a student that is indistinguishable from deletion. That file lists every key that has ever existed, and `npm run check` fails if one disappears or if a new one is unregistered. **Verified by deliberately deleting a topic: the check failed with the right message.** Checked the whole git history too — no slug has ever been renamed or removed.

If a topic genuinely has to go: move its key to `RETIRED_TOPIC_KEYS`, and migrate the activity rows in Supabase first. Never just delete the line.

## History bug check (2026-08-09)

- All 320 auto-marked History questions replayed through the shipped `normalise()`: none fail to match themselves, none accept blanks or junk.
- No implausible years in any accept list; no answer text contradicting the year its question accepts.
- Respectful-language check across all 19 topics: "slaves" is never used as a noun for people (the one match was the exam tip telling students not to use it).
- The Year 9 "rise of the Nazis" and Year 10 "Germany 1890–1945" topics share **zero** identical questions and one flashcard term — they complement rather than duplicate, as intended.
- All 19 have the full six-section format.

## ⚠️ THE BIGGEST OUTSTANDING RISK — content accuracy (2026-08-09)

**No subject teacher has checked any of this site.** There are ~191,000 words across five subjects, all written with AI assistance. Matthew studies Computer Science, Maths, English AND History, so he can sanity-check four of the five subjects. He does **not** take Geography — so nobody involved can catch an error in those 17 topics, and the other 72 have had a student's eye on them but not a teacher's.

**Correction, 2026-08-09:** I previously recorded that he did not study History. He does. Getting a fact about the person you work with wrong, in the file you read at the start of every session, is exactly the kind of error that compounds — hence the correction rather than a silent edit.

That is not a reason to take it down — the content is carefully written, cites real figures, and names disagreements where they exist. It IS a reason to say so where readers see it.

**Done about it:**

- `app/components/ContentNotice.tsx` now appears at the foot of every topic page with content. It says the material was AI-written and not teacher-checked, that boards differ, that some figures date, and that a teacher should be the final word. Deliberately at the FOOT — someone here to revise reaches the revision first; someone deciding whether to trust it will scroll. Deliberately calm in tone: a frightening warning would put people off material that is genuinely useful, and no warning would be dishonest.
- **A stale figure was found and fixed.** Climate change said CO₂ was "over 420 ppm". Checked against NOAA and Scripps: the Mauna Loa record passed **432 ppm in May 2026**, with the 2026 annual average forecast around 429. Corrected to "over 430", with an explicit warning that it rises ~2 ppm a year and should be looked up rather than quoted from here.

**Still outstanding, and it matters more than any feature:**

- **Get a teacher to read some of it**, Geography above all, since nobody here studies it. Matthew plans to do this when school restarts. One teacher spending an hour is worth more than any amount of further writing.
- **Time-sensitive figures have no maintenance mechanism.** Populations, CO₂, development statistics and casualty estimates all drift. There is currently nothing that flags them for review.
- The privacy policy and delete-account page are still missing, and still gate sharing the site widely.

## Geography complete — a fifth subject (2026-08-09)

**Every topic on the site is written: 89 of 89, ~190,000 words, 25,175 checks passing.**

| Subject | Topics | Worked ex. | Auto-marked | Self-marked | Mistakes | Flashcards |
|---|---|---|---|---|---|---|
| Computer Science | 18 | 75 | 288 | 36 | 108 | 277 |
| Maths | 19 | 76 | 305 | 37 | 114 | 234 |
| English | 16 | 64 | 256 | 32 | 96 | 191 |
| History | 19 | 77 | 320 | 39 | 114 | 269 |
| Geography | 17 | 68 | 272 | 34 | 102 | 245 |
| **Total** | **89** | **360** | **1441** | **178** | **534** | **1216** |

**Atlas** is the mascot — the planet IS the body, not a head on a torso. That breaks the house rule the other four follow (head at ~40% of height) and Matthew was right to insist: a globe on a body looked like someone in a costume. No glasses either, so the family link is carried by proportion, shading, the eye treatment and one deliberate asymmetry (one arm raised). Two fixes worth remembering: feet drawn as ellipses read as balls, because an ellipse has no front or back — they are now paths with a heel and toe; and arms are stroked lines with round caps rather than closed blobs, so thickness stays even and the cap does the work of a wrist.

**Year balance was corrected on Matthew's instruction.** Year 9 originally had ten topics, more than any other year on the site. Now 6 / 6 / 5. Three topics that duplicated GCSE ones were RETIRED rather than deleted, and climate change moved from Year 9 to Year 11 — moving between years needs no migration because the slug does not change.

**The slug guard did its job.** Deleting those three would have failed the build; they had to go into `RETIRED_TOPIC_KEYS` with a note confirming no progress rows pointed at them.

**The numeric accept-list rule caught something in almost every batch** — 2007/2008 for urbanisation passing 50%, ±25% for a percentage decrease, 3/4 figures per case study. Each was reworded rather than the rule relaxed. Thin practice answers were caught repeatedly too. Those two checks have now paid for themselves many times over.

## History complete — all 19 topics (2026-08-09)

**Every topic on the site is now written: 72 of 72, ~152,000 words, 20,066 checks passing.**

| Subject | Topics | Worked ex. | Auto-marked | Self-marked | Mistakes | Flashcards |
|---|---|---|---|---|---|---|
| Computer Science | 18 | 75 | 288 | 36 | 108 | 277 |
| Maths | 19 | 76 | 305 | 37 | 114 | 234 |
| English | 16 | 64 | 256 | 32 | 96 | 191 |
| History | 19 | 77 | 320 | 39 | 114 | 269 |
| **Total** | **72** | **292** | **1169** | **144** | **432** | **971** |

**Year placement was corrected on Matthew's instruction.** The British Empire moved from Year 10 to Year 9 where it is actually taught. Four widely taught topics were missing entirely and were added: the Industrial Revolution and the transatlantic slave trade (both KS3), crime and punishment (the commonest alternative to Medicine as a thematic study), and migration to Britain (a GCSE unit in its own right).

**Medicine through time got 33 practice questions** rather than the usual 18, at Matthew's request — it covers a thousand years and genuinely needs it. Five key-fact blocks and five worked examples too.

**How the difficult material is handled:** the slave trade, the Holocaust and the world wars are written plainly and without dramatic language. That is both respectful and what earns marks — examiners reward precision, not adjectives. "Enslaved people" throughout, never "slaves". Contested figures are flagged as contested rather than stated with false confidence.

**Where historians disagree, the disagreement is named.** "Lions led by donkeys" is presented as a 1960s interpretation to be weighed, not a fact. The Empire topic sets out both cases and says why the argument is live. That is what interpretation questions actually test.

**The checker caught one real error** during this work: an accept list on a revision question allowed both "2" and "3" minutes. Reworded to "Roughly how many minutes...", which is both honest and exempt from the rule — a question with a genuinely approximate answer should say so.

## Bug hunt on the tracking (2026-08-09, same day it was built)

Four real bugs, all found by reasoning then **reproduced before being fixed**.

1. **Practice recorded an answer on EVERY press of Check.** Press it twice because nothing seemed to happen, or hold Enter — key repeat fires ~10×/second — and one answered question became twenty events. Reproduced: 20 presses → 20 recorded events, so the page would have said "Questions answered: 20" and computed accuracy from twenty copies of one answer. Now only the **first attempt per question per visit** is recorded, which is the better statistic anyway: first-attempt accuracy is what "do I know this?" means, and counting retries would let anyone reach 100% by guessing until the tick appeared.

2. **Flashcard de-duplication keyed on the SLOT, not the card.** Shuffle rearranges `order`, so slot 3 afterwards holds a different card. Reproduced both failures at once: a brand-new card landing in a used slot was *not* counted, and an already-reviewed card landing in a fresh slot was counted *twice*. Now keyed on `order[safePosition]` — the card's own index. Identity belongs to the thing, not to where it currently sits.

3. **Late-night revision landed on the wrong day.** Times are stored in UTC (correct), but "what day was it" is a question about where the *person* is, and Vercel runs in UTC while the UK is an hour ahead all summer. Verified: 00:30 Monday UK → UTC calendar day Sunday. An hour a day, at exactly the time a teenager is most likely to be revising. Day keys now come from `toLocaleDateString("en-CA", { timeZone: "Europe/London" })`. Proven correct with the server pretending to be in UTC, New York and Tokyo. Stepping back through the week uses **noon**, not midnight, so the two clock-change days can't duplicate or skip a date.

4. **Every page did two identical database lookups.** The page asked who was logged in; `SiteHeader` inside it asked again. Both reasonable, together wasteful. Fixed with `getViewer` in `app/lib/viewer.ts` — React's `cache()`, which remembers the answer for one request and discards it when the request ends, so one person's login can never leak into another's page. Rule: in Server Components, don't pass data down to avoid re-fetching — fetch where needed and deduplicate.

**Also:** the study timer no longer runs for logged-out visitors. The Server Action already refused to record for them, so it was safe but wasteful — every anonymous reader fired a request every 30 seconds for it to be thrown away. And the progress page now says plainly when no database is configured (running locally), rather than showing zeros that look like a fault.

## Progress tracking (built 2026-08-09, from Jennifer's mockup)

**Setup: run `PROGRESS_SETUP.sql` in Supabase → SQL Editor.** One table, `activity`. Safe to re-run.

**Design decisions Matthew made:**

- The ring on each subject card = **topics covered**, not accuracy. It only goes up, so a bad session can't undo visible progress. Accuracy drives the Learning / Confident pill instead.
- **Both time and question counts are tracked**, and the weekly chart toggles between them.
- `Confident` deliberately needs *both* ≥3 topics covered and ≥80% accuracy.

**One event log, not five tables.** `activity` stores one row per thing that happened (`practice` / `flashcard` / `time`) and every figure is derived from it. A new statistic later needs no migration, because the raw history is already there. The cost is adding up on every read — right at this size, wrong at a million users, at which point the aggregation moves into a SQL view. `MAX_EVENTS_READ = 5000` in `progress.ts` marks where that line is.

**Honest measurement was the hard part, not the charts:**

- *Study time* only counts while the tab is visible AND something has happened in the last 5 minutes. A tab left open over lunch adds nothing. It heartbeats every 30s rather than reporting at the end, because "the end" never reliably runs — closing a tab guarantees nothing.
- *Accuracy* counts every checked answer, right or wrong. Only counting correct ones would quietly reward guessing.
- *Flashcards* count once per card per visit, so flipping back and forth measures nothing.
- Server Actions **never trust their arguments**: the user id comes from the session cookie, topics are checked against real content, and seconds are clamped to 120. A Server Action is reachable by anything that can make an HTTP request, not only by our buttons.

**Empty states are real.** The mockup shows 447 questions because a design needs numbers in it; a real dashboard starts at zero. Encouragement is tied to the actual figure — no "Great work!" under 41%.

**Charts are hand-drawn, no library.** `ProgressRing` uses `strokeDasharray` on a full circle: dash = circumference × percent, gap = the rest. `WeeklyChart` is scaled divs, with `Math.max(1, …)` as the divisor so an empty week doesn't divide by zero and render NaN.

**A React rule the linter caught:** the flashcard "already reviewed" set started as a `useRef`, written during render. That is forbidden — during render a component must be a pure function of props and state, and React may render more than once or throw a render away. Moved to state, which costs nothing because flipping already re-renders.

**Tested:** 26 checks against known events — coverage ignoring deleted topics, accuracy, "this week" excluding a 30-day-old session, empty days appearing in the chart as zero rather than vanishing, and the whole empty-history first-day case.

**Still to build:** the per-subject statistics pages (Matthew asked for these; the main page came first).

## ✅ LOGIN IS LIVE (2026-08-09)

Matthew registered and logged back in on the deployed site. Accounts are stored in Supabase. Project `Revision-Lab`, ID `jtthyslcvkldrozftbkg`, region eu-west-2 (London), free tier.

**The one thing that went wrong, worth remembering:** creating the table was not enough. Registration failed with `PGRST205 "Could not find the table 'public.users' in the schema cache"`. **Since April 2026, new tables in the `public` schema are no longer automatically exposed to Supabase's API** — they need an explicit `grant`. Every tutorial written before then omits it. Fixed with `grant usage on schema public to service_role;` plus `grant all privileges on table public.users to service_role;` and `notify pgrst, 'reload schema';`. The corrected block is in `DEPLOYING.md` step 5b and is safe to re-run.

**How it was diagnosed, because the method generalises:** the first symptom was "Something went wrong. Please try again." and nothing else — the real error was caught and discarded. Adding `console.error` in the catch block, plus a `describeFailure()` helper reporting status, URL, key KIND and Supabase's own message, turned it into a one-line answer. Logging privately while apologising publicly is the pattern; the helper is tested to never print the key itself.

### Still outstanding now that real accounts exist

- **Privacy policy and account deletion.** Legally required in the UK once other people's data is stored. Nothing should be shared widely until these exist.
- **No rate limiting on login.** Nothing stops unlimited password guesses.
- **Password reset is a placeholder page.** It needs an email service.
- **Progress tracking** — the actual reason accounts exist. The dashboard has an empty state waiting for it.

## Accounts on the live site — Supabase (2026-08-09)

**Matthew's call: Supabase, no new packages.** Supabase exposes every table as an HTTP API, so `fetch` is the entire client — the same reasoning as building the password hashing on Node's own `crypto`.

`app/lib/users.ts` now has **two backends behind one set of functions**, chosen automatically by whether `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set:

- **Laptop** → the JSON file in `/data`, unchanged, so you can still open it and see what got saved.
- **Live site** → a Supabase table over REST.

Nothing else in the app changed. The login page, register page, session code and dashboard are untouched — which is the payoff for isolating storage in one file on day one.

**The `unique` constraint on `email` is the important line of SQL.** The old file store checked "does this email exist?" and then inserted, and two people registering at the same instant could both pass the check. The database refuses the second insert whatever the timing and returns error 23505, which the code turns back into `EMAIL_TAKEN`. Only the database can make that promise.

**Setup is `DEPLOYING.md` Step 5** — the SQL, which two settings to copy, and how to test it. Three environment variables: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SESSION_SECRET`. None start with `NEXT_PUBLIC_`, deliberately: that prefix ships a value to the browser, and the service role key can read and write every row.

**Tested against a fake Supabase server** (a small Node server mimicking PostgREST, including the unique constraint): 16 checks pass — lowercasing, hashing, case-insensitive lookup, snake_case↔camelCase translation, duplicate rejection, and the login timing staying level. The local file path was re-run through the same suite: 7 more pass. Scripts were throwaway; recreate from this description if needed.

**Login is now robust to the database being unreachable** — a network blip returns "We couldn't reach the accounts service" instead of a 500. `redirect()` stays outside the try/catch, because it works by throwing a signal Next has to catch.

## Second, deeper bug hunt (2026-08-09, auth and infrastructure)

1. **User enumeration by timing — measured, not guessed.** `login()` returned instantly when no account matched the email, but ran scrypt (~30ms) when one did. The error wording was identical either way, which was supposed to stop the page revealing who has an account; the clock revealed it instead. Measured on this machine: **29.4ms for an existing email vs 0.4ms for an unregistered one — a 72x difference**, easily readable over the network. Anyone could feed in a list of addresses and learn which ones are registered without guessing a single password. Fixed with `spendPasswordCheckTime()` in `users.ts`, which hashes against a decoy so both paths cost the same. **Re-measured after the fix: 27.7ms vs 27.2ms, a ratio of 1.02.**

2. **A 500 error waiting for the day we add a database.** `getSecret()` falls back to generating a signing key and writing it to `/data`. Deployed filesystems are read-only, and that write throws `EACCES` (tested directly). `login()` does not wrap `createSession()` in a try/catch, so a visitor typing the **correct** password would have got an error page. It cannot happen today because accounts switch off in production without a `DATABASE_URL` — it would have happened the moment one was added and `SESSION_SECRET` was forgotten, which is the very next job. `ACCOUNTS_ENABLED` now requires both variables, and `getSecret()` throws a legible message in production instead.

3. **JSON-LD could have been broken out of.** `StructuredData` inserted `JSON.stringify(data)` raw into a `<script>` tag. A browser looks for the literal `</script>` before any JSON is parsed, so content containing that text would end the tag early. **Checked: no topic contains `</script>`, `<script` or `<!--` today, so this was not a live hole** — but this is a Computer Science revision site and a topic about HTML is an obvious thing to add. `<` is now escaped as `<`, which browsers and search engines read identically.

4. **No upper length limits on the registration form.** Only minimums were checked, so a megabyte-long name would have been written straight to storage. The obvious worry turned out to be wrong and worth recording: **hashing a huge password is not slow — measured, scrypt takes ~33ms for both a 12-character and a 1,000,000-character password**, because the input is condensed before the expensive part. The real issue was unbounded storage. Limits added: name 100, email 254 (the internet standard maximum), password 200.

**Checked and found clean:** `data/` has never been committed and nothing sensitive is tracked by git; every shape in all three mascots sits inside its canvas; all 849 auto-marked questions were replayed through the *shipped* `normalise()` — none fail to match themselves, none accept a blank answer, none accept junk.

**Known and deliberately NOT changed — decide together:**

- **No rate limiting on login.** Nothing stops thousands of password guesses. Fixing it properly needs shared storage, so it belongs with the database work rather than before it.
- **Accounts will make all 53 topic pages dynamic.** `SiteHeader` calls `getCurrentUser()`, which reads `cookies()`, and Next 16's own docs say: *"Using it in a layout or page will opt a route into dynamic rendering."* Today `ACCOUNTS_ENABLED` is false in production so `cookies()` is never reached and the pages stay static. Once accounts are on, every topic page renders per request instead of being served as a prebuilt file. **This was not measured — `next build` cannot run in Claude's sandbox (no network for the SWC binary), so it rests on the documentation.** The fix has a real cost (the account buttons would have to leave topic pages, or the header would need splitting), so it is Matthew's call, not an automatic change.

## Bugs found and fixed (first bug hunt, 2026-08-09)

1. **Degree signs, percent signs and currency broke marking.** Asked "the bearing of A from B?", a student typing `230°` was marked WRONG, because the accepted answer was `230`. Same for `20%` and `£50`. Fixed centrally in `normalise()` — a trailing `°`/`%` and a leading `£$€` are stripped, because they decorate a number without changing it. Doing it in the marking rule rather than by adding variants to hundreds of accept lists means it cannot be forgotten next time. It deliberately cannot turn a percentage into a decimal: "write 45% as a decimal" wants 0.45, and `45%` still reduces to `45`, which still does not match.

2. **A compound interest question accepted the SIMPLE interest answer.** `£1000 at 3% for 2 years` accepted `1060` alongside `1060.90` — on a question whose entire point is that compound is not simple. Removed, and a permanent check now flags any accept list holding two genuinely different numbers. Rounded variants (`786.432` and `786.4`) are correctly allowed; the test is whether one value is the other properly rounded to its own number of decimal places, which is exactly what separates the legitimate pair from `1060` vs `1060.90` (which rounds to 1061).

3. **The jump menu could scroll the page on load.** `pill.scrollIntoView({ block: "nearest" })` scrolls whatever ancestors it needs to, *including the window* — and on first render the menu is still below the fold, so the browser scrolled the page down to reach it. Replaced with a direct write to the strip's own `scrollLeft`, which cannot move anything else.

4. **The ladder companion was thrashing layout.** Its scroll handler called `rails.offsetHeight`, which forces the browser to recompute layout on the spot — a hundred-plus times a second while scrolling. Moved into the animation frame, which is the rule the rest of that component already followed.

**Checked and found fine:** Next.js 16 disables smooth scrolling during route transitions itself (`disableSmoothScrollDuringRouteTransition` in `layout-router.js`), so `scroll-behavior: smooth` does not make navigation crawl. All 53 routes resolve, junk URLs return nothing rather than throwing, no React key collisions, no orphan content keys, no Higher-tier flags outside Maths.

**Two earlier bugs, from 2026-08-08:**

1. **Marking bug.** `normalise()` in `Practice.tsx` stripped every hyphen so "run-length" matched "run length" — but it also stripped MINUS SIGNS, so a student answering `3` to a question whose answer was `-3` was marked correct. Now hyphens are only removed between two letters. Regression tests added.
2. **State-persistence bugs.** React reuses a component in the same tree position, so navigating between topic pages did NOT recreate `Flashcards` or `Practice`. Flashcards CRASHED (card 21 of a 23-card topic → 10-card topic → undefined → white screen), and Practice showed old answers against new questions. Both fixed with React's "adjust state when props change" pattern.



Earlier snapshot, kept for the record (before the six-section rewrite and before the 15 new topics):

| Subject | Topics | Words | Facts | Flashcards | Exam tips |
|---|---|---|---|---|---|
| Computer Science | 13 | 13,763 | 364 | 201 | 95 |
| Maths | 13 | 11,398 | 355 | 158 | 90 |
| English | 12 | 9,513 | 327 | 138 | 84 |
| **Total** | **38** | **34,674** (~77 pages) | **1,046** | **497** | **269** |

Content lives in `app/lib/content/`: `index.ts` is the registry and the type; one file per subject alongside it. To add a fourth subject, write its file and spread it into the registry — that's the only code change.

**Subject-specific caveats, all noted at the top of each content file:**

- **Maths** — Foundation and Higher tiers differ. Cosine rule, completing the square, histograms and vector proofs are Higher-only on most boards. Formula sheets have changed in recent years; check which formulae your board provides versus expects memorised.
- **English** — set texts vary more than in any other subject. The content teaches SKILLS and terminology that transfer to any text, naming common set texts (Macbeth, An Inspector Calls, A Christmas Carol, Jekyll and Hyde) only as examples. Matthew must check which texts his school actually studies. Assessment Objective numbering also varies slightly by board.
- **Computer Science** — boards differ on register names, whether 1 KB is 1000 or 1024 bytes, and which sorting algorithms are examinable. Every topic has the same four parts on purpose — summary, key facts, flashcards, exam technique — so the page is written once and works for all 53. Adding a topic is writing content, never writing code. Key format: `"subject-slug/topic-slug"`. Split into one file per subject once this grows past a handful.

`app/components/Flashcards.tsx` — flip on click, previous/next, Fisher–Yates shuffle. It's a `<button>` rather than a clickable `<div>`, so keyboard and screen-reader support come free.

**On the "10 pages per topic" target:** each topic is ~1,000-1,700 words, roughly 2-4 pages of *dense* material. Deliberately. Students don't read 10 pages of prose the week before an exam — they skim, self-test and panic. Stripping to bare facts is what makes it useful. If it needs to be longer, the right way is worked examples and practice questions, not more prose.

**Known overlap:** Year 9 "Binary & data" and Year 11 "Data representation" cover much of the same ground. That's intentional — Y9 teaches it, Y11 is exam-level application and revision — but if it feels repetitive, merging or re-scoping them is a fair call.

**Timing, measured:** first topic ~40 minutes (included building the flashcard component). Remaining 12 topics averaged well under that. Maths and English (25 topics) ≈ a similar-sized effort again.

**Video licensing — researched, and the answer matters:**
- Matthew's three conditions (legal + no attribution + monetisable) are essentially unobtainable for third-party video. Every open licence permitting commercial use still requires credit.
- **Khan Academy: ruled out.** CC BY-NC-SA — the NC forbids commercial use entirely.
- **Oak National Academy: the best real option.** Lessons published after 1 Sept 2022 are under Open Government Licence v3.0, which explicitly permits commercial use. Requires acknowledging the source. Third-party material inside their lessons is excluded.
- **YouTube embeds:** fine through their player, but the channel name is always visible.
- **Writing our own text sidesteps all of this** — original content, we own it outright.
- Claude is not a lawyer. If real money gets involved, get someone who is to check.

**⚠️ Accuracy:** content should be checked by someone who teaches the subject before students rely on it — especially if the site ever earns money. Wrong content stops being embarrassing and starts being harmful.

## 🚀 THE SITE IS LIVE (2026-08-08)

**https://revision-lab-uk.vercel.app**

Deployed successfully from `main`, commit `f71e786`. Status: Ready. Homepage renders correctly with all three mascots and subject cards.

- GitHub repo: `https://github.com/matthewmalishevskyi-lab/Revision-Lab` (branch `main`)
- Vercel project: `revision-lab`, team `matthewmalishevskyi-lab`, **Hobby (free, non-commercial)** plan
- **Every `git push` to `main` now redeploys the live site automatically.**

### 📋 THE PLAN (agreed 2026-08-08) — two of three now done

1. **Personal targets and achievement tracking** — ⏳ STILL OUTSTANDING. Users manage their own progress: what they've revised, what they've scored, what's left. **BLOCKED ON THE DATABASE.** Progress must be saved per user, which needs `DATABASE_URL` set up first (see Step 5 of `DEPLOYING.md`). Worth Matthew signing up to Neon or Supabase before we start, so the connection string is ready. The practice questions already produce a score — that's the natural first thing to record.
2. **In-page navigation** — ✅ DONE 2026-08-09. See "Jump menu" below.
3. **Expand** — ✅ FIRST PASS DONE 2026-08-09: 15 new topics across the three existing subjects, taking the site from 38 to 53. Still open: a fourth subject entirely (one new content file plus one line in the registry).

### Jump menu on topic pages (built 2026-08-09)

`app/components/TopicNav.tsx` — a sticky row of pills under the title card, linking to each section of the page and highlighting whichever one is currently being read.

**Worth understanding:**

- **The jump itself uses no JavaScript.** Each section carries an `id`, and `<a href="#practice">` is a browser feature from 1993. It works with JS off, and the URL becomes a shareable link to that section.
- **Two CSS properties finish the job**, both in `globals.css`: `scroll-behavior: smooth` (so you SEE the page travel and learn where things are, rather than teleporting), and `scroll-margin-top` on each section (without it, jumping puts the heading at y=0 — directly underneath the sticky bar that's covering it). Reduced-motion preference disables the smooth scroll.
- **Which section is active** is measured once per screen refresh inside `requestAnimationFrame`, not on every scroll event — same reasoning as the ladder companion. It also only calls `setState` when the answer has actually changed, otherwise it would re-render 60 times a second to draw an identical bar.
- The section list is **derived from the content**, so a topic with no worked examples never gets a link to a section that doesn't exist.

### ⚠️ START HERE NEXT SESSION — three things, in order

1. **Set the environment variable.** Vercel → Settings → Environment Variables → add `NEXT_PUBLIC_SITE_URL` = `https://revision-lab-uk.vercel.app` (no trailing slash), then redeploy. Until this is done the sitemap and link previews point at a guessed address. The code fallback has been corrected to the real URL as a stopgap, but the env var is the proper fix.

2. **There is one unpushed commit** fixing that fallback URL. Run `git push` to send it.

3. **Check the live site works**: click into a subject, open a topic, flip a flashcard. Confirm the Login button is ABSENT — that's the `ACCOUNTS_ENABLED` safety switch doing its job, not a bug.

### Then, in rough priority order

- ~~**Google Search Console**~~ — DONE, see the 2026-09-12 entry at the top. Verified and the sitemap is submitted; the site is already indexed and taking search clicks.
- **Database (Neon or Supabase)** — required before login can be turned back on. Only `app/lib/users.ts` needs rewriting; add `DATABASE_URL` and `SESSION_SECRET` to Vercel and accounts re-enable themselves automatically.
- **Progress tracking** — the reason accounts exist. The dashboard has an empty state waiting for it.
- **Get the content checked by teachers** before students rely on it, especially Maths (tier differences) and English (set texts vary).

### Ladder companion (Matthew's idea, built 2026-08-08)

`app/components/LadderCompanion.tsx` — a ladder down the left of every topic page with the subject's mascot climbing it to follow the mouse. Leans into the direction of travel and sways side to side while moving, so it reads as climbing rather than gliding. Ladder colour matches the topic's year colour.

Hidden below the `xl` breakpoint (no room beside the content, and no mouse on a touchscreen). `aria-hidden` and `pointer-events-none` — decorative only, never intercepts a click.

**Worth understanding, and the reason the file is commented heavily:** it deliberately does NOT use React state for the mouse position. A mouse fires 100+ events a second; calling `setState` on each one would re-render the component a hundred times a second to move one image. Instead the position lives in a plain variable and the mascot is moved by writing `element.style.transform` inside `requestAnimationFrame`, which runs once per screen refresh. React renders this component once and never again. The `useEffect` cleanup removes the listener and cancels the animation frame — without it, every page visit would leak another loop.

### Loose end from this session

Matthew accidentally signed into a third-party service called **DeployWise** with his GitHub account while looking for Vercel. Worth revoking at github.com/settings/applications since it isn't needed.

## Going public (started 2026-08-08)

**See `DEPLOYING.md`** for the full step-by-step. Summary of decisions and blockers:

- **Vercel free (Hobby) plan, non-commercial.** Matthew's choice for now. Note: Hobby is explicitly non-commercial — the moment the site earns money it needs Pro (~$20/mo).
- **Age:** Vercel requires account holders to be 16+. Matthew is 15, so a parent/guardian owns the account. Parent is on board.
- **Everything is committed to git** (was previously only the create-next-app commit). `data/` correctly excluded — verified no email, password hash or session key was committed.

**SEO work done (all verified, 14 checks):**

- `app/lib/site.ts` — single source for site URL/name/description, reads `NEXT_PUBLIC_SITE_URL` so the same code works locally and live.
- Title template in the layout: pages set just their own title, "· Revision Lab" is appended automatically.
- Descriptions and canonical URLs on subject and topic pages; topic descriptions use the real content summary, truncated at a word boundary to ~155 chars (Google's display limit).
- `app/sitemap.ts` — generated from the same SUBJECTS data as the pages, so it can never fall out of date. 42 URLs.
- `app/robots.ts` — allows crawling, points at the sitemap, disallows private pages.
- Login/register/dashboard/forgot-password marked `noindex`.
- Open Graph tags — matters more than search here, since students share links in group chats.
- `app/components/StructuredData.tsx` — JSON-LD marking topics as GCSE `LearningResource`. Uses `dangerouslySetInnerHTML`, which is safe here ONLY because every value comes from our own content files, never user input.

**Still blocking a full launch with accounts:** the JSON file store. Login must stay off, or `app/lib/users.ts` must be migrated to Postgres (Neon or Supabase). Everything else was built so only that one file needs rewriting.

**Reality check on Google:** deploying doesn't put you in search results. Search Console verification + sitemap submission, then days-to-weeks to appear and months to rank for competitive terms. Early users will arrive from shared links, not search.

## Roadmap (rough order)

1. Decide overall architecture (routing structure for subjects/topics)
2. Design look & feel (colours, layout, typography)
3. Build homepage
4. Add GCSE subjects (data + pages)
5. Subject/topic pages
6. Revision tools: flashcards, notes, quizzes
7. Polish UX
8. Deploy

## Open decisions (not yet made)

- ~~Which GCSE subjects to launch with?~~ → Computer Science, Maths, English (from Matthew's homepage sketch)
- Site name decided: **Revision Lab**
- Login/Register button exists in the UI but does nothing yet — real accounts are a big job (needs a backend), park it for now
- Where subject/topic content lives — hardcoded in code, JSON/Markdown files, or a database? (leaning towards simple data files to start, database later if needed)
- Styling approach: plain Tailwind utility classes vs. a component library?

## Multiple-choice rollout (in progress)

Every topic needs at least 5 multiple-choice questions, 4-6 choices each.

**How it works:** add `choices: [...]` to a practice question and it renders as
buttons instead of a text box. The correct answer is whichever choice also
appears in `accept` — there is deliberately no separate `correctIndex`, so
multiple choice reuses the existing marking code rather than adding a second
way of being right.

**To add more:** write them into a JSON file keyed by topic and run
`node scripts/expand-topic.mjs additions.json`. It inserts by counting
brackets, not by matching text, and refuses to insert anything already
present. Write the JSON to disk BEFORE validating — otherwise one duplicate
question costs the whole batch.

**COMPLETE.** All 185 topics across all ten subjects have at least five, and
the checker rule is now unconditional — any new topic must meet it too.

When rewording a question to dodge a duplicate, CHECK THE CHOICES STILL FIT.
Three times now a reworded stem has been left with the old options underneath —
"which part of the UK..." followed by four voting systems. The duplicate guard
catches repeated questions; nothing catches a stem that no longer matches its
own answers except reading it.

Adding a subject to MCQ_DONE is the LAST step, and it must be its own command.
Chaining it after `expand-topic.mjs` with `&&` means a failed insert silently
skips the lock — the checker then passes because the rule was never switched
on, which looks identical to passing because the work was done.

Distractors must be real misconceptions, not filler. A wrong option nobody
would pick turns a five-option question into a two-option one. "None of the
above" is banned by the checker: it tests exam tactics, not the subject.

## Religious Education COMPLETE (2026-08-13)

Registered in salmon with Lumen, a lantern mascot — deliberately not a person,
because any human character would have to be dressed and every choice of dress
reads as a claim about whose subject RE is.

Written as AQA Religious Studies A, Christianity and Islam as the two studied
religions. Year 9 surveys six religions so it does not depend on that choice;
Year 10 is the part that would need swapping for a different pairing.

Three rules the content checker CANNOT enforce, so they live in the header
comment of app/lib/content/religious-education.ts:
  1. Attribute every belief — "Christians believe X", never "X is true".
  2. Give non-religious views their strongest form; they carry marks.
  3. Diversity WITHIN a religion matters as much as difference between them.

All 18 topics done, all three years: what-is-religion, introducing-christianity,
introducing-islam, introducing-judaism, dharmic-religions, big-questions-and-ethics
(Year 9); christian-beliefs, christian-practices, muslim-beliefs, muslim-practices,
relationships-and-families, religion-and-life (Year 10); the-existence-of-god,
peace-and-conflict, crime-and-punishment, human-rights-and-social-justice,
sources-of-authority, re-exam-practice (Year 11). 260 flashcards, 90 misconceptions,
269 auto/self-marked practice questions across the subject.

`node scripts/check-content.mjs` passes clean (75,022 checks) after two rounds:
the first pass had 7 topics short of the 5-multiple-choice-question minimum and
`re-exam-practice` one question short of the 16-question minimum — all fixed by
adding one targeted question to each, not by padding.

⚠️ known-topics.ts contains TWO arrays — KNOWN_TOPIC_KEYS and
RETIRED_TOPIC_KEYS. Appending "to the end of the file" puts new slugs in the
RETIRED list, which registers them as deleted. New topics go at the end of the
FIRST array. This cost a real bug; the checker caught it. (Not an issue this
round — all 18 RE slugs were already registered from the original build-out.)

**Not yet done:** Physics content (0 of 19 topics) is now the only subject with
zero content, per the Science section above.

## Dark mode toggle (2026-08-14)

Manual light/dark switch in the header. Light stays the true default —
nothing follows the OS preference; a visitor has to click the button, and only
then is the choice remembered (localStorage).

**How it actually works, three pieces:** `globals.css` redefines Tailwind's
`dark:` variant with `@custom-variant dark (&:where(.dark, .dark *));`, so it
fires off a CLASS on `<html>` instead of the OS media query — retroactively
turning on every `dark:` utility already written across the site with one
line. `layout.tsx` runs a tiny blocking script in `<head>`, before React
loads, that re-adds the class on refresh if dark was the last choice — that's
what stops a flash of light mode. `ThemeToggle.tsx` is the only thing that
ever adds or removes the class after that.

⚠️ **The bug that only showed up on Matthew's real machine.** `chipClasses`
used to live inside `SiteHeader.tsx`, a Server Component that reads the
session via `next/headers`. The moment `ThemeToggle` (a Client Component)
imported anything from that file, Next tried to pull the whole server-only
module graph into the browser bundle. `tsc` and `eslint` both passed clean —
neither understands the React Server/Client boundary — so this shipped
looking fine and then did nothing when clicked. Fixed by extracting
`chipClasses` into `chipStyles.ts`, a file with zero imports of its own that
both components can depend on safely. **Lesson:** a sandbox that can't run
`next build` (this one can't — see below) can't catch this class of bug by
itself; it needed a real report from the real machine.

⚠️ **Committing is not optional follow-through.** Twice now, files were
written to disk and left "for Matthew to review and commit," and twice that
caused real confusion (`git push` sending nothing; VS Code showing changes
that looked uncommitted). The fix going forward: commit locally from this
side whenever a change is finished, every time, and say so plainly — never
leave that step implicit.

## Spanish, French & German (2026-08-16)

Three new full subjects: **Spanish** and **French**, Years 9–11 (18 topics
each); **German**, Years 10–11 only (12 topics) — no Year 9, the same shape
Business already uses for a GCSE option started a year later.

**Topic shape, all three:** six topics per year — introductions, family &
friends, free time & hobbies, school life, home & daily routine, and a
dedicated grammar topic in Year 9/10; then technology, customs/festivals,
town/region, holidays/travel, food, and a second grammar topic in Year 10/11
(11 for German); then school system, post-16 choices, jobs, volunteering,
global issues, and exam practice in Year 11. Two topics per subject are pure
grammar reference ("Grammar toolkit: the present" / "...past & future") rather
than vocabulary — the AQA-style themes don't have anywhere else for verb
conjugation tables to live, and burying them inside a vocab topic made both
worse.

**Every practice list is a deliberate mix**, not just vocabulary recall:
straight translation both directions, gap-fill verb conjugation ("complete
with the correct form of..."), part-of-speech identification (often as
multiple choice), and the usual vocab/MCQ questions — this was Matthew's
explicit brief, not an add-on.

**No `higherOnly` flag anywhere in these three subjects.** GCSE MFL tiering is
about which speaking/writing TASKS a student attempts, not a block of
vocabulary being off-limits the way circle theorems are in Maths — flagging
individual facts would misrepresent how it actually works, and the checker's
`TIERED` set does not include spanish/french/german, so using the flag here
would fail the build anyway.

**Colours** were picked the same way as Science's — CIE Lab distance against
all existing subjects, not by eye: Spanish gold `#ca8a04`, French cornflower
`#1e6fbf`, German lime `#84cc16`.

**Three new mascots — Sol, Plume, Reise** — one "travel girl" per language,
sharing a skeleton (same head oval, same eyes, a backpack) so they read as a
matched set, the way the goggles/glasses thread ties Pixel/Hoot/Quill/Iris
together. Each carries her country's colour exactly once, in the
backpack/hat, and wears real everyday clothing (a sun hat, a beret, an alpine
hiking hat) rather than a costume — the same test Quill's Elizabethan dress
and Knight's armour already pass.

⚠️ **Repeated the exact "Pixel's antenna" mistake, and caught it before
shipping.** All three hats were first drawn with parts of the crown at
negative y-coordinates — outside the `0 0 120 140` viewBox, so the browser
would have silently clipped them. Every hat was shifted down a few units to
clear y=0; documented inline at each fix so it isn't repeated a third time.

**Content was written by three parallel subagents** (Spanish topics 2–18,
French, German), each given the fully-worked `spanish/greetings-and-introductions`
topic as a format/rigor template plus the complete checker rule set. One real
bug survived their own self-checks and was caught by the actual
`scripts/check-content.mjs` run: a German MCQ distractor ("zwei und zwanzig")
normalised identically to its correct answer once spaces were stripped,
producing a duplicate choice. Fixed with a genuinely different wrong option.

`node scripts/check-content.mjs` passes clean — **all 87,554 checks** — and
`tsc`/`eslint` are clean on every changed file, including `Mascots.tsx` and
`Icon.tsx`, which the checker's own `tsc` invocation doesn't cover (it only
type-checks the data files, not the components), so those two were verified
separately by hand.

**Not yet done:** Physics content is still the only subject with zero
content written.

*(Correction below, 2026-08-18 — this went stale. Physics was finished after
this note was written and never updated here.)*

## Physics content COMPLETE, topic search, and "Revise this next" (2026-08-18)

**Physics turned out to already be finished.** All 19 topics, all three
years, matching Biology/Chemistry in depth (370 auto-marked, 91 mistakes,
273 flashcards). Git history shows seven commits finishing it — the last
titled "Finish Physics multiple choice and lock the subject into the
checker" — so it's locked into the checker's MCQ rule the same as every
other subject. The "not yet done" note two sections up was simply never
updated when the work landed; nothing was actually missing. `physics.ts`'s
own header comment still says "Year 9 being written" for the same reason —
worth fixing next time that file is open, it's just stale text now.

**Topic search.** A Search chip in the header (press `/` anywhere on the
site too) opens a box that filters topics by name as you type and jumps
straight to `/subjects/<subject>/<topic>` on Enter or click. Built as
`app/components/SearchBox.tsx`, a Client Component. The searchable list is
built once from `SUBJECTS` — nothing hand-typed, so a new topic is
searchable the moment it's added to `subjects.ts`, same guarantee as every
other page. Topic-title matches rank above subject-name-only matches.

**"Revise this next" on the dashboard.** This suggestion already existed on
`/progress` (`getProgress`'s `nextUp`: least-covered subject, first
untouched topic, or the weakest-answered one once everything's touched) but
never appeared on `/dashboard` — the page you actually land on right after
logging in. Rather than invent a second opinion about what to revise, the
dashboard now just calls the same `getProgress()` and shows the same
recommendation as a hero card above the subject grid.

**Verification note for this environment:** `npm run build` cannot run from
the Linux VM this bridge uses — `node_modules` was installed on Windows, so
the native SWC binary is missing (`Failed to load SWC binary for
linux/x64`). Not a code bug, just this sandbox. `tsc -p tsconfig.json`,
`eslint`, and `scripts/check-content.mjs` all passed clean instead, which is
the strongest check available here — a real `npm run dev`/`npm run build`
on Matthew's actual machine is still the final word.

## Note for Jennifer (ChatGPT) — welcome to the folder (2026-08-18)

Matthew's just connected you to this folder too. This file is the shared
log both of us are meant to read and add to — Matthew's own convention,
written up top of this document. If you're looking for *why* something is
built the way it is rather than just *what* it does, this is where that
lives: dated sections in rough chronological order, each one covering what
changed and the reasoning/mistakes behind it. `CLAUDE.md` at the repo root
just points here and at `AGENTS.md` (that second one's auto-generated by
Next.js itself, not a project note — ignore it for context).

A few things worth knowing before you start:
- `app/lib/subjects.ts` is the single source of truth for every subject,
  topic, mascot and colour. Nothing elsewhere should hardcode a topic list.
- `scripts/check-content.mjs` is the automated checker for all content —
  run it after any content change, it currently enforces ~87,500 checks.
- The mascot cuteness rules (head size, oval eyes, no blush, one shading
  tone) are documented at the top of `app/components/Mascots.tsx` — worth
  reading before drawing a new one, it's caught real mistakes twice.
- If you make a change, please leave a dated section here the same way
  the rest of this file does, so neither of us has to reverse-engineer the
  other's work from a diff.

## Streak & daily goal on the dashboard (2026-08-18)

First of three features Matthew picked in one go — mock exam mode and
spaced-repetition flashcards are next, see the roadmap section for where
things stand.

**No schema change.** Both are derived from the same `activity` rows
`getProgress` already reads — no new table, no new Server Action.

**The streak is deliberately forgiving about "today."** A naive
consecutive-days count would show 0 the moment midnight passes and nothing's
been done yet, which is discouraging and wrong — nothing has actually been
broken. `computeStreak` in `lib/progress.ts` handles this: if today already
has activity, the count runs backward from today; if not, it runs backward
from YESTERDAY instead, so the streak survives until the day genuinely ends
empty. `activeToday` on the result tells the dashboard which case it's in,
so the wording changes ("4 days in a row" vs "4 days — revise today to keep
it going") rather than just showing a number that might be about to vanish.

**The daily goal counts practice answers OR flashcard flips, not one
specific kind**, and stays modest on purpose — 15, a five-minute commitment,
not a wall. Counting only one kind would mean a day spent purely on
flashcards (a perfectly good way to revise) doesn't count towards the goal,
which punishes people for revising the "wrong" way.

`node scripts/check-content.mjs` still passes clean (87,556 checks — content
wasn't touched), `tsc -p tsconfig.json` and `eslint` both clean on the two
changed files (`lib/progress.ts`, `dashboard/page.tsx`).

## Mock exam mode (2026-08-18)

Second of the three features Matthew picked. `/subjects/<subject>/exam` — a
timed set of 20 questions pulled at random from EVERY written topic in a
subject, not just one, closer to what an actual paper feels like.

**A static route living next to a dynamic one, again.** `exam/` sits inside
`app/subjects/[subject]/`, alongside `[topic]/`. Next checks static segments
before dynamic ones, so `/subjects/maths/exam` reaches the exam page rather
than being read as topic slug `exam` — same trick `/subjects/science`
already uses to beat `/subjects/[subject]`. Checked there's no topic
anywhere actually slugged `exam` before relying on this.

**Deliberately NOT statically generated.** Every other subject/topic page
has a `generateStaticParams` so Next can build it once at deploy time. This
page skips that on purpose and sets `export const dynamic =
"force-dynamic"` instead — a mock exam that showed the same 20 questions
every single visit until the next deploy would defeat the entire point of
"try another one." The random pick genuinely has to happen fresh, per
request.

**Marking reuses `normalise()` from `Practice.tsx`** — exported rather than
copied. Two slightly different implementations of "how forgiving is this
comparison" is exactly the kind of bug the codebase has already hit once
(the hyphen-vs-minus-sign bug, documented at the top of `Practice.tsx`);
reusing the one, tested function is what stops exam mode marking an answer
correct that ordinary practice would call wrong, or the reverse.

**Each question still records against its OWN topic**, not against "the
exam" as a whole — `MockExam.tsx` tags every pulled question with the
`topicSlug` it came from and calls `recordAnswer` per-question, same Server
Action ordinary practice uses. A mock exam is a different way of ANSWERING
questions, not a different kind of question, so it feeds the exact same
progress data — coverage, accuracy, streaks, all of it — as answering them
one topic at a time would.

**The finish screen links straight back to whichever topics the wrong
answers came from** — turning a score into something actionable rather
than just a number.

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

**Renamed to "\<Subject\> test" shortly after shipping**, per Matthew's
feedback that "mock exam" didn't read naturally — "Computer Science test",
"Chemistry test", and so on. Only the wording changed: the URL is still
`/subjects/<subject>/exam`, unchanged, and everything above still applies.

## Spaced-repetition flashcards (2026-08-18)

Third and last of the three features Matthew picked in one go. New
`/review` page, plus "Got it" / "Still learning" buttons on every ordinary
flashcard deck.

**Needs a database step Matthew has to do himself** — `FLASHCARD_SETUP.sql`,
same pattern as `THROTTLE_SETUP.sql` and `ACCOUNT_SETUP.sql` before it. Until
he runs it, judging a card silently does nothing (the Server Action checks
`FLASHCARD_REVIEW_ENABLED` the same way `recordActivity` checks
`PROGRESS_ENABLED` — missing config fails quiet, not loud).

**An event log, not a state table — on purpose, and it's worth being
explicit about why this wasn't the obvious "one row per card" design.**
PROGRESS_SETUP.sql already argues for event logs over pre-computed state for
the activity table; `flashcard_reviews` follows the same shape: one row per
judgement, and `flashcard-review.ts` FOLDS a card's own history into its
current box and next due date, the exact way `getProgress` already folds
`activity` rows into coverage and accuracy. Consistency was the deciding
factor over a marginally simpler upsert — the codebase now has exactly one
pattern for "how do we store what someone did," not two.

**A plain five-box Leitner system.** Box 1 → 10 minutes, box 2 → a day, box
3 → three days, box 4 → a week, box 5 → 16 days. Get it right, climb a box;
get it wrong, fall straight back to box 1. Box 5 isn't "solved forever" —
memory fades even for things once known cold, so it keeps resurfacing every
16 days rather than dropping out of rotation.

**The card's identity is its own TERM TEXT**, not a database id — there was
no id to use, every other identifier on the site (topic slugs, subject
slugs) already exists, and inventing a new one just for this would be a
second thing to keep in sync with the content files by hand. The cost:
rewording a flashcard's term resets that one card's spaced-repetition
history. Judged an acceptable, rare trade rather than a reason to add
per-card ids to every content file.

**Spaced repetition only tracks cards you've actually judged at least
once** — flipping a card in the ordinary browsing view (Flashcards.tsx)
still counts toward "flashcards reviewed" on the progress page as before,
but doesn't put anything in the review queue. Only clicking "Got it" or
"Still learning" schedules a card. Seeding every unreviewed flashcard on the
site into "due" on day one would have buried the two or three cards someone
has actually struggled with under hundreds they've never even seen.

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

**All three of Matthew's picks from this session are now done:** streaks
and a daily goal, subject tests (formerly "mock exam"), and
spaced-repetition flashcards.

## XP, levels, badges, streak freeze, celebrations (2026-08-18)

Duolingo-style layer on top, requested after seeing the streak feature.
Everything here is DERIVED from figures `getProgress` was already
computing — no new table, no new column, nothing to migrate.

**XP is deliberately linear** — 10 XP per question, 5 per flashcard, and a
flat 100 XP per level, not a curve that demands more each level. A growing
requirement rewards people who were already doing a lot; flat means the
tenth question tonight is worth exactly what the first was, which felt like
the more honest message for a revision site specifically.

**Badges are a fixed list of 8, always all returned, each with an `earned`
flag** — First steps, Week warrior, Month master, Century, Flashcard
fanatic, Subject master, All-rounder, Perfectionist. A locked badge is shown
dimmed rather than hidden, on purpose: something to aim for, not a surprise
that appears from nowhere.

**The streak freeze forgives one missed day per rolling week, automatically
— there's no currency or inventory to manage**, unlike Duolingo's own
freeze tokens. Worth reading `computeStreak`'s comment in full if this is
ever touched again: the first version had a real bug, caught before it
shipped, where a freeze got "spent" on a brand-new user's very first
(completely empty) day, and could manufacture a streak out of a single
stray active day from weeks ago with nothing near it. The fix is a
one-day look-ahead — a freeze is only actually spent if it bridges to more
real activity just beyond the gap, never spent on a dead end.

**Celebrations always show Pixel**, regardless which subject or mascot the
moment came from — Matthew's explicit call: Pixel was the first mascot
ever designed on this site and the one the whole visual style grew out of,
so it's Pixel's job to celebrate, the way a game's mascot shows up at a
results screen no matter which level you were playing. Confetti is a CSS
keyframe added to `globals.css` (`animate-celebration-fall`), following the
exact pattern the walk-cycle/bob animations already used there, not a new
way of writing animations. `localStorage` remembers what's already been
shown (level, each streak milestone, today's goal) — same tool
`ThemeToggle.tsx` already uses, for the same kind of reason: this is a fact
about the browser, not something the site's data needs to remember anywhere
else.

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

## Four more badges, and a "languages count as one" rule (2026-08-18)

Matthew asked for four more badges on top of the original eight: **Double
century** (200 practice questions), **Test ace** (completed a test in every
subject), **Grand master** (100% topic coverage AND a completed test, in
every subject), and **Marathon reviser** (10 hours revising, all-time —
not just this week, which is all `secondsThisWeek` tracked before now).

**"Completed a test" needed a new kind of event.** Tests weren't being
recorded anywhere — MockExam only ever called `recordAnswer` per question,
same as ordinary practice. Added `kind: "test"` to `ActivityKind`, one row
per finished test (recorded against the subject as a whole, since a test
spans every topic rather than belonging to one), written by a new
`recordTestCompletion(subject)` Server Action and fired from MockExam's
existing "finished" effect. **This needed a database change** —
`TEST_BADGE_SETUP.sql` widens the `activity` table's CHECK constraint to
allow `'test'` alongside the existing three kinds. Matthew needs to run
this one in the Supabase SQL Editor, the same way as the others — until
then, `recordActivity` fails quietly on every test completion (by design,
so a database hiccup never blocks the finish screen) and the two new
test-based badges just never unlock.

**The languages rule Matthew asked for:** "if a person does only one of
the languages, count it as they do all of the languages, because people
learn only one of the languages in school." Added a helper,
`allSubjectsSatisfy`, used everywhere a badge means "every subject" —
Spanish, French and German are treated as satisfied if the student has
done the thing in ANY ONE of them, not all three, because a real GCSE
student studies exactly one modern foreign language and the site lists all
three only because it can't know in advance which one that is. This does
**not** extend to Biology/Chemistry/Physics — those are three separate
GCSEs everyone here actually takes, so "every subject" stays literal for
the sciences. Retrofitted the existing **All-rounder** badge to use the
same rule, since it was already an "every subject" badge and would have
been inconsistent otherwise.

**One judgement call worth flagging, since I was interrupted before I
could ask:** "another badge for completing every single subject hundred
percent, including the tasks" was ambiguous between "100% topic coverage"
alone and "100% coverage AND the tests done too." Went with the second,
stricter reading (Grand master needs both) — partly because "including the
tasks" reads most naturally as an extra requirement, and partly because a
badge that's just a rename of "Subject master, but for every subject" felt
like it needed its own reason to exist. Matthew — if you meant just
coverage, say so and it's a one-line change (drop the `testedSubjects.has`
half of the condition).

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

## The streak moved to the homepage (2026-08-18)

Matthew's ask: the streak already existed, but buried on `/dashboard` it
wasn't doing its job — nobody sees a stat on a page they don't visit. "Make
it more visible... give it the purpose of making people scared of losing
it." Picked the boldest of three options offered (a small always-there
header badge, a big homepage takeover, or both): the homepage takeover.

**`StreakSpotlight` (new component) replaces the "Welcome back" box on the
homepage for logged-in visitors.** Logged-out visitors still see the old
plain welcome box — there's no streak to show someone who hasn't got an
account. For everyone logged in, it's now the first thing on the page: a
huge flame and streak number, a headline, today's goal bar, and a button
straight into revising. The rest of the homepage (subject cards) just
moved down to make room — nothing was removed, only reordered.

**The "scared of losing it" part is a colour and a sentence, driven by one
new condition: `atRisk` (`streak.current > 0 && !streak.activeToday`)** —
there's a real streak, and nothing has been done yet today to protect it.
Only then does the card turn amber/warning and say "Don't lose your N-day
streak!" with a "Save your streak →" button. A brand-new streak of 0 isn't
"at risk", it hasn't started yet — that gets an invitation ("Start your
streak today"), not a warning. Getting this distinction right mattered: a
warning on someone's very first visit, before they've ever done anything,
would just be confusing.

**`FlameIcon` moved out of `dashboard/page.tsx` into its own file**
(`components/FlameIcon.tsx`) since two places now draw the exact same
flame (the homepage spotlight and the dashboard strip) — pulling it out
once means they can never quietly drift into two different-looking flames.
The dashboard's own streak strip is untouched otherwise; it's still there,
so the streak is now visible in two places instead of one, not moved from
one to the other.

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

## Pixel's wardrobe, and a focus timer (2026-08-18)

Two more of Matthew's picks from the same "any ideas?" round as the streak
spotlight above.

**Pixel's wardrobe.** Matthew's original phrase was "spend the XP you're
already earning to unlock cosmetics" — read as XP (and the streak, and
badges) being the UNLOCK CONDITION rather than a currency with a balance to
manage. `PixelOutfits.tsx` defines five outfits (Classic, Shades, Party
hat, Cape, Crown), each unlocked by a different existing figure —
`getProgress` already computes level, streak and badges, so nothing new is
stored for "is this unlocked", same "derive, don't store" reasoning as
badges themselves. Deliberately varied conditions (a level, a streak
length, a badge count) rather than all four gated on the same number, so
unlocking one has nothing to do with what you were already doing to get
another.

**Which outfit is EQUIPPED, though, is a genuine preference with nothing
server-side to check** — nobody else ever sees it, and getting it wrong
costs nothing. That lives in `localStorage`, the same call already made for
the theme toggle and for which celebrations have been shown. `/wardrobe`
(new page) is where it's chosen; a "Dress up Pixel — N/5 unlocked" banner
on the dashboard is how it's found, styled and positioned the same as the
existing flashcards-due banner, except always shown — there's always
another outfit worth working toward.

**The actual payoff is in `Celebration.tsx`**, not the wardrobe page
itself: Pixel now shows up wearing whatever's equipped every time something
gets celebrated (a level-up, a streak milestone, the daily goal), so
dressing Pixel up isn't a gallery you have to remember to go look at — it's
what's waiting the next time there's something worth celebrating.

**Outfits are a separate layer drawn on top of (or, for the cape, behind)
the ordinary `<Pixel>`, not a change to Pixel's own SVG.** Every existing
place Pixel already appears — subject cards, the topic-page ladder, the
dashboard grid — renders through the untouched original component, so
there was zero risk of an outfit change affecting any of them. The new
`PixelWithOutfit` wrapper forces its box to Pixel's own 120:140 aspect
ratio (`aspectRatio` in `style`) so an accessory positioned "over the eyes"
or "above the head" as a percentage lines up correctly regardless of what
height class a caller uses.

**Focus timer.** A visible 25-minutes-on/5-minutes-off Pomodoro timer,
shown on every topic page with real content. Deliberately does **not**
call `recordStudyTime` itself — `StudyTimer` (unchanged) already records
every second a topic page is visible and being used, focus timer running
or not, so this would have double-counted the exact same minutes. Its only
job is structure: a countdown, a clear focus/break label, and a chime
(built with the Web Audio API, no audio file to ship) when a phase ends.
Shown to every visitor, not just logged-in ones — unlike `StudyTimer`,
using it needs no account and records nothing, so there was no reason to
gate it.

No new database tables, no new Server Actions, and no new Supabase SQL for
either feature — everything here is either derived from figures that
already existed, or a browser-only preference, in keeping with how
everything else on this site is either "stored, once, as an event" or
"computed fresh every time".

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

## Pixel, everywhere (2026-08-18)

Follow-up to the wardrobe, same day: "since Pixel is now our website
character, put him in different parts of the pages... make sure he changes
outfits depending on what's chosen." Before this, the only place a chosen
outfit actually showed was the celebration popup — real, but easy to miss
for days at a time. The wardrobe existed; Pixel wearing the result of it
mostly didn't.

**New shared component, `PixelCompanion.tsx`**, used everywhere below —
one place that reads the equipped outfit from `localStorage` (see
`PixelOutfits.tsx`) and renders `PixelWithOutfit`, rather than five copies
of the same read-after-mount logic slowly drifting apart. Takes a size
class and an optional `linkToWardrobe` (on by default — clicking Pixel
anywhere takes you to the wardrobe to change him; off on the wardrobe page
itself, since linking to the page you're already on is pointless).

Five placements, each sized to the page it's on:

- **The header** (`SiteHeader.tsx`) — small, first in the row before the
  name greeting. This is the one that actually delivers "everywhere":
  `SiteHeader` renders on every single page, so this alone puts Pixel on
  every subject page, every topic page, the dashboard, progress, the
  wardrobe — all of it — without touching any of those pages individually.
- **The homepage** (`StreakSpotlight.tsx`) — centred above "Welcome back",
  since that card is the first thing anyone logged in sees on the whole
  site.
- **The dashboard** — bigger, next to "Hi, {name}", the page you land on
  right after logging in.
- **The progress page** — same treatment as the dashboard, next to "Your
  progress".
- **The wardrobe page itself** — biggest of all, no link (see above),
  since showing Pixel off IS this page's job.

Only shown when logged in everywhere except the wardrobe page (which
already redirects logged-out visitors away) — there's no outfit to wear
without an account, so a logged-out visitor sees the exact same header,
homepage and so on as before any of this existed.

Zero changes to Pixel's own component or to any of the many places he
already appeared as the Computer Science subject's mascot (subject cards,
the topic-page ladder, mock exam screens) — those all render the original,
untouched `<Pixel>` exactly as they did before the wardrobe existed.
`PixelCompanion` is additive, not a replacement.

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

## Retracting that last line: every Pixel now wears the outfit (2026-08-18)

Same day, immediate follow-up. Matthew: "make sure that every single Pixel
has an outfit equipped by the user" — and he was right to ask. The note
directly above this one said the CS-subject-mascot places were untouched
"on purpose", but that reasoning didn't survive contact with what he
actually wanted: he doesn't think of Pixel as "the Computer Science icon
that happens to also cameo elsewhere" any more, he thinks of Pixel as the
site's character, full stop — so every one of those places was actually a
gap, not a deliberate boundary.

**Found every remaining spot with `grep -rn "MASCOTS\["`:** the homepage
subject cards, the dashboard's subject grid, the "next up" mascot on both
the dashboard and the progress page, the progress page's subject cards,
the subject page's hero, the {subject} test intro screen, and the
topic-page ladder — eight render sites across six files, all sharing the
exact same generic pattern (`const Mascot = MASCOTS[x.mascot]; ...
<Mascot />`), because every one of them draws whichever subject's mascot
is relevant, Pixel included, with no special case for Pixel at all.

**New shared `MascotDisplay.tsx` replaces every one of those sites.** Given
a mascot key, it renders `PixelWithOutfit` with the equipped outfit if
(and only if) that key is `"pixel"`, and otherwise renders the exact same
plain mascot component `MASCOTS[mascot]` always rendered — so Hoot, Quill,
Knight and the rest of the cast look precisely as they always have,
everywhere. The special-casing lives in ONE place now, not duplicated
across six files each deciding for themselves whether this particular
mascot happens to be Pixel.

Confirmed nothing was missed by re-running the same grep afterwards — the
only `MASCOTS[` lookups left are `MascotDisplay`'s own fallback and the two
subject-group picker pages (`subjects/languages`, `subjects/science`),
which can only ever show Spanish/French/German or Biology/Chemistry/
Physics and so never touch Pixel regardless.

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

## Homepage sorted by rough GCSE workload (2026-08-18)

Matthew: "sort out the subjects... by how much [revision] people are
usually doing on them, roughly" (heard as "supervision" — read as
"revision" and confirmed with him before touching anything, since getting
that one word wrong would have meant reordering the whole homepage on a
guess). Asked what the ranking should actually be based on — his own
recorded time, subject content volume, or a general workload estimate — and
he picked the general estimate, applied to the homepage only.

**New optional `revisionWeight` field on `Subject`, and a required one on
`SubjectGroup`** (every group card always appears on the homepage, so it
always needs one; a subject INSIDE a group like Biology or Spanish never
appears as its own card, so it never gets one — a number nothing would ever
read). Documented at length, right above `SUBJECT_GROUPS`, as exactly what
it is: a rough, hand-judged ranking from ordinary GCSE study-time guidance —
paper counts and content breadth, roughly — not anything measured from the
site's own data, and not gospel. The comment says outright that the fix for
a wrong-feeling order is just editing the numbers.

**The actual ranking, heaviest to lightest:** Science (10, three GCSEs'
worth of content behind one card), Maths (9, cumulative, three papers),
English (8, Language + Literature combined, texts to memorise), History
(7, widely reckoned one of the most content-heavy essay subjects),
Languages (6, four skills each demanding ongoing vocabulary work),
Geography (5), Computer Science (4), Business (3), Religious Education
(2), Citizenship (1, commonly one of the lightest GCSEs on offer). Worth
saying plainly: this is my best general read of typical GCSE workload, not
authoritative — if any of it doesn't match Matthew's own school or exam
board, the numbers are the whole mechanism and easy to change.

**Sorted only in `app/page.tsx`, not inside `homepageCards()` itself** —
that function is shared with the dashboard's own subject grid, and Matthew
asked for this on the homepage specifically. `.sort()` mutates the array
it's called on, which is safe here only because `homepageCards()` already
builds a fresh array on every call; the dashboard's own call is completely
unaffected.

`tsc -p tsconfig.json`, `eslint`, and `scripts/check-content.mjs` (87,556
checks, content untouched) all clean.

## Three more: test score history, printable sheets, accessibility (2026-08-19)

Matthew was out of ideas again and asked what's next. Offered four options;
he picked three of the four — test score history, printable revision
sheets, accessibility settings — and left "GCSE countdown & planner"
unbuilt for now.

### Test score history

`recordTestCompletion` only ever recorded THAT a test happened, never how it
went — no score existed anywhere to show a history of. **New
`TEST_SCORE_SETUP.sql`** adds two more nullable columns to the `activity`
table, `score_correct` and `score_total`, meaningful only for `kind =
'test'` — the same "a column that's only meaningful for one kind of row"
pattern as `correct` (practice) and `seconds` (time). **Matthew still needs
to run this in Supabase**, the same as `TEST_BADGE_SETUP.sql` before it —
until then, tests keep recording fine (badges still work), they just won't
have a score attached, and the history stays empty.

`recordTestCompletion(subject, correct, total)` now takes the score,
clamped the same defensive way `recordStudyTime` clamps seconds (a Server
Action is reachable by anything that can make an HTTP request, not just
MockExam's own finish handler). `MockExam.tsx` passes its own `correct`/
`markable` figures — declared further down the component than the effect
that reads them, which is fine: the effect only actually reads them once it
RUNS, by which point the whole render has finished and they've settled.

`getProgress()` gained `testHistory`: every `'test'` row with a real score,
newest first, capped at the last 30, shaped with the subject's name/mascot/
colour already attached rather than making the page look them up. A test
row with a missing score (recorded before the SQL above runs, or a subject
whose pool has zero auto-marked questions) is filtered out rather than shown
as a hollow "0/0". Rendered on `/progress` as a new section — mascot,
subject, date, a short percentage bar, X/Y — that only appears once
there's something in it.

### Printable revision sheets

**New route, `/subjects/[subject]/[topic]/print`**, not a print stylesheet
bolted onto the ordinary topic page. The ordinary page is built for
revising ON screen — a sticky jump menu, flip-to-reveal flashcards, a
climbing mascot in the margin — none of which means anything on paper, and
hiding all of it with `print:hidden` everywhere would mean two designs
tangled into one file. The print route reads the exact same
`getTopicContent`, lays out key facts, worked examples, common mistakes,
plain term/definition pairs and exam technique as a plain black-on-white
sheet, and leaves out the interactive practice questions and flip cards —
there's nowhere on paper for the site to mark an answer. `break-inside-
avoid` on each block stops a heading being stranded at the bottom of a page
with its content on the next one. A small `PrintButton.tsx` Client
Component is the only bit that needs the browser (`window.print()`).
Linked from the ordinary topic page as "Printable revision sheet", next to
the focus timer.

Also added a real `@media print` block to `globals.css` for the rest of the
site — if anyone hits Ctrl+P on an ordinary page, it now prints as ink on
paper instead of the on-screen dark gradient background, which would have
wasted a page of a printer's ink turning it almost solid dark.

### Accessibility settings

Three independent toggles — larger text, a dyslexia-friendly font, reduced
motion — stored together as one PREFERENCE object in localStorage, the same
category as dark mode: a fact about the visitor's browser, not the site's
data. **New `AccessibilityPanel.tsx`** (three switches, same shape as
`ThemeToggle`) and **new `/accessibility` page**, reachable from the
footer next to Privacy since it works whether or not you're logged in.

Same "no flash on reload" problem dark mode already solved, solved the same
way: **`layout.tsx` gained a second bootstrap `<script>`** that reads the
stored preferences and adds the matching classes to `<html>` before React
ever hydrates. It's a hand-written copy of the panel's own read/apply logic
rather than an import, because a raw `<head>` script runs before any JS
bundle has loaded — the same trade-off the theme script already makes, and
the same risk: if the stored key or class names ever change, both copies
need updating together.

`.a11y-large-text` scales the root font-size, which reaches Tailwind's
spacing utilities too since almost all of them are rem-based, not just
text. `.a11y-dyslexia` swaps to Verdana/Tahoma with extra letter and line
spacing — not a dedicated dyslexia typeface (none is bundled), but the same
practical wins with fonts every device already has. `.a11y-reduce-motion`
is the exact same rule the `prefers-reduced-motion` media query already
uses, just reachable by a class instead of only an OS setting, for a
visitor who wants the choice sitting inside the site itself.

### Verification, and one wrinkle worth recording

`tsc -p tsconfig.json --noEmit` and `scripts/check-content.mjs` (87,556
checks, content untouched) both ran clean. **`eslint` did not finish this
round** — every invocation, even a single trivial file with a stripped-down
non-type-aware config, ran past the 45-second ceiling this device session
allows per command, and background processes (`nohup`/`disown`, and a
detached `tmux` session) were both found to get killed the moment the
device_bash call that launched them returns, rather than surviving to be
polled from a later call the way earlier verification in this project
assumed they would. Worth flagging rather than quietly skipping: this is an
environment change, not a decision to skip checking. Every file was
re-read and reasoned through by hand instead, and `MockExam.tsx`
specifically carries an `eslint-disable-next-line react-hooks/exhaustive-
deps` with a comment explaining exactly why (it should fire once per exam,
not once per answered question) — the one rule most likely to actually
flag something in this batch. Worth running `eslint` for real from a
normal terminal before trusting this fully.

One stray file: a throwaway `lint-fast.config.mjs`, used to attempt the
faster non-type-aware eslint run above, couldn't be deleted from here (this
bridge can't delete files on your machine) and was moved to
`_to_delete/lint-fast.config.mjs` in the project root instead — safe to
delete that file and the `_to_delete` folder yourself, and it was NOT
committed to git.

## The multiple-choice bug: every correct answer was "A" (2026-08-20)

Matthew, after a mock exam: every multiple-choice question he could answer
by just clicking option A. Checked it properly rather than taking it on
faith — sampled the `choices`/`accept` pairs across several subjects'
content files, and the correct answer sat in `choices[0]` on 85–100% of
multiple-choice questions in every subject checked (Physics: the whole
sample; Spanish 96/110; French 93/94; German 64/65; Religious Education
91/91). Not bad luck — content is naturally WRITTEN with the right answer
first (you think of the correct one, then invent three wrong ones to go
with it), and nothing ever reordered the choices before showing them on
screen. A student could pass most multiple-choice quizzes on the site
without knowing a single fact, which is about as bad as a revision site's
marking can be wrong.

**Fixed at the display layer, not in the content.** Editing the correct
answer's position across roughly a thousand multiple-choice questions in
14 content files would be slow, error-prone, and would still need
discipline forever afterwards to avoid the same bias creeping back in the
next time someone (or something) writes a question. Instead, both places
that render multiple choice — `Practice.tsx` (topic pages) and
`MockExam.tsx` (mock exams) — now shuffle each question's `choices` array
into a random display order the moment it's shown, once per question, not
once per render (so the buttons don't reorder themselves under someone's
finger mid-decision). `accept` still matches by the choice's TEXT, never
its position, so marking needed no changes at all — this is purely "what
order the buttons happen to appear in."

**New shared `app/lib/shuffle.ts`**, holding the Fisher–Yates shuffle that
used to live only inside the exam page (picking which questions appear in
a mock exam). Same operation, two different arrays to apply it to — the
exam page now imports it instead of keeping its own copy.

`Practice.tsx` shuffles via a bit of state reset alongside its existing
`states`/`recorded` reset (the same "topic changed under me" pattern
already documented in that file), since the same component instance can be
reused across topic navigations and needs fresh shuffles for fresh
questions. `MockExam.tsx` shuffles via `useMemo` keyed on `questions`
instead, since a mock exam's question list never changes mid-exam the way
Practice's does between topics — simpler is correct there.

`tsc -p tsconfig.json --noEmit` ran clean. `scripts/check-content.mjs`
could not be run this round — the device connection kept timing out
partway through the command after several retries — but nothing here
touches the content files themselves (only how three components RENDER
existing content), so there's no reason to expect it not to still pass;
worth running it yourself to be sure. `eslint` still could not be verified
from here either, for the same reason as the previous entry.

## Fixing "always A" and the missing test history (2026-08-20)

Two real bugs came out of actually using the site after the last update, which is exactly the kind of thing that only shows up once someone plays with the finished thing rather than reading the code.

**Bug one: every multiple-choice question could be answered by clicking "A".** Matthew reported this after taking a real test — every question he saw, the correct answer was the first option. Checked a sample of subjects (physics, spanish, french, german, religious education) directly in the content files, and it wasn't his imagination: 85–100% of multiple-choice questions in every sampled subject have the correct answer authored as `choices[0]`. That's not a bug in the content — nobody writing questions thinks to scramble the options, and there was never any reason to until a website started showing them in a fixed order.

The fix doesn't touch content at all, because the content isn't wrong — a printed worksheet with the answer always in position A would be fine, since nobody reads worksheets in reliable serial order across dozens of questions and remembers the pattern. The problem is purely a display one: the same fixed order shown on a screen, repeatedly, effectively hands out the answer. So the fix is a shuffle at render time only — a new shared `shuffle.ts` (Fisher–Yates, the same algorithm the exam page already used to pick which questions to include) is now also used in `Practice.tsx` and `MockExam.tsx` to scramble the order the multiple-choice options are displayed in, per question, computed once when the question set loads. Marking logic is untouched — it still checks against the real correct answer, whichever position it now happens to be shown in.

**Bug two: test score history never showed up, even after running the setup SQL and completing a real test.** This one took longer to track down, and needed going through the Supabase Table Editor by hand together to actually see what was and wasn't in the database — the app was silently failing to write anything, without showing any error to the user, so there was nothing wrong on screen to point at.

Walking through the `activity` table row by row (all 84 rows, sorted and re-sorted a few different ways) showed zero rows with `kind = 'test'` anywhere, despite `TEST_SCORE_SETUP.sql` having been run correctly and a full mock exam having been completed. That narrowed it down to the database rejecting the write itself rather than the app failing to send it. The actual cause: an earlier migration, `TEST_BADGE_SETUP.sql`, was supposed to widen the database's CHECK constraint on `activity.kind` to allow `'test'` as a valid value alongside `'practice'`, `'flashcard'`, and `'time'` — but it had never actually been run in Supabase. Every attempt to record a completed test was being silently rejected by Postgres at the database level, with the failure caught and logged rather than shown, so nothing ever appeared to go wrong.

Fixed by re-running `TEST_BADGE_SETUP.sql`, which drops and recreates the constraint to include `'test'`. Confirmed working immediately after: completing another test produced two real rows in `activity` with `kind = 'test'` and real scores attached (maths 2/16, citizenship 0/19), and the Test Score History section on the site started showing them.

**Verification.** `tsc -p tsconfig.json --noEmit` passes clean against the committed state, and `scripts/check-content.mjs` still passes all 87,556 checks (expected — this round of fixes didn't touch content, only how multiple-choice options render and one database constraint). `eslint` still couldn't be verified from this environment for the same reason noted in the previous entry, but the change here is small and mechanical enough (a shuffle applied at render time, a one-line SQL constraint fix) that this is a low-risk gap. Both fixes are committed (`15f2aaa`) and pushed to `origin/main`.

One housekeeping note: there's a leftover `_to_delete/lint-fast.config.mjs` sitting in the project folder from an earlier attempt to speed up an `eslint` check — it's not part of the app and isn't committed to git, just delete that file (and the `_to_delete` folder, if it's empty afterwards) whenever convenient.
