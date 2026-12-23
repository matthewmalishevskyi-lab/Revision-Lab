// BIOLOGY — Years 9 and 10 written. Year 11 planned, not yet written.
//
// ⚠️ FOUNDATION AND HIGHER, AND WHY THE FLAGS ARE USED SPARINGLY
//
// Biology is tiered: Foundation is graded 1-5, Higher 4-9, and the Higher
// papers examine extra material a Foundation student is never asked about. AQA
// marks that material "(HT only)" in its specification.
//
// Anything flagged `higherOnly` below renders with a visible badge so Foundation
// students can skip it. That badge is a promise, and getting it wrong is worse
// than not having it: telling a Foundation student to skip something that IS on
// their paper costs them marks they would otherwise have had.
//
// So the flags are used ONLY where the split is well established:
//   - the inverse square law for light intensity, and explaining the
//     interaction of limiting factors, in photosynthesis
//   - negative feedback involving thyroxine and adrenaline
//   - the rate of blood flow calculation
//
// Most of Year 9 cell biology is common to BOTH tiers, so almost nothing there
// is flagged. That is the honest answer rather than a gap: there genuinely is
// very little Higher-only content that early in the course.
//
// ⚠️ Exam boards differ. This follows AQA, which is the most widely taught, but
// Edexcel and OCR draw the tier line in slightly different places. Treat a badge
// as a strong hint to check your own specification, not as gospel.

import type { TopicContent } from "./index";

export const BIOLOGY: Record<string, TopicContent> = {
  "biology/cell-structure": {
    summary:
      "Everything alive is made of cells, and almost every other topic in Biology comes back to what is inside one and what each part does. This topic covers the two great categories of cell — prokaryotic and eukaryotic — the parts they contain, how those parts differ between plants and animals, and how cells specialise for particular jobs.",
    keyFacts: [
      {
        heading: "Prokaryotic and eukaryotic cells",
        points: [
          "EUKARYOTIC cells have a nucleus enclosed in a membrane. Plants, animals and fungi are all eukaryotes.",
          "PROKARYOTIC cells have no nucleus. Their DNA floats free in the cytoplasm as a single loop. Bacteria are prokaryotes.",
          "Prokaryotes may also carry small extra rings of DNA called plasmids.",
          "Prokaryotic cells are much smaller — typically 1-5 micrometres, against 10-100 micrometres for a eukaryotic cell.",
          "Bacteria also have a cell wall, but it is NOT made of cellulose as a plant's is.",
        ],
      },
      {
        heading: "The parts of an animal cell",
        diagrams: [
          "animal-cell",
        ],
        points: [
          "NUCLEUS — contains the DNA, and controls the activities of the cell.",
          "CYTOPLASM — the jelly where most chemical reactions happen.",
          "CELL MEMBRANE — controls what enters and leaves the cell.",
          "MITOCHONDRIA — where aerobic respiration happens, releasing energy.",
          "RIBOSOMES — where proteins are made.",
        ],
      },
      {
        heading: "What plant cells have as well",
        diagrams: [
          "plant-cell",
        ],
        points: [
          "CELL WALL made of cellulose, which strengthens the cell and stops it bursting.",
          "PERMANENT VACUOLE containing cell sap, which helps keep the cell firm.",
          "CHLOROPLASTS containing chlorophyll, where photosynthesis happens.",
          "Not every plant cell has chloroplasts — root cells do not, because there is no light underground.",
          "Plant cells have all the animal cell parts as well, so a cell wall alone does not make something a plant.",
        ],
      },
      {
        heading: "Specialised cells",
        points: [
          "SPERM CELL — a tail for swimming, many mitochondria for energy, enzymes in the head to digest into the egg.",
          "NERVE CELL — very long to carry impulses far, branched ends to connect to other cells.",
          "MUSCLE CELL — packed with mitochondria and protein fibres that can contract.",
          "ROOT HAIR CELL — a long projection giving a large surface area for absorbing water and minerals.",
          "XYLEM carries water up and is made of dead hollow cells; PHLOEM carries dissolved sugars and is made of living cells.",
          "DIFFERENTIATION is the process of a cell becoming specialised. Most animal cells differentiate early; many plant cells keep the ability throughout life.",
        ],
      },
    ],
    flashcards: [
      { term: "Eukaryotic cell", definition: "A cell whose DNA is enclosed in a nucleus. Plant, animal and fungal cells are eukaryotic." },
      { term: "Prokaryotic cell", definition: "A cell with no nucleus, whose DNA floats free in the cytoplasm. Bacteria are prokaryotic." },
      { term: "Nucleus", definition: "The part of a eukaryotic cell containing the DNA, which controls the cell's activities." },
      { term: "Cytoplasm", definition: "The jelly-like substance inside a cell where most chemical reactions take place." },
      { term: "Cell membrane", definition: "The layer around a cell that controls which substances enter and leave." },
      { term: "Mitochondria", definition: "The parts of a cell where aerobic respiration takes place, releasing energy." },
      { term: "Ribosomes", definition: "The parts of a cell where proteins are made." },
      { term: "Cell wall", definition: "A rigid outer layer made of cellulose in plants, which strengthens the cell and stops it bursting." },
      { term: "Chloroplast", definition: "The part of a plant cell containing chlorophyll, where photosynthesis takes place." },
      { term: "Permanent vacuole", definition: "A space in a plant cell filled with cell sap, which helps keep the cell firm." },
      { term: "Plasmid", definition: "A small ring of extra DNA found in bacterial cells, separate from the main loop." },
      { term: "Differentiation", definition: "The process by which a cell becomes specialised for a particular job." },
      { term: "Specialised cell", definition: "A cell whose structure is adapted to carry out one particular function." },
      { term: "Root hair cell", definition: "A plant cell with a long projection giving a large surface area for absorbing water and minerals." },
      { term: "Xylem", definition: "Dead hollow plant cells that carry water and minerals upwards from the roots." },
      { term: "Phloem", definition: "Living plant cells that transport dissolved sugars around the plant." },
      { term: "Micrometre", definition: "One millionth of a metre, written µm — the usual unit for the size of a cell." },
    ],
    examTips: [
      {
        tip: "Prokaryotic means NO nucleus — that is the whole definition",
        detail:
          "Not 'smaller', not 'simpler', though both are true. If a question asks how you know a cell is prokaryotic, the answer is the absence of a nucleus.",
      },
      {
        tip: "Say what a part DOES, not just its name",
        detail:
          "'Mitochondria' scores nothing on its own. 'Mitochondria, where aerobic respiration releases energy' scores. Almost every mark in this topic is for the function.",
      },
      {
        tip: "Link every adaptation to its job",
        detail:
          "'A sperm cell has many mitochondria' is half an answer. '...to release the energy needed to swim to the egg' is the whole one.",
      },
      {
        tip: "Not all plant cells have chloroplasts",
        detail:
          "Root cells have none, because there is no light underground. Questions use this to catch students who learned a list instead of understanding it.",
      },
      {
        tip: "Bacterial cell walls are not made of cellulose",
        detail:
          "Both bacteria and plants have a cell wall, but only the plant's is cellulose. Writing that a bacterium has a cellulose wall loses the mark.",
      },
      {
        tip: "Get the units right for size",
        detail:
          "Cells are measured in micrometres (µm), one millionth of a metre. Sub-cellular parts are often in nanometres. A number with the wrong unit is wrong.",
      },
    ],
    practice: [
      {
        question: "What type of cell has no nucleus?",
        accept: ["prokaryotic", "prokaryote", "a prokaryotic cell", "prokaryotic cell"],
        answer:
          "A prokaryotic cell. Its DNA sits free in the cytoplasm as a single loop rather than being enclosed. Bacteria are the example you need to know.",
      },
      {
        question: "What type of cell has its DNA enclosed in a nucleus?",
        accept: ["eukaryotic", "eukaryote", "a eukaryotic cell", "eukaryotic cell"],
        answer:
          "A eukaryotic cell. Plants, animals and fungi are all eukaryotes — so every cell in your body is eukaryotic.",
      },
      {
        question: "Which part of a cell is the site of aerobic respiration?",
        accept: ["mitochondria", "mitochondrion", "the mitochondria"],
        answer:
          "The mitochondria. Cells that need a lot of energy — muscle cells, sperm cells — contain far more of them, which is a favourite exam link.",
      },
      {
        question: "Which part of a cell makes proteins?",
        accept: ["ribosomes", "ribosome", "the ribosomes"],
        answer:
          "The ribosomes. They are found in both prokaryotic and eukaryotic cells, because every living cell needs to make proteins.",
      },
      {
        question: "What is a plant cell wall made of?",
        accept: ["cellulose"],
        answer:
          "Cellulose. Bacteria also have a cell wall but it is NOT cellulose — a distinction exam questions test directly.",
      },
      {
        question: "Which part of a plant cell contains chlorophyll?",
        accept: ["chloroplast", "chloroplasts", "the chloroplasts"],
        answer:
          "The chloroplasts. Note that root cells do not have any, because there is no light underground for photosynthesis.",
      },
      {
        question: "What is the name for a small ring of extra DNA found in bacteria?",
        accept: ["plasmid", "a plasmid", "plasmids"],
        answer:
          "A plasmid. It sits separately from the main loop of DNA and can be passed between bacteria, which is one way antibiotic resistance spreads.",
      },
      {
        question: "What is the process by which a cell becomes specialised called?",
        accept: ["differentiation", "differentiating"],
        answer:
          "Differentiation. Most animal cells differentiate early and lose the ability; many plant cells keep it for life, which is why a cutting can grow a whole new plant.",
      },
      {
        question: "Which plant tissue carries water upwards from the roots?",
        accept: ["xylem", "the xylem"],
        answer:
          "Xylem. It is made of dead, hollow cells strengthened with lignin, forming a continuous tube — being dead is what makes it an efficient pipe.",
      },
      {
        question: "Which plant tissue transports dissolved sugars around the plant?",
        accept: ["phloem", "the phloem"],
        answer:
          "Phloem. Unlike xylem it is made of LIVING cells, because moving sugar both up and down the plant requires energy.",
      },
      {
        question: "Which unit, one millionth of a metre, is used to measure cells?",
        accept: ["micrometre", "micrometer", "µm", "um", "micrometres", "microns"],
        answer:
          "The micrometre (µm). A typical animal cell is 10-100 µm across; a bacterium is around 1-5 µm.",
      },
      {
        question: "Give one adaptation of a root hair cell.",
        accept: ["long projection", "large surface area", "no chloroplasts", "thin wall", "big surface area", "many mitochondria", "surface area"],
        answer:
          "A long projection giving a large surface area for absorbing water and minerals. Always add WHY the adaptation helps — the reason carries the mark.",
      },
      {
        question: "True or false: every plant cell contains chloroplasts.",
        accept: ["false", "f"],
        answer:
          "False. Root cells have none, because no light reaches them. This is the standard trap for students who memorised a list of plant cell parts.",
      },
      {
        question: "Which part of the cell controls what enters and leaves it?",
        accept: ["cell membrane", "the cell membrane", "membrane", "plasma membrane"],
        answer:
          "The cell membrane. Note it is partially permeable — it lets some substances through and not others, which is the whole basis of the next topic.",
      },
      {
        question: "Explain why a sperm cell contains many mitochondria. Write two or three sentences.",
        answer:
          "Mitochondria are where aerobic respiration takes place, releasing energy from glucose. A sperm cell must swim a long distance to reach the egg, which needs a continuous supply of energy for the tail to beat. Having many mitochondria means it can release that energy fast enough to keep moving. Mark this one yourself: credit yourself for naming respiration AND linking it to swimming.",
      },
      {
        question: "Compare a prokaryotic and a eukaryotic cell. Give at least three differences.",
        answer:
          "A eukaryotic cell has a nucleus enclosing its DNA; a prokaryotic cell has none, and its DNA sits free in the cytoplasm as a single loop. Prokaryotes may also carry plasmids, which eukaryotes do not. Prokaryotic cells are far smaller, typically 1-5 µm against 10-100 µm. Prokaryotes also lack mitochondria and chloroplasts. Both do have cytoplasm, a cell membrane and ribosomes. Mark this one yourself: three clear differences is full marks, and mentioning a similarity as well shows real understanding.",
      },
      {
        question: "Which structure is found in a plant cell but NOT an animal cell?",
        choices: [
          "Cell wall",
          "Cell membrane",
          "Mitochondria",
          "Nucleus",
          "Ribosomes",
        ],
        accept: [
          "Cell wall",
        ],
        answer: "Plant cells have a cellulose cell wall, a permanent vacuole and usually chloroplasts. Membrane, mitochondria, nucleus and ribosomes are in both.",
      },
      {
        question: "Which of these is a PROKARYOTIC cell?",
        choices: [
          "A bacterial cell",
          "A human liver cell",
          "A plant root cell",
          "A yeast cell",
        ],
        accept: [
          "A bacterial cell",
        ],
        answer: "Prokaryotes have no nucleus and no membrane-bound organelles; their DNA is a single loop plus plasmids. Yeast is a fungus and so eukaryotic.",
      },
      {
        question: "Where does aerobic respiration mainly take place in a cell?",
        choices: [
          "The mitochondria",
          "The ribosomes",
          "The nucleus",
          "The cell membrane",
        ],
        accept: [
          "The mitochondria",
        ],
        answer: "Mitochondria release energy by aerobic respiration, so cells that need a lot of energy — muscle, sperm — contain large numbers of them.",
      },
      {
        question: "What is the function of the ribosomes?",
        choices: [
          "Protein synthesis",
          "Photosynthesis",
          "Controlling what enters the cell",
          "Storing genetic material",
        ],
        accept: [
          "Protein synthesis",
        ],
        answer: "Ribosomes build proteins from amino acids. The nucleus stores the genetic material that codes for those proteins.",
      },
      {
        question: "A root hair cell is adapted for absorbing water because it has:",
        choices: [
          "A long extension giving a large surface area",
          "Many chloroplasts",
          "A tail for movement",
          "A thick waxy cuticle",
        ],
        accept: [
          "A long extension giving a large surface area",
        ],
        answer: "Root hair cells have no chloroplasts — they are underground and get no light. The long projection increases surface area for absorption.",
      },
      {
        question: "Calculate how many bacteria, each 2 µm long, would stretch end to end across 1 mm.",
        accept: [
          "500",
        ],
        answer: "1 mm = 1000 µm. 1000 ÷ 2 = 500 bacteria.",
      },
      {
        question: "Calculate how many times wider a liver cell 25 µm across is than a bacterium 2.5 µm across.",
        accept: [
          "10",
          "10 times",
        ],
        answer: "25 ÷ 2.5 = 10. The liver cell is 10 times wider — a typical eukaryote-to-prokaryote gap.",
      },
      {
        question: "Work out the width in micrometres of a cell measuring 0.05 mm across.",
        accept: [
          "50",
          "50 um",
        ],
        answer: "1 mm = 1000 µm, so 0.05 × 1000 = 50 µm. That is a fairly large eukaryotic cell.",
      },
      {
        question: "A cell under the microscope has a cellulose cell wall, a permanent vacuole and a nucleus, but no chloroplasts at all. Suggest which part of the plant it was taken from.",
        accept: [
          "root",
          "the root",
          "roots",
          "a root",
          "root cell",
        ],
        answer: "Cellulose wall and permanent vacuole make it a plant cell, but no chloroplasts means it never receives light — so it came from the root.",
      },
      {
        question: "Sperm cells are packed with mitochondria. Name the process happening inside them that supplies the energy for the tail to beat.",
        accept: [
          "aerobic respiration",
          "respiration",
        ],
        answer: "Mitochondria are the site of aerobic respiration, which transfers the energy the tail needs to keep swimming.",
      },
      {
        question: "Which structure is found in BOTH a bacterial cell and a plant cell?",
        choices: [
          "Cell wall",
          "Nucleus",
          "Chloroplast",
          "Permanent vacuole",
          "Mitochondria",
        ],
        accept: [
          "cell wall",
        ],
        answer: "Both have a cell wall, though the bacterial one is not made of cellulose. Bacteria have no nucleus, chloroplasts, vacuole or mitochondria.",
      },
      {
        question: "A model cell is a cube with sides of 2 mm. Calculate its surface area to volume ratio as a single number.",
        accept: [
          "3",
          "3:1",
        ],
        answer: "Surface area = 6 × 2 × 2 = 24 mm². Volume = 2 × 2 × 2 = 8 mm³. Ratio = 24 ÷ 8 = 3, so 3:1.",
      },
      {
        question: "Calculate how many times greater the volume of a cube-shaped eukaryotic cell of side 100 µm is than a cube-shaped prokaryotic cell of side 2 µm.",
        accept: [
          "125000",
          "125 000",
          "1.25 x 10^5",
        ],
        answer: "The side is 100 ÷ 2 = 50 times longer. Volume scales with the cube of length, so 50³ = 125 000 times greater.",
      },
      {
        question: "A drawing of a plant cell measures 90 mm across. The real cell is 60 µm across. Calculate the magnification of the drawing.",
        accept: [
          "1500",
          "x1500",
          "1500x",
        ],
        answer: "Convert to the same unit: 90 mm = 90 000 µm. Magnification = image ÷ real = 90 000 ÷ 60 = 1500.",
      },
      {
        question: "Xylem is made of dead hollow cells; phloem is made of living cells. A poison stops all respiration in a plant stem. Name the transport tissue that stops working because of it.",
        accept: [
          "phloem",
          "the phloem",
        ],
        answer: "Phloem cells are alive and need energy from respiration to move sugars, so phloem fails. Xylem cells are already dead and water is pulled up without cell energy, so xylem carries on.",
      },
      {
        question: "A palisade cell contains 40 chloroplasts. A spongy mesophyll cell from the same leaf contains 8. Calculate the percentage decrease in chloroplast number.",
        accept: [
          "80",
          "80%",
        ],
        answer: "Decrease = 40 − 8 = 32. Percentage = 32 ÷ 40 × 100 = 80%.",
      },
      {
        question: "Explain why a bacterium can respire even though it has no mitochondria. Write two or three sentences.",
        answer: "Mitochondria are one place respiration can happen, not the only one. A bacterium carries the enzymes for respiration in its cytoplasm and on the inside of its cell membrane, so the reactions still take place and energy is still transferred. Having no mitochondria is part of being prokaryotic, not a sign the cell is inactive. (Mark this one yourself.)",
      },
      {
        question: "Explain why a large surface area to volume ratio matters to a cell, and why this puts a limit on how big one cell can grow.",
        answer: "Substances enter and leave across the surface, but they are used up and produced throughout the volume. As a cell gets bigger its volume grows faster than its surface area, so the ratio falls and the membrane can no longer supply the inside fast enough. That is why cells stay small and organisms get bigger by having more cells rather than larger ones. (Mark this one yourself.)",
      },
      {
        question: "Explain why finding a cell wall is not enough to prove a cell came from a plant.",
        answer: "Bacteria and fungi have cell walls too, and the bacterial wall is not made of cellulose. To call a cell a plant cell you need the whole set: a nucleus, a cellulose wall, a permanent vacuole, and usually chloroplasts. A wall on its own only tells you the cell is not an animal cell. (Mark this one yourself.)",
      },
      {
        question: "Explain what differentiation is, and why most plant cells keep the ability to differentiate throughout life while most animal cells lose it.",
        answer: "Differentiation is a cell becoming specialised for a particular job by developing different structures. Most animal cells differentiate early and afterwards only divide to repair or replace, so the adult body relies on stem cells for new cell types. Plants keep growing new roots, shoots and leaves all their lives, so many plant cells stay able to differentiate and can regrow a whole plant from a cutting. (Mark this one yourself.)",
      },
      {
        question: "Where in a cell do most chemical reactions take place?",
        choices: [
          "Nucleus",
          "Cytoplasm",
          "Cell membrane",
          "Ribosomes",
        ],
        accept: [
          "Cytoplasm",
        ],
        answer: "Cytoplasm, the jelly inside the cell where most chemical reactions happen, controlled by enzymes.",
      },
      {
        question: "Which part of an animal cell controls the cell's activities?",
        choices: [
          "Mitochondria",
          "Cytoplasm",
          "Nucleus",
          "Cell membrane",
        ],
        accept: [
          "Nucleus",
        ],
        answer: "Nucleus, because it contains the DNA, which carries the instructions for everything the cell does.",
      },
      {
        question: "What does the permanent vacuole of a plant cell contain?",
        choices: [
          "Chlorophyll",
          "DNA",
          "Cellulose",
          "Cell sap",
        ],
        accept: [
          "Cell sap",
        ],
        answer: "Cell sap, a solution of sugars and salts that helps keep the plant cell firm.",
      },
      {
        question: "Where is the main loop of DNA found in a bacterial cell?",
        choices: [
          "Free in the cytoplasm",
          "In a nucleus",
          "In the cell wall",
          "In the mitochondria",
        ],
        accept: [
          "Free in the cytoplasm",
        ],
        answer: "Free in the cytoplasm, as a single loop, because bacteria are prokaryotes and have no nucleus.",
      },
      {
        question: "What is the typical length of a bacterial cell?",
        choices: [
          "1–5 nm",
          "10–100 µm",
          "1–5 µm",
          "1–5 mm",
        ],
        accept: [
          "1–5 µm",
        ],
        answer: "1–5 µm, far smaller than a typical eukaryotic cell, which is 10–100 µm across.",
      },
      {
        question: "Which cell has a tail, many mitochondria and enzymes in its head?",
        choices: [
          "Nerve cell",
          "Muscle cell",
          "Root hair cell",
          "Sperm cell",
        ],
        accept: [
          "Sperm cell",
        ],
        answer: "Sperm cell: the tail swims, mitochondria release energy, and head enzymes digest into the egg.",
      },
      {
        question: "Which specialised cell is very long with branched endings?",
        choices: [
          "Nerve cell",
          "Sperm cell",
          "Muscle cell",
          "Xylem cell",
        ],
        accept: [
          "Nerve cell",
        ],
        answer: "Nerve cell, long to carry impulses a long way, with branched ends to connect to other cells.",
      },
      {
        question: "Why do muscle cells contain many mitochondria?",
        choices: [
          "To make proteins",
          "To release energy",
          "To store water",
          "To photosynthesise",
        ],
        accept: [
          "To release energy",
        ],
        answer: "To release energy by aerobic respiration, which the protein fibres need to contract.",
      },
      {
        question: "Why do root hair cells have no chloroplasts?",
        choices: [
          "They are dead",
          "They are too small",
          "No light underground",
          "They have no nucleus",
        ],
        accept: [
          "No light underground",
        ],
        answer: "No light underground, so chloroplasts there would be useless for photosynthesis.",
      },
      {
        question: "What kind of cells make up xylem tubes?",
        choices: [
          "Dead, hollow cells",
          "Living cells",
          "Cells full of starch",
          "Cells with a tail",
        ],
        accept: [
          "Dead, hollow cells",
        ],
        answer: "Dead, hollow cells joined end to end to form a continuous tube; phloem is the living one.",
      },
      {
        question: "Which structure do animal cells and bacterial cells both have?",
        choices: [
          "Nucleus",
          "Cell wall",
          "Mitochondria",
          "Cell membrane",
        ],
        accept: [
          "Cell membrane",
        ],
        answer: "Cell membrane: every cell has one. Bacteria lack a nucleus and mitochondria; animal cells lack a wall.",
      },
      {
        question: "A cell has a nucleus and mitochondria but no cell wall. What type of cell is it?",
        choices: [
          "A plant cell",
          "An animal cell",
          "A bacterial cell",
          "A root hair cell",
        ],
        accept: [
          "An animal cell",
        ],
        answer: "An animal cell: plant cells and bacteria both have a cell wall, and bacteria have no nucleus.",
      },
      {
        question: "A cell is 40 µm across. What is that in millimetres?",
        choices: [
          "0.4",
          "4",
          "0.04",
          "40 000",
        ],
        accept: [
          "0.04",
        ],
        answer: "0.04, because 1 mm = 1000 µm, so 40 ÷ 1000 = 0.04 mm.",
      },
      {
        question: "Which structure is found in both prokaryotic and eukaryotic cells?",
        choices: [
          "Ribosomes",
          "Nucleus",
          "Mitochondria",
          "Chloroplasts",
        ],
        accept: [
          "Ribosomes",
        ],
        answer: "Ribosomes, because every living cell must make proteins; prokaryotes have no nucleus or mitochondria.",
      },
      {
        question: "What is the job of the cell wall in a plant cell?",
        choices: [
          "Controls what enters",
          "Strengthens the cell",
          "Makes proteins",
          "Releases energy",
        ],
        accept: [
          "Strengthens the cell",
        ],
        answer: "Strengthens the cell and stops it bursting; it is the membrane that controls what enters.",
      },
      {
        question: "Which structure does a yeast cell have that a bacterial cell does not?",
        choices: [
          "Cell wall",
          "Nucleus",
          "Ribosomes",
          "Cell membrane",
        ],
        accept: [
          "Nucleus",
        ],
        answer: "Yeast is a fungus, so it is eukaryotic and keeps its DNA in a nucleus. Both yeast and bacteria have a cell wall, membrane and ribosomes.",
      },
      {
        question: "Which feature of xylem vessels lets water flow up them without blockage?",
        choices: [
          "Sieve plates",
          "Living cytoplasm",
          "No end walls",
          "Many chloroplasts",
        ],
        accept: [
          "No end walls",
        ],
        answer: "Xylem cells are dead and their end walls break down, forming continuous hollow tubes. Sieve plates belong to phloem, not xylem.",
      },
      {
        question: "What are the perforated end walls between phloem cells called?",
        choices: [
          "Sieve plates",
          "Guard cells",
          "Lignin rings",
          "Cell plates",
        ],
        accept: [
          "Sieve plates",
        ],
        answer: "Sieve plates have pores that let dissolved sugars pass from one living phloem cell to the next. Lignin strengthens xylem instead.",
      },
      {
        question: "Why does the head of a sperm cell carry enzymes?",
        choices: [
          "To release energy",
          "To build the tail",
          "To copy its DNA",
          "To digest the egg coat",
        ],
        accept: [
          "To digest the egg coat",
        ],
        answer: "The enzymes digest a way through the egg's outer layer so the nucleus can enter. Energy for swimming comes from mitochondria, not these enzymes.",
      },
      {
        question: "Why do nerve cells have branched endings?",
        choices: [
          "To absorb water",
          "To store glucose",
          "To link to many cells",
          "To contract quickly",
        ],
        accept: [
          "To link to many cells",
        ],
        answer: "Branched endings let one nerve cell pass impulses to many other cells. Contracting is what muscle cells are adapted for.",
      },
      {
        question: "What do muscle cells contain that lets them contract?",
        choices: [
          "Protein fibres",
          "Cellulose fibres",
          "Plasmids",
          "Chloroplasts",
        ],
        accept: [
          "Protein fibres",
        ],
        answer: "Muscle cells have protein filaments that slide over each other to shorten the cell, plus many mitochondria for energy. Cellulose is only in plant cell walls.",
      },
      {
        question: "A plant cell with a full permanent vacuole is described as what?",
        choices: [
          "Flaccid",
          "Plasmolysed",
          "Turgid",
          "Lysed",
        ],
        accept: [
          "Turgid",
        ],
        answer: "Cell sap pushes the membrane against the wall, making the cell firm, or turgid. Flaccid cells have lost water and gone soft.",
      },
      {
        question: "When do most animal cells differentiate?",
        choices: [
          "Throughout life",
          "Early in development",
          "Only after injury",
          "Only in old age",
        ],
        accept: [
          "Early in development",
        ],
        answer: "Most animal cells specialise at an early stage and then lose the ability. Many plant cells can differentiate throughout life.",
      },
      {
        question: "In mature animals, what is cell division mainly used for?",
        choices: [
          "Rapid growth",
          "Making new organs",
          "Repair and replacement",
          "Becoming stem cells",
        ],
        accept: [
          "Repair and replacement",
        ],
        answer: "Adult animals have mostly stopped growing, so mitosis mainly repairs damage and replaces worn-out cells such as skin and blood cells.",
      },
      {
        question: "Where are the ribosomes found in a bacterial cell?",
        choices: [
          "In the nucleus",
          "In the cytoplasm",
          "In the mitochondria",
          "In the cell wall",
        ],
        accept: [
          "In the cytoplasm",
        ],
        answer: "Bacteria are prokaryotes: they have no nucleus and no mitochondria, so their ribosomes sit free in the cytoplasm. The cell wall is outside the membrane.",
      },
      {
        question: "Which of these is a typical width for an animal cell?",
        choices: [
          "0.2 µm",
          "20 µm",
          "2 mm",
          "20 nm",
        ],
        accept: [
          "20 µm",
        ],
        answer: "Most animal cells are tens of micrometres across. Bacteria are only a few µm, 20 nm is ribosome scale, and 2 mm would be visible to the naked eye.",
      },
    ],
    misconceptions: [
      {
        wrong: "Plant cells have a cell wall and animal cells have a membrane.",
        right:
          "Plant cells have BOTH — a membrane inside a cell wall. The wall is an addition, not a replacement.",
      },
      {
        wrong: "Bacteria have a cellulose cell wall like plants.",
        right:
          "Bacteria do have a cell wall, but it is not made of cellulose. Only plant cell walls are.",
      },
      {
        wrong: "All plant cells photosynthesise.",
        right:
          "Only cells with chloroplasts can, and root cells have none — there is no light underground.",
      },
      {
        wrong: "Prokaryotic just means 'a simple cell'.",
        right:
          "It means specifically that there is no nucleus. Prokaryotic cells are perfectly capable of respiration, reproduction and movement.",
      },
      {
        wrong: "Mitochondria make energy.",
        right:
          "Energy cannot be made. Mitochondria RELEASE energy stored in glucose, by respiration. Examiners mark 'makes energy' as wrong.",
      },
    ],
  },

  "biology/cell-transport": {
    summary:
      "Substances have to get into and out of cells: oxygen and glucose in, carbon dioxide and urea out. This topic covers the three ways that happens — diffusion, osmosis and active transport — and why the shape of an exchange surface matters so much. Osmosis is the one students most often get backwards, so it is worth being precise about the wording.",
    keyFacts: [
      {
        heading: "Diffusion",
        points: [
          "Diffusion is the spreading out of particles from a HIGH concentration to a LOW one, down a concentration gradient.",
          "It is a passive process — it needs no energy from the cell.",
          "Examples: oxygen and carbon dioxide in gas exchange, urea from cells into the blood.",
          "The rate of diffusion increases with a steeper concentration gradient, a higher temperature, and a larger surface area.",
          "It also increases when the distance to travel is shorter, which is why exchange surfaces are thin.",
        ],
      },
      {
        heading: "Osmosis",
        diagrams: [
          "osmosis",
        ],
        points: [
          "Osmosis is the movement of WATER only, through a partially permeable membrane.",
          "Water moves from a DILUTE solution (high water concentration) to a CONCENTRATED one (low water concentration).",
          "Like diffusion it is passive and needs no energy.",
          "A plant cell in dilute solution takes in water and becomes TURGID; the wall stops it bursting.",
          "A plant cell losing water becomes FLACCID, and eventually PLASMOLYSED as the membrane pulls away from the wall.",
          "An animal cell has no wall, so in dilute solution it can swell and burst — LYSIS.",
        ],
      },
      {
        heading: "Active transport",
        points: [
          "Active transport moves substances AGAINST the concentration gradient, from low to high.",
          "It requires ENERGY from respiration, which is what separates it from the other two.",
          "Root hair cells use it to absorb mineral ions from very dilute soil water.",
          "The gut uses it to absorb glucose when the concentration in the gut is already lower than in the blood.",
          "Cells doing a lot of active transport contain many mitochondria to supply the energy.",
        ],
      },
      {
        heading: "Exchange surfaces",
        points: [
          "A single-celled organism has a large surface area to volume ratio, so diffusion alone is enough.",
          "Larger organisms have a small surface area to volume ratio, so they need specialised exchange surfaces and a transport system.",
          "Effective exchange surfaces are LARGE in area, THIN, have a good blood supply, and in animals are ventilated.",
          "Examples: alveoli in the lungs, villi in the small intestine, gills in fish, root hairs and leaves in plants.",
          "Surface area to volume ratio = total surface area ÷ volume.",
        ],
      },
    ],
    flashcards: [
      { term: "Diffusion", definition: "The passive spreading of particles from a high concentration to a low concentration." },
      { term: "Concentration gradient", definition: "The difference in concentration between two regions, which drives diffusion." },
      { term: "Osmosis", definition: "The movement of water through a partially permeable membrane, from a dilute to a more concentrated solution." },
      { term: "Partially permeable membrane", definition: "A membrane that lets some substances through but not others." },
      { term: "Active transport", definition: "The movement of substances against a concentration gradient, using energy from respiration." },
      { term: "Turgid", definition: "A plant cell that has taken in water and is firm, pushing against its cell wall." },
      { term: "Flaccid", definition: "A plant cell that has lost water and is soft, no longer pressing against its wall." },
      { term: "Plasmolysis", definition: "When a plant cell loses so much water that the membrane pulls away from the cell wall." },
      { term: "Lysis", definition: "When an animal cell takes in so much water that it bursts." },
      { term: "Surface area to volume ratio", definition: "Total surface area divided by volume — it falls as an organism gets larger." },
      { term: "Exchange surface", definition: "A surface adapted for substances to pass in and out efficiently, such as the alveoli." },
      { term: "Alveoli", definition: "Tiny air sacs in the lungs that provide a large, thin, well-supplied surface for gas exchange." },
      { term: "Villi", definition: "Finger-like projections in the small intestine that increase the surface area for absorption." },
      { term: "Passive process", definition: "A process that needs no energy from the cell, such as diffusion and osmosis." },
      { term: "Isotonic", definition: "A solution with the same concentration as the cell contents, so there is no net movement of water." },
    ],
    examTips: [
      {
        tip: "Osmosis moves WATER, not solute",
        detail:
          "Writing 'the sugar moves into the cell by osmosis' is wrong. Osmosis is water only, through a partially permeable membrane.",
      },
      {
        tip: "Say 'dilute to concentrated', and mean the solution",
        detail:
          "Water moves from where there is more water to where there is less. Saying 'high to low concentration' without saying of WHAT is where most students lose the mark.",
      },
      {
        tip: "Active transport is the one that needs energy",
        detail:
          "If a question mentions moving against the gradient, or mentions mitochondria, it is active transport. That is the whole distinction.",
      },
      {
        tip: "Give the FOUR features of a good exchange surface",
        detail:
          "Large surface area, thin, good blood supply, ventilated. Most questions want at least two, and each must be linked to why it helps.",
      },
      {
        tip: "Show the working for percentage change",
        detail:
          "(change in mass ÷ starting mass) × 100. Always use the STARTING mass as the denominator, and keep the minus sign if the mass fell.",
      },
      {
        tip: "Remember which cell bursts",
        detail:
          "Animal cells burst in dilute solution because they have no wall. Plant cells do not, because the cellulose wall resists the pressure.",
      },
    ],
    workedExamples: [
      {
        question:
          "A piece of potato has a mass of 4.0 g. After an hour in distilled water its mass is 4.6 g. Calculate the percentage change in mass.",
        steps: [
          "Find the change in mass: 4.6 − 4.0 = 0.6 g.",
          "Percentage change = (change ÷ STARTING mass) × 100.",
          "= (0.6 ÷ 4.0) × 100.",
          "0.6 ÷ 4.0 = 0.15, and 0.15 × 100 = 15%. The mass rose, so water entered the potato by osmosis.",
        ],
        answer: "+15% — water moved into the potato cells",
      },
      {
        question:
          "A cube of agar has sides of 2 cm. Calculate its surface area to volume ratio.",
        steps: [
          "Surface area of a cube = 6 × side² = 6 × 2² = 6 × 4 = 24 cm².",
          "Volume of a cube = side³ = 2³ = 8 cm³.",
          "Ratio = surface area ÷ volume = 24 ÷ 8.",
          "= 3, usually written 3:1. A larger cube would give a SMALLER ratio, which is why big organisms need exchange surfaces.",
        ],
        answer: "3:1",
      },
    ],
    practice: [
      {
        question: "What is the movement of particles from a high to a low concentration called?",
        accept: ["diffusion"],
        answer:
          "Diffusion. It is passive, meaning it needs no energy from the cell — the particles' own random movement does the work.",
      },
      {
        question: "What is the movement of water through a partially permeable membrane called?",
        accept: ["osmosis"],
        answer:
          "Osmosis. Note it is WATER only. Saying that sugar or salt moves by osmosis is one of the most common errors in the whole subject.",
      },
      {
        question: "Which transport process requires energy from respiration?",
        accept: ["active transport", "active"],
        answer:
          "Active transport. It moves substances AGAINST the concentration gradient, which cannot happen without an energy input.",
      },
      {
        question: "A plant cell that has taken in water and become firm is described as ______.",
        accept: ["turgid"],
        answer:
          "Turgid. The cellulose cell wall resists the pressure, which is what stops the cell bursting and what keeps a plant standing up.",
      },
      {
        question: "What is it called when a plant cell loses so much water that the membrane pulls away from the wall?",
        accept: ["plasmolysis", "plasmolysed", "plasmolyse"],
        answer:
          "Plasmolysis. It is the plant equivalent of severe dehydration, and it is why a plant left unwatered wilts and then collapses.",
      },
      {
        question: "A potato piece starts at 5.0 g and ends at 5.5 g. Calculate the percentage change in mass. Give the number only.",
        accept: ["10", "10%"],
        answer:
          "+10%. Change = 0.5 g; (0.5 ÷ 5.0) × 100 = 10%. Always divide by the STARTING mass, not the final one.",
      },
      {
        question: "A potato piece starts at 4.0 g and ends at 3.4 g. Calculate the percentage change in mass. Give the number only, including the minus sign.",
        accept: ["-15", "-15%"],
        answer:
          "−15%. Change = 3.4 − 4.0 = −0.6 g; (−0.6 ÷ 4.0) × 100 = −15%. The minus sign matters: it shows water LEFT the cells by osmosis.",
      },
      {
        question: "Calculate the surface area to volume ratio of a cube with sides of 3 cm. Give the number only.",
        accept: ["2"],
        answer:
          "2, usually written 2:1. Surface area = 6 × 3² = 54 cm²; volume = 3³ = 27 cm³; 54 ÷ 27 = 2. Note it is smaller than a 2 cm cube's 3:1.",
      },
      {
        question: "Which cells in a plant use active transport to absorb minerals from the soil?",
        accept: ["root hair cells", "root hair cell", "root hairs", "root cells"],
        answer:
          "Root hair cells. Soil water is more dilute than the cell contents, so minerals must be moved against the gradient — which needs energy.",
      },
      {
        question: "Name the tiny air sacs in the lungs where gas exchange happens.",
        accept: ["alveoli", "alveolus", "the alveoli"],
        answer:
          "The alveoli. They are the classic exchange surface: huge total area, one cell thick, a rich blood supply, and constantly ventilated.",
      },
      {
        question: "Name the finger-like projections in the small intestine that increase surface area.",
        accept: ["villi", "villus", "the villi"],
        answer:
          "The villi (and microvilli on top of them). Together they give the small intestine an absorbing surface of roughly the area of a tennis court.",
      },
      {
        question: "Does the surface area to volume ratio increase or decrease as an organism gets bigger?",
        accept: ["decrease", "decreases", "falls", "fall", "goes down", "smaller", "reduces"],
        answer:
          "It decreases. That is exactly why large organisms need exchange surfaces and transport systems, while a single-celled organism manages by diffusion alone.",
      },
      {
        question: "Give one factor that increases the rate of diffusion.",
        accept: ["temperature", "surface area", "concentration gradient", "steeper gradient", "shorter distance", "thinner", "higher temperature", "larger surface area"],
        answer:
          "A steeper concentration gradient, a higher temperature, a larger surface area, or a shorter distance to travel. Exchange surfaces are designed around all four.",
      },
      {
        question: "True or false: osmosis requires energy from respiration.",
        accept: ["false", "f"],
        answer:
          "False. Osmosis and diffusion are both passive. Only ACTIVE transport needs energy, which is the reason for the name.",
      },
      {
        question: "Explain why an animal cell bursts in pure water but a plant cell does not. Write two or three sentences.",
        answer:
          "In pure water, water enters both cells by osmosis because the cell contents are more concentrated than the outside. An animal cell has only a membrane, which cannot resist the increasing pressure, so it swells and bursts. A plant cell has a rigid cellulose cell wall outside its membrane, which pushes back once the cell is turgid and stops any more water entering. Mark this one yourself: credit yourself for naming osmosis and for the cell wall resisting pressure.",
      },
      {
        question: "Explain why the small intestine is well adapted for absorbing digested food.",
        answer:
          "It is very long and its wall is folded into villi, each covered in microvilli, giving an enormous surface area for absorption. The villi walls are only one cell thick, so the distance for diffusion is very short. Each villus has a rich blood supply that carries absorbed molecules away immediately, keeping the concentration inside low and so maintaining a steep concentration gradient. Mark this one yourself: large area, thin, good blood supply — you need at least two of the three, each linked to WHY it helps.",
      },
      {
        question: "Which process moves substances from a HIGH to a LOW concentration without using energy?",
        choices: [
          "Diffusion",
          "Active transport",
          "Mitosis",
          "Translocation",
        ],
        accept: [
          "Diffusion",
        ],
        answer: "Diffusion is passive and moves down the concentration gradient. Active transport goes against the gradient and needs energy from respiration.",
      },
      {
        question: "Osmosis is the movement of:",
        choices: [
          "Water through a partially permeable membrane",
          "Any solute through a membrane",
          "Oxygen into the bloodstream only",
          "Glucose against a concentration gradient",
        ],
        accept: [
          "Water through a partially permeable membrane",
        ],
        answer: "Osmosis is specifically water, moving from a dilute solution to a more concentrated one through a partially permeable membrane.",
      },
      {
        question: "Which process requires energy from respiration?",
        choices: [
          "Active transport",
          "Diffusion",
          "Osmosis",
          "Evaporation",
        ],
        accept: [
          "Active transport",
        ],
        answer: "Active transport moves substances against the concentration gradient, which is why it needs energy and why cells doing it have many mitochondria.",
      },
      {
        question: "A plant cell placed in pure water will:",
        choices: [
          "Become turgid",
          "Become flaccid",
          "Burst immediately",
          "Lose all its water",
        ],
        accept: [
          "Become turgid",
        ],
        answer: "Water enters by osmosis and the cell becomes turgid. The cell wall stops it bursting, which is what happens to an animal cell in the same situation.",
      },
      {
        question: "Which change would INCREASE the rate of diffusion?",
        choices: [
          "A steeper concentration gradient",
          "A thicker exchange surface",
          "A smaller surface area",
          "A lower temperature",
        ],
        accept: [
          "A steeper concentration gradient",
        ],
        answer: "Rate rises with a steeper gradient, larger surface area, shorter diffusion distance and higher temperature.",
      },
      {
        question: "Calculate the surface area to volume ratio of a cube-shaped organism with sides of 6 mm. Give the number only.",
        accept: [
          "1",
          "1:1",
        ],
        answer: "Surface area = 6 × 6 × 6 = 216 mm². Volume = 6 × 6 × 6 = 216 mm³. Ratio = 216 ÷ 216 = 1.",
      },
      {
        question: "A bag of visking tubing filled with concentrated sugar solution is left in distilled water and gains mass. Name the process responsible.",
        accept: [
          "osmosis",
        ],
        answer: "Visking tubing is partially permeable, so water moves in from the dilute outside to the concentrated inside. That is osmosis — only water crosses, not the sugar.",
      },
      {
        question: "Glucose is still absorbed from the small intestine when the concentration in the gut is LOWER than in the blood. Name the transport process being used.",
        accept: [
          "active transport",
        ],
        answer: "Moving glucose from low to high concentration is against the gradient, so it cannot be diffusion. Active transport uses energy from respiration to pump it across.",
      },
      {
        question: "Which feature of an alveolus most directly shortens the distance oxygen has to diffuse?",
        choices: [
          "A wall one cell thick",
          "A very large total surface area",
          "A rich blood supply",
          "Being ventilated by breathing",
          "A moist lining",
        ],
        accept: [
          "a wall one cell thick",
        ],
        answer: "Diffusion is faster over a shorter distance, and the one-cell-thick wall is what makes the distance short. The other features help by raising surface area or keeping the gradient steep, not by shortening the path.",
      },
      {
        question: "Work out the final mass of a potato cylinder that starts at 2.50 g and gains 4% in mass.",
        accept: [
          "2.6",
          "2.60",
        ],
        answer: "4% of 2.50 g = 0.10 g. Final mass = 2.50 + 0.10 = 2.60 g.",
      },
      {
        question: "A piece of potato is placed in a sugar solution of exactly the same concentration as its cytoplasm. State what happens to its mass.",
        accept: [
          "no change",
          "nothing",
          "stays the same",
          "it stays the same",
          "no change in mass",
          "unchanged",
        ],
        answer: "There is no water potential difference, so water enters and leaves at the same rate. The mass stays the same — this is the point where the osmosis graph crosses zero.",
      },
      {
        question: "Calculate how many times greater the surface area to volume ratio of a 1 mm cube is than that of a 5 mm cube.",
        accept: [
          "5",
          "5 times",
        ],
        answer: "1 mm cube: 6 ÷ 1 = 6. 5 mm cube: 150 ÷ 125 = 1.2. 6 ÷ 1.2 = 5 times greater — which is why small organisms can rely on diffusion and large ones cannot.",
      },
      {
        question: "Potato cylinder A falls from 3.20 g to 2.88 g in solution 1. Cylinder B rises from 3.20 g to 3.36 g in solution 2. Work out both percentage changes, then name the solution (1 or 2) that was more dilute than the potato cells.",
        accept: [
          "2",
          "solution 2",
          "the second",
          "second",
        ],
        answer: "A: −0.32 ÷ 3.20 × 100 = −10%. B: +0.16 ÷ 3.20 × 100 = +5%. B gained water, so water moved in — solution 2 must have been more dilute than the cell contents.",
      },
      {
        question: "One alveolus has a surface area of about 0.14 mm² and an adult has around 500 million of them. Calculate the total alveolar surface area in m².",
        accept: [
          "70",
          "70 m2",
        ],
        answer: "0.14 × 500 000 000 = 70 000 000 mm². There are 1 000 000 mm² in 1 m², so 70 000 000 ÷ 1 000 000 = 70 m².",
      },
      {
        question: "A dye diffuses 12 mm through agar in 8 minutes at 20 °C, and 12 mm in 5 minutes at 40 °C. Calculate the increase in the rate of diffusion, in mm per minute.",
        accept: [
          "0.9",
        ],
        answer: "Rate at 20 °C = 12 ÷ 8 = 1.5 mm/min. Rate at 40 °C = 12 ÷ 5 = 2.4 mm/min. Increase = 2.4 − 1.5 = 0.9 mm/min, because warmer particles have more kinetic energy.",
      },
      {
        question: "In an osmosis practical the percentage change in mass was +6% at 0.0 mol/dm³ sucrose, +2% at 0.2, −3% at 0.4 and −8% at 0.6. Estimate, to one decimal place, the concentration in mol/dm³ at which there would be no change in mass.",
        accept: [
          "0.3",
        ],
        answer: "The line crosses zero between 0.2 (+2%) and 0.4 (−3%) — a fall of 5% across 0.2 mol/dm³. Zero is 2/5 of the way along: 0.2 + 0.08 = 0.28, so about 0.3 mol/dm³. That concentration matches the cell contents.",
      },
      {
        question: "Explain why active transport stops when a cell runs out of oxygen, but osmosis carries on.",
        answer: "Active transport moves substances against the concentration gradient, which needs energy transferred by respiration — and without oxygen aerobic respiration stops, so the pumps have nothing to run on. Osmosis is passive: the water moves down its own gradient without the cell spending anything. That is why root hair cells in waterlogged soil stop taking up minerals long before they stop taking up water. (Mark this one yourself.)",
      },
      {
        question: "Explain why a single-celled amoeba needs no lungs or blood system, but a mouse does.",
        answer: "The amoeba is tiny, so its surface area is enormous compared with its volume and every part of it is close to the outside — diffusion alone supplies oxygen fast enough. A mouse has a much smaller surface area to volume ratio and cells buried deep inside, so diffusion across its skin could never keep up. It therefore needs lungs to give a large thin exchange surface and a blood system to carry the oxygen the rest of the way. (Mark this one yourself.)",
      },
      {
        question: "A plant cell is left in concentrated sugar solution. Explain what happens to it and what the cell wall does.",
        answer: "The solution outside is more concentrated than the cytoplasm, so water leaves the cell by osmosis and the vacuole shrinks. The cell first goes flaccid and then plasmolysed, with the membrane pulling away from the wall. The wall itself is rigid and stays roughly where it is, which is why a plasmolysed plant cell keeps its shape instead of collapsing the way an animal cell would. (Mark this one yourself.)",
      },
      {
        question: "In the potato osmosis practical, explain why each cylinder must be blotted dry before it is reweighed.",
        answer: "Surface water left on a cylinder adds mass that has nothing to do with water moving into or out of the cells, so the percentage change would be too positive. Blotting removes it and makes the reading a measure of osmosis alone. Every cylinder must be blotted the same way, or the comparison between concentrations is not fair. (Mark this one yourself.)",
      },
      {
        question: "Oxygen moves from the alveoli into the blood by which process?",
        choices: [
          "Diffusion",
          "Osmosis",
          "Active transport",
          "Translocation",
        ],
        accept: [
          "Diffusion",
        ],
        answer: "Diffusion, from a high oxygen concentration in the air to a lower one in the blood.",
      },
      {
        question: "In osmosis, water moves from which kind of solution to which?",
        choices: [
          "Concentrated → dilute",
          "Dilute → concentrated",
          "Only out of cells",
          "Against the gradient",
        ],
        accept: [
          "Dilute → concentrated",
        ],
        answer: "Dilute → concentrated: from high water concentration to low, through a partially permeable membrane.",
      },
      {
        question: "What happens to a red blood cell placed in pure water?",
        choices: [
          "It becomes turgid",
          "It shrivels up",
          "It swells and bursts",
          "It is plasmolysed",
        ],
        accept: [
          "It swells and bursts",
        ],
        answer: "It swells and bursts (lysis): water enters by osmosis and an animal cell has no wall to stop it.",
      },
      {
        question: "A plant cell is placed in a concentrated salt solution. It becomes:",
        choices: [
          "Turgid",
          "Flaccid",
          "Lysed",
          "Swollen",
        ],
        accept: [
          "Flaccid",
        ],
        answer: "Flaccid, because it loses water by osmosis into the more concentrated solution outside.",
      },
      {
        question: "Which process moves mineral ions into root hairs from very dilute soil water?",
        choices: [
          "Diffusion",
          "Osmosis",
          "Transpiration",
          "Active transport",
        ],
        accept: [
          "Active transport",
        ],
        answer: "Active transport, because the ions move against the gradient, using energy from respiration.",
      },
      {
        question: "Why do cells that carry out a lot of active transport have many mitochondria?",
        choices: [
          "To release energy",
          "To make water",
          "To store ions",
          "To add surface area",
        ],
        accept: [
          "To release energy",
        ],
        answer: "To release energy by respiration, which active transport needs to move substances against the gradient.",
      },
      {
        question: "What is the surface area to volume ratio of a cube with 1 cm sides?",
        choices: [
          "1",
          "6",
          "1/6",
          "4",
        ],
        accept: [
          "6",
        ],
        answer: "6, because surface area = 6 × 1 × 1 = 6 cm² and volume = 1 cm³, so 6 ÷ 1 = 6.",
      },
      {
        question: "A cube has a surface area of 54 cm² and a volume of 27 cm³. What is its SA:V ratio?",
        choices: [
          "0.5",
          "81",
          "2",
          "27",
        ],
        accept: [
          "2",
        ],
        answer: "2, because surface area ÷ volume = 54 ÷ 27 = 2.",
      },
      {
        question: "A potato piece goes from 10.0 g to 9.0 g. What is its percentage change in mass?",
        choices: [
          "+10%",
          "−10%",
          "−1%",
          "−11.1%",
        ],
        accept: [
          "−10%",
        ],
        answer: "−10%, because (9.0 − 10.0) ÷ 10.0 × 100 = −10. Divide by the START mass, and keep the minus sign.",
      },
      {
        question: "Villi have a rich blood supply. How does this help absorption?",
        choices: [
          "Adds surface area",
          "Keeps gradient steep",
          "Makes the wall thinner",
          "Provides energy",
        ],
        accept: [
          "Keeps gradient steep",
        ],
        answer: "Keeps gradient steep: blood carries absorbed food away, so its concentration stays lower in the blood.",
      },
      {
        question: "Through which organ do fish exchange gases?",
        choices: [
          "Gills",
          "Alveoli",
          "Villi",
          "Stomata",
        ],
        accept: [
          "Gills",
        ],
        answer: "Gills, whose thin filaments give a large surface area for oxygen to diffuse into the blood.",
      },
      {
        question: "Urea moves from liver cells into the blood by which process?",
        choices: [
          "Osmosis",
          "Diffusion",
          "Active transport",
          "Translocation",
        ],
        accept: [
          "Diffusion",
        ],
        answer: "Diffusion, from a high urea concentration in the cells to a lower one in the blood plasma.",
      },
      {
        question: "What does a partially permeable membrane do?",
        choices: [
          "Lets all through",
          "Lets nothing through",
          "Lets only some through",
          "Lets only ions through",
        ],
        accept: [
          "Lets only some through",
        ],
        answer: "Lets only some through: small molecules such as water pass, but larger ones such as sucrose cannot.",
      },
      {
        question: "Large organisms need exchange surfaces because they have a:",
        choices: [
          "Large SA:V ratio",
          "Small SA:V ratio",
          "Thin body",
          "Cell wall",
        ],
        accept: [
          "Small SA:V ratio",
        ],
        answer: "Small SA:V ratio, so diffusion across the body surface alone is too slow to supply every cell.",
      },
      {
        question: "A solution with the same concentration as a cell's cytoplasm is called:",
        choices: [
          "Dilute",
          "Concentrated",
          "Isotonic",
          "Turgid",
        ],
        accept: [
          "Isotonic",
        ],
        answer: "Isotonic, so there is no net movement of water into or out of the cell by osmosis.",
      },
      {
        question: "Which gas diffuses from the blood into the alveoli?",
        choices: [
          "Oxygen",
          "Carbon dioxide",
          "Nitrogen",
          "Glucose",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "Carbon dioxide is more concentrated in the blood than in the alveoli, so it diffuses out to be breathed away. Oxygen diffuses the other way, into the blood.",
      },
      {
        question: "Which structures give fish gills a large surface area?",
        choices: [
          "Gill filaments",
          "Alveoli",
          "Villi",
          "Root hairs",
        ],
        accept: [
          "Gill filaments",
        ],
        answer: "Gills are made of many thin filaments with a rich blood supply. Alveoli do the same job in lungs and villi in the small intestine.",
      },
      {
        question: "In which direction does active transport usually move substances?",
        choices: [
          "High to low conc.",
          "Low to high conc.",
          "Only out of cells",
          "Only into vacuoles",
        ],
        accept: [
          "Low to high conc.",
        ],
        answer: "Active transport moves substances against the concentration gradient, from dilute to concentrated, so it needs energy. Diffusion goes high to low.",
      },
      {
        question: "What is the term for an animal cell bursting after taking in too much water?",
        choices: [
          "Plasmolysis",
          "Turgidity",
          "Lysis",
          "Diffusion",
        ],
        accept: [
          "Lysis",
        ],
        answer: "With no cell wall to resist, the membrane bursts: lysis. Plasmolysis is the opposite case, a plant cell losing water so the membrane pulls off the wall.",
      },
      {
        question: "In the potato osmosis practical, what is the independent variable?",
        choices: [
          "Change in mass",
          "Sugar concentration",
          "Potato length",
          "Temperature",
        ],
        accept: [
          "Sugar concentration",
        ],
        answer: "You choose the sugar (or salt) concentration of each solution. The change in mass is what you measure, so it is the dependent variable.",
      },
      {
        question: "Why do osmosis results use percentage change in mass, not just change in mass?",
        choices: [
          "It removes anomalies",
          "Start masses differ",
          "Balances read in %",
          "It needs no repeats",
        ],
        accept: [
          "Start masses differ",
        ],
        answer: "Cylinders rarely start at exactly the same mass, so a percentage makes them fair to compare. It does not remove anomalous results.",
      },
      {
        question: "How does breathing help gas exchange in the lungs?",
        choices: [
          "Adds surface area",
          "Thins alveolus walls",
          "Keeps gradient steep",
          "Pumps gas actively",
        ],
        accept: [
          "Keeps gradient steep",
        ],
        answer: "Ventilation brings in fresh air and removes stale air, keeping a steep concentration gradient. The alveoli's surface area is fixed by their structure.",
      },
      {
        question: "Water enters root hairs because soil water is what compared with the cell sap?",
        choices: [
          "More concentrated",
          "More dilute",
          "Equally concentrated",
          "More acidic",
        ],
        accept: [
          "More dilute",
        ],
        answer: "Water moves by osmosis from a dilute solution to a more concentrated one. Soil water is usually more dilute than the cell sap.",
      },
      {
        question: "Which molecule can pass through visking tubing, a partially permeable membrane?",
        choices: [
          "Starch",
          "Protein",
          "Cellulose",
          "Water",
        ],
        accept: [
          "Water",
        ],
        answer: "Small molecules such as water and glucose pass through the tiny pores. Large molecules like starch and protein are too big to get through.",
      },
      {
        question: "Which substance diffuses from the blood into a respiring muscle cell?",
        choices: [
          "Carbon dioxide",
          "Lactic acid",
          "Oxygen",
          "Urea",
        ],
        accept: [
          "Oxygen",
        ],
        answer: "Respiring cells use up oxygen, so it is at a lower concentration inside them. Carbon dioxide, lactic acid and urea are made by cells and diffuse out.",
      },
      {
        question: "What word describes a limp plant cell whose membrane still touches its wall?",
        choices: [
          "Turgid",
          "Plasmolysed",
          "Flaccid",
          "Lysed",
        ],
        accept: [
          "Flaccid",
        ],
        answer: "A flaccid cell has lost some water and gone soft. If it loses so much that the membrane pulls away from the wall, it is plasmolysed. Turgid cells are firm.",
      },
    ],
    misconceptions: [
      {
        wrong: "Osmosis is the movement of any substance through a membrane.",
        right:
          "Osmosis is WATER only, through a partially permeable membrane. Other substances move by diffusion or active transport.",
      },
      {
        wrong: "Water moves from high concentration to low concentration in osmosis.",
        right:
          "True only if you mean the concentration of WATER. Say it as 'from a dilute solution to a concentrated solution' and the ambiguity disappears.",
      },
      {
        wrong: "Active transport is just faster diffusion.",
        right:
          "It moves substances the OPPOSITE way — against the gradient — and it needs energy from respiration. It is a different process, not a faster one.",
      },
      {
        wrong: "Big organisms need lungs because they need more oxygen.",
        right:
          "It is about the RATIO. As something gets bigger its surface area grows more slowly than its volume, so its skin can no longer supply its insides by diffusion.",
      },
      {
        wrong: "A turgid plant cell has burst.",
        right:
          "Turgid means firm and healthy — it is what keeps a plant upright. The cell wall prevents bursting entirely.",
      },
    ],
  },

  "biology/cell-division": {
    summary:
      "Every cell in your body came from one fertilised egg dividing over and over. This topic covers the cell cycle and mitosis — how a cell copies itself exactly — and stem cells, the undifferentiated cells that can still become anything. Stem cells are also where the ethics questions live, and those questions carry marks.",
    keyFacts: [
      {
        heading: "Chromosomes and the cell cycle",
        diagrams: [
          "mitosis-vs-meiosis",
        ],
        points: [
          "Chromosomes are long molecules of DNA carrying the genes. Human body cells have 23 PAIRS, so 46 in total.",
          "The cell cycle has three stages: growth and DNA replication, then mitosis, then cytokinesis when the cytoplasm and membrane divide.",
          "In the first and longest stage the cell grows, makes more sub-cellular parts such as mitochondria and ribosomes, and copies its DNA.",
          "MITOSIS is the stage where one set of chromosomes is pulled to each end of the cell and the nucleus divides.",
          "The result is TWO daughter cells that are genetically IDENTICAL to each other and to the parent cell.",
        ],
      },
      {
        heading: "Why cells divide",
        points: [
          "GROWTH — building a larger organism from a smaller one.",
          "REPAIR — replacing cells damaged by injury.",
          "REPLACEMENT — skin, gut lining and blood cells are replaced constantly throughout life.",
          "Asexual reproduction in some organisms also uses mitosis, producing genetically identical offspring.",
          "Uncontrolled cell division produces a mass of cells called a tumour, which is how cancer begins.",
        ],
      },
      {
        heading: "Stem cells",
        points: [
          "A stem cell is an undifferentiated cell that can divide to produce more cells of the same type, or differentiate into specialised cells.",
          "EMBRYONIC stem cells can become almost ANY type of cell.",
          "ADULT stem cells, such as those in bone marrow, can form many types of cell, including blood cells, but not as many as embryonic stem cells.",
          "In plants, stem cells in the MERISTEM at the tips of roots and shoots can differentiate throughout the plant's life.",
          "THERAPEUTIC CLONING makes an embryo with the same genes as the patient, so the stem cells are not rejected.",
        ],
      },
      {
        heading: "Uses and objections",
        points: [
          "Bone marrow transplants already treat blood disorders such as leukaemia, and stem cells may one day help treat conditions such as diabetes and paralysis.",
          "Plant meristem cells can be used to clone rare species and to produce identical crops cheaply.",
          "Risks: transferred viral infection, and cells that may not behave as intended.",
          "Ethical objections centre on embryonic stem cells, because obtaining them destroys the embryo.",
          "Others argue the embryos are unused ones from fertility treatment that would be destroyed anyway — an exam answer should give both sides.",
        ],
      },
    ],
    flashcards: [
      { term: "Chromosome", definition: "A long molecule of DNA carrying many genes, found in the nucleus." },
      { term: "Mitosis", definition: "The stage of the cell cycle where the nucleus divides to produce two genetically identical nuclei." },
      { term: "Cell cycle", definition: "The sequence of growth, DNA replication, mitosis and cytokinesis by which a cell divides." },
      { term: "Cytokinesis", definition: "The final stage of the cell cycle, where the cytoplasm and membrane divide into two cells." },
      { term: "Daughter cells", definition: "The two genetically identical cells produced when a cell divides by mitosis." },
      { term: "Stem cell", definition: "An undifferentiated cell that can divide to produce more of itself or differentiate into specialised cells." },
      { term: "Embryonic stem cell", definition: "A stem cell from an early embryo, able to become almost any type of cell." },
      { term: "Adult stem cell", definition: "A stem cell found in adult tissue such as bone marrow, able to form only a limited range of cell types." },
      { term: "Meristem", definition: "Plant tissue at the tips of roots and shoots containing cells that can differentiate throughout life." },
      { term: "Therapeutic cloning", definition: "Producing an embryo with the same genes as a patient so its stem cells are not rejected." },
      { term: "Differentiation", definition: "The process by which an unspecialised cell becomes specialised for a particular job." },
      { term: "Tumour", definition: "A mass of cells produced by uncontrolled cell division." },
      { term: "Clone", definition: "An organism or cell genetically identical to another." },
      { term: "Rejection", definition: "When a patient's immune system attacks transplanted cells because it recognises them as foreign." },
    ],
    examTips: [
      {
        tip: "Mitosis produces IDENTICAL cells — say the word",
        detail:
          "Two genetically identical daughter cells. 'Two new cells' is not enough; the identical part is the mark.",
      },
      {
        tip: "Mitosis is one STAGE, not the whole cycle",
        detail:
          "The cell cycle is growth and DNA copying, then mitosis, then cytokinesis. Questions about 'before mitosis' are asking about DNA replication.",
      },
      {
        tip: "Know which stem cells can become what",
        detail:
          "Embryonic can become almost anything; adult ones are limited. Getting these the wrong way round is the commonest error here.",
      },
      {
        tip: "Give BOTH sides on stem cell ethics",
        detail:
          "The objection is the destruction of the embryo; the counter is that these embryos are usually unused and would be destroyed anyway. An answer with one side caps its own marks.",
      },
      {
        tip: "Explain WHY therapeutic cloning avoids rejection",
        detail:
          "Because the cells carry the patient's own genes, so the immune system does not recognise them as foreign. The reason is the mark.",
      },
      {
        tip: "Don't confuse a tumour with cancer",
        detail:
          "A tumour is a mass of cells from uncontrolled division. Benign tumours stay put; malignant ones invade and spread, and that is cancer.",
      },
    ],
    practice: [
      {
        question: "How many pairs of chromosomes are there in a human body cell?",
        accept: ["23", "twenty three", "twenty-three"],
        answer:
          "23 pairs, which is 46 chromosomes in total. Watch the wording of the question carefully — it may ask for pairs or for the total.",
      },
      {
        question: "What is the type of cell division that produces two genetically identical cells called?",
        accept: ["mitosis"],
        answer:
          "Mitosis. The word 'identical' is essential — it is what distinguishes mitosis from meiosis, which you meet in Year 11.",
      },
      {
        question: "What happens to the DNA before mitosis begins?",
        accept: ["it is copied", "replicated", "replication", "duplicated", "copied", "dna replication", "it replicates"],
        answer:
          "It is replicated — copied exactly — so each daughter cell can receive a full set. The cell also grows and makes more mitochondria and ribosomes.",
      },
      {
        question: "What is the final stage of the cell cycle, where the cytoplasm divides, called?",
        accept: ["cytokinesis"],
        answer:
          "Cytokinesis. Mitosis divides the nucleus; cytokinesis then splits the rest of the cell into two separate daughter cells.",
      },
      {
        question: "What is the name for an undifferentiated cell that can become other cell types?",
        accept: ["stem cell", "a stem cell", "stem cells"],
        answer:
          "A stem cell. The key word is undifferentiated — it has not yet committed to being any particular kind of cell.",
      },
      {
        question: "Which type of stem cell can become almost any cell type?",
        accept: ["embryonic", "embryonic stem cells", "embryonic stem cell"],
        answer:
          "Embryonic stem cells. Adult stem cells are far more limited — bone marrow ones mainly produce blood cells.",
      },
      {
        question: "Where in a plant are the stem cells found?",
        accept: ["meristem", "meristems", "the meristem", "tips of roots and shoots", "root and shoot tips"],
        answer:
          "In the meristem, at the tips of roots and shoots. Unlike animals, plants keep these cells for life, which is why a cutting can grow into a whole new plant.",
      },
      {
        question: "What is the process of making an embryo with the same genes as a patient called?",
        accept: ["therapeutic cloning", "therapeutic clone"],
        answer:
          "Therapeutic cloning. Because the cells carry the patient's own genes, the immune system does not recognise them as foreign, so they are not rejected.",
      },
      {
        question: "What is a mass of cells produced by uncontrolled cell division called?",
        accept: ["tumour", "a tumour", "tumor"],
        answer:
          "A tumour. Benign tumours stay in one place; malignant ones invade surrounding tissue and spread in the blood, which is cancer.",
      },
      {
        question: "Name one medical condition that stem cell therapy might treat.",
        accept: ["diabetes", "paralysis", "leukaemia", "leukemia", "blood disorders", "spinal injury", "blindness", "parkinsons"],
        answer:
          "Diabetes, paralysis or blood disorders such as leukaemia. The principle is replacing cells that have been lost or that no longer work.",
      },
      {
        question: "Give one risk of stem cell treatment.",
        accept: ["viral infection", "infection", "rejection", "viruses", "cells behave unexpectedly", "tumours", "cancer", "unpredictable"],
        answer:
          "Transfer of viral infection from the donor cells, rejection by the immune system, or the cells not behaving as intended. All are legitimate exam points.",
      },
      {
        question: "Are the two cells produced by mitosis genetically identical or different?",
        accept: ["identical", "genetically identical", "the same", "same"],
        answer:
          "Genetically identical — to each other and to the parent cell. That is the entire point of mitosis, and the word is worth a mark on its own.",
      },
      {
        question: "Give one reason a multicellular organism needs mitosis.",
        accept: ["growth", "repair", "replacement", "to grow", "replace cells", "healing", "asexual reproduction"],
        answer:
          "Growth, repair of damaged tissue, or replacement of cells that wear out — skin, gut lining and blood cells are replaced continually throughout life.",
      },
      {
        question: "True or false: adult stem cells can become any type of cell.",
        accept: ["false", "f"],
        answer:
          "False. Adult stem cells form only a limited range — bone marrow ones mainly produce blood cells. Only EMBRYONIC stem cells are close to unlimited.",
      },
      {
        question: "Explain why stem cells from therapeutic cloning are less likely to be rejected. Write two or three sentences.",
        answer:
          "The embryo is made so that its cells carry the same genes as the patient. That means the proteins on the surface of the cells are the same as the patient's own, so the immune system does not recognise them as foreign and does not attack them. With ordinary donor cells the surface proteins differ, which triggers rejection. Mark this one yourself: credit yourself for same genes AND for the immune system not recognising them as foreign.",
      },
      {
        question: "Discuss the arguments for and against using embryonic stem cells in medicine.",
        answer:
          "In favour: they can become almost any cell type, so they offer treatments for conditions currently untreatable — paralysis, diabetes, blood disorders — and could relieve enormous suffering. Many of the embryos used are spares from fertility treatment that would otherwise be destroyed. Against: obtaining the cells destroys the embryo, and some people believe an embryo has the same right to life as a person, so the research is unacceptable whatever the benefit. There are also practical risks such as transferring viral infections. Mark this one yourself: full marks need both sides genuinely argued, not one side plus a token sentence.",
      },
      {
        question: "How many cells does MITOSIS produce from one parent cell?",
        choices: [
          "Two, genetically identical",
          "Four, genetically different",
          "Two, genetically different",
          "Four, genetically identical",
        ],
        accept: [
          "Two, genetically identical",
        ],
        answer: "Mitosis makes two identical diploid cells for growth and repair. Meiosis makes four genetically different gametes.",
      },
      {
        question: "How many chromosomes are in a normal human body cell?",
        choices: [
          "46",
          "23",
          "92",
          "22",
        ],
        accept: [
          "46",
        ],
        answer: "46 chromosomes, in 23 pairs. Gametes have 23 single chromosomes, so fertilisation restores the full number.",
      },
      {
        question: "What is a stem cell?",
        choices: [
          "An undifferentiated cell that can become other cell types",
          "A cell that has already specialised",
          "A cell with no nucleus",
          "A cell found only in plants",
        ],
        accept: [
          "An undifferentiated cell that can become other cell types",
        ],
        answer: "Embryonic stem cells can become almost any cell type; adult stem cells are more limited. In plants, meristem cells keep this ability for life.",
      },
      {
        question: "Which process produces gametes?",
        choices: [
          "Meiosis",
          "Mitosis",
          "Diffusion",
          "Differentiation",
        ],
        accept: [
          "Meiosis",
        ],
        answer: "Meiosis halves the chromosome number and produces four genetically varied cells, which is a source of variation.",
      },
      {
        question: "Therapeutic cloning is useful because the cells produced:",
        choices: [
          "Are not rejected by the patient's immune system",
          "Divide more quickly than normal",
          "Contain no DNA",
          "Cannot become cancerous",
        ],
        accept: [
          "Are not rejected by the patient's immune system",
        ],
        answer: "The stem cells are genetically identical to the patient, so rejection is avoided. Ethical objections centre on the use of embryos.",
      },
      {
        question: "Calculate how many cells there are after one cell has gone through four rounds of mitosis.",
        accept: [
          "16",
        ],
        answer: "Each round doubles the number: 1 → 2 → 4 → 8 → 16. So 2⁴ = 16 cells.",
      },
      {
        question: "A bacterium divides every 20 minutes. Calculate how many bacteria there are after 2 hours, starting from a single cell.",
        accept: [
          "64",
        ],
        answer: "2 hours = 120 minutes, so 120 ÷ 20 = 6 divisions. 2⁶ = 64 bacteria.",
      },
      {
        question: "A human body cell has 46 chromosomes. Work out how many chromosomes each daughter cell has after mitosis.",
        accept: [
          "46",
        ],
        answer: "Mitosis copies the DNA first and then gives each daughter cell a full set, so both have 46 — identical to the parent. Halving only happens in meiosis.",
      },
      {
        question: "Onion root tips are used to see mitosis under a microscope. Name the region of the root where the dividing cells are found.",
        accept: [
          "meristem",
          "the meristem",
          "root tip meristem",
          "meristem tissue",
        ],
        answer: "Plant stem cells sit in the meristem at the very tip of the root, so that is where cells are actively dividing and where the stages of mitosis are visible.",
      },
      {
        question: "Which description matches the product of mitosis?",
        choices: [
          "Two genetically identical body cells",
          "Four genetically different gametes",
          "Two cells with half the usual number of chromosomes",
          "Four genetically identical gametes",
          "One cell with twice the usual number of chromosomes",
        ],
        accept: [
          "two genetically identical body cells",
        ],
        answer: "Mitosis makes two cells, each with the full chromosome number and the same genes as the parent. The four-cell, half-chromosome answers describe meiosis.",
      },
      {
        question: "A skin cell is replaced roughly every 28 days. Calculate how many times one line of skin cells divides in a year, to the nearest whole number.",
        accept: [
          "13",
        ],
        answer: "365 ÷ 28 = 13.04, so 13 divisions a year. Skin is one of the tissues replaced continuously by mitosis.",
      },
      {
        question: "A root tip cell cycle lasts 24 hours. In a sample of 600 cells, 50 are visibly in mitosis. Calculate how long mitosis lasts, in minutes.",
        accept: [
          "120",
        ],
        answer: "The fraction in mitosis matches the fraction of the cycle it takes: 50 ÷ 600 = 1/12. The cycle is 24 × 60 = 1440 minutes, so mitosis = 1440 ÷ 12 = 120 minutes.",
      },
      {
        question: "A healthy tissue sample has 18 dividing cells out of 240. A tumour sample has 45 out of 300. Calculate how many times greater the tumour's mitotic index is.",
        accept: [
          "2",
          "2 times",
          "twice",
        ],
        answer: "Healthy: 18 ÷ 240 × 100 = 7.5%. Tumour: 45 ÷ 300 × 100 = 15%. 15 ÷ 7.5 = 2, so the tumour cells are dividing twice as often.",
      },
      {
        question: "A tumour of 2000 cells doubles every 5 days. Calculate the number of days before it first exceeds 100 000 cells.",
        accept: [
          "30",
        ],
        answer: "2000 × 2⁵ = 64 000, which is not enough; 2000 × 2⁶ = 128 000, which is. That is 6 doublings, so 6 × 5 = 30 days.",
      },
      {
        question: "A cell spends 18 hours growing and copying its DNA, 1 hour in mitosis and 1 hour in cytokinesis. Calculate the percentage of the cell cycle NOT spent on growth and DNA replication.",
        accept: [
          "10",
          "10%",
        ],
        answer: "Total cycle = 18 + 1 + 1 = 20 hours. Time outside the growth stage = 2 hours. 2 ÷ 20 × 100 = 10%, which is why most cells you look at are not visibly dividing.",
      },
      {
        question: "Stem cells grown from a therapeutic clone carry the patient's own genes. Name the problem this avoids that a donor's cells would cause.",
        accept: [
          "rejection",
          "immune rejection",
          "being rejected",
          "rejection by the immune system",
          "tissue rejection",
        ],
        answer: "The immune system attacks cells whose surface proteins it does not recognise as the body's own. Clone cells carry the patient's genes, so they make the patient's own proteins and are not attacked — rejection is avoided, and there is no need for drugs to suppress the immune system.",
      },
      {
        question: "Explain how uncontrolled mitosis leads to cancer, and why that is dangerous to the body.",
        answer: "Mitosis is normally switched on only when a cell needs replacing, but changes to the genes controlling the cycle can leave it running continuously. The cells keep dividing and pile up into a tumour, which presses on nearby tissue and takes its blood supply. If cells break away and spread in the blood, tumours form elsewhere too, which is what makes cancer so hard to treat. (Mark this one yourself.)",
      },
      {
        question: "Explain why embryonic stem cells are more medically useful than adult stem cells, and why many people object to using them.",
        answer: "Embryonic stem cells can differentiate into almost any cell type, so they could in principle repair nerves, pancreas or muscle, while adult bone marrow cells mostly make blood cells and so treat a narrower range of conditions. The objection is that taking them destroys the embryo, which some people regard as destroying a potential human life. Others reply that the embryos are spare ones from fertility treatment that would be destroyed anyway, and a good exam answer gives both sides. (Mark this one yourself.)",
      },
      {
        question: "Explain why the two cells made by mitosis are genetically identical, referring to what happens before mitosis begins.",
        answer: "In the long first stage of the cell cycle the cell copies every chromosome, so each one is two identical strands joined together. In mitosis those strands are pulled apart so that one copy of every chromosome goes to each end of the cell. Each daughter nucleus therefore gets one complete, identical set, which is why mitosis can grow and repair a body without changing it. (Mark this one yourself.)",
      },
      {
        question: "Explain why a whole plant can be grown from a small cutting, but a whole human cannot be grown from a skin sample in the same way.",
        answer: "Plants keep undifferentiated stem cells in their meristems all their lives, and many plant cells can differentiate again into any tissue, so a cutting can regrow roots, stem and leaves. Almost all human cells differentiate early and permanently, so a skin cell can only make more skin. To get cells that could build a whole human body you would need embryonic stem cells, which is why cloning a human is a completely different procedure. (Mark this one yourself.)",
      },
      {
        question: "What happens in the first and longest stage of the cell cycle?",
        choices: [
          "Nucleus divides",
          "Growth and DNA copying",
          "Cytoplasm divides",
          "Chromosomes separate",
        ],
        accept: [
          "Growth and DNA copying",
        ],
        answer: "Growth and DNA copying: the cell grows, makes more mitochondria and ribosomes, and copies its DNA.",
      },
      {
        question: "During mitosis, what happens to the chromosomes?",
        choices: [
          "Copied for first time",
          "Pulled to each end",
          "Destroyed",
          "Joined into pairs",
        ],
        accept: [
          "Pulled to each end",
        ],
        answer: "Pulled to each end of the cell, one set to each end, and then the nucleus divides. Copying came earlier.",
      },
      {
        question: "Which of these uses cell division by mitosis?",
        choices: [
          "Making sperm",
          "Making eggs",
          "Repairing a cut",
          "Fertilisation",
        ],
        accept: [
          "Repairing a cut",
        ],
        answer: "Repairing a cut: new skin cells are made by mitosis. Sperm and eggs are made by meiosis.",
      },
      {
        question: "What is the stage of the cell cycle where the nucleus divides called?",
        choices: [
          "Cytokinesis",
          "Differentiation",
          "Replication",
          "Mitosis",
        ],
        accept: [
          "Mitosis",
        ],
        answer: "Mitosis; cytokinesis comes after it, when the cytoplasm and cell membrane divide.",
      },
      {
        question: "Where in the human body are adult stem cells commonly found?",
        choices: [
          "Bone marrow",
          "Meristems",
          "Red blood cells",
          "Embryos",
        ],
        accept: [
          "Bone marrow",
        ],
        answer: "Bone marrow, where they can form many types of cell, including blood cells.",
      },
      {
        question: "Which plant tissue is used to clone rare species quickly and cheaply?",
        choices: [
          "Xylem",
          "Meristem",
          "Phloem",
          "Epidermis",
        ],
        accept: [
          "Meristem",
        ],
        answer: "Meristem, from root and shoot tips, whose cells can still differentiate into any plant cell type.",
      },
      {
        question: "Why do some people object to using embryonic stem cells?",
        choices: [
          "Cells are rejected",
          "It is too cheap",
          "Embryo is destroyed",
          "Cells grow too slowly",
        ],
        accept: [
          "Embryo is destroyed",
        ],
        answer: "Embryo is destroyed when the cells are taken, which some see as ending a potential life.",
      },
      {
        question: "What are chromosomes made of?",
        choices: [
          "Glucose",
          "DNA",
          "Cellulose",
          "Fat",
        ],
        accept: [
          "DNA",
        ],
        answer: "DNA: each chromosome is one long DNA molecule carrying many genes, found in the nucleus.",
      },
      {
        question: "Before mitosis, an animal cell makes extra copies of which structure?",
        choices: [
          "Mitochondria",
          "Cell wall",
          "Nucleus",
          "Chloroplasts",
        ],
        accept: [
          "Mitochondria",
        ],
        answer: "Mitochondria (and ribosomes), so each daughter cell gets enough. The nucleus only divides in mitosis.",
      },
      {
        question: "Asexual reproduction by mitosis produces offspring that are:",
        choices: [
          "Genetically different",
          "A mix of two parents",
          "Genetically identical",
          "Missing chromosomes",
        ],
        accept: [
          "Genetically identical",
        ],
        answer: "Genetically identical to the parent, because mitosis passes on an exact copy of the DNA.",
      },
      {
        question: "A cell cycle lasts 20 hours and mitosis takes 1 hour. What percentage is mitosis?",
        choices: [
          "20%",
          "1%",
          "5%",
          "95%",
        ],
        accept: [
          "5%",
        ],
        answer: "5%, because 1 ÷ 20 × 100 = 5. The other 95% is mostly growth and DNA copying.",
      },
      {
        question: "Where do embryonic stem cells come from?",
        choices: [
          "Early embryos",
          "Bone marrow",
          "Root tips",
          "Skin",
        ],
        accept: [
          "Early embryos",
        ],
        answer: "Early embryos, often unused ones from fertility treatment; they can become almost any cell type.",
      },
      {
        question: "Stem cells grown into insulin-making cells could treat which condition?",
        choices: [
          "Leukaemia",
          "Paralysis",
          "Measles",
          "Diabetes",
        ],
        accept: [
          "Diabetes",
        ],
        answer: "Diabetes, where the body cannot make enough insulin to control blood glucose.",
      },
      {
        question: "One cell divides by mitosis every 2 hours. How many cells are there after 6 hours?",
        choices: [
          "6",
          "3",
          "8",
          "4",
        ],
        accept: [
          "8",
        ],
        answer: "8, because 6 hours is 3 divisions and the number doubles each time: 1 → 2 → 4 → 8.",
      },
      {
        question: "Tumour cells multiply by which type of cell division?",
        choices: [
          "Mitosis",
          "Meiosis",
          "Osmosis",
          "Differentiation",
        ],
        accept: [
          "Mitosis",
        ],
        answer: "Mitosis, but uncontrolled: the cells keep dividing and form a mass called a tumour.",
      },
      {
        question: "Before dividing, a cell increases the number of which structures?",
        choices: [
          "Nuclei",
          "Mitochondria",
          "Cell walls",
          "Vacuoles",
        ],
        accept: [
          "Mitochondria",
        ],
        answer: "In the first stage of the cycle the cell grows and makes more sub-cellular structures such as mitochondria and ribosomes. It still has only one nucleus.",
      },
      {
        question: "In which part of a human cell are the chromosomes found?",
        choices: [
          "Nucleus",
          "Cytoplasm",
          "Ribosomes",
          "Mitochondria",
        ],
        accept: [
          "Nucleus",
        ],
        answer: "Chromosomes are long DNA molecules kept in the nucleus. Ribosomes in the cytoplasm use instructions copied from them to make proteins.",
      },
      {
        question: "What does each chromosome carry a large number of?",
        choices: [
          "Ribosomes",
          "Enzymes",
          "Genes",
          "Antibodies",
        ],
        accept: [
          "Genes",
        ],
        answer: "Each chromosome is one long DNA molecule carrying many genes. Enzymes are proteins made using those genes, not carried on the chromosome.",
      },
      {
        question: "Stem cells in adult bone marrow mainly form which type of cell?",
        choices: [
          "Nerve cells",
          "Sperm cells",
          "Liver cells",
          "Blood cells",
        ],
        accept: [
          "Blood cells",
        ],
        answer: "Adult stem cells are limited. Bone marrow stem cells form many cell types including blood cells. Embryonic stem cells could form almost any type.",
      },
      {
        question: "Which risk comes from using stem cells grown in a lab?",
        choices: [
          "Viral infection",
          "Faster healing",
          "Cheaper medicine",
          "Extra gametes",
        ],
        accept: [
          "Viral infection",
        ],
        answer: "Stem cells grown in a lab can become contaminated with a virus, which is then passed to the patient. Faster healing is a benefit, not a risk.",
      },
      {
        question: "Why do growers clone crop plants from meristem tissue?",
        choices: [
          "Adds genetic variety",
          "Copies keep traits",
          "Makes seeds bigger",
          "Cures plant viruses",
        ],
        accept: [
          "Copies keep traits",
        ],
        answer: "Clones are genetically identical, so a plant with a useful feature such as disease resistance can be copied many times. Cloning reduces variety.",
      },
      {
        question: "Just before mitosis, how many copies of each chromosome does a cell have?",
        choices: [
          "Half a copy",
          "One",
          "Two",
          "Four",
        ],
        accept: [
          "Two",
        ],
        answer: "The DNA is copied first, so each chromosome is doubled. One copy then goes into each daughter cell, so both get a full identical set.",
      },
      {
        question: "Which type of cell division makes a shoot tip grow longer?",
        choices: [
          "Meiosis",
          "Mitosis",
          "Fertilisation",
          "Translocation",
        ],
        accept: [
          "Mitosis",
        ],
        answer: "Meristem cells at shoot and root tips divide by mitosis to make new identical cells for growth. Meiosis only makes gametes.",
      },
      {
        question: "Stem cells that become nerve cells might be used to treat which condition?",
        choices: [
          "Measles",
          "Paralysis",
          "Malaria",
          "Gonorrhoea",
        ],
        accept: [
          "Paralysis",
        ],
        answer: "Replacing damaged nerve cells could help people with paralysis. Measles, malaria and gonorrhoea are infections, treated by preventing or killing the pathogen.",
      },
      {
        question: "In a root tip slide, the stain is used mainly to make what visible?",
        choices: [
          "Chloroplasts",
          "Vacuoles",
          "Cell walls",
          "Chromosomes",
        ],
        accept: [
          "Chromosomes",
        ],
        answer: "The stain colours the DNA, so the chromosomes show up and you can spot cells in mitosis. Root tip cells have no chloroplasts, and cell walls are visible without a stain.",
      },
      {
        question: "Which is an advantage of adult stem cells over embryonic stem cells?",
        choices: [
          "Form any cell type",
          "Fewer ethical concerns",
          "Never cause infection",
          "Divide without limit",
        ],
        accept: [
          "Fewer ethical concerns",
        ],
        answer: "Taking adult stem cells does not destroy an embryo, so fewer people object. But they can only form a few cell types, unlike embryonic stem cells.",
      },
    ],
    misconceptions: [
      {
        wrong: "Mitosis is the whole process of a cell dividing.",
        right:
          "Mitosis is one stage — the division of the nucleus. Before it the DNA is copied; after it cytokinesis splits the cytoplasm.",
      },
      {
        wrong: "Stem cells are only found in embryos.",
        right:
          "Adults have them too, in bone marrow for example, and plants keep them in meristems for life. Embryonic ones are simply the most versatile.",
      },
      {
        wrong: "Mitosis produces cells with half the chromosomes.",
        right:
          "That is meiosis. Mitosis produces cells with a FULL identical set — 46 in humans, the same as the parent cell.",
      },
      {
        wrong: "Every tumour is cancer.",
        right:
          "A benign tumour stays in one place and is usually not dangerous. It is malignant tumours, which invade and spread, that are cancer.",
      },
    ],
  },

  "biology/enzymes-and-digestion": {
    summary:
      "Enzymes are the reason your body can run thousands of reactions at 37°C that would otherwise need a furnace. This topic covers what enzymes are, why each one only fits one substrate, what temperature and pH do to them, and how the digestive system uses them to break large insoluble food molecules into small soluble ones.",
    keyFacts: [
      {
        heading: "What enzymes are",
        diagrams: [
          "enzyme-lock-and-key",
        ],
        points: [
          "An enzyme is a BIOLOGICAL CATALYST: it speeds up a reaction without being used up.",
          "Enzymes are large protein molecules with a specific shape.",
          "The ACTIVE SITE is the part where the substrate binds. Its shape only fits one substrate — the LOCK AND KEY model.",
          "This is why enzymes are described as specific: one enzyme, one reaction.",
          "Enzymes allow reactions to happen fast at body temperature, without the high temperatures industry uses.",
        ],
      },
      {
        heading: "Temperature and pH",
        diagrams: [
          "enzyme-lock-and-key",
        ],
        points: [
          "Raising the temperature increases the rate — particles collide more often and with more energy.",
          "Past the OPTIMUM, the enzyme DENATURES: the active site changes shape and the substrate no longer fits.",
          "Denaturing is permanent. Cooling a denatured enzyme does not restore it.",
          "Each enzyme also has an optimum pH. Most human enzymes work best around pH 7.",
          "Stomach protease works best around pH 2; small intestine enzymes work best around pH 8, which is why bile is needed.",
        ],
      },
      {
        heading: "The digestive enzymes",
        diagrams: [
          "digestive-system",
        ],
        points: [
          "CARBOHYDRASES break carbohydrates into simple sugars. Amylase breaks starch into maltose, and another carbohydrase then breaks maltose into glucose.",
          "PROTEASES break proteins into amino acids.",
          "LIPASES break lipids (fats) into fatty acids and glycerol.",
          "Amylase is made in the salivary glands, pancreas and small intestine.",
          "Protease is made in the stomach (as pepsin), the pancreas and the small intestine.",
          "Lipase is made in the pancreas and the small intestine.",
        ],
      },
      {
        heading: "Bile and absorption",
        points: [
          "Bile is made in the LIVER, stored in the GALL BLADDER, and released into the small intestine.",
          "Bile is ALKALINE, so it neutralises the acid from the stomach and gives enzymes their optimum pH.",
          "Bile EMULSIFIES fat — breaking large drops into many small ones, which increases surface area.",
          "That larger surface area lets lipase work much faster. Bile is not an enzyme and does not digest anything itself.",
          "Small soluble products are absorbed through the wall of the small intestine into the blood.",
        ],
      },
    ],
    flashcards: [
      { term: "Enzyme", definition: "A protein that acts as a biological catalyst, speeding up a reaction without being used up." },
      { term: "Catalyst", definition: "A substance that speeds up a reaction without being changed or used up itself." },
      { term: "Substrate", definition: "The molecule an enzyme acts on." },
      { term: "Active site", definition: "The part of an enzyme where the substrate binds, whose shape fits only one substrate." },
      { term: "Lock and key model", definition: "The idea that a substrate fits an enzyme's active site the way a key fits one lock." },
      { term: "Denatured", definition: "An enzyme whose active site has permanently changed shape, so the substrate no longer fits." },
      { term: "Optimum temperature", definition: "The temperature at which an enzyme works fastest, around 37°C for most human enzymes." },
      { term: "Optimum pH", definition: "The pH at which an enzyme works fastest — around 2 for stomach protease, around 8 in the small intestine." },
      { term: "Carbohydrase", definition: "An enzyme that breaks carbohydrates down into simple sugars." },
      { term: "Amylase", definition: "A carbohydrase that breaks starch down into sugars." },
      { term: "Protease", definition: "An enzyme that breaks proteins down into amino acids." },
      { term: "Lipase", definition: "An enzyme that breaks lipids down into fatty acids and glycerol." },
      { term: "Bile", definition: "An alkaline liquid made in the liver that neutralises stomach acid and emulsifies fats." },
      { term: "Emulsify", definition: "To break large fat droplets into many small ones, increasing the surface area for lipase." },
      { term: "Gall bladder", definition: "The organ that stores bile before it is released into the small intestine." },
      { term: "Amino acid", definition: "The small soluble molecule that proteins are broken down into." },
    ],
    examTips: [
      {
        tip: "Enzymes are denatured, NOT killed",
        detail:
          "An enzyme is a molecule, not a living thing. Writing 'the enzyme dies' loses the mark every time. Say the active site changed shape.",
      },
      {
        tip: "Always explain denaturing through the ACTIVE SITE",
        detail:
          "'The enzyme stopped working' is not an explanation. 'The active site changed shape so the substrate no longer fits' is.",
      },
      {
        tip: "Bile is not an enzyme",
        detail:
          "It neutralises acid and emulsifies fat. It digests nothing itself — it makes lipase's job easier by increasing surface area.",
      },
      {
        tip: "Learn each enzyme's products exactly",
        detail:
          "Protein → amino acids. Lipid → fatty acids AND glycerol. Starch → sugars. Missing 'glycerol' is a mark thrown away.",
      },
      {
        tip: "Denaturing is permanent",
        detail:
          "Cooling a denatured enzyme does not bring it back. Questions often describe cooling a sample to test whether you know this.",
      },
      {
        tip: "Higher temperature is not always better",
        detail:
          "The rate rises to the optimum and then falls off a cliff. A graph question wants both halves explained, with different reasons.",
      },
    ],
    practice: [
      {
        question: "What type of molecule is an enzyme?",
        accept: ["protein", "a protein", "proteins"],
        answer:
          "A protein. That is why heat denatures it — high temperature disrupts the bonds holding the protein in its precise shape.",
      },
      {
        question: "What is the part of an enzyme where the substrate binds called?",
        accept: ["active site", "the active site"],
        answer:
          "The active site. Its shape is complementary to one specific substrate, which is why enzymes are specific — one enzyme, one reaction.",
      },
      {
        question: "What model describes a substrate fitting one enzyme like a key fits one lock?",
        accept: ["lock and key", "lock and key model", "lock-and-key"],
        answer:
          "The lock and key model. It explains enzyme specificity: a substrate that does not fit the active site simply is not acted on.",
      },
      {
        question: "What word describes an enzyme whose active site has permanently changed shape?",
        accept: ["denatured", "denaturation", "denature"],
        answer:
          "Denatured. Never write 'killed' or 'died' — an enzyme is a molecule, not an organism, and examiners mark that as wrong.",
      },
      {
        question: "What is the optimum temperature for most human enzymes, in °C? Give the number only.",
        accept: ["37"],
        answer:
          "37°C — normal body temperature. Above roughly 40°C the rate falls sharply as enzymes begin to denature.",
      },
      {
        question: "Which enzyme breaks starch down into sugars?",
        accept: ["amylase", "carbohydrase"],
        answer:
          "Amylase, a type of carbohydrase. It is made in the salivary glands, the pancreas and the small intestine.",
      },
      {
        question: "Which enzyme breaks proteins down into amino acids?",
        accept: ["protease", "proteases", "pepsin"],
        answer:
          "Protease. In the stomach it is called pepsin and works at around pH 2 — unusually acidic for an enzyme.",
      },
      {
        question: "Lipase breaks lipids into glycerol and what else?",
        accept: ["fatty acids", "fatty acid"],
        answer:
          "Fatty acids. Both products are needed for the mark — writing only 'fatty acids' or only 'glycerol' is a half answer.",
      },
      {
        question: "Where is bile made?",
        accept: ["liver", "the liver"],
        answer:
          "In the liver. It is then STORED in the gall bladder — a distinction exam questions test deliberately.",
      },
      {
        question: "Where is bile stored?",
        accept: ["gall bladder", "gallbladder", "the gall bladder"],
        answer:
          "In the gall bladder, before being released into the small intestine. Made in the liver, stored in the gall bladder — learn both.",
      },
      {
        question: "Is bile acidic or alkaline?",
        accept: ["alkaline", "alkali", "basic"],
        answer:
          "Alkaline. It neutralises the acid arriving from the stomach so that enzymes in the small intestine have their optimum pH of around 8.",
      },
      {
        question: "What word describes bile breaking large fat droplets into many small ones?",
        accept: ["emulsification", "emulsifies", "emulsify", "emulsifying"],
        answer:
          "Emulsification. It increases the surface area of the fat, so lipase can work much faster — bile itself digests nothing.",
      },
      {
        question: "What is the approximate optimum pH of protease in the stomach? Give the number only.",
        accept: ["2"],
        answer:
          "About pH 2. The stomach produces hydrochloric acid, which both suits pepsin and kills many bacteria in food.",
      },
      {
        question: "True or false: cooling a denatured enzyme restores its activity.",
        accept: ["false", "f"],
        answer:
          "False. Denaturing is permanent — the active site has changed shape and cooling does not change it back. This is a favourite exam trap.",
      },
      {
        question: "Explain why the rate of an enzyme reaction falls above the optimum temperature. Write two or three sentences.",
        answer:
          "Above the optimum, the extra energy breaks the bonds holding the enzyme in its precise three-dimensional shape. The active site therefore changes shape, so the substrate no longer fits into it and cannot be broken down. Because this change is permanent, the rate keeps falling as more enzyme molecules denature. Mark this one yourself: the mark is for the ACTIVE SITE changing shape, not just for 'the enzyme stops working'.",
      },
      {
        question: "Explain how bile helps lipase digest fat, even though bile is not an enzyme.",
        answer:
          "Bile is alkaline, so it neutralises the hydrochloric acid arriving from the stomach and raises the pH to around 8, which is lipase's optimum. It also emulsifies fat, breaking large droplets into many small ones, which greatly increases the total surface area exposed to the enzyme. More surface area means more collisions between lipase and fat, so digestion is much faster — but the bile itself breaks nothing down. Mark this one yourself: both the pH point and the surface area point are needed for full marks.",
      },
      {
        question: "What happens to an enzyme at a temperature well above its optimum?",
        choices: [
          "Its active site changes shape and it denatures",
          "It works faster indefinitely",
          "It turns into a different enzyme",
          "It is used up in the reaction",
        ],
        accept: [
          "Its active site changes shape and it denatures",
        ],
        answer: "Denaturing is a permanent change of shape, so the substrate no longer fits. Saying the enzyme is 'killed' loses the mark — enzymes are not alive.",
      },
      {
        question: "Which enzyme breaks down starch?",
        choices: [
          "Amylase",
          "Protease",
          "Lipase",
          "Catalase",
        ],
        accept: [
          "Amylase",
        ],
        answer: "Amylase breaks starch into maltose, and another carbohydrase then breaks maltose into glucose. Protease works on proteins and lipase on lipids.",
      },
      {
        question: "What are proteins broken down into?",
        choices: [
          "Amino acids",
          "Glucose",
          "Fatty acids and glycerol",
          "Glycogen",
        ],
        accept: [
          "Amino acids",
        ],
        answer: "Proteases produce amino acids. Carbohydrates give simple sugars, and lipids give fatty acids and glycerol.",
      },
      {
        question: "What is the function of bile?",
        choices: [
          "To emulsify fats and neutralise stomach acid",
          "To digest protein",
          "To absorb glucose",
          "To produce insulin",
        ],
        accept: [
          "To emulsify fats and neutralise stomach acid",
        ],
        answer: "Bile is not an enzyme. It emulsifies fat into droplets, increasing surface area for lipase, and raises the pH for enzymes in the small intestine.",
      },
      {
        question: "Which food test uses Benedict's solution?",
        choices: [
          "Testing for sugars",
          "Testing for starch",
          "Testing for protein",
          "Testing for lipids",
        ],
        accept: [
          "Testing for sugars",
        ],
        answer: "Benedict's turns from blue to brick red with reducing sugars. Iodine tests starch, Biuret tests protein, and ethanol tests lipids.",
      },
      {
        question: "Calculate the rate of an enzyme reaction, in cm³ of gas per minute, if 24 cm³ of gas is collected in 3 minutes.",
        accept: [
          "8",
        ],
        answer: "Rate = amount ÷ time = 24 ÷ 3 = 8 cm³ per minute.",
      },
      {
        question: "Calculate the rate of an amylase reaction in arbitrary units, given that the starch disappears after 25 seconds and rate = 1000 ÷ time.",
        accept: [
          "40",
        ],
        answer: "1000 ÷ 25 = 40 arbitrary units. Using 1000 ÷ time turns a short time into a high rate, which is the point of the conversion.",
      },
      {
        question: "An enzyme has an optimum of 40 °C. State what happens to its rate of reaction when the temperature is raised from 40 °C to 60 °C.",
        accept: [
          "it decreases",
          "decreases",
          "it falls",
          "falls",
          "it slows down",
          "slows down",
          "it stops",
          "decreases to zero",
          "goes down",
        ],
        answer: "Above the optimum the enzyme denatures — the active site changes shape and the substrate no longer fits — so the rate falls, eventually to zero. Raising the temperature does not always speed a reaction up.",
      },
      {
        question: "A student wants to digest a protein meal in a test tube at body temperature. Which enzyme and pH should they choose to copy what the stomach does?",
        choices: [
          "Protease at pH 2",
          "Amylase at pH 2",
          "Lipase at pH 7",
          "Protease at pH 12",
          "Carbohydrase at pH 8",
        ],
        accept: [
          "protease at pH 2",
        ],
        answer: "Protein is digested by protease, and the stomach's protease has an optimum of about pH 2. Amylase and carbohydrase work on starch, and lipase works on fats.",
      },
      {
        question: "In the milk and lipase practical, an indicator changes colour as the pH falls. Name the class of product responsible for that fall.",
        accept: [
          "fatty acids",
          "fatty acid",
          "the fatty acids",
        ],
        answer: "Lipase breaks lipids into fatty acids and glycerol. The fatty acids are acidic, so the pH drops and the indicator changes — that colour change is the timer for the experiment.",
      },
      {
        question: "Work out the difference between the optimum pH of stomach protease and the optimum pH of the enzymes in the small intestine.",
        accept: [
          "6",
        ],
        answer: "Stomach protease works best at about pH 2; small intestine enzymes at about pH 8. 8 − 2 = 6, and bridging that gap is exactly what alkaline bile is for.",
      },
      {
        question: "In a starch-amylase experiment the time taken was 100 s at pH 5, 50 s at pH 6, 40 s at pH 7 and 80 s at pH 8. Using rate = 1000 ÷ time, calculate the rate at the optimum pH.",
        accept: [
          "25",
        ],
        answer: "The optimum is the pH with the shortest time, pH 7 at 40 s. Rate = 1000 ÷ 40 = 25 arbitrary units.",
      },
      {
        question: "Bile splits one large fat droplet into 1000 identical smaller droplets. Calculate how many times greater the total surface area becomes.",
        accept: [
          "10",
          "10 times",
        ],
        answer: "Each small droplet has 1/1000 of the volume, so its radius is 1/10 and its surface area is 1/100 of the original. Total area = 1000 × 1/100 = 10 times the original. More surface means lipase has far more places to attack.",
      },
      {
        question: "A tube holds 2.0 g of protein. Protease digests 1.5 g of it in 10 minutes. Assuming the same percentage is digested in each 10-minute period, calculate the mass of protein left after 20 minutes, in grams.",
        accept: [
          "0.125",
        ],
        answer: "First 10 minutes: 1.5 ÷ 2.0 = 75% digested, leaving 0.5 g. Second 10 minutes: 75% of 0.5 g = 0.375 g digested, leaving 0.5 − 0.375 = 0.125 g.",
      },
      {
        question: "A patient has their gall bladder removed and afterwards struggles to digest fatty meals. Name the enzyme whose rate of working falls as a result.",
        accept: [
          "lipase",
        ],
        answer: "The gall bladder stores bile, and bile emulsifies fat into small droplets with a large surface area. Without that store, less bile reaches the small intestine at the right moment, the fat stays in large droplets and lipase — the fat-digesting enzyme — works much more slowly.",
      },
      {
        question: "An enzyme works at 2 cm³ per minute at 10 °C, and its rate doubles for every 10 °C rise up to its optimum of 40 °C. Calculate its rate at the optimum.",
        accept: [
          "16",
        ],
        answer: "10 → 20 °C: 4. 20 → 30 °C: 8. 30 → 40 °C: 16 cm³ per minute. Three doublings, so 2 × 2³ = 16. Past 40 °C this pattern would break down as the enzyme denatures.",
      },
      {
        question: "Using the lock and key model, explain why amylase cannot digest protein.",
        answer: "An enzyme's active site has a specific shape, and only a substrate with the matching shape can fit into it. Amylase's active site fits starch, so protein molecules cannot bind and no reaction is catalysed. That specificity is why the body needs a separate protease rather than one all-purpose digestive enzyme. (Mark this one yourself.)",
      },
      {
        question: "Explain why chilling an enzyme slows it down reversibly, but overheating it does not.",
        answer: "Cooling simply gives the particles less kinetic energy, so enzyme and substrate collide less often and with less energy — the enzyme itself is unchanged and warming it back up restores the rate. Overheating makes the enzyme molecule vibrate so much that the bonds holding its shape break, and the active site is permanently deformed. A denatured enzyme cannot bind its substrate again no matter how it is cooled. (Mark this one yourself.)",
      },
      {
        question: "Explain why the gut needs to be acidic in one place and alkaline in another.",
        answer: "Different enzymes have different optimum pH values, and each works fastest only near its own. Stomach protease is adapted to about pH 2, which also helps kill bacteria in food, while the enzymes released into the small intestine work best around pH 8. Bile is alkaline and neutralises the stomach acid as food arrives, so each enzyme meets the conditions its active site needs. (Mark this one yourself.)",
      },
      {
        question: "Explain why enzymes let the body carry out at 37 °C reactions that industry would need high temperatures and pressures for.",
        answer: "A catalyst lowers the energy a reaction needs to get started, so it can proceed quickly under much milder conditions. Enzymes hold the substrate in an active site that brings it into exactly the right position, which is far more effective than simply making the particles collide harder. That is why a cell can break starch down in seconds at body temperature, while doing the same in a factory would take heat, acid and pressure. (Mark this one yourself.)",
      },
      {
        question: "Lipase is made in the small intestine and in which organ?",
        choices: [
          "Stomach",
          "Pancreas",
          "Liver",
          "Salivary glands",
        ],
        accept: [
          "Pancreas",
        ],
        answer: "Pancreas. The liver makes bile, which is not an enzyme, and the salivary glands make amylase.",
      },
      {
        question: "Besides the pancreas and small intestine, where is amylase made?",
        choices: [
          "Salivary glands",
          "Stomach",
          "Liver",
          "Gall bladder",
        ],
        accept: [
          "Salivary glands",
        ],
        answer: "Salivary glands, so starch digestion starts in the mouth as you chew.",
      },
      {
        question: "Pepsin is a protease made in which organ?",
        choices: [
          "Liver",
          "Mouth",
          "Stomach",
          "Large intestine",
        ],
        accept: [
          "Stomach",
        ],
        answer: "Stomach, which is acidic at about pH 2, the optimum pH for this protease.",
      },
      {
        question: "Amylase breaks starch down into which sugar?",
        choices: [
          "Maltose",
          "Glycerol",
          "Amino acids",
          "Cellulose",
        ],
        accept: [
          "Maltose",
        ],
        answer: "Maltose, a sugar which is then broken down further into glucose.",
      },
      {
        question: "Why is an enzyme described as specific?",
        choices: [
          "Works at any pH",
          "Fits one substrate",
          "Is never used up",
          "Is made of protein",
        ],
        accept: [
          "Fits one substrate",
        ],
        answer: "Fits one substrate: only one substrate's shape fits its active site, like a key in a lock.",
      },
      {
        question: "What does a catalyst do?",
        choices: [
          "Is used up as it works",
          "Speeds up, not used up",
          "Slows reactions down",
          "Only works when heated",
        ],
        accept: [
          "Speeds up, not used up",
        ],
        answer: "Speeds up, not used up: it increases the rate of a reaction without being used up itself.",
      },
      {
        question: "Bile emulsifies fat. What does this increase?",
        choices: [
          "Mass of fat",
          "Size of droplets",
          "Surface area of fat",
          "Acidity",
        ],
        accept: [
          "Surface area of fat",
        ],
        answer: "Surface area of fat: many small droplets give lipase far more surface to work on.",
      },
      {
        question: "What colour does iodine turn when starch is present?",
        choices: [
          "Brick red",
          "Blue-black",
          "Purple",
          "Cloudy white",
        ],
        accept: [
          "Blue-black",
        ],
        answer: "Blue-black; iodine stays orange-brown if there is no starch.",
      },
      {
        question: "Which reagent is used to test a food for protein?",
        choices: [
          "Benedict's",
          "Iodine",
          "Biuret",
          "Ethanol",
        ],
        accept: [
          "Biuret",
        ],
        answer: "Biuret, which turns from blue to purple (lilac) if protein is present.",
      },
      {
        question: "What shows a positive ethanol test for lipids?",
        choices: [
          "Blue-black colour",
          "A cloudy white layer",
          "Brick-red precipitate",
          "Purple colour",
        ],
        accept: [
          "A cloudy white layer",
        ],
        answer: "A cloudy white layer (emulsion) forms when the ethanol solution is added to water.",
      },
      {
        question: "Where are small soluble food molecules absorbed into the blood?",
        choices: [
          "Stomach",
          "Large intestine",
          "Liver",
          "Small intestine",
        ],
        accept: [
          "Small intestine",
        ],
        answer: "Small intestine, whose villi give a huge surface area for absorption into the blood.",
      },
      {
        question: "An enzyme reaction makes 18 cm³ of oxygen in 30 s. What is the rate in cm³/s?",
        choices: [
          "1.67",
          "0.6",
          "540",
          "12",
        ],
        accept: [
          "0.6",
        ],
        answer: "0.6, because rate = amount ÷ time = 18 ÷ 30 = 0.6 cm³/s.",
      },
      {
        question: "Why does an enzyme work faster at 30 °C than at 20 °C?",
        choices: [
          "It is denatured",
          "More collisions",
          "Active site changes",
          "More enzyme is made",
        ],
        accept: [
          "More collisions",
        ],
        answer: "More collisions: particles move faster, colliding more often and with more energy, below the optimum.",
      },
      {
        question: "Which of these enzymes is a carbohydrase?",
        choices: [
          "Pepsin",
          "Lipase",
          "Amylase",
          "Bile",
        ],
        accept: [
          "Amylase",
        ],
        answer: "Amylase, which breaks starch (a carbohydrate) into sugars. Pepsin is a protease; bile is not an enzyme.",
      },
      {
        question: "Bile is released from the gall bladder into which part of the gut?",
        choices: [
          "Small intestine",
          "Stomach",
          "Large intestine",
          "Mouth",
        ],
        accept: [
          "Small intestine",
        ],
        answer: "Small intestine, where it neutralises stomach acid and emulsifies fat.",
      },
      {
        question: "Why must large food molecules be digested?",
        choices: [
          "To make bile",
          "To release energy",
          "To be absorbed",
          "To build enzymes",
        ],
        accept: [
          "To be absorbed",
        ],
        answer: "Large insoluble molecules cannot pass into the blood. Enzymes break them into small soluble ones that are absorbed in the small intestine.",
      },
      {
        question: "What colour does Benedict's solution turn with a lot of sugar?",
        choices: [
          "Brick red",
          "Blue-black",
          "Purple",
          "Cloudy white",
        ],
        accept: [
          "Brick red",
        ],
        answer: "Benedict's goes from blue through green and yellow to brick red as sugar increases. Blue-black is iodine with starch; purple is biuret with protein.",
      },
      {
        question: "After adding Benedict's solution to a food sample, what must you do?",
        choices: [
          "Add iodine",
          "Heat in a water bath",
          "Shake with ethanol",
          "Cool it on ice",
        ],
        accept: [
          "Heat in a water bath",
        ],
        answer: "The Benedict's test only works when heated, in a water bath at about 75 °C for a few minutes. Ethanol is used for the lipid test.",
      },
      {
        question: "What colour shows a positive biuret test?",
        choices: [
          "Brick red",
          "Blue-black",
          "Cloudy white",
          "Purple",
        ],
        accept: [
          "Purple",
        ],
        answer: "Biuret turns from blue to purple (lilac) when protein is present. Cloudy white is the ethanol test for lipids.",
      },
      {
        question: "How does bile being alkaline help digestion in the small intestine?",
        choices: [
          "It digests protein",
          "It kills bacteria",
          "It absorbs fat",
          "It suits enzymes' pH",
        ],
        accept: [
          "It suits enzymes' pH",
        ],
        answer: "Bile neutralises stomach acid, giving the small intestine enzymes the alkaline conditions they work best in. Bile itself digests nothing.",
      },
      {
        question: "Which organ produces hydrochloric acid?",
        choices: [
          "Pancreas",
          "Stomach",
          "Liver",
          "Gall bladder",
        ],
        accept: [
          "Stomach",
        ],
        answer: "The stomach makes hydrochloric acid, which kills microorganisms and suits pepsin. The liver makes bile, which is alkaline.",
      },
      {
        question: "In the amylase practical, what shows that all the starch has been digested?",
        choices: [
          "Iodine goes blue-black",
          "Iodine stays orange",
          "Benedict's stays blue",
          "Solution goes purple",
        ],
        accept: [
          "Iodine stays orange",
        ],
        answer: "Iodine turns blue-black only while starch is present. When a drop stays orange-brown, the amylase has broken all the starch down.",
      },
      {
        question: "In the amylase and pH practical, why is a water bath used?",
        choices: [
          "To change the pH",
          "To stop the reaction",
          "To keep temp constant",
          "To speed up mixing",
        ],
        accept: [
          "To keep temp constant",
        ],
        answer: "Temperature also affects enzyme rate, so it is a control variable kept constant. pH is the independent variable, changed with buffers.",
      },
      {
        question: "What happens to an enzyme at the end of the reaction it catalyses?",
        choices: [
          "It is unchanged",
          "It is used up",
          "It becomes product",
          "It denatures",
        ],
        accept: [
          "It is unchanged",
        ],
        answer: "Enzymes are catalysts, so they are not used up and can be used again. Denaturing only happens with heat or the wrong pH.",
      },
      {
        question: "What colour is biuret reagent mixed with a food that has no protein?",
        choices: [
          "Blue",
          "Purple",
          "Brick red",
          "Blue-black",
        ],
        accept: [
          "Blue",
        ],
        answer: "Biuret reagent stays blue if there is no protein and turns purple if there is. Brick red is a Benedict's result and blue-black is iodine with starch.",
      },
      {
        question: "In the lock and key model, which part acts as the key?",
        choices: [
          "The active site",
          "The enzyme",
          "The substrate",
          "The product",
        ],
        accept: [
          "The substrate",
        ],
        answer: "The substrate is the key: only it fits the active site, which is part of the enzyme (the lock). The products are what is released afterwards.",
      },
    ],
    misconceptions: [
      {
        wrong: "Enzymes are killed by high temperatures.",
        right:
          "Enzymes are molecules, not organisms — they cannot die. They DENATURE: the active site changes shape so the substrate no longer fits.",
      },
      {
        wrong: "Bile digests fat.",
        right:
          "Bile emulsifies fat and neutralises acid. Lipase does the actual digesting; bile just makes its job far easier.",
      },
      {
        wrong: "One enzyme can break down several different substances.",
        right:
          "Enzymes are specific. The active site fits one substrate, which is the whole point of the lock and key model.",
      },
      {
        wrong: "Hotter always means faster for enzyme reactions.",
        right:
          "Only up to the optimum. Past it the rate collapses as enzymes denature, so the graph rises then falls steeply.",
      },
      {
        wrong: "A denatured enzyme recovers when it cools down.",
        right:
          "Denaturing is permanent. The shape does not come back, which is why cooked egg white never turns clear again.",
      },
    ],
  },

  "biology/plant-organisation": {
    summary:
      "A leaf is an organ, built from several tissues, each doing one job. This topic covers how those tissues fit together, how water gets from the soil to the top of a tree with no pump, and how the plant controls its own water loss. Transpiration and translocation sound similar and are constantly confused, so it is worth learning them as a contrasting pair.",
    keyFacts: [
      {
        heading: "Plant tissues and the leaf",
        diagrams: [
          "leaf-cross-section",
        ],
        points: [
          "EPIDERMAL tissue covers the plant; the upper epidermis is transparent to let light through, and has a waxy cuticle to reduce water loss.",
          "PALISADE MESOPHYLL is packed with chloroplasts and sits near the top of the leaf, where most photosynthesis happens.",
          "SPONGY MESOPHYLL has air spaces between the cells, giving a large surface area for gases to diffuse.",
          "XYLEM and PHLOEM run through the leaf in the veins, delivering water and carrying sugars away.",
          "MERISTEM tissue at the tips of roots and shoots contains cells that can still differentiate.",
        ],
      },
      {
        heading: "Stomata and guard cells",
        points: [
          "STOMATA are tiny pores, mostly on the UNDERSIDE of a leaf, where gases enter and leave.",
          "Each stoma is controlled by two GUARD CELLS that change shape to open or close it.",
          "When water is plentiful the guard cells become turgid and the stoma OPENS.",
          "When water is short they become flaccid and the stoma CLOSES, reducing water loss.",
          "Being on the underside reduces water loss, because that surface is cooler and out of direct sun.",
        ],
      },
      {
        heading: "Transpiration",
        points: [
          "TRANSPIRATION is the loss of water vapour from the leaves, mostly through the stomata.",
          "It pulls a continuous stream of water up through the xylem from the roots — the transpiration stream.",
          "Water enters the roots by OSMOSIS through root hair cells.",
          "Transpiration rate INCREASES with higher temperature, more light, more air movement and lower humidity.",
          "Rate can be measured with a POTOMETER, which actually measures water UPTAKE rather than loss.",
        ],
      },
      {
        heading: "Translocation",
        points: [
          "TRANSLOCATION is the movement of dissolved sugars through the PHLOEM.",
          "It moves sugars from the leaves, where they are made, to where they are needed or stored.",
          "It can move sugars UP or DOWN the plant, unlike transpiration which is one way.",
          "Phloem is made of LIVING cells, because translocation requires energy.",
          "Xylem is dead and hollow, carries water and minerals only, and moves in one direction: up.",
        ],
      },
    ],
    flashcards: [
      { term: "Epidermal tissue", definition: "The tissue covering the outside of a plant, often with a waxy cuticle to reduce water loss." },
      { term: "Palisade mesophyll", definition: "Leaf tissue packed with chloroplasts near the upper surface, where most photosynthesis happens." },
      { term: "Spongy mesophyll", definition: "Leaf tissue with air spaces between cells, giving a large surface area for gas diffusion." },
      { term: "Stoma", definition: "A tiny pore in a leaf, mostly on the underside, through which gases enter and leave. Plural: stomata." },
      { term: "Guard cell", definition: "One of a pair of cells that change shape to open or close a stoma." },
      { term: "Transpiration", definition: "The loss of water vapour from a plant's leaves, mainly through the stomata." },
      { term: "Transpiration stream", definition: "The continuous flow of water from the roots up through the xylem to the leaves." },
      { term: "Translocation", definition: "The movement of dissolved sugars through the phloem to where they are needed or stored." },
      { term: "Xylem", definition: "Dead, hollow tissue carrying water and minerals upwards only." },
      { term: "Phloem", definition: "Living tissue transporting dissolved sugars both up and down the plant." },
      { term: "Potometer", definition: "Apparatus used to measure the rate of water uptake by a plant shoot." },
      { term: "Cuticle", definition: "The waxy waterproof layer on a leaf's surface that reduces water loss." },
      { term: "Meristem", definition: "Plant tissue at root and shoot tips whose cells can still differentiate." },
      { term: "Turgid", definition: "Firm with water — turgid guard cells open a stoma." },
      { term: "Wilting", definition: "The drooping of a plant when it loses water faster than it takes it up." },
    ],
    examTips: [
      {
        tip: "Transpiration is WATER, translocation is SUGAR",
        detail:
          "The two words look alike and are constantly swapped. Water and xylem go together; sugar and phloem go together.",
      },
      {
        tip: "Explain adaptations through diffusion",
        detail:
          "Air spaces give a large surface area; a thin leaf gives a short diffusion distance. Every leaf adaptation traces back to gas exchange or light.",
      },
      {
        tip: "Stomata are mostly on the UNDERSIDE",
        detail:
          "It reduces water loss because the lower surface is cooler and shaded. The reason is usually where the mark is.",
      },
      {
        tip: "A potometer measures UPTAKE, not loss",
        detail:
          "It is a close approximation because most water taken up is transpired, but the precise answer is uptake, and examiners reward the distinction.",
      },
      {
        tip: "Link each environmental factor to a reason",
        detail:
          "Wind blows away water vapour, so the concentration gradient stays steep. 'Wind increases transpiration' alone is only half a mark.",
      },
      {
        tip: "Xylem is dead, phloem is alive",
        detail:
          "Dead hollow tubes make an efficient pipe for a passive flow; translocation needs energy, so those cells must be living.",
      },
    ],
    practice: [
      {
        question: "What is the loss of water vapour from a plant's leaves called?",
        accept: ["transpiration"],
        answer:
          "Transpiration. It happens mostly through the stomata, and it is what pulls water up the whole plant with no pump involved.",
      },
      {
        question: "What is the movement of dissolved sugars through the phloem called?",
        accept: ["translocation"],
        answer:
          "Translocation. Unlike transpiration it can move substances both up and down the plant, and it requires energy — which is why phloem cells are alive.",
      },
      {
        question: "What are the tiny pores in a leaf that let gases in and out called?",
        accept: ["stomata", "stoma", "the stomata"],
        answer:
          "Stomata (one is a stoma). They are mostly on the underside of the leaf, which reduces water loss because that surface is cooler and shaded.",
      },
      {
        question: "What are the two cells that open and close a stoma called?",
        accept: ["guard cells", "guard cell"],
        answer:
          "Guard cells. When turgid they curve apart and the stoma opens; when flaccid they close it, which conserves water when supplies are short.",
      },
      {
        question: "Which leaf tissue contains the most chloroplasts?",
        accept: ["palisade mesophyll", "palisade", "palisade layer", "palisade cells"],
        answer:
          "The palisade mesophyll. It sits near the top of the leaf so it receives the most light, which is exactly why the chloroplasts are concentrated there.",
      },
      {
        question: "Which leaf tissue has air spaces for gases to diffuse through?",
        accept: ["spongy mesophyll", "spongy", "spongy layer"],
        answer:
          "The spongy mesophyll. The air spaces give a very large internal surface area, so carbon dioxide can reach every photosynthesising cell.",
      },
      {
        question: "Which tissue carries water up from the roots?",
        accept: ["xylem", "the xylem"],
        answer:
          "Xylem — dead, hollow cells forming a continuous tube. Being dead is an advantage here: an empty pipe carries water better than a full cell would.",
      },
      {
        question: "What piece of apparatus is used to measure the rate of water uptake by a shoot?",
        accept: ["potometer", "a potometer"],
        answer:
          "A potometer. Strictly it measures uptake rather than transpiration, though the two are very close because most water taken up is lost as vapour.",
      },
      {
        question: "Does increasing air movement increase or decrease the rate of transpiration?",
        accept: ["increase", "increases", "increased", "speeds up", "faster", "higher", "raises"],
        answer:
          "It increases it. Moving air carries away the water vapour outside the stomata, keeping the concentration gradient steep so diffusion continues quickly.",
      },
      {
        question: "Does increasing humidity increase or decrease the rate of transpiration?",
        accept: ["decrease", "decreases", "decreased", "slows", "slower", "lower", "reduces"],
        answer:
          "It decreases it. Humid air already holds a lot of water vapour, so the concentration gradient between the leaf and the air is shallower.",
      },
      {
        question: "What is the waxy waterproof layer on a leaf's surface called?",
        accept: ["cuticle", "the cuticle", "waxy cuticle"],
        answer:
          "The cuticle. It is transparent so light still reaches the palisade layer, and waterproof so water is lost through the stomata rather than the whole surface.",
      },
      {
        question: "By which process does water enter a root hair cell?",
        accept: ["osmosis"],
        answer:
          "Osmosis. Soil water is more dilute than the cell contents, so water moves in through the partially permeable membrane. Minerals, by contrast, need active transport.",
      },
      {
        question: "Are phloem cells living or dead?",
        accept: ["living", "alive", "they are living"],
        answer:
          "Living. Translocation requires energy from respiration, so the cells must be alive — unlike xylem, which is dead and hollow.",
      },
      {
        question: "On which surface of a leaf are most stomata found?",
        accept: ["underside", "lower", "bottom", "the underside", "lower surface", "under"],
        answer:
          "The underside. It is cooler and shaded, so less water is lost by evaporation than if the pores were on the upper surface facing the sun.",
      },
      {
        question: "Explain how a leaf is adapted for photosynthesis. Write three or four sentences.",
        answer:
          "It is broad and flat, giving a large surface area to absorb light, and thin, so carbon dioxide has only a short distance to diffuse to the cells. The palisade mesophyll sits near the top and is packed with chloroplasts, so it catches the most light. The spongy mesophyll has air spaces giving a large internal surface for gas exchange, and the stomata let carbon dioxide in. Veins containing xylem deliver water to every part of the leaf. Mark this one yourself: give yourself credit for each adaptation ONLY where you also said what it achieves.",
      },
      {
        question: "Explain why a plant closes its stomata when water is short, and what it costs the plant.",
        answer:
          "When water is short the guard cells lose water and become flaccid, which closes the stoma. This greatly reduces transpiration, so the plant conserves the water it still has and avoids wilting. The cost is that carbon dioxide can no longer diffuse in, so photosynthesis slows or stops and the plant makes less glucose — it is trading growth for survival. Mark this one yourself: the second half, the cost to photosynthesis, is where the top marks are.",
      },
      {
        question: "Which tissue transports water and mineral ions up a plant?",
        choices: [
          "Xylem",
          "Phloem",
          "Epidermis",
          "Meristem",
        ],
        accept: [
          "Xylem",
        ],
        answer: "Xylem carries water upwards in dead, hollow, lignified vessels. Phloem carries dissolved sugars in both directions in living cells.",
      },
      {
        question: "What is the movement of dissolved sugars through a plant called?",
        choices: [
          "Translocation",
          "Transpiration",
          "Transamination",
          "Transduction",
        ],
        accept: [
          "Translocation",
        ],
        answer: "Translocation happens in the phloem and can go up or down. Transpiration is the loss of water vapour from the leaves.",
      },
      {
        question: "Which structure controls water loss from a leaf?",
        choices: [
          "The stomata, opened and closed by guard cells",
          "The xylem vessels",
          "The palisade cells",
          "The root hair cells",
        ],
        accept: [
          "The stomata, opened and closed by guard cells",
        ],
        answer: "Guard cells close the stomata when water is short. That reduces water loss but also stops carbon dioxide entering, so photosynthesis slows.",
      },
      {
        question: "Which conditions would give the FASTEST rate of transpiration?",
        choices: [
          "Hot, dry and windy",
          "Cold, humid and still",
          "Hot, humid and still",
          "Cold, dry and still",
        ],
        accept: [
          "Hot, dry and windy",
        ],
        answer: "Heat speeds evaporation, dry air keeps the gradient steep, and wind removes the humid layer at the leaf surface.",
      },
      {
        question: "Where are most chloroplasts found in a leaf?",
        choices: [
          "The palisade mesophyll",
          "The lower epidermis",
          "The xylem",
          "The waxy cuticle",
        ],
        accept: [
          "The palisade mesophyll",
        ],
        answer: "Palisade cells sit near the top surface, packed with chloroplasts, so they catch the most light.",
      },
      {
        question: "Calculate the rate of water uptake in a potometer, in mm per minute, if the air bubble moves 45 mm in 15 minutes.",
        accept: [
          "3",
        ],
        answer: "Rate = distance ÷ time = 45 ÷ 15 = 3 mm per minute.",
      },
      {
        question: "Calculate the volume of water taken up, in mm³, when a potometer bubble moves 40 mm along a capillary tube of cross-sectional area 0.5 mm².",
        accept: [
          "20",
        ],
        answer: "Volume = area × distance = 0.5 × 40 = 20 mm³. Turning a distance into a volume is what makes potometer results comparable between different tubes.",
      },
      {
        question: "The upper epidermis of a leaf is transparent. Which adaptation does that directly support?",
        choices: [
          "Letting light reach the palisade cells",
          "Allowing gases to diffuse out of the leaf",
          "Reducing water loss from the surface",
          "Storing starch made in the day",
          "Holding the leaf flat against the wind",
        ],
        accept: [
          "letting light reach the palisade cells",
        ],
        answer: "The palisade mesophyll sits just below the upper epidermis and holds most of the chloroplasts, so light must pass through unobstructed. The waxy cuticle, not the transparency, is what cuts water loss.",
      },
      {
        question: "A ring of bark containing the phloem is cut all the way round a tree trunk. Name the process that stops as a result.",
        accept: [
          "translocation",
        ],
        answer: "Phloem carries dissolved sugars from the leaves to the rest of the plant, so removing a ring of it cuts translocation below the ring. Xylem is deeper in the wood, so water still travels up and the leaves stay alive for a while.",
      },
      {
        question: "On a hot dry afternoon the guard cells of a leaf lose water and become flaccid. State what happens to the stomata.",
        accept: [
          "they close",
          "close",
          "closes",
          "it closes",
          "they shut",
          "shut",
          "the stomata close",
        ],
        answer: "Turgid guard cells bow apart and hold the pore open; flaccid ones straighten and the pore shuts. Closing the stomata protects the plant from drying out.",
      },
      {
        question: "Work out the percentage of a leaf's water loss that goes through the lower surface, if it loses 3.2 g through the lower surface and 0.8 g through the upper surface.",
        accept: [
          "80",
          "80%",
        ],
        answer: "Total loss = 3.2 + 0.8 = 4.0 g. 3.2 ÷ 4.0 × 100 = 80%, which fits most stomata being on the underside.",
      },
      {
        question: "A potometer bubble moves 30 mm in 10 minutes in still air, and 30 mm in 4 minutes with a fan on. Calculate the percentage increase in the rate of transpiration.",
        accept: [
          "150",
          "150%",
        ],
        answer: "Still air: 30 ÷ 10 = 3 mm/min. With the fan: 30 ÷ 4 = 7.5 mm/min. Increase = 4.5 mm/min, so 4.5 ÷ 3 × 100 = 150%. Moving air sweeps away the humid layer, keeping the gradient steep.",
      },
      {
        question: "A leaf has 250 stomata per mm² on its lower surface. Calculate the total number of stomata on the lower surface of a leaf measuring 40 mm by 20 mm.",
        accept: [
          "200000",
          "200 000",
          "2 x 10^5",
        ],
        answer: "Area = 40 × 20 = 800 mm². Total = 800 × 250 = 200 000 stomata — a huge combined area for gas exchange packed into one leaf.",
      },
      {
        question: "Four identical leaves lose mass over 3 hours: untreated 1.20 g, Vaseline on the lower surface only 0.30 g, Vaseline on the upper surface only 1.05 g, Vaseline on both surfaces 0.15 g. Calculate the mass lost through the lower surface alone, in grams.",
        accept: [
          "0.9",
          "0.90",
        ],
        answer: "Blocking the lower surface removes the lower-surface loss: 1.20 − 0.30 = 0.90 g. Checking it, the upper surface accounts for 1.20 − 1.05 = 0.15 g and the cuticle for the remaining 0.15 g, which adds back to 1.20 g.",
      },
      {
        question: "A tree's roots cannot keep up with water loss on a hot day, so its guard cells go flaccid. Name the process inside the leaf that slows down as a direct consequence, other than transpiration.",
        accept: [
          "photosynthesis",
        ],
        answer: "Flaccid guard cells close the stomata, and the stomata are the way carbon dioxide gets into the leaf. With the supply of carbon dioxide cut off, photosynthesis slows — which is why a plant short of water also stops growing.",
      },
      {
        question: "A tree with 400 m² of leaf area transpires 200 dm³ of water in a day. Calculate the water lost per square metre of leaf, in cm³.",
        accept: [
          "500",
        ],
        answer: "1 dm³ = 1000 cm³, so 200 dm³ = 200 000 cm³. 200 000 ÷ 400 = 500 cm³ per m² of leaf.",
      },
      {
        question: "Explain why a potometer really measures water uptake rather than water loss, and why it is still accepted as a measure of transpiration.",
        answer: "The bubble tracks water being drawn into the cut stem, not vapour leaving the leaves, and a small amount of that water is used in photosynthesis or held in the plant rather than transpired. But the great majority of water taken up is lost again as vapour, so uptake and transpiration are very nearly equal over a short experiment. The apparatus is therefore a good proxy, provided you say that is what it is. (Mark this one yourself.)",
      },
      {
        question: "Explain how the structure of xylem suits carrying water, and how phloem differs because of the job it does.",
        answer: "Xylem cells are dead, hollow and joined end to end into continuous tubes with no end walls, so water pulled up by transpiration meets almost no resistance, and lignin in their walls stops them collapsing. Phloem cells are alive, with sieve plates and companion cells, because moving sugars needs energy from respiration. That is also why phloem can move sugars both up and down the plant while xylem only ever carries water upwards. (Mark this one yourself.)",
      },
      {
        question: "Explain why having most stomata on the underside of a leaf is an advantage.",
        answer: "The underside is shaded and cooler than the upper surface, so the water vapour just outside the pore evaporates and disperses more slowly and the plant loses less water. It is also less exposed to wind, which would otherwise sweep away humid air and steepen the gradient. The leaf still gets the carbon dioxide it needs, because gases diffuse freely into the air spaces of the spongy mesophyll from below. (Mark this one yourself.)",
      },
      {
        question: "Describe the full journey of a water molecule from the soil to the air, naming the processes and tissues involved.",
        answer: "Water enters a root hair cell by osmosis, because the soil solution is more dilute than the cell contents, and the root hair's long projection gives a large surface area for this. It then passes into the xylem and is pulled up the stem in a continuous column — the transpiration stream — as water evaporates at the top. In the leaf it evaporates from the mesophyll cell surfaces into the air spaces and diffuses out through the open stomata as water vapour. (Mark this one yourself.)",
      },
      {
        question: "What does the waxy cuticle on a leaf do?",
        choices: [
          "Absorbs light",
          "Lets gases in",
          "Reduces water loss",
          "Makes sugar",
        ],
        accept: [
          "Reduces water loss",
        ],
        answer: "Reduces water loss, because the waxy layer is waterproof, so less water evaporates from the surface.",
      },
      {
        question: "Where is meristem tissue found in a plant?",
        choices: [
          "Root and shoot tips",
          "In the leaf veins",
          "In the cuticle",
          "In the bark",
        ],
        accept: [
          "Root and shoot tips",
        ],
        answer: "Root and shoot tips, where cells can still divide and differentiate, so the plant keeps growing.",
      },
      {
        question: "Which tissue carries dissolved sugars both up and down a plant?",
        choices: [
          "Xylem",
          "Phloem",
          "Epidermis",
          "Cuticle",
        ],
        accept: [
          "Phloem",
        ],
        answer: "Phloem, by translocation. Xylem carries water and minerals one way only: up.",
      },
      {
        question: "In which direction does water move through the xylem?",
        choices: [
          "Down only",
          "Up and down",
          "Up only",
          "Sideways only",
        ],
        accept: [
          "Up only",
        ],
        answer: "Up only, from the roots to the leaves in the transpiration stream.",
      },
      {
        question: "How does a rise in temperature affect the rate of transpiration?",
        choices: [
          "It increases",
          "It decreases",
          "No change",
          "It stops",
        ],
        accept: [
          "It increases",
        ],
        answer: "It increases, because water evaporates and diffuses out of the leaf faster when it is warmer.",
      },
      {
        question: "Why does transpiration speed up in bright light?",
        choices: [
          "Xylem widens",
          "More stomata open",
          "Leaves cool down",
          "Phloem speeds up",
        ],
        accept: [
          "More stomata open",
        ],
        answer: "More stomata open in light to let carbon dioxide in for photosynthesis, so more water vapour escapes.",
      },
      {
        question: "What is the transpiration stream?",
        choices: [
          "Sugar in the phloem",
          "Gas through stomata",
          "Water up the xylem",
          "Water into root hairs",
        ],
        accept: [
          "Water up the xylem",
        ],
        answer: "Water up the xylem: the continuous flow from roots to leaves, pulled by water lost from the leaves.",
      },
      {
        question: "What does a potometer actually measure?",
        choices: [
          "Water uptake",
          "Water loss",
          "Sugar made",
          "Oxygen made",
        ],
        accept: [
          "Water uptake",
        ],
        answer: "Water uptake by the shoot; nearly all of it is lost by transpiration, so it estimates transpiration.",
      },
      {
        question: "Palisade mesophyll sits near the top of a leaf. Why?",
        choices: [
          "To lose less water",
          "To get the most light",
          "To store more sugar",
          "To take in water",
        ],
        accept: [
          "To get the most light",
        ],
        answer: "To get the most light, which its many chloroplasts use for photosynthesis.",
      },
      {
        question: "Phloem is made of living cells because translocation:",
        choices: [
          "Needs light",
          "Needs energy",
          "Is one way only",
          "Moves water",
        ],
        accept: [
          "Needs energy",
        ],
        answer: "Needs energy, which the living phloem cells supply by respiration. Dead xylem needs none.",
      },
      {
        question: "Which gas enters a leaf through the stomata for photosynthesis?",
        choices: [
          "Oxygen",
          "Nitrogen",
          "Water vapour",
          "Carbon dioxide",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "Carbon dioxide, which diffuses in through open stomata and the air spaces to the mesophyll cells.",
      },
      {
        question: "A plant loses water faster than its roots can take it in. It will:",
        choices: [
          "Wilt",
          "Grow faster",
          "Open its stomata",
          "Make more sugar",
        ],
        accept: [
          "Wilt",
        ],
        answer: "Wilt, because its cells become flaccid and can no longer hold the stem and leaves up.",
      },
      {
        question: "A plant loses 6 g of water in 3 hours. What is its mean rate of water loss in g per hour?",
        choices: [
          "18",
          "2",
          "0.5",
          "9",
        ],
        accept: [
          "2",
        ],
        answer: "2, because rate = water lost ÷ time = 6 ÷ 3 = 2 g per hour.",
      },
      {
        question: "What substance strengthens the walls of xylem tubes?",
        choices: [
          "Lignin",
          "Chlorophyll",
          "Starch",
          "Wax",
        ],
        accept: [
          "Lignin",
        ],
        answer: "Lignin, which makes the dead, hollow xylem tubes strong enough not to collapse.",
      },
      {
        question: "A leaf is an example of a plant:",
        choices: [
          "Cell",
          "Tissue",
          "Organ",
          "Organ system",
        ],
        accept: [
          "Organ",
        ],
        answer: "Organ, because it is made of several tissues working together, such as epidermis, mesophyll and xylem.",
      },
      {
        question: "Which plant organ anchors the plant and absorbs water?",
        choices: [
          "Stem",
          "Leaf",
          "Root",
          "Flower",
        ],
        accept: [
          "Root",
        ],
        answer: "Roots hold the plant in the soil and take in water and mineral ions, mainly through root hair cells. The stem supports and transports.",
      },
      {
        question: "When setting up a potometer, why is the shoot cut under water?",
        choices: [
          "Stops air in xylem",
          "Keeps leaves cool",
          "Kills bacteria",
          "Speeds up uptake",
        ],
        accept: [
          "Stops air in xylem",
        ],
        answer: "An air bubble entering the xylem would break the water column and stop uptake. Cutting under water keeps the xylem full of water.",
      },
      {
        question: "In which form is sugar mainly carried in the phloem?",
        choices: [
          "Starch",
          "Sucrose",
          "Cellulose",
          "Glycogen",
        ],
        accept: [
          "Sucrose",
        ],
        answer: "Sugar travels dissolved, mostly as sucrose. Starch is insoluble so it is used for storage, and glycogen is only found in animals and fungi.",
      },
      {
        question: "Which tissue covers the upper and lower surfaces of a leaf?",
        choices: [
          "Mesophyll",
          "Xylem",
          "Meristem",
          "Epidermis",
        ],
        accept: [
          "Epidermis",
        ],
        answer: "Epidermal tissue covers the leaf; the upper epidermis is transparent and the lower one contains most stomata. Mesophyll is the tissue inside.",
      },
      {
        question: "Which leaf layer lies directly below the upper epidermis?",
        choices: [
          "Spongy mesophyll",
          "Palisade mesophyll",
          "Lower epidermis",
          "Waxy cuticle",
        ],
        accept: [
          "Palisade mesophyll",
        ],
        answer: "Palisade cells sit near the top where light is brightest. Spongy mesophyll, with its air spaces, lies beneath them; the cuticle is on top.",
      },
      {
        question: "Which process at the leaves pulls water up the xylem?",
        choices: [
          "Evaporation",
          "Translocation",
          "Active transport",
          "Respiration",
        ],
        accept: [
          "Evaporation",
        ],
        answer: "Water evaporates from the leaves and diffuses out of the stomata, drawing more water up the xylem. Translocation moves sugars in phloem.",
      },
      {
        question: "In a potometer investigation of light intensity, what is the dependent variable?",
        choices: [
          "Light intensity",
          "Air temperature",
          "Bubble distance moved",
          "Number of leaves",
        ],
        accept: [
          "Bubble distance moved",
        ],
        answer: "You measure how far the air bubble moves in a set time. Light intensity is what you change, so it is the independent variable.",
      },
      {
        question: "What do the pores in the end walls of phloem cells allow?",
        choices: [
          "Light to pass through",
          "Water to evaporate",
          "Gases to diffuse in",
          "Sap to pass along",
        ],
        accept: [
          "Sap to pass along",
        ],
        answer: "Phloem sap carrying dissolved sugars moves from one phloem cell to the next through these pores. Xylem has no end walls at all.",
      },
      {
        question: "Open stomata let carbon dioxide in. What does the leaf lose as a result?",
        choices: [
          "Glucose",
          "Water vapour",
          "Chlorophyll",
          "Nitrate ions",
        ],
        accept: [
          "Water vapour",
        ],
        answer: "Water vapour diffuses out through the same open stomata, which is transpiration. Glucose travels away in the phloem, not out through the stomata.",
      },
      {
        question: "Besides water, what does the transpiration stream carry up the plant?",
        choices: [
          "Sucrose",
          "Mineral ions",
          "Starch",
          "Oxygen",
        ],
        accept: [
          "Mineral ions",
        ],
        answer: "Mineral ions dissolved in soil water travel up the xylem with it. Sucrose is carried in the phloem by translocation, and starch is insoluble, so it is not transported.",
      },
      {
        question: "Water vapour leaves a leaf through the stomata by which process?",
        choices: [
          "Osmosis",
          "Active transport",
          "Translocation",
          "Diffusion",
        ],
        accept: [
          "Diffusion",
        ],
        answer: "Water evaporates inside the leaf, then the vapour diffuses out through the stomata. Osmosis moves liquid water between cells; translocation moves sugars.",
      },
    ],
    misconceptions: [
      {
        wrong: "Transpiration and translocation are the same thing.",
        right:
          "Transpiration is water lost from leaves, moving up the xylem. Translocation is sugar moved through the phloem, in either direction.",
      },
      {
        wrong: "Plants take in oxygen only at night.",
        right:
          "Plants respire all the time, day and night. During the day photosynthesis usually produces more oxygen than respiration uses, which hides the fact.",
      },
      {
        wrong: "Stomata are there to let water out.",
        right:
          "They are there to let carbon dioxide IN for photosynthesis. Water loss is the unavoidable cost of having openings at all.",
      },
      {
        wrong: "Xylem carries water and food.",
        right:
          "Xylem carries water and dissolved minerals only, and only upwards. Sugars travel in the phloem.",
      },
      {
        wrong: "A potometer measures transpiration directly.",
        right:
          "It measures water UPTAKE. That is very close to transpiration, because most water taken up is transpired, but they are not identical.",
      },
    ],
  },

  "biology/the-microscope-and-practicals": {
    summary:
      "Biology is examined on how you work as much as on what you know, and roughly 15% of the marks across the papers come from practical skills. This topic covers microscopy and the magnification equation, how to run a fair test, and the vocabulary — accurate, precise, repeatable, reproducible, anomalous — that examiners expect you to use correctly rather than loosely.",
    keyFacts: [
      {
        heading: "Microscopes",
        points: [
          "A LIGHT microscope uses light and lenses. It is cheap, portable, and can show living specimens.",
          "An ELECTRON microscope uses a beam of electrons. It has far higher magnification AND far higher resolution.",
          "RESOLUTION is the ability to tell two close points apart — it is what limits how much useful detail you can see.",
          "Electron microscopes revealed sub-cellular structures such as ribosomes and the internal structure of mitochondria.",
          "They are expensive, very large, and cannot be used on living specimens.",
        ],
      },
      {
        heading: "The magnification equation",
        diagrams: [
          "microscope-magnification",
        ],
        points: [
          "magnification = size of image ÷ size of real object.",
          "Rearranged: real size = image size ÷ magnification.",
          "Both measurements MUST be in the same units before dividing.",
          "1 mm = 1,000 micrometres (µm); 1 µm = 1,000 nanometres (nm).",
          "Total magnification of a light microscope = eyepiece lens × objective lens.",
          "Magnification has NO units — it is a ratio, written as ×400 rather than 400 mm.",
        ],
      },
      {
        heading: "Preparing a slide",
        points: [
          "Put a drop of water on a clean slide, then add the thin specimen using tweezers.",
          "Add a stain such as iodine or methylene blue to make structures visible.",
          "Lower the cover slip slowly at an angle, using a mounting needle, to avoid trapping air bubbles.",
          "Start with the LOWEST power objective, focus with the coarse knob, then switch to higher power and use the fine knob.",
          "Always focus by moving the lens AWAY from the slide, so the lens cannot be driven into it.",
        ],
      },
      {
        heading: "Working scientifically",
        points: [
          "The INDEPENDENT variable is the one you change; the DEPENDENT variable is the one you measure.",
          "CONTROL variables are everything kept the same, which is what makes it a fair test.",
          "ACCURATE means close to the true value; PRECISE means the repeats are close to each other.",
          "REPEATABLE means the same person gets the same result again; REPRODUCIBLE means someone else does, with different equipment.",
          "An ANOMALOUS result is one that does not fit the pattern. Identify it, exclude it from the mean, and say why you excluded it.",
        ],
      },
    ],
    flashcards: [
      { term: "Magnification", definition: "How many times larger an image is than the real object. It has no units." },
      { term: "Resolution", definition: "The ability to distinguish two very close points as separate — what limits useful detail." },
      { term: "Light microscope", definition: "A microscope using light and lenses; cheap and able to show living specimens, but limited in resolution." },
      { term: "Electron microscope", definition: "A microscope using a beam of electrons, giving far higher magnification and resolution." },
      { term: "Micrometre (µm)", definition: "One thousandth of a millimetre, and one millionth of a metre." },
      { term: "Nanometre (nm)", definition: "One thousandth of a micrometre — the scale of ribosomes and membranes." },
      { term: "Objective lens", definition: "The lens closest to the specimen, whose magnification is multiplied by the eyepiece's." },
      { term: "Cover slip", definition: "The thin square of glass lowered over a specimen, at an angle to avoid trapping air bubbles." },
      { term: "Stain", definition: "A dye such as iodine or methylene blue used to make cell structures visible." },
      { term: "Independent variable", definition: "The variable you deliberately change in an investigation." },
      { term: "Dependent variable", definition: "The variable you measure as a result of the change." },
      { term: "Control variable", definition: "A variable kept the same throughout so the test is fair." },
      { term: "Accurate", definition: "Close to the true value." },
      { term: "Precise", definition: "Repeat measurements that are close to one another, whether or not they are correct." },
      { term: "Repeatable", definition: "The same person gets the same results when they repeat the experiment." },
      { term: "Reproducible", definition: "Someone else gets the same results using different equipment or a different method." },
      { term: "Anomalous result", definition: "A result that does not fit the pattern and is excluded from the mean." },
    ],
    examTips: [
      {
        tip: "Magnification has NO units",
        detail:
          "Write ×400, not 400 mm. Adding a unit is one of the easiest marks to throw away on the whole paper.",
      },
      {
        tip: "Convert units BEFORE dividing",
        detail:
          "If the image is in millimetres and the object in micrometres, one of them must be converted first. 1 mm = 1,000 µm.",
      },
      {
        tip: "Resolution is not the same as magnification",
        detail:
          "Magnifying a blurred image gives a bigger blurred image. Resolution is why electron microscopes revealed ribosomes and light microscopes could not.",
      },
      {
        tip: "Accurate and precise are different words",
        detail:
          "Five results clustered tightly around the wrong value are precise but not accurate. Examiners test this distinction directly.",
      },
      {
        tip: "Say what you did with an anomaly",
        detail:
          "Identify it, exclude it from the mean, and say you excluded it. Silently leaving it in the mean loses marks.",
      },
      {
        tip: "Name the control variables specifically",
        detail:
          "'I kept everything else the same' scores nothing. 'Same temperature, same volume of solution, same size of potato piece' scores.",
      },
    ],
    workedExamples: [
      {
        question:
          "A cell appears 30 mm wide under a microscope. Its real width is 60 µm. Calculate the magnification.",
        steps: [
          "Both measurements must be in the same units. Convert the image size to micrometres.",
          "30 mm × 1,000 = 30,000 µm.",
          "magnification = image size ÷ real size = 30,000 ÷ 60.",
          "= 500. Magnification has no units, so the answer is ×500.",
        ],
        answer: "×500",
      },
      {
        question:
          "An image of a cell is 45 mm long at a magnification of ×1,500. Calculate the real length in micrometres.",
        steps: [
          "Rearrange: real size = image size ÷ magnification.",
          "Work in micrometres: 45 mm = 45,000 µm.",
          "real size = 45,000 ÷ 1,500.",
          "= 30 µm — a plausible size for an animal cell, which is a useful sanity check.",
        ],
        answer: "30 µm",
      },
    ],
    practice: [
      {
        question: "What is the equation for magnification? Give it as image ÷ ______.",
        accept: ["real size", "object size", "actual size", "real", "object", "actual"],
        answer:
          "magnification = size of image ÷ size of the real object. Rearranged, real size = image ÷ magnification — you need both forms.",
      },
      {
        question: "How many micrometres are there in 1 millimetre? Give the number only.",
        accept: ["1000", "1,000"],
        answer:
          "1,000. Converting before dividing is where most magnification marks are lost, so do the conversion as your first line of working.",
      },
      {
        question: "What are the units of magnification?",
        accept: ["none", "no units", "it has no units", "nothing", "unitless", "no unit"],
        answer:
          "It has none — it is a ratio of two lengths, so the units cancel. Write ×400, never 400 mm.",
      },
      {
        question: "What is the ability to distinguish two very close points as separate called?",
        accept: ["resolution", "resolving power"],
        answer:
          "Resolution. It matters more than magnification for seeing detail: magnifying a blurred image just gives a bigger blur.",
      },
      {
        question: "Which type of microscope revealed sub-cellular structures such as ribosomes?",
        accept: ["electron", "electron microscope", "the electron microscope"],
        answer:
          "The electron microscope. Its far higher resolution let biologists see structures that light microscopes could never separate.",
      },
      {
        question: "A cell image is 20 mm wide with a real width of 40 µm. Calculate the magnification. Give the number only.",
        accept: ["500"],
        answer:
          "×500. Convert first: 20 mm = 20,000 µm; 20,000 ÷ 40 = 500. Always convert before dividing.",
      },
      {
        question: "An image is 60 mm long at ×2,000 magnification. Calculate the real length in micrometres. Give the number only.",
        accept: ["30"],
        answer:
          "30 µm. 60 mm = 60,000 µm; 60,000 ÷ 2,000 = 30 µm. Sanity check: that is a believable size for a cell.",
      },
      {
        question: "An eyepiece is ×10 and the objective is ×40. What is the total magnification? Give the number only.",
        accept: ["400"],
        answer:
          "×400. Total magnification is eyepiece × objective, so 10 × 40 = 400.",
      },
      {
        question: "What is the variable you deliberately change called?",
        accept: ["independent", "independent variable", "the independent variable"],
        answer:
          "The independent variable. The one you measure is the dependent variable, and everything else must be a control variable.",
      },
      {
        question: "What is the variable you measure called?",
        accept: ["dependent", "dependent variable", "the dependent variable"],
        answer:
          "The dependent variable — so called because its value depends on what you did to the independent variable.",
      },
      {
        question: "Results clustered closely together but far from the true value are described as ______ but not accurate.",
        accept: ["precise"],
        answer:
          "Precise. Precision is about agreement between repeats; accuracy is about closeness to the truth. A badly calibrated balance gives precise, inaccurate results.",
      },
      {
        question: "What is the word for a result that does not fit the pattern?",
        accept: ["anomalous", "anomaly", "an anomaly", "anomalous result", "outlier"],
        answer:
          "Anomalous. Identify it, exclude it from the mean, and SAY that you excluded it — the statement is worth a mark in itself.",
      },
      {
        question: "Why is a cover slip lowered at an angle?",
        accept: ["avoid air bubbles", "air bubbles", "to stop bubbles", "prevent bubbles", "no bubbles", "stop air bubbles"],
        answer:
          "To avoid trapping air bubbles, which would obscure the specimen and can be mistaken for cells by a careless observer.",
      },
      {
        question: "Why is a stain such as iodine used when preparing a slide?",
        accept: ["to see structures", "make structures visible", "increase contrast", "contrast", "see the cells", "make cells visible", "visibility"],
        answer:
          "To increase contrast so that structures such as the nucleus become visible. Untreated cells are largely transparent and show almost no detail.",
      },
      {
        question: "Explain the difference between magnification and resolution. Write two or three sentences.",
        answer:
          "Magnification is how many times bigger the image is than the real object. Resolution is the ability to tell two very close points apart, so it determines how much genuine detail the image contains. Increasing magnification beyond the limit of resolution simply produces a larger blurred image, which is why the electron microscope — with far better resolution — revealed structures the light microscope never could. Mark this one yourself: full marks need the point that magnifying past the resolution limit adds no detail.",
      },
      {
        question: "Describe how you would make an investigation into osmosis in potato a fair test.",
        answer:
          "The independent variable is the concentration of sugar solution and the dependent variable is the change in mass. Everything else must be controlled: the same volume of solution, the same length of time, the same temperature, and potato pieces of the same size, mass and variety, cut with the same borer. Each piece should be blotted dry in the same way before weighing, since surface water would add mass. Repeat each concentration at least three times and calculate a mean, excluding any anomalies and saying that you have done so. Mark this one yourself: naming SPECIFIC control variables is the difference between a low and a high mark.",
      },
      {
        question: "Which formula gives magnification?",
        choices: [
          "Image size divided by real size",
          "Real size divided by image size",
          "Image size multiplied by real size",
          "Real size multiplied by eyepiece lens",
        ],
        accept: [
          "Image size divided by real size",
        ],
        answer: "Magnification = image ÷ actual. Rearranging it is the usual exam step, so learn the triangle rather than one version.",
      },
      {
        question: "What is the main advantage of an electron microscope over a light microscope?",
        choices: [
          "Much higher resolution, revealing sub-cellular structures",
          "It can be used on living specimens",
          "It is cheaper and portable",
          "It shows natural colour",
        ],
        accept: [
          "Much higher resolution, revealing sub-cellular structures",
        ],
        answer: "Higher resolving power revealed organelles such as ribosomes and mitochondria in detail. Specimens must be dead, which is the trade-off.",
      },
      {
        question: "What is RESOLUTION in microscopy?",
        choices: [
          "The ability to distinguish two close points as separate",
          "How much larger the image appears",
          "The brightness of the image",
          "The thickness of the specimen",
        ],
        accept: [
          "The ability to distinguish two close points as separate",
        ],
        answer: "Magnification makes things bigger; resolution makes them clearer. Magnifying beyond the resolution limit just gives a bigger blur.",
      },
      {
        question: "What is the purpose of adding a stain when preparing a microscope slide?",
        choices: [
          "To make structures visible that would otherwise be transparent",
          "To kill the specimen instantly",
          "To magnify the specimen further",
          "To stop the coverslip slipping",
        ],
        accept: [
          "To make structures visible that would otherwise be transparent",
        ],
        answer: "Many cell structures are colourless. Iodine stains starch and nuclei, and methylene blue is used for animal cells.",
      },
      {
        question: "When lowering a coverslip, why should it be done slowly at an angle?",
        choices: [
          "To avoid trapping air bubbles",
          "To magnify the sample",
          "To keep the slide sterile",
          "To stop the stain evaporating",
        ],
        accept: [
          "To avoid trapping air bubbles",
        ],
        answer: "Air bubbles look like dark-edged circles and are easily mistaken for cells, which is exactly the error the technique prevents.",
      },
      {
        question: "Calculate the total magnification when a ×15 eyepiece lens is used with a ×40 objective lens.",
        accept: [
          "600",
          "x600",
        ],
        answer: "Total magnification = eyepiece × objective = 15 × 40 = 600. It has no units, so it is written ×600.",
      },
      {
        question: "Work out the real width of a cell in micrometres, given that its image is 45 mm wide at a magnification of ×1,500.",
        accept: [
          "30",
        ],
        answer: "Convert first: 45 mm = 45 000 µm. Real size = image ÷ magnification = 45 000 ÷ 1500 = 30 µm.",
      },
      {
        question: "Calculate the width, in millimetres, of the image of a 50 µm cell drawn at ×200 magnification.",
        accept: [
          "10",
        ],
        answer: "Image = real × magnification = 50 × 200 = 10 000 µm. 10 000 ÷ 1000 = 10 mm.",
      },
      {
        question: "Work out the length of a ribosome in nanometres, given that it measures 0.02 µm across.",
        accept: [
          "20",
        ],
        answer: "1 µm = 1000 nm, so 0.02 × 1000 = 20 nm. A ribosome is far below what a light microscope can resolve, which is why it took an electron microscope to find one.",
      },
      {
        question: "A student needs to see whether a mitochondrion has internal folds. Which instrument should they use?",
        choices: [
          "An electron microscope",
          "A light microscope at ×400",
          "A light microscope at ×1,000",
          "A hand lens",
          "A potometer",
        ],
        accept: [
          "an electron microscope",
        ],
        answer: "Internal folds are far too small for a light microscope to resolve, however much it magnifies. Only the electron microscope has the resolution to separate detail that fine.",
      },
      {
        question: "A student measures how fast starch is digested at three temperatures, keeping the pH and the enzyme concentration the same throughout. Name the independent variable.",
        accept: [
          "temperature",
          "the temperature",
        ],
        answer: "The independent variable is the one deliberately changed, which here is temperature. Time to digest the starch is the dependent variable, and pH and concentration are control variables.",
      },
      {
        question: "A drawing of a cell is 55 mm wide and labelled ×2,200. A second drawing of the same cell is 30 mm wide. Calculate the magnification of the second drawing.",
        accept: [
          "1200",
          "x1200",
        ],
        answer: "Real size = 55 ÷ 2200 = 0.025 mm. Second magnification = 30 ÷ 0.025 = 1200, so it is drawn at ×1200.",
      },
      {
        question: "An electron micrograph carries a scale bar 20 mm long labelled 10 µm. A mitochondrion on the same image is 6 mm long. Calculate its real length in micrometres.",
        accept: [
          "3",
        ],
        answer: "The scale bar gives the magnification: 20 mm = 20 000 µm, so 20 000 ÷ 10 = ×2000. The mitochondrion is 6 mm = 6000 µm on the image, so real length = 6000 ÷ 2000 = 3 µm.",
      },
      {
        question: "A light microscope can just separate points 0.2 µm apart; an electron microscope can separate points 0.2 nm apart. Calculate how many times better the electron microscope's resolution is.",
        accept: [
          "1000",
          "1000 times",
        ],
        answer: "Put both in the same unit: 0.2 µm = 200 nm. 200 ÷ 0.2 = 1000 times better. That, not magnification, is why the electron microscope revealed sub-cellular structures.",
      },
      {
        question: "At ×100 total magnification a field of view measures 1.8 mm across, and 12 cells fit end to end along it. Calculate the average length of one cell in micrometres.",
        accept: [
          "150",
        ],
        answer: "1.8 mm = 1800 µm. 1800 ÷ 12 = 150 µm per cell. Counting across a known field of view is how cell size is estimated without a graticule.",
      },
      {
        question: "Five repeats of a timed reaction give 24, 26, 25, 48 and 25 seconds. Exclude the anomalous result and calculate the mean of the rest, in seconds.",
        accept: [
          "25",
          "25.0",
        ],
        answer: "48 s is the anomaly — it is nowhere near the others. Mean of the remaining four = (24 + 26 + 25 + 25) ÷ 4 = 100 ÷ 4 = 25.0 s. Always say which result you excluded and why.",
      },
      {
        question: "Explain why magnification is written with no units, but resolution is always quoted in nanometres or micrometres.",
        answer: "Magnification is a ratio of two lengths — image size divided by real size — and the units cancel, leaving a pure number such as ×400. Resolution is an actual distance: the smallest gap between two points that can still be seen as two, so it has to be measured in a unit of length. Confusing the two is why students sometimes think a higher magnification must show more detail, when in fact detail is limited by resolution. (Mark this one yourself.)",
      },
      {
        question: "Explain why an electron microscope cannot be used on living specimens, and what biologists lose because of that.",
        answer: "The specimen has to be placed in a vacuum and is usually coated or sliced extremely thinly first, and the electron beam itself would destroy living tissue. So everything seen is dead and chemically treated, which means processes cannot be watched happening and there is always a risk that some of the structure is an artefact of the preparation. Light microscopes stay useful precisely because they can show a living cell moving and dividing. (Mark this one yourself.)",
      },
      {
        question: "A set of repeated measurements is very close to one another but well away from the true value. Explain what this tells you about the method.",
        answer: "Results close together are precise, but being far from the true value means they are not accurate, so the error is repeating itself rather than varying at random. That points to a systematic fault — a balance that was never zeroed, a ruler read from the wrong end, a stopwatch started late every time. Repeating the readings more often will not help; the method or the equipment has to be corrected. (Mark this one yourself.)",
      },
      {
        question: "Explain why you start on the lowest power objective and always focus by moving the lens away from the slide.",
        answer: "The lowest power gives the widest field of view, so the specimen is far easier to find before you magnify it. Focusing by moving the lens away means the lens travels in the safe direction: if you overshoot, nothing happens, whereas racking it towards the slide can crack the cover slip and scratch the objective. Once the specimen is centred and focused on low power, switching up keeps it roughly in view and only the fine focus is needed. (Mark this one yourself.)",
      },
      {
        question: "How many nanometres are there in 1 µm?",
        choices: [
          "100",
          "1000",
          "1 000 000",
          "10",
        ],
        accept: [
          "1000",
        ],
        answer: "1000, because 1 µm = 1000 nm, just as 1 mm = 1000 µm.",
      },
      {
        question: "A ×10 eyepiece gives a total magnification of ×400. What is the objective lens?",
        choices: [
          "×390",
          "×4000",
          "×40",
          "×4",
        ],
        accept: [
          "×40",
        ],
        answer: "×40, because total = eyepiece × objective, so 400 ÷ 10 = 40.",
      },
      {
        question: "An image is 10 mm long and the real object is 0.1 mm. What is the magnification?",
        choices: [
          "×100",
          "×1",
          "×10",
          "×1000",
        ],
        accept: [
          "×100",
        ],
        answer: "×100, because magnification = image ÷ real = 10 ÷ 0.1 = 100.",
      },
      {
        question: "An image is 25 mm long at ×500. What is the real size in mm?",
        choices: [
          "12 500",
          "20",
          "0.05",
          "0.5",
        ],
        accept: [
          "0.05",
        ],
        answer: "0.05, because real size = image ÷ magnification = 25 ÷ 500 = 0.05 mm.",
      },
      {
        question: "Which type of microscope can be used to look at living cells?",
        choices: [
          "Electron microscope",
          "Light microscope",
          "Both types",
          "Neither type",
        ],
        accept: [
          "Light microscope",
        ],
        answer: "Light microscope; electron microscopes cannot be used on living specimens.",
      },
      {
        question: "Which knob gives the final sharp focus at high power?",
        choices: [
          "Coarse focus",
          "Stage clip",
          "Fine focus",
          "Light dial",
        ],
        accept: [
          "Fine focus",
        ],
        answer: "Fine focus, because the coarse knob moves the lens too far at high power.",
      },
      {
        question: "What does it mean if a result is accurate?",
        choices: [
          "Repeats agree",
          "Close to true value",
          "Has no units",
          "Has many decimals",
        ],
        accept: [
          "Close to true value",
        ],
        answer: "Close to true value. Precise means the repeat readings are close to each other.",
      },
      {
        question: "Someone else, with different equipment, gets the same results. They are:",
        choices: [
          "Repeatable",
          "Accurate",
          "Reproducible",
          "Anomalous",
        ],
        accept: [
          "Reproducible",
        ],
        answer: "Reproducible. Repeatable means the same person using the same method gets the same results again.",
      },
      {
        question: "An enzyme is tested at different temperatures with pH kept the same. pH is the:",
        choices: [
          "Control variable",
          "Independent variable",
          "Dependent variable",
          "Anomaly",
        ],
        accept: [
          "Control variable",
        ],
        answer: "Control variable: kept the same to make it a fair test. Temperature is the independent variable.",
      },
      {
        question: "Which unit is best for the size of a ribosome?",
        choices: [
          "Millimetres",
          "Nanometres",
          "Centimetres",
          "Metres",
        ],
        accept: [
          "Nanometres",
        ],
        answer: "Nanometres: a ribosome is only about 20–30 nm across, far too small for millimetres.",
      },
      {
        question: "Repeat readings are 31, 30, 52 and 29 s. Which is the anomalous result?",
        choices: [
          "29",
          "52",
          "31",
          "30",
        ],
        accept: [
          "52",
        ],
        answer: "52, because it does not fit the pattern; the others all lie between 29 and 31 s.",
      },
      {
        question: "Convert 2.5 mm into micrometres.",
        choices: [
          "0.0025",
          "250",
          "2500",
          "25 000",
        ],
        accept: [
          "2500",
        ],
        answer: "2500, because 1 mm = 1000 µm, so 2.5 × 1000 = 2500 µm.",
      },
      {
        question: "Which structure can a light microscope show clearly?",
        choices: [
          "A ribosome",
          "A nucleus",
          "Mitochondrial folds",
          "A plasmid's genes",
        ],
        accept: [
          "A nucleus",
        ],
        answer: "A nucleus. Ribosomes and the folds inside mitochondria need an electron microscope.",
      },
      {
        question: "An image is 4 mm wide and the real cell is 2 µm wide. What is the magnification?",
        choices: [
          "×2",
          "×0.5",
          "×2000",
          "×8",
        ],
        accept: [
          "×2000",
        ],
        answer: "×2000, because 4 mm = 4000 µm and 4000 ÷ 2 = 2000. Convert to the same units first.",
      },
      {
        question: "What should you do with an anomalous result when calculating a mean?",
        choices: [
          "Include it",
          "Leave it out",
          "Count it twice",
          "Replace it with 0",
        ],
        accept: [
          "Leave it out",
        ],
        answer: "Leave it out of the mean, and say why you excluded it.",
      },
      {
        question: "How many nanometres are there in 1 mm?",
        choices: [
          "1,000",
          "10,000",
          "100,000",
          "1,000,000",
        ],
        accept: [
          "1,000,000",
        ],
        answer: "1 mm = 1000 µm and 1 µm = 1000 nm, so 1 mm = 1000 × 1000 = 1,000,000 nm. 1,000 stops after only one step.",
      },
      {
        question: "Which knob should you use first to find focus on low power?",
        choices: [
          "Fine focus",
          "Coarse focus",
          "Eyepiece lens",
          "Stage clips",
        ],
        accept: [
          "Coarse focus",
        ],
        answer: "The coarse focus moves the stage a long way to bring the image roughly into view. Fine focus then sharpens it, especially at high power.",
      },
      {
        question: "In science, what is a hypothesis?",
        choices: [
          "A proven fact",
          "A testable idea",
          "A list of results",
          "A type of graph",
        ],
        accept: [
          "A testable idea",
        ],
        answer: "A hypothesis is a proposed explanation that you can test with an experiment. It becomes accepted only if the evidence supports it.",
      },
      {
        question: "Which graph suits a categoric independent variable, such as type of food?",
        choices: [
          "Line graph",
          "Scatter graph",
          "Bar chart",
          "Histogram",
        ],
        accept: [
          "Bar chart",
        ],
        answer: "Categories have no in-between values, so separate bars are used. Line and scatter graphs are for continuous variables.",
      },
      {
        question: "Why must a specimen for a light microscope be very thin?",
        choices: [
          "To dry it quickly",
          "To kill the cells",
          "To add colour",
          "To let light through",
        ],
        accept: [
          "To let light through",
        ],
        answer: "Light has to shine up through the specimen. A thick sample blocks the light and shows overlapping cells. Colour comes from a stain.",
      },
      {
        question: "Which stain is commonly used to show human cheek cells?",
        choices: [
          "Methylene blue",
          "Benedict's",
          "Biuret",
          "Limewater",
        ],
        accept: [
          "Methylene blue",
        ],
        answer: "Methylene blue stains the nucleus of cheek cells. Iodine is often used for onion cells. Benedict's and biuret are food tests, not stains.",
      },
      {
        question: "A balance reads 0.2 g with nothing on it. What type of error is this?",
        choices: [
          "Random error",
          "Zero error",
          "Anomalous result",
          "Parallax error",
        ],
        accept: [
          "Zero error",
        ],
        answer: "A zero error shifts every reading by the same amount, so it is systematic. Random errors scatter readings unpredictably either way.",
      },
      {
        question: "One person repeats a method and gets similar results each time. The results are:",
        choices: [
          "Reproducible",
          "Accurate",
          "Repeatable",
          "Valid",
        ],
        accept: [
          "Repeatable",
        ],
        answer: "Repeatable means the same person, method and equipment give similar results. Reproducible means someone else, or other equipment, gets them too.",
      },
      {
        question: "What is the best way to reduce the effect of random errors?",
        choices: [
          "Repeat and find mean",
          "Change the IV",
          "Remove controls",
          "Round the data",
        ],
        accept: [
          "Repeat and find mean",
        ],
        answer: "Random errors scatter readings above and below the true value, so averaging repeats cancels much of that out. It cannot fix a systematic error.",
      },
      {
        question: "Which type of error makes repeat readings scatter unpredictably around the true value?",
        choices: [
          "Systematic error",
          "Zero error",
          "Random error",
          "Calibration error",
        ],
        accept: [
          "Random error",
        ],
        answer: "Random errors push readings up or down by different amounts, so repeating and taking a mean helps. Systematic and zero errors shift every reading the same way.",
      },
      {
        question: "About how small a detail can a light microscope resolve?",
        choices: [
          "0.2 µm",
          "0.2 nm",
          "0.2 mm",
          "2 mm",
        ],
        accept: [
          "0.2 µm",
        ],
        answer: "A light microscope resolves down to about 0.2 µm (200 nm). An electron microscope reaches about 0.2 nm, which is why it can show ribosomes.",
      },
    ],
    misconceptions: [
      {
        wrong: "A higher magnification always shows more detail.",
        right:
          "Only if the resolution allows it. Beyond the resolution limit you get a bigger blur, not more information.",
      },
      {
        wrong: "Accurate and precise mean the same thing.",
        right:
          "Accurate means close to the true value; precise means the repeats agree with each other. Results can easily be one without the other.",
      },
      {
        wrong: "Magnification is measured in millimetres.",
        right:
          "It has no units at all — it is a ratio. Write ×400.",
      },
      {
        wrong: "Anomalous results should be deleted quietly.",
        right:
          "Identify them, exclude them from the mean, and state that you did. Hiding data is not how science works, and the statement carries a mark.",
      },
      {
        wrong: "Repeatable and reproducible are interchangeable.",
        right:
          "Repeatable is the same person repeating it; reproducible is someone else, with different equipment, getting the same answer.",
      },
    ],
  },

  // ─── YEAR 10 ──────────────────────────────────────────────────────────────

  "biology/communicable-disease": {
    summary:
      "Communicable diseases are the ones you can catch. This topic covers the four types of pathogen, how each spreads, how the body defends itself, and how vaccines and antibiotics work — including why antibiotics do nothing at all against a virus, which is the single most important public-health idea in GCSE Biology.",
    keyFacts: [
      {
        heading: "The four types of pathogen",
        points: [
          "BACTERIA are living cells that reproduce rapidly and make TOXINS which damage tissue.",
          "VIRUSES are not cells. They reproduce INSIDE body cells and burst them open, which is what causes the damage.",
          "PROTISTS are single-celled eukaryotes, often carried by a vector such as a mosquito.",
          "FUNGI can grow on or in tissue, producing spores that spread to other hosts.",
          "A PATHOGEN is any microorganism that causes disease; the diseases they cause are COMMUNICABLE, meaning they spread.",
        ],
      },
      {
        heading: "Named diseases you must know",
        points: [
          "SALMONELLA — bacterium, from undercooked or contaminated food. Fever, cramps, vomiting, diarrhoea. UK poultry are vaccinated against it.",
          "GONORRHOEA — bacterium, sexually transmitted. Thick yellow discharge and pain when urinating. Treated with antibiotics; condoms prevent it.",
          "MEASLES — virus, spread by droplets from coughs and sneezes. Fever and a red rash; can be fatal. Prevented by vaccination.",
          "HIV — virus, spread by sexual contact or shared needles. Attacks immune cells; without antiretroviral drugs it develops into AIDS.",
          "TOBACCO MOSAIC VIRUS — virus in plants, giving a mosaic pattern of discolouration that reduces photosynthesis.",
          "MALARIA — protist, spread by mosquitoes acting as VECTORS. Recurrent fever; prevented by nets and by killing mosquitoes.",
          "ROSE BLACK SPOT — fungus in plants, black spots on leaves which then drop, reducing photosynthesis.",
        ],
      },
      {
        heading: "How the body defends itself",
        points: [
          "NON-SPECIFIC defences come first: skin as a barrier, nose hairs and mucus, trachea and bronchi lined with cilia and mucus, and stomach acid.",
          "If a pathogen gets in, WHITE BLOOD CELLS attack it in three ways.",
          "PHAGOCYTOSIS — the white blood cell engulfs and digests the pathogen.",
          "ANTIBODY production — proteins that lock onto a specific antigen and clump pathogens together for destruction.",
          "ANTITOXIN production — proteins that neutralise the toxins bacteria release.",
        ],
      },
      {
        heading: "Vaccination and drugs",
        points: [
          "A vaccine contains a small quantity of dead or inactive pathogen.",
          "It stimulates white blood cells to produce antibodies, and leaves MEMORY CELLS behind.",
          "If the real pathogen arrives later, antibodies are produced far faster and in greater quantity, so you do not become ill.",
          "HERD IMMUNITY: if enough people are vaccinated, the pathogen cannot spread easily, protecting those who cannot be vaccinated.",
          "ANTIBIOTICS kill bacteria inside the body. They have NO effect on viruses, which are not cells and live inside your own cells.",
          "PAINKILLERS treat the symptoms only — they do not kill the pathogen.",
        ],
      },
    ],
    flashcards: [
      { term: "Pathogen", definition: "A microorganism that causes an infectious disease." },
      { term: "Communicable disease", definition: "A disease that can be spread from one organism to another." },
      { term: "Bacterium", definition: "A single-celled pathogen that reproduces rapidly and damages tissue by producing toxins." },
      { term: "Virus", definition: "A pathogen that is not a cell and reproduces inside host cells, bursting them open." },
      { term: "Protist", definition: "A single-celled eukaryotic pathogen, often spread by a vector — malaria is the example." },
      { term: "Vector", definition: "An organism that carries a pathogen from one host to another, such as a mosquito." },
      { term: "Toxin", definition: "A poison produced by bacteria that damages body tissue and causes symptoms." },
      { term: "Antigen", definition: "A protein on the surface of a pathogen that the immune system recognises as foreign." },
      { term: "Antibody", definition: "A protein made by white blood cells that binds to a specific antigen." },
      { term: "Antitoxin", definition: "A protein made by white blood cells that neutralises the toxins bacteria produce." },
      { term: "Phagocytosis", definition: "When a white blood cell engulfs and digests a pathogen." },
      { term: "Vaccination", definition: "Introducing a small quantity of dead or inactive pathogen to stimulate an immune response." },
      { term: "Memory cell", definition: "A white blood cell left after infection or vaccination that allows a faster response next time." },
      { term: "Herd immunity", definition: "When enough of a population is immune that a pathogen cannot spread easily." },
      { term: "Antibiotic", definition: "A medicine that kills bacteria inside the body. It has no effect on viruses." },
      { term: "Painkiller", definition: "A drug that relieves symptoms without killing the pathogen." },
      { term: "Antibiotic resistance", definition: "When bacteria evolve so that an antibiotic no longer kills them." },
    ],
    examTips: [
      {
        tip: "Antibiotics do NOT work on viruses — know the reason",
        detail:
          "Viruses reproduce inside your own cells, so a drug that killed them would have to damage your cells too. This exact question appears constantly.",
      },
      {
        tip: "Learn each named disease as a set of four",
        detail:
          "Pathogen type, how it spreads, symptoms, how it is treated or prevented. Questions ask for any one of the four, and a gap in your table is a lost mark.",
      },
      {
        tip: "Say which defence is non-specific",
        detail:
          "Skin, mucus, cilia and stomach acid work against everything. Antibodies are specific to one antigen. Examiners test that you know which is which.",
      },
      {
        tip: "Explain vaccination through MEMORY CELLS",
        detail:
          "The vaccine works because memory cells remain, so the second response is faster and larger. Without that sentence the explanation is incomplete.",
      },
      {
        tip: "A mosquito is a vector, not the pathogen",
        detail:
          "Malaria is caused by a PROTIST. The mosquito only carries it. Writing 'malaria is caused by mosquitoes' loses the mark.",
      },
      {
        tip: "Painkillers treat symptoms, not causes",
        detail:
          "They make you feel better while your immune system does the actual work. Questions often offer this as a tempting wrong answer.",
      },
    ],
    practice: [
      {
        question: "What is the general name for a microorganism that causes disease?",
        accept: ["pathogen", "a pathogen", "pathogens"],
        answer:
          "A pathogen. It covers all four types — bacteria, viruses, protists and fungi — and the diseases they cause are called communicable.",
      },
      {
        question: "Which type of pathogen causes measles?",
        accept: ["virus", "a virus", "viral"],
        answer:
          "A virus, spread by droplets from coughs and sneezes. It can be fatal, which is why the vaccine is offered to all young children.",
      },
      {
        question: "Which type of pathogen causes malaria?",
        accept: ["protist", "a protist", "protists", "protoctist"],
        answer:
          "A protist. The mosquito is only the VECTOR that carries it — saying mosquitoes cause malaria is a classic lost mark.",
      },
      {
        question: "Which type of pathogen causes salmonella food poisoning?",
        accept: ["bacterium", "bacteria", "a bacterium", "bacterial"],
        answer:
          "A bacterium. It produces toxins that cause fever, cramps, vomiting and diarrhoea. UK poultry are vaccinated to reduce cases.",
      },
      {
        question: "Which type of pathogen causes rose black spot?",
        accept: ["fungus", "a fungus", "fungi", "fungal"],
        answer:
          "A fungus. The black spots destroy leaf tissue, so the plant photosynthesises less and grows poorly.",
      },
      {
        question: "What is the name for an organism that carries a pathogen between hosts?",
        accept: ["vector", "a vector", "vectors"],
        answer:
          "A vector. The mosquito is the standard example, which is why anti-malaria programmes target the insect rather than the protist.",
      },
      {
        question: "What is the process of a white blood cell engulfing a pathogen called?",
        accept: ["phagocytosis", "phagocytose"],
        answer:
          "Phagocytosis. It is one of three white blood cell defences, alongside producing antibodies and producing antitoxins.",
      },
      {
        question: "What is the protein on a pathogen's surface that the immune system recognises called?",
        accept: ["antigen", "an antigen", "antigens"],
        answer:
          "An antigen. Antibodies are specific because each one is shaped to bind to one particular antigen.",
      },
      {
        question: "What do white blood cells produce to neutralise bacterial toxins?",
        accept: ["antitoxins", "antitoxin", "an antitoxin"],
        answer:
          "Antitoxins. Note these neutralise the POISON, whereas antibodies bind to the pathogen itself — a distinction worth keeping straight.",
      },
      {
        question: "Do antibiotics kill viruses? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No. Viruses reproduce inside your own body cells, so a drug that destroyed them would damage your cells too. This is why antibiotics are useless for a cold.",
      },
      {
        question: "What cells remain after vaccination, allowing a faster response later?",
        accept: ["memory cells", "memory cell", "white blood cells"],
        answer:
          "Memory cells. They are why the second response is faster and larger, so the pathogen is destroyed before you feel ill.",
      },
      {
        question: "What is it called when enough people are vaccinated that a disease cannot spread easily?",
        accept: ["herd immunity", "herd immunisation"],
        answer:
          "Herd immunity. It protects people who cannot be vaccinated themselves — babies, and those with weakened immune systems.",
      },
      {
        question: "Name one non-specific defence the human body has against pathogens.",
        accept: ["skin", "mucus", "cilia", "stomach acid", "nose hairs", "tears", "acid", "hairs"],
        answer:
          "Skin as a barrier, mucus and cilia in the airways, nose hairs, or stomach acid. Non-specific means they work against every pathogen, not one particular kind.",
      },
      {
        question: "True or false: painkillers kill the pathogen causing an illness.",
        accept: ["false", "f"],
        answer:
          "False. Painkillers relieve symptoms only. Your immune system still has to destroy the pathogen — the drug just makes waiting more bearable.",
      },
      {
        question: "Explain how vaccination protects someone from a disease. Write three or four sentences.",
        answer:
          "The vaccine contains a small quantity of dead or inactive pathogen, which carries the same antigens as the live one. White blood cells recognise those antigens as foreign and produce antibodies against them, and memory cells are left behind afterwards. If the real pathogen infects the person later, those memory cells recognise it immediately and produce antibodies far faster and in much greater quantity. The pathogen is destroyed before it can multiply enough to cause symptoms. Mark this one yourself: the memory cells and the faster, larger second response are where the marks are.",
      },
      {
        question: "Explain why antibiotics have no effect on viral infections such as a cold.",
        answer:
          "Antibiotics work by damaging structures that bacteria have and human cells do not, such as the bacterial cell wall. Viruses are not cells at all and reproduce INSIDE the body's own cells, so there is no separate structure to attack — any drug that destroyed the virus would have to damage the host cell surrounding it. Taking antibiotics for a cold therefore does nothing except expose bacteria in the body to the drug unnecessarily, which encourages resistance. Mark this one yourself: credit yourself for viruses being inside host cells, and extra credit for mentioning resistance.",
      },
      {
        question: "Which of these diseases is caused by a VIRUS?",
        choices: [
          "Measles",
          "Salmonella food poisoning",
          "Rose black spot",
          "Malaria",
        ],
        accept: [
          "Measles",
        ],
        answer: "Measles is viral. Salmonella is bacterial, rose black spot is fungal, and malaria is caused by a protist spread by mosquitoes.",
      },
      {
        question: "Why do antibiotics NOT work against viruses?",
        choices: [
          "Viruses reproduce inside the body's own cells",
          "Viruses are too small to be affected",
          "Viruses are not alive so cannot be harmed",
          "Antibiotics only work on the skin",
        ],
        accept: [
          "Viruses reproduce inside the body's own cells",
        ],
        answer: "Antibiotics target bacterial structures and processes. Damaging a virus inside a host cell would mean damaging the cell itself.",
      },
      {
        question: "Which of these is a NON-SPECIFIC human defence?",
        choices: [
          "The skin acting as a barrier",
          "Antibody production",
          "Memory lymphocytes",
          "Vaccination",
        ],
        accept: [
          "The skin acting as a barrier",
        ],
        answer: "Skin, mucus, cilia and stomach acid are non-specific. Antibodies and memory cells are the specific immune response.",
      },
      {
        question: "How does a vaccine produce immunity?",
        choices: [
          "It introduces a harmless form of the pathogen so memory cells are made",
          "It kills pathogens already inside the body",
          "It provides antibiotics in advance",
          "It changes the person's DNA",
        ],
        accept: [
          "It introduces a harmless form of the pathogen so memory cells are made",
        ],
        answer: "The white blood cells produce antibodies and memory cells remain, so a real infection is destroyed before symptoms develop.",
      },
      {
        question: "Which measure would best reduce the spread of a disease carried by contaminated water?",
        choices: [
          "Improving sanitation and treating water supplies",
          "Wearing gloves outdoors",
          "Vaccinating farm animals",
          "Reducing the use of antibiotics",
        ],
        accept: [
          "Improving sanitation and treating water supplies",
        ],
        answer: "Match the control to the transmission route — waterborne spread is stopped by sanitation, airborne by masks and distancing, and vector-borne by controlling the vector.",
      },
      {
        question: "A GP diagnoses a bacterial chest infection. Name the class of drug that will kill the pathogen inside the body.",
        accept: [
          "antibiotics",
          "antibiotic",
          "an antibiotic",
        ],
        answer: "Antibiotics kill bacteria without harming body cells. Painkillers would ease the symptoms but leave the bacteria multiplying.",
      },
      {
        question: "A gardener finds black spots on rose leaves and the leaves then drop off. State the effect this has on the plant's rate of photosynthesis.",
        accept: [
          "it decreases",
          "decreases",
          "it falls",
          "falls",
          "reduces",
          "it is reduced",
          "goes down",
          "it goes down",
        ],
        answer: "Rose black spot is a fungus. Damaged and fallen leaves mean less leaf surface holding chlorophyll, so less light is absorbed and photosynthesis falls — the plant grows poorly.",
      },
      {
        question: "Calculate the percentage of a village of 2,000 people who are unvaccinated, if 1,840 have had the measles vaccine.",
        accept: [
          "8",
          "8%",
        ],
        answer: "Unvaccinated = 2000 − 1840 = 160. 160 ÷ 2000 × 100 = 8%.",
      },
      {
        question: "An untreated HIV patient develops repeated serious infections. Which type of cell has the virus destroyed?",
        choices: [
          "White blood cells",
          "Red blood cells",
          "Nerve cells",
          "Liver cells",
          "Platelets",
        ],
        accept: [
          "white blood cells",
        ],
        answer: "HIV attacks white blood cells, which are the cells that carry out phagocytosis and make antibodies. Without them the body cannot fight off pathogens it would normally shrug off.",
      },
      {
        question: "Salmonella bacteria make people ill by releasing substances that damage the gut lining. Name those substances.",
        accept: [
          "toxins",
          "toxin",
          "bacterial toxins",
        ],
        answer: "Bacteria damage tissue by producing toxins — that is why white blood cells make antitoxins as well as antibodies. Viruses cause damage differently, by bursting the cells they reproduce in.",
      },
      {
        question: "Calculate how many Salmonella bacteria there would be after 4 hours, starting from one cell that divides every 30 minutes.",
        accept: [
          "256",
        ],
        answer: "4 hours = 240 minutes, so 240 ÷ 30 = 8 divisions. 2⁸ = 256 bacteria. Rapid division is why food left warm becomes dangerous so quickly.",
      },
      {
        question: "Herd immunity for a disease needs 95% of a population vaccinated. In a school of 840 pupils, 756 have been vaccinated. Calculate how many more pupils must be vaccinated to reach the threshold.",
        accept: [
          "42",
        ],
        answer: "95% of 840 = 798 pupils needed. 798 − 756 = 42 more. Below the threshold the pathogen can still pass from person to person.",
      },
      {
        question: "After a first vaccination, antibody concentration peaks at 8 arbitrary units on day 14. After a booster it peaks at 64 units on day 4. Calculate how many times greater the mean rate of antibody production is after the booster.",
        accept: [
          "28",
          "28 times",
        ],
        answer: "First dose: 8 ÷ 14 = 0.571 units per day. Booster: 64 ÷ 4 = 16 units per day. 16 ÷ 0.571 = 28 times faster, because memory cells are already there and do not have to be made from scratch.",
      },
      {
        question: "HIV gradually destroys the white blood cells that make antibodies. Name the stage of the infection reached when the immune system is so damaged that other infections become life-threatening.",
        accept: [
          "aids",
        ],
        answer: "Once the white blood cell count falls far enough the condition is called AIDS. The patient usually dies of an infection that a healthy immune system would clear, not of the virus directly — which is why antiretroviral drugs that keep the virus in check are so effective.",
      },
      {
        question: "Mosquito nets, draining standing water and spraying insecticide all reduce malaria without any drug reaching the protist. State what all three measures target.",
        accept: [
          "the vector",
          "vector",
          "the mosquito",
          "mosquitoes",
          "the mosquito vector",
          "the vectors",
        ],
        answer: "Malaria's protist can only reach a new person inside a mosquito, so the mosquito is the vector. Break the vector's life cycle — by stopping bites, removing breeding water or killing adults — and transmission stops even though the protist itself is untouched.",
      },
      {
        question: "In a vaccine trial, 5 of 4,000 vaccinated people and 120 of 4,000 unvaccinated people caught the disease. Calculate the percentage reduction in cases produced by the vaccine, to one decimal place.",
        accept: [
          "95.8",
          "95.83",
        ],
        answer: "Cases prevented = 120 − 5 = 115. 115 ÷ 120 × 100 = 95.8%. Comparing equal-sized groups is what makes the two figures directly comparable.",
      },
      {
        question: "Explain why someone who has had measles once will almost certainly not catch it again.",
        answer: "During the first infection white blood cells produce antibodies specific to the measles antigen, and memory cells are left behind afterwards. If the same virus enters again, those memory cells recognise the antigen immediately and produce a much larger quantity of antibody far faster. The virus is destroyed before it can reproduce enough to cause symptoms, so the person is immune. (Mark this one yourself.)",
      },
      {
        question: "Explain how herd immunity protects a baby who is too young to be vaccinated.",
        answer: "A pathogen spreads by passing from an infected person to a susceptible one, so it needs a chain of people who can catch it. When most of the population is vaccinated those chains keep running into people who are immune and break, and the pathogen dies out locally. The unvaccinated baby is protected not by their own immune system but because nobody nearby is carrying the disease to pass on. (Mark this one yourself.)",
      },
      {
        question: "Explain the difference between the body's non-specific defences and the immune response, and why both are needed.",
        answer: "Non-specific defences — skin, mucus and cilia, stomach acid — act the same way against every pathogen and work immediately, keeping most microorganisms out before they ever get in. The immune response is specific: white blood cells recognise a particular antigen and make antibodies that fit only that pathogen, which takes days but is far more thorough. Barriers alone would eventually be breached and antibodies alone would always arrive too late, so the body needs both. (Mark this one yourself.)",
      },
      {
        question: "Tobacco mosaic virus produces a mosaic of discoloured patches on the leaves of a crop. Explain how this reduces the farmer's yield.",
        answer: "The discoloured patches contain little or no chlorophyll, so those areas of leaf cannot absorb light for photosynthesis. Less glucose is made across the whole plant, so there is less to convert into the starch, cellulose and protein the plant needs to grow. Smaller, slower-growing plants produce a smaller crop, and the virus spreads through the field by contact. (Mark this one yourself.)",
      },
      {
        question: "Which type of pathogen causes gonorrhoea?",
        choices: [
          "Virus",
          "Bacterium",
          "Fungus",
          "Protist",
        ],
        accept: [
          "Bacterium",
        ],
        answer: "Bacterium — gonorrhoea is a sexually transmitted bacterial infection, which is why it can be treated with antibiotics.",
      },
      {
        question: "Which type of pathogen is HIV?",
        choices: [
          "Bacterium",
          "Protist",
          "Virus",
          "Fungus",
        ],
        accept: [
          "Virus",
        ],
        answer: "Virus — HIV reproduces inside white blood cells and destroys them, so antibiotics have no effect on it.",
      },
      {
        question: "How is measles spread?",
        choices: [
          "Contaminated food",
          "Mosquito bites",
          "Sexual contact",
          "Droplets in the air",
        ],
        accept: [
          "Droplets in the air",
        ],
        answer: "Droplets in the air — breathed out in an infected person's coughs and sneezes, which is why measles spreads so easily.",
      },
      {
        question: "How is salmonella food poisoning usually spread?",
        choices: [
          "Undercooked food",
          "Mosquito bites",
          "Airborne droplets",
          "Sexual contact",
        ],
        accept: [
          "Undercooked food",
        ],
        answer: "Undercooked food — or food contaminated during preparation; the bacteria then release toxins in the gut.",
      },
      {
        question: "Which type of pathogen spreads by releasing spores?",
        choices: [
          "Virus",
          "Bacterium",
          "Protist",
          "Fungus",
        ],
        accept: [
          "Fungus",
        ],
        answer: "Fungus — fungi such as rose black spot release spores, carried by wind or water to new hosts.",
      },
      {
        question: "Which drugs stop HIV developing into AIDS?",
        choices: [
          "Antiretroviral drugs",
          "Antibiotics",
          "Painkillers",
          "Antitoxins",
        ],
        accept: [
          "Antiretroviral drugs",
        ],
        answer: "Antiretroviral drugs — HIV is a virus, so antibiotics cannot touch it; antiretrovirals keep the virus in check.",
      },
      {
        question: "What does a vaccine contain?",
        choices: [
          "Antibiotics",
          "Inactive pathogen",
          "White blood cells",
          "Antitoxins",
        ],
        accept: [
          "Inactive pathogen",
        ],
        answer: "Inactive pathogen — a small amount of dead or inactive pathogen makes white blood cells produce antibodies and memory cells.",
      },
      {
        question: "Which cells produce antibodies?",
        choices: [
          "Red blood cells",
          "Platelets",
          "White blood cells",
          "Skin cells",
        ],
        accept: [
          "White blood cells",
        ],
        answer: "White blood cells — they make antibodies that lock onto a specific antigen; red blood cells only carry oxygen.",
      },
      {
        question: "How does stomach acid defend the body?",
        choices: [
          "Kills pathogens",
          "Traps pathogens",
          "Engulfs pathogens",
          "Makes antibodies",
        ],
        accept: [
          "Kills pathogens",
        ],
        answer: "Kills pathogens — the acid destroys most pathogens swallowed in food and drink. Mucus traps them; phagocytes engulf them.",
      },
      {
        question: "What do the cilia lining the trachea do?",
        choices: [
          "Make antibodies",
          "Waft mucus away",
          "Engulf pathogens",
          "Release acid",
        ],
        accept: [
          "Waft mucus away",
        ],
        answer: "Waft mucus away — cilia sweep mucus with its trapped pathogens up to the throat, where it is swallowed.",
      },
      {
        question: "What symptom is typical of malaria?",
        choices: [
          "Red skin rash",
          "Recurrent fever",
          "Yellow discharge",
          "Painful urination",
        ],
        accept: [
          "Recurrent fever",
        ],
        answer: "Recurrent fever — episodes of fever that keep coming back. A red rash is measles; discharge and pain urinating are gonorrhoea.",
      },
      {
        question: "How is rose black spot treated?",
        choices: [
          "Antibiotics",
          "Vaccination",
          "Insecticides",
          "Fungicide sprays",
        ],
        accept: [
          "Fungicide sprays",
        ],
        answer: "Fungicide sprays — plus removing and destroying affected leaves, because rose black spot is a fungus spread by spores.",
      },
      {
        question: "Which of these is a SPECIFIC immune response?",
        choices: [
          "Antibody production",
          "Skin barrier",
          "Stomach acid",
          "Nose hairs",
        ],
        accept: [
          "Antibody production",
        ],
        answer: "Antibody production — each antibody fits one particular antigen. Skin, acid and nose hairs work against every pathogen.",
      },
      {
        question: "What is a disease that can spread between people called?",
        choices: [
          "Non-communicable",
          "Communicable",
          "Inherited",
          "Chronic",
        ],
        accept: [
          "Communicable",
        ],
        answer: "Communicable — it is caused by a pathogen that can pass from one person or organism to another.",
      },
      {
        question: "Which measure best prevents the spread of gonorrhoea?",
        choices: [
          "Mosquito nets",
          "Using condoms",
          "Washing food",
          "Fungicide sprays",
        ],
        accept: [
          "Using condoms",
        ],
        answer: "Using condoms — gonorrhoea is sexually transmitted, so a barrier stops the bacteria passing between partners.",
      },
      {
        question: "How does a virus make a person ill?",
        choices: [
          "Makes antitoxins",
          "Multiplies in cells",
          "Engulfs blood cells",
          "Digests the skin",
        ],
        accept: [
          "Multiplies in cells",
        ],
        answer: "Viruses live and reproduce inside cells, damaging them. Antitoxins are made by white blood cells to fight disease, not by the pathogen.",
      },
      {
        question: "How is HIV mainly spread?",
        choices: [
          "Droplets in the air",
          "Contaminated food",
          "Mosquito bites",
          "Sex or body fluids",
        ],
        accept: [
          "Sex or body fluids",
        ],
        answer: "HIV spreads by sexual contact or exchange of body fluids such as blood, for example shared needles. Measles is the one spread by droplets.",
      },
      {
        question: "Which animal is the vector that spreads malaria?",
        choices: [
          "Housefly",
          "Rat",
          "Mosquito",
          "Tick",
        ],
        accept: [
          "Mosquito",
        ],
        answer: "The malaria protist is carried by mosquitoes, which inject it when they feed on blood. That is why nets and insecticide reduce malaria.",
      },
      {
        question: "How does the UK reduce the spread of Salmonella?",
        choices: [
          "Vaccinating poultry",
          "Killing mosquitoes",
          "Antibiotics in water",
          "Using condoms",
        ],
        accept: [
          "Vaccinating poultry",
        ],
        answer: "Chickens are vaccinated against Salmonella, and food is cooked thoroughly. Killing mosquitoes targets malaria; condoms target STIs.",
      },
      {
        question: "Which is a symptom of gonorrhoea?",
        choices: [
          "Red skin rash",
          "Pain when urinating",
          "Recurring fevers",
          "Vomiting",
        ],
        accept: [
          "Pain when urinating",
        ],
        answer: "Gonorrhoea causes pain on urinating and a thick yellow or green discharge. A red rash is measles and recurring fevers are malaria.",
      },
      {
        question: "Which symptoms are typical of measles?",
        choices: [
          "Fever and red rash",
          "Yellow discharge",
          "Vomiting, diarrhoea",
          "Recurring fevers",
        ],
        accept: [
          "Fever and red rash",
        ],
        answer: "Measles is a virus causing fever and a red skin rash, and it can be fatal. Vomiting and diarrhoea are signs of Salmonella poisoning.",
      },
      {
        question: "Which of these is a physical defence plants use against pathogens?",
        choices: [
          "Open stomata",
          "Antibodies",
          "Waxy cuticle",
          "Phagocytes",
        ],
        accept: [
          "Waxy cuticle",
        ],
        answer: "The waxy cuticle, cellulose cell walls and bark are physical barriers. Antibodies and phagocytes are animal defences, not plant ones.",
      },
      {
        question: "Each type of antibody can attach to what?",
        choices: [
          "Any pathogen",
          "One antigen shape",
          "Only viruses",
          "Only toxins",
        ],
        accept: [
          "One antigen shape",
        ],
        answer: "Antibodies are specific: each one fits only the antigens on one type of pathogen. That is why a new disease needs new antibodies.",
      },
      {
        question: "What does overusing antibiotics lead to?",
        choices: [
          "Resistant bacteria",
          "Stronger viruses",
          "More memory cells",
          "Herd immunity",
        ],
        accept: [
          "Resistant bacteria",
        ],
        answer: "Antibiotics kill non-resistant bacteria, so resistant mutants survive and multiply. Antibiotics have no effect on viruses at all.",
      },
      {
        question: "What type of molecule is an antibody?",
        choices: [
          "Carbohydrate",
          "Lipid",
          "Protein",
          "Nucleic acid",
        ],
        accept: [
          "Protein",
        ],
        answer: "Antibodies are proteins made by white blood cells. Their shape is specific, so each type fits only one antigen, like an enzyme fits only one substrate.",
      },
      {
        question: "Which type of pathogen causes tobacco mosaic disease?",
        choices: [
          "Fungus",
          "Virus",
          "Bacterium",
          "Protist",
        ],
        accept: [
          "Virus",
        ],
        answer: "Tobacco mosaic virus (TMV) damages chloroplasts, giving mottled leaves. Rose black spot is the plant disease caused by a fungus.",
      },
    ],
    misconceptions: [
      {
        wrong: "Antibiotics cure colds and flu.",
        right:
          "Both are viral. Antibiotics kill bacteria only, and taking them unnecessarily speeds up the evolution of antibiotic-resistant bacteria.",
      },
      {
        wrong: "Mosquitoes cause malaria.",
        right:
          "Malaria is caused by a protist. The mosquito is the vector that carries it from one person to another.",
      },
      {
        wrong: "A vaccine gives you a mild version of the disease.",
        right:
          "It contains dead or inactivated pathogen, which cannot cause the disease. It triggers the immune response without the infection.",
      },
      {
        wrong: "Viruses are alive and are cells.",
        right:
          "Viruses are not cells and cannot reproduce on their own. They must take over a host cell, which is exactly why they are so hard to treat.",
      },
      {
        wrong: "Antibodies kill pathogens directly.",
        right:
          "Antibodies bind to antigens and clump pathogens together, marking them so that white blood cells can destroy them.",
      },
    ],
  },

  "biology/non-communicable-disease": {
    summary:
      "Non-communicable diseases cannot be caught — they build up over years from genes, lifestyle and environment. This topic covers risk factors, what they cost individuals and the health service, and cancer. It is also the topic where you are expected to reason about CORRELATION and CAUSE, which is a skill examiners test far more than the facts themselves.",
    keyFacts: [
      {
        heading: "Risk factors",
        points: [
          "A RISK FACTOR is anything that increases the chance of developing a disease. It does not guarantee it.",
          "SMOKING is linked to lung disease, lung cancer and cardiovascular disease.",
          "OBESITY is a major risk factor for Type 2 diabetes.",
          "ALCOHOL damages the liver and affects brain function.",
          "Carcinogens, including ionising radiation, increase cancer risk.",
          "Smoking or drinking during pregnancy affects the development of the unborn baby.",
        ],
      },
      {
        heading: "Correlation and cause",
        points: [
          "A CORRELATION means two things change together. It does NOT by itself prove one causes the other.",
          "A causal mechanism has to be found — an explanation of HOW one produces the other.",
          "Smoking and lung cancer is a causal link because the chemicals in smoke are known carcinogens.",
          "Other factors may explain a correlation, or both may be caused by something else entirely.",
          "Sample size, the length of the study and how it was controlled all affect how much a study can prove.",
        ],
      },
      {
        heading: "The cost of disease",
        points: [
          "HUMAN cost: shorter lives, disability, pain, and the effect on families and carers.",
          "FINANCIAL cost: treatment, hospital beds, research, and the working days lost to illness.",
          "Non-communicable diseases are a very large share of NHS spending.",
          "Prevention is generally far cheaper than treatment, which is why public health campaigns exist.",
          "Poorer communities tend to suffer more from these diseases, which is itself a policy problem.",
        ],
      },
      {
        heading: "Cancer",
        points: [
          "Cancer results from changes in cells that lead to UNCONTROLLED growth and division.",
          "BENIGN tumours grow in one place inside a membrane and do not invade other tissues.",
          "MALIGNANT tumours invade neighbouring tissue and spread in the blood to form SECONDARY tumours.",
          "Malignant tumour cells are cancers; benign ones usually are not dangerous unless they press on something.",
          "Risk factors include smoking, obesity, UV exposure, ionising radiation, some viruses, and inherited genes.",
        ],
      },
    ],
    flashcards: [
      { term: "Non-communicable disease", definition: "A disease that cannot be transmitted from one person to another." },
      { term: "Risk factor", definition: "Anything that increases the chance of developing a disease, without guaranteeing it." },
      { term: "Correlation", definition: "A relationship where two variables change together, which does not by itself prove cause." },
      { term: "Causal mechanism", definition: "An explanation of how one factor actually produces an effect — what turns correlation into cause." },
      { term: "Carcinogen", definition: "A substance or form of radiation that increases the risk of cancer." },
      { term: "Tumour", definition: "A mass of cells produced by uncontrolled cell division." },
      { term: "Benign tumour", definition: "A tumour contained in one place within a membrane, which does not invade other tissues." },
      { term: "Malignant tumour", definition: "A tumour that invades neighbouring tissue and spreads in the blood — this is cancer." },
      { term: "Secondary tumour", definition: "A new tumour formed when malignant cells spread to another part of the body." },
      { term: "Type 2 diabetes", definition: "A condition where the body stops responding properly to insulin; obesity is a major risk factor." },
      { term: "Cardiovascular disease", definition: "Disease of the heart or blood vessels." },
      { term: "Ionising radiation", definition: "Radiation with enough energy to damage DNA, increasing cancer risk." },
      { term: "Liver disease", definition: "Damage to the liver, strongly associated with long-term alcohol consumption." },
      { term: "Lifestyle factor", definition: "An aspect of how a person lives — diet, exercise, smoking, alcohol — that affects disease risk." },
    ],
    examTips: [
      {
        tip: "Never write that a correlation proves a cause",
        detail:
          "It is the single most examined idea in this topic. Say 'this shows a correlation, but a causal mechanism would be needed to prove cause'.",
      },
      {
        tip: "Risk factor means increased CHANCE",
        detail:
          "Smoking does not guarantee lung cancer, and non-smokers can get it. Answers that speak in absolutes lose marks.",
      },
      {
        tip: "Benign versus malignant is about SPREADING",
        detail:
          "Benign stays put inside a membrane; malignant invades and travels in the blood to form secondary tumours. That is the whole distinction.",
      },
      {
        tip: "Give human AND financial costs",
        detail:
          "Questions on the impact of disease want both. The human cost includes families and carers, not just the patient.",
      },
      {
        tip: "Comment on the study, not just the data",
        detail:
          "Sample size, duration, and whether other variables were controlled. Evaluating the evidence is what the higher marks are for.",
      },
      {
        tip: "Use the data given",
        detail:
          "Quote figures from the table or graph in the question. An answer that could have been written without looking at the data rarely scores well.",
      },
    ],
    practice: [
      {
        question: "What is the term for anything that increases the chance of developing a disease?",
        accept: ["risk factor", "a risk factor", "risk factors"],
        answer:
          "A risk factor. Note it increases the CHANCE — it does not guarantee the disease, and people without the risk factor can still develop it.",
      },
      {
        question: "What word describes two variables changing together without proving one causes the other?",
        accept: ["correlation", "a correlation", "correlated"],
        answer:
          "Correlation. Turning it into a causal claim needs a mechanism — an explanation of HOW one produces the other.",
      },
      {
        question: "What type of tumour stays in one place and does not invade other tissues?",
        accept: ["benign", "benign tumour", "a benign tumour"],
        answer:
          "Benign. It is contained within a membrane, and is usually only dangerous if it presses on something important such as the brain.",
      },
      {
        question: "What type of tumour invades other tissues and spreads in the blood?",
        accept: ["malignant", "malignant tumour", "a malignant tumour", "cancerous"],
        answer:
          "Malignant — this is what is meant by cancer. Cells that break away and settle elsewhere form secondary tumours.",
      },
      {
        question: "What is a new tumour formed when cancer cells spread elsewhere called?",
        accept: ["secondary tumour", "secondary", "secondary tumours", "metastasis"],
        answer:
          "A secondary tumour. Spread is what makes malignant tumours so dangerous and so much harder to treat.",
      },
      {
        question: "What is the name for a substance that increases the risk of cancer?",
        accept: ["carcinogen", "a carcinogen", "carcinogens"],
        answer:
          "A carcinogen. Ionising radiation counts too — anything that damages DNA can increase the chance of uncontrolled cell division.",
      },
      {
        question: "Obesity is a major risk factor for which type of diabetes?",
        accept: ["type 2", "type two", "2", "type 2 diabetes"],
        answer:
          "Type 2 diabetes, where the body stops responding properly to insulin. Type 1 is not linked to lifestyle in the same way.",
      },
      {
        question: "Name one disease strongly linked to smoking.",
        accept: ["lung cancer", "lung disease", "cardiovascular disease", "heart disease", "emphysema", "copd", "cancer", "bronchitis"],
        answer:
          "Lung cancer, lung diseases such as emphysema, or cardiovascular disease. Smoking during pregnancy also affects the unborn baby.",
      },
      {
        question: "Which organ is most damaged by long-term heavy alcohol consumption?",
        accept: ["liver", "the liver"],
        answer:
          "The liver, because it processes alcohol. Long-term drinking also affects brain function and, during pregnancy, the developing baby.",
      },
      {
        question: "Can a non-communicable disease be passed from person to person? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No — that is exactly what non-communicable means. They develop over time from genetic, lifestyle and environmental factors instead.",
      },
      {
        question: "Give one financial cost of non-communicable disease to a country.",
        accept: ["nhs costs", "treatment costs", "hospital", "research", "lost working days", "healthcare", "cost of treatment", "benefits", "lost productivity"],
        answer:
          "The cost of treatment and hospital care, research funding, and the working days lost to illness. Prevention is usually far cheaper than treatment.",
      },
      {
        question: "Give one human cost of non-communicable disease.",
        accept: ["shorter life", "disability", "pain", "family", "carers", "quality of life", "suffering", "early death", "stress"],
        answer:
          "A shorter life, disability, pain, and the effect on families and carers. Questions on impact want the human cost as well as the financial one.",
      },
      {
        question: "True or false: a strong correlation in a study proves one thing causes the other.",
        accept: ["false", "f"],
        answer:
          "False. A causal MECHANISM is needed — an explanation of how one produces the other. Both could also be caused by some third factor.",
      },
      {
        question: "Name one thing to consider when judging how reliable a study's conclusion is.",
        accept: ["sample size", "duration", "control variables", "who funded it", "repeats", "how long", "number of people", "bias", "controls"],
        answer:
          "Sample size, how long the study ran, whether other variables were controlled, and who funded it. Evaluating the study is where the higher marks are.",
      },
      {
        question: "Explain why smoking and lung cancer is accepted as a causal link, not just a correlation. Write two or three sentences.",
        answer:
          "The correlation is very strong and has been found repeatedly in large studies over decades, in many different countries. Crucially, a mechanism is known: tobacco smoke contains chemicals that are proven carcinogens, and they damage the DNA of lung cells, leading to uncontrolled division. Because there is an explanation of HOW smoking produces cancer, and not merely that the two occur together, the link is accepted as causal. Mark this one yourself: the mechanism is the mark — a strong correlation alone is not enough.",
      },
      {
        question: "A study finds people who drink more coffee have more heart problems. Evaluate what this shows.",
        answer:
          "It shows a correlation, not a cause. Heavy coffee drinkers may differ in other ways — they may be more likely to smoke, sleep less, or work in high-stress jobs — and any of those could be the real cause, so the two variables might both be caused by a third factor. Without a known biological mechanism explaining how coffee damages the heart, no causal claim can be made. To go further you would want a large sample, a long study, and careful control of other lifestyle variables. Mark this one yourself: the top marks are for naming a plausible third factor AND asking for a mechanism.",
      },
      {
        question: "Which of these is a NON-communicable disease?",
        choices: [
          "Type 2 diabetes",
          "Measles",
          "Malaria",
          "Tuberculosis",
        ],
        accept: [
          "Type 2 diabetes",
        ],
        answer: "Non-communicable diseases cannot be passed between people. Measles, malaria and tuberculosis are all caused by pathogens.",
      },
      {
        question: "Which is a RISK FACTOR for cardiovascular disease?",
        choices: [
          "A diet high in saturated fat",
          "Drinking water",
          "Regular exercise",
          "A diet high in fibre",
        ],
        accept: [
          "A diet high in saturated fat",
        ],
        answer: "Smoking, high saturated fat, obesity and inactivity all raise the risk. Exercise and fibre lower it.",
      },
      {
        question: "What does a stent do?",
        choices: [
          "Holds a narrowed coronary artery open",
          "Replaces a faulty heart valve",
          "Lowers blood cholesterol",
          "Removes fat from the blood",
        ],
        accept: [
          "Holds a narrowed coronary artery open",
        ],
        answer: "Stents are a mechanical fix that works quickly. Statins are the drug option, lowering cholesterol over time.",
      },
      {
        question: "A benign tumour differs from a malignant one because it:",
        choices: [
          "Stays in one place and does not spread",
          "Spreads through the bloodstream",
          "Always requires chemotherapy",
          "Grows faster than a malignant tumour",
        ],
        accept: [
          "Stays in one place and does not spread",
        ],
        answer: "Malignant tumours invade other tissues and form secondary tumours. That spread is what makes them cancerous.",
      },
      {
        question: "A correlation between two factors shows that:",
        choices: [
          "They are linked, but one does not necessarily cause the other",
          "One definitely causes the other",
          "They are completely unrelated",
          "Both are caused by disease",
        ],
        accept: [
          "They are linked, but one does not necessarily cause the other",
        ],
        answer: "Correlation is not causation. Establishing cause needs a mechanism and controlled evidence, which is exactly what examiners probe.",
      },
      {
        question: "Calculate the percentage of a group of 250 patients who smoke, if 90 of them do.",
        accept: [
          "36",
          "36%",
        ],
        answer: "90 ÷ 250 × 100 = 36% of the group are smokers. Turning counts into percentages is what lets you compare groups of different sizes.",
      },
      {
        question: "A scan shows a growth sitting inside a membrane in one place, with no sign of it invading nearby tissue. Name this type of tumour.",
        accept: [
          "benign",
          "a benign tumour",
          "benign tumour",
          "benign tumor",
        ],
        answer: "Contained inside a membrane and not invading means benign. Benign tumours are usually only dangerous if they press on something important, such as inside the skull.",
      },
      {
        question: "Cells from a patient's breast tumour are found growing in her liver. Name what the liver growth is called.",
        accept: [
          "secondary tumour",
          "a secondary tumour",
          "secondary tumor",
          "secondary",
          "secondaries",
          "metastasis",
        ],
        answer: "Malignant cells break away and travel in the blood, then start dividing somewhere new. That new growth is a secondary tumour, and spreading like this is what makes malignant cancer so hard to treat.",
      },
      {
        question: "Which change would most reduce a population's rate of Type 2 diabetes?",
        choices: [
          "Reducing obesity levels",
          "Reducing alcohol consumption",
          "Reducing exposure to UV light",
          "Increasing vaccination rates",
          "Reducing exposure to ionising radiation",
        ],
        accept: [
          "reducing obesity levels",
        ],
        answer: "Obesity is the major risk factor for Type 2 diabetes. Alcohol mainly damages the liver and brain, UV and ionising radiation raise cancer risk, and vaccines only affect communicable disease.",
      },
      {
        question: "Work out the annual cost to a health service of treating 40,000 patients at £12,500 each. Give your answer in pounds.",
        accept: [
          "500000000",
          "500 000 000",
          "500 million",
          "500m",
        ],
        answer: "40 000 × 12 500 = £500 000 000, or £500 million a year. Figures like this are why prevention campaigns are funded at all.",
      },
      {
        question: "UV light from sunbeds is a carcinogen. Name the type of cancer whose risk it raises most.",
        accept: [
          "skin cancer",
          "skin",
          "melanoma",
        ],
        answer: "UV damages the DNA of skin cells, and those changes can lead to uncontrolled division. Skin cancer is the result, which is why sunbed use in teenagers is such a concern.",
      },
      {
        question: "In a study, 30 of 500 smokers and 2 of 500 non-smokers developed lung cancer. Calculate how many times more likely a smoker was to develop it.",
        accept: [
          "15",
          "15 times",
        ],
        answer: "Smokers: 30 ÷ 500 = 6%. Non-smokers: 2 ÷ 500 = 0.4%. 6 ÷ 0.4 = 15 times more likely. Comparing rates rather than raw counts is what makes the two groups comparable.",
      },
      {
        question: "A country spends £900 million a year treating smoking-related illness. A £60 million campaign cuts smoking by 5%. Calculate the annual saving in treatment cost, in £ million.",
        accept: [
          "45",
        ],
        answer: "5% of £900 million = £45 million saved. That is less than the £60 million spent, so in its first year the campaign does not pay for itself — but the saving repeats every year afterwards while the cost was one-off, so over time it does.",
      },
      {
        question: "Lung cancer deaths in men fell from 110 per 100,000 in 1975 to 38 per 100,000 in 2015. Calculate the mean decrease per decade, in deaths per 100,000.",
        accept: [
          "18",
        ],
        answer: "Total fall = 110 − 38 = 72 per 100 000, over 40 years, which is 4 decades. 72 ÷ 4 = 18 per decade. The fall follows the decline in smoking, with a lag of two or three decades because cancer takes years to develop.",
      },
      {
        question: "BMI = mass ÷ height². A person 1.6 m tall weighing 96 kg loses 16 kg. Calculate their new BMI.",
        accept: [
          "31.25",
        ],
        answer: "New mass = 96 − 16 = 80 kg. Height² = 1.6 × 1.6 = 2.56. BMI = 80 ÷ 2.56 = 31.25 — still in the obese range, so the risk of Type 2 diabetes has fallen but not gone.",
      },
      {
        question: "Study A follows 40 people for 1 year. Study B follows 20,000 people for 15 years. Calculate the number of person-years covered by Study B.",
        accept: [
          "300000",
          "300 000",
        ],
        answer: "20 000 × 15 = 300 000 person-years, against 40 for Study A. A conclusion drawn from Study B is far more trustworthy: a big sample followed for long enough to let slow diseases actually appear.",
      },
      {
        question: "Explain why obesity raises the risk of Type 2 diabetes, and why losing weight can improve the condition.",
        answer: "In Type 2 diabetes the body still makes insulin but the cells stop responding to it properly, so glucose is not taken out of the blood and blood glucose stays dangerously high. Carrying a lot of excess fat makes cells less responsive to insulin, which is why obesity is the main risk factor. Losing weight and exercising make the cells respond to insulin again, so for many people the condition improves or is controlled without drugs. (Mark this one yourself.)",
      },
      {
        question: "Explain what makes a malignant tumour more dangerous than a benign one.",
        answer: "A benign tumour stays in one place inside a membrane, so it can often be removed cleanly and only causes harm by pressing on surrounding tissue. Malignant cells invade the tissue around them and break away into the bloodstream, where they travel and start secondary tumours in other organs. Once a cancer has spread there is no single lump to cut out, so treatment has to reach the whole body and is much less likely to succeed. (Mark this one yourself.)",
      },
      {
        question: "Explain why preventing non-communicable disease is usually cheaper for a country than treating it.",
        answer: "Treatment means years of drugs, hospital beds, surgery and specialist staff for each individual patient, and many non-communicable diseases are lifelong. Prevention — a tax, a health campaign, a screening programme — is paid for once and reaches the whole population at a tiny cost per person. There is also the cost of working days lost, which prevention avoids entirely because people stay well rather than recovering. (Mark this one yourself.)",
      },
      {
        question: "Explain why non-communicable diseases tend to be commoner in poorer communities, and why governments treat that as a problem.",
        answer: "Risk factors cluster with poverty: smoking rates are higher, fresh food is more expensive than energy-dense processed food, housing and air quality are worse, and there is less time and space for exercise. Access to early diagnosis and treatment is often poorer too, so the same disease is caught later and does more damage. The result is a large, predictable difference in healthy life expectancy between rich and poor areas, which is why public health policy targets deprived areas specifically. (Mark this one yourself.)",
      },
      {
        question: "Cancer is caused by changes in cells that lead to:",
        choices: [
          "Slower cell division",
          "Uncontrolled division",
          "Cells dying sooner",
          "Cells losing nuclei",
        ],
        accept: [
          "Uncontrolled division",
        ],
        answer: "Uncontrolled division — the cells grow and divide without stopping, forming a mass called a tumour.",
      },
      {
        question: "How do malignant tumour cells reach other parts of the body?",
        choices: [
          "In the blood",
          "Through the air",
          "Along nerves",
          "Through the skin",
        ],
        accept: [
          "In the blood",
        ],
        answer: "In the blood — cells break off a malignant tumour, travel in the bloodstream and form secondary tumours elsewhere.",
      },
      {
        question: "Which kind of radiation is a carcinogen because it can damage DNA?",
        choices: [
          "Radio waves",
          "Infrared",
          "Ionising radiation",
          "Microwaves",
        ],
        accept: [
          "Ionising radiation",
        ],
        answer: "Ionising radiation — it carries enough energy to damage DNA in cells, which raises the risk of cancer.",
      },
      {
        question: "Smoking while pregnant is a risk factor that harms the:",
        choices: [
          "Unborn baby",
          "Father's health",
          "Mother's eyesight",
          "Baby's blood group",
        ],
        accept: [
          "Unborn baby",
        ],
        answer: "Unborn baby — harmful chemicals cross the placenta and affect how the baby develops.",
      },
      {
        question: "Alcohol damages the liver and also affects the function of the:",
        choices: [
          "Lungs",
          "Brain",
          "Bones",
          "Skin",
        ],
        accept: [
          "Brain",
        ],
        answer: "Brain — alcohol affects brain function, and long-term heavy drinking damages the liver too.",
      },
      {
        question: "Which of these is a lifestyle risk factor?",
        choices: [
          "Inherited genes",
          "Age",
          "Lack of exercise",
          "Being male",
        ],
        accept: [
          "Lack of exercise",
        ],
        answer: "Lack of exercise — it is part of how a person lives, so it can be changed, unlike genes, age or sex.",
      },
      {
        question: "Which is a FINANCIAL cost of non-communicable disease?",
        choices: [
          "Pain",
          "Hospital treatment",
          "Grief for families",
          "A shorter life",
        ],
        accept: [
          "Hospital treatment",
        ],
        answer: "Hospital treatment — it costs the NHS money. Pain, grief and shorter lives are human costs.",
      },
      {
        question: "Which cancer risk factor is outside a person's control?",
        choices: [
          "Smoking",
          "Inherited genes",
          "Sunbed use",
          "Diet",
        ],
        accept: [
          "Inherited genes",
        ],
        answer: "Inherited genes — some people inherit faulty genes that raise their cancer risk; smoking, sunbeds and diet are choices.",
      },
      {
        question: "Having a risk factor for a disease means you:",
        choices: [
          "Will definitely get it",
          "Have a higher chance",
          "Cannot catch it",
          "Already have it",
        ],
        accept: [
          "Have a higher chance",
        ],
        answer: "Have a higher chance — a risk factor raises the probability of a disease but never guarantees it.",
      },
      {
        question: "To show smoking causes lung cancer, not just correlates, scientists needed:",
        choices: [
          "A causal mechanism",
          "A larger correlation",
          "A smaller sample",
          "One case study",
        ],
        accept: [
          "A causal mechanism",
        ],
        answer: "A causal mechanism — evidence of HOW chemicals in smoke damage cells, not just data that rise and fall together.",
      },
      {
        question: "Which makes a health study's conclusion more reliable?",
        choices: [
          "Fewer people",
          "A shorter study",
          "Larger sample size",
          "No control group",
        ],
        accept: [
          "Larger sample size",
        ],
        answer: "Larger sample size — more people make it less likely that a pattern is down to chance; longer, controlled studies help too.",
      },
      {
        question: "Which disease affects the heart and blood vessels?",
        choices: [
          "Type 2 diabetes",
          "Liver disease",
          "Lung cancer",
          "Cardiovascular disease",
        ],
        accept: [
          "Cardiovascular disease",
        ],
        answer: "Cardiovascular disease — 'cardio' means heart and 'vascular' means blood vessels; smoking and poor diet raise its risk.",
      },
      {
        question: "A benign tumour is usually only dangerous if it:",
        choices: [
          "Spreads in the blood",
          "Presses on an organ",
          "Invades other tissue",
          "Forms new tumours",
        ],
        accept: [
          "Presses on an organ",
        ],
        answer: "Presses on an organ — benign tumours stay in one place inside a membrane, but can still squash nearby tissue.",
      },
      {
        question: "Ice-cream sales and drownings both rise in summer. This shows:",
        choices: [
          "Correlation, not cause",
          "Ice cream causes it",
          "Drowning causes it",
          "No link at all",
        ],
        accept: [
          "Correlation, not cause",
        ],
        answer: "Correlation, not cause — both rise because of a third factor, hot weather, and there is no mechanism linking them.",
      },
      {
        question: "In the UK, which group tends to suffer more from non-communicable diseases?",
        choices: [
          "Richer communities",
          "Poorer communities",
          "Younger people",
          "Vegetarians",
        ],
        accept: [
          "Poorer communities",
        ],
        answer: "Poorer communities — linked to more smoking, poorer diets and less access to healthcare, which makes it a policy problem.",
      },
      {
        question: "Which substance in tobacco smoke is a carcinogen?",
        choices: [
          "Nicotine",
          "Tar",
          "Oxygen",
          "Water vapour",
        ],
        accept: [
          "Tar",
        ],
        answer: "Tar contains chemicals that cause cancer, such as lung cancer. Nicotine is the addictive drug in tobacco, not the main carcinogen.",
      },
      {
        question: "A person with a weakened immune system is more likely to get which?",
        choices: [
          "Infectious diseases",
          "Short sight",
          "Broken bones",
          "Colour blindness",
        ],
        accept: [
          "Infectious diseases",
        ],
        answer: "Defects in the immune system make infectious diseases more likely, an example of different types of disease interacting.",
      },
      {
        question: "An immune reaction first caused by a pathogen can trigger which?",
        choices: [
          "Lung cancer",
          "Asthma",
          "Obesity",
          "Liver disease",
        ],
        accept: [
          "Asthma",
        ],
        answer: "Immune reactions set off by a pathogen can trigger allergies such as asthma and skin rashes. Lung cancer is mainly linked to smoking.",
      },
      {
        question: "Severe long-term physical ill health can lead to which?",
        choices: [
          "Measles",
          "Malaria",
          "Depression",
          "Food poisoning",
        ],
        accept: [
          "Depression",
        ],
        answer: "Serious physical illness can lead to depression and other mental illness. Measles, malaria and food poisoning need a pathogen.",
      },
      {
        question: "As one variable increases, the other increases too. What is this?",
        choices: [
          "Causation",
          "Negative correlation",
          "No correlation",
          "Positive correlation",
        ],
        accept: [
          "Positive correlation",
        ],
        answer: "Both rising together is a positive correlation. It does not prove causation; for that you need a mechanism explaining how one causes the other.",
      },
      {
        question: "What does a causal mechanism explain about a disease?",
        choices: [
          "How common it is",
          "How a factor causes it",
          "Who is affected",
          "How much it costs",
        ],
        accept: [
          "How a factor causes it",
        ],
        answer: "A causal mechanism shows how a risk factor actually brings about a disease, like tar damaging DNA. Without one, a link is only a correlation.",
      },
      {
        question: "Lack of exercise is a risk factor for which disease?",
        choices: [
          "Measles",
          "Cardiovascular disease",
          "Malaria",
          "Gonorrhoea",
        ],
        accept: [
          "Cardiovascular disease",
        ],
        answer: "Diet, smoking and exercise all affect the risk of cardiovascular disease. The other three are communicable, caused by pathogens.",
      },
      {
        question: "Most non-communicable diseases are caused by what?",
        choices: [
          "One single gene",
          "Only pathogens",
          "Interacting factors",
          "Only bad luck",
        ],
        accept: [
          "Interacting factors",
        ],
        answer: "Many diseases come from several factors acting together, such as genes, diet and smoking. That is why risk factors raise chances, not guarantee illness.",
      },
      {
        question: "Which graph best shows whether two health variables are correlated?",
        choices: [
          "Bar chart",
          "Pie chart",
          "Scatter graph",
          "Pictogram",
        ],
        accept: [
          "Scatter graph",
        ],
        answer: "A scatter graph plots each person as a point, so a trend shows up as a sloping pattern. Bar and pie charts compare categories.",
      },
      {
        question: "Infection with which virus can trigger cervical cancer?",
        choices: [
          "HIV",
          "HPV",
          "Measles virus",
          "Tobacco mosaic virus",
        ],
        accept: [
          "HPV",
        ],
        answer: "HPV (human papillomavirus) living in cells can trigger cervical cancer, so a communicable disease leads to a non-communicable one. HIV damages the immune system instead.",
      },
      {
        question: "As one variable rises, the other falls. What is this called?",
        choices: [
          "Positive correlation",
          "Negative correlation",
          "No correlation",
          "A causal link",
        ],
        accept: [
          "Negative correlation",
        ],
        answer: "A negative correlation means one goes up as the other goes down. It still does not prove cause: that needs a mechanism explaining how one affects the other.",
      },
    ],
    misconceptions: [
      {
        wrong: "If two things are correlated, one causes the other.",
        right:
          "A correlation is only a pattern. Cause requires a mechanism explaining HOW, and a third factor may be producing both.",
      },
      {
        wrong: "A risk factor means you will definitely get the disease.",
        right:
          "It raises the probability. Plenty of smokers never develop lung cancer, and some non-smokers do.",
      },
      {
        wrong: "All tumours are cancer.",
        right:
          "Benign tumours stay in one place and are usually not dangerous. Only malignant tumours, which invade and spread, are cancer.",
      },
      {
        wrong: "Non-communicable diseases are entirely the individual's fault.",
        right:
          "Genetics, income, environment and access to healthy food all matter. That is why these diseases are far more common in poorer communities.",
      },
    ],
  },

  "biology/photosynthesis": {
    summary:
      "Photosynthesis is where almost all the energy in every food chain on Earth enters the living world. This topic covers the reaction itself, the four limiting factors that control its rate, and how greenhouse growers exploit them. It is also the first topic in the course with substantial Higher-tier-only content, which is flagged so Foundation students can skip it.",
    keyFacts: [
      {
        heading: "The reaction",
        points: [
          "Word equation: carbon dioxide + water → glucose + oxygen, using light energy.",
          "Symbol equation: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.",
          "It is ENDOTHERMIC — energy is transferred FROM the environment, from light, into the plant.",
          "It happens in the chloroplasts, where chlorophyll absorbs the light.",
          "Photosynthesis is the reverse of respiration in terms of the substances involved.",
        ],
      },
      {
        heading: "What the glucose is used for",
        points: [
          "Respiration, to release energy for the plant's own processes.",
          "Converted into STARCH for storage, because starch is insoluble and so does not affect osmosis.",
          "Converted into CELLULOSE to build cell walls.",
          "Used with nitrate ions from the soil to make AMINO ACIDS, and then proteins.",
          "Converted into lipids (oils and fats) for storage in seeds.",
        ],
      },
      {
        heading: "Limiting factors",
        diagrams: [
          "photosynthesis-limiting-factors",
        ],
        points: [
          "A LIMITING FACTOR is the one in shortest supply, which is holding the rate back at that moment.",
          "The four are: light intensity, carbon dioxide concentration, temperature, and the amount of chlorophyll.",
          "On a graph, the rate rises as a factor increases and then LEVELS OFF when something else becomes limiting.",
          "Temperature behaves differently: too high and enzymes denature, so the rate FALLS rather than levelling off.",
          "Chlorophyll can be reduced by disease, such as tobacco mosaic virus, or by lack of magnesium in the soil.",
        ],
      },
      {
        heading: "Using this in greenhouses",
        points: [
          "Growers add artificial light to extend the day and raise light intensity.",
          "Paraffin heaters raise the temperature AND release carbon dioxide — two limiting factors at once.",
          "The aim is to raise whichever factor is limiting, so plants grow as fast as is worth paying for.",
          "(Higher tier) Everything costs money, so growers balance the increased yield against fuel and equipment costs.",
          "There is no point raising one factor if another is still limiting — that is spending money for no gain.",
        ],
      },
      {
        heading: "Higher tier: the inverse square law",
        higherOnly: true,
        points: [
          "Light intensity is inversely proportional to the SQUARE of the distance from the source.",
          "That means light intensity ∝ 1 ÷ d², where d is the distance.",
          "Doubling the distance therefore gives a QUARTER of the intensity, not half.",
          "Tripling the distance gives a ninth of the intensity.",
          "In the required practical with pondweed, this is used to convert distance into a measure of light intensity.",
        ],
      },
      {
        heading: "Higher tier: interacting limiting factors",
        higherOnly: true,
        points: [
          "At any moment only ONE factor is limiting — the one in shortest supply relative to what the plant could use.",
          "Increasing a factor that is NOT limiting produces no increase in rate at all.",
          "On a graph with several curves, the point where each levels off shows where a different factor took over.",
          "A curve that levels off at a higher rate means the other factors were more plentiful in that experiment.",
          "Explaining which factor is limiting at a named point on a graph is a standard Higher question.",
        ],
      },
    ],
    flashcards: [
      { term: "Photosynthesis", definition: "The reaction in which plants use light energy to convert carbon dioxide and water into glucose and oxygen." },
      { term: "Endothermic", definition: "A reaction that transfers energy from the surroundings — photosynthesis takes in light energy." },
      { term: "Chlorophyll", definition: "The green pigment in chloroplasts that absorbs light energy for photosynthesis." },
      { term: "Chloroplast", definition: "The part of a plant cell where photosynthesis takes place." },
      { term: "Limiting factor", definition: "The factor in shortest supply, which is holding back the rate of a process." },
      { term: "Light intensity", definition: "How much light energy falls on a given area — one of the four limiting factors." },
      { term: "Starch", definition: "The insoluble storage form of glucose in plants, which does not affect osmosis." },
      { term: "Cellulose", definition: "The carbohydrate made from glucose that builds plant cell walls." },
      { term: "Nitrate ions", definition: "Minerals absorbed from the soil and combined with glucose to make amino acids." },
      { term: "Amino acid", definition: "The building block of proteins, made in plants from glucose and nitrate ions." },
      { term: "Inverse square law", definition: "Light intensity is proportional to 1 ÷ distance². Higher tier only." },
      { term: "Required practical", definition: "An investigation you must be able to describe and evaluate in the exam." },
      { term: "Pondweed", definition: "The plant used in the photosynthesis practical, where oxygen bubbles are counted." },
      { term: "Magnesium", definition: "A mineral needed to make chlorophyll; a shortage causes yellow leaves." },
      { term: "Rate of photosynthesis", definition: "How quickly the reaction proceeds, often measured by oxygen produced per minute." },
    ],
    examTips: [
      {
        tip: "Learn both equations, and check the balancing",
        detail:
          "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. The sixes are the marks — an unbalanced equation usually scores nothing.",
      },
      {
        tip: "Photosynthesis is ENDOTHERMIC",
        detail:
          "Energy goes IN, from light. Students who learned that respiration is exothermic often guess the wrong way round here.",
      },
      {
        tip: "Say WHICH factor is limiting and why",
        detail:
          "'The graph levels off' is a description. 'It levels off because carbon dioxide has become the limiting factor' is an explanation, and that is the mark.",
      },
      {
        tip: "Temperature falls off, the others level off",
        detail:
          "Too hot and enzymes denature, so the rate drops. Light and carbon dioxide simply plateau. Getting this shape wrong on a graph loses marks.",
      },
      {
        tip: "Starch is stored because it is INSOLUBLE",
        detail:
          "Soluble glucose would lower the water potential and draw water into the cell by osmosis. The reason is worth a mark on its own.",
      },
      {
        tip: "Higher tier: double the distance, quarter the light",
        detail:
          "Inverse SQUARE, not inverse. If you are on Foundation you are not asked this — skip it and spend the time on limiting factors instead.",
      },
    ],
    workedExamples: [
      {
        question:
          "Pondweed produces 45 bubbles of oxygen in 3 minutes. Calculate the rate in bubbles per minute.",
        steps: [
          "Rate = amount ÷ time.",
          "= 45 bubbles ÷ 3 minutes.",
          "= 15 bubbles per minute.",
          "Always give the unit: a bare '15' is an incomplete answer.",
        ],
        answer: "15 bubbles per minute",
      },
      {
        question:
          "(Higher tier) A lamp is moved from 10 cm to 20 cm from some pondweed. Using the inverse square law, what happens to the light intensity?",
        steps: [
          "Light intensity is proportional to 1 ÷ d².",
          "At 10 cm: 1 ÷ 10² = 1 ÷ 100.",
          "At 20 cm: 1 ÷ 20² = 1 ÷ 400.",
          "1/400 ÷ 1/100 = 100/400 = 0.25, so the intensity falls to a QUARTER — not a half.",
        ],
        answer: "It falls to one quarter of its previous value",
        higherOnly: true,
      },
    ],
    practice: [
      {
        question: "Complete the word equation: carbon dioxide + water → glucose + ______.",
        accept: ["oxygen", "o2"],
        answer:
          "Oxygen. The full equation is carbon dioxide + water → glucose + oxygen, using light energy absorbed by chlorophyll.",
      },
      {
        question: "How many molecules of carbon dioxide are in the balanced symbol equation for photosynthesis? Give the number only.",
        accept: ["6", "six"],
        answer:
          "6. The equation is 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Getting the sixes right is where the marks are.",
      },
      {
        question: "Is photosynthesis endothermic or exothermic?",
        accept: ["endothermic"],
        answer:
          "Endothermic — energy is transferred IN from the surroundings, as light. Respiration is the exothermic one, releasing energy.",
      },
      {
        question: "In which part of a plant cell does photosynthesis take place?",
        accept: ["chloroplast", "chloroplasts", "the chloroplasts"],
        answer:
          "The chloroplasts, which contain the green pigment chlorophyll that absorbs the light energy.",
      },
      {
        question: "Which insoluble carbohydrate do plants store glucose as?",
        accept: ["starch"],
        answer:
          "Starch. Being insoluble matters: soluble glucose would draw water into the cell by osmosis and disrupt the water balance.",
      },
      {
        question: "Glucose is combined with which ions from the soil to make amino acids?",
        accept: ["nitrate", "nitrate ions", "nitrates"],
        answer:
          "Nitrate ions. This is why nitrate is a key ingredient of fertiliser — without it a plant cannot make proteins and grows poorly.",
      },
      {
        question: "What is the name for the factor in shortest supply that holds back the rate of photosynthesis?",
        accept: ["limiting factor", "a limiting factor", "the limiting factor"],
        answer:
          "The limiting factor. At any moment only one is limiting, so increasing any of the others produces no change in rate at all.",
      },
      {
        question: "Name one limiting factor of photosynthesis other than light intensity.",
        accept: ["carbon dioxide", "co2", "temperature", "chlorophyll", "amount of chlorophyll", "carbon dioxide concentration"],
        answer:
          "Carbon dioxide concentration, temperature, or the amount of chlorophyll. All four are examinable and worth learning as a set.",
      },
      {
        question: "Pondweed makes 60 bubbles in 4 minutes. Calculate the rate in bubbles per minute. Give the number only.",
        accept: ["15"],
        answer:
          "15 bubbles per minute. Rate = 60 ÷ 4. In a written answer include the unit — 'bubbles per minute' — because it carries a mark.",
      },
      {
        question: "Pondweed makes 84 bubbles in 6 minutes. Calculate the rate in bubbles per minute. Give the number only.",
        accept: ["14"],
        answer:
          "14 bubbles per minute. 84 ÷ 6 = 14. Rate questions in Biology are nearly always amount ÷ time, so look for those two numbers first.",
      },
      {
        question: "Which mineral is needed to make chlorophyll, so that a shortage turns leaves yellow?",
        accept: ["magnesium", "magnesium ions"],
        answer:
          "Magnesium. Without it a plant cannot make chlorophyll, so it absorbs less light and photosynthesises more slowly.",
      },
      {
        question: "Why does a paraffin heater help a greenhouse grower in two ways?",
        accept: ["heat and carbon dioxide", "temperature and co2", "warmth and carbon dioxide", "heat and co2", "carbon dioxide and heat", "co2 and temperature"],
        answer:
          "It raises the temperature AND releases carbon dioxide, so it removes two limiting factors at once. That is why it is the standard exam example.",
      },
      {
        question: "Higher tier: if a lamp is moved from 5 cm to 10 cm away, light intensity falls to what fraction of its original value?",
        accept: ["a quarter", "quarter", "1/4", "0.25", "one quarter"],
        answer:
          "A quarter. Intensity is proportional to 1 ÷ d², so doubling the distance divides the intensity by 2² = 4. Foundation students are not asked this.",
        higherOnly: true,
      },
      {
        question: "True or false: increasing light intensity always increases the rate of photosynthesis.",
        accept: ["false", "f"],
        answer:
          "False. Once something else — usually carbon dioxide or temperature — becomes the limiting factor, more light makes no difference and the graph levels off.",
      },
      {
        question: "Explain why a graph of photosynthesis against light intensity levels off. Write two or three sentences.",
        answer:
          "At low light intensity, light is the limiting factor, so giving the plant more light increases the rate in proportion. Eventually the plant has more light than it can use, and something else — usually carbon dioxide concentration or temperature — becomes the factor in shortest supply. From that point more light produces no further increase, so the line flattens. Mark this one yourself: naming which factor takes over is the difference between describing and explaining.",
      },
      {
        question: "Explain why the rate of photosynthesis falls if the temperature gets too high, rather than levelling off.",
        answer:
          "Photosynthesis is controlled by enzymes. As temperature rises the rate increases, because particles collide more often and with more energy. Above the optimum, however, the enzymes begin to denature — the active site changes shape so the substrate no longer fits — and this is permanent. So instead of plateauing like the other limiting factors, the rate drops sharply as more enzyme molecules are destroyed. Mark this one yourself: the mark is for denaturing and the active site, not just 'it gets too hot'.",
      },
      {
        question: "Which of these are the RAW MATERIALS for photosynthesis?",
        choices: [
          "Carbon dioxide and water",
          "Glucose and oxygen",
          "Oxygen and water",
          "Glucose and carbon dioxide",
        ],
        accept: [
          "Carbon dioxide and water",
        ],
        answer: "Carbon dioxide and water go in; glucose and oxygen come out. Reversing these is one of the most common errors in the whole subject.",
      },
      {
        question: "Photosynthesis is described as an ENDOTHERMIC reaction because:",
        choices: [
          "It takes in energy from light",
          "It releases heat to the surroundings",
          "It happens only at night",
          "It does not involve energy at all",
        ],
        accept: [
          "It takes in energy from light",
        ],
        answer: "Energy is absorbed from light and stored in glucose. Respiration is the exothermic opposite, releasing that stored energy.",
      },
      {
        question: "Which of these is a limiting factor for photosynthesis?",
        choices: [
          "Light intensity",
          "Oxygen concentration",
          "Nitrogen concentration",
          "Soil colour",
        ],
        accept: [
          "Light intensity",
        ],
        answer: "The three main limiting factors are light intensity, carbon dioxide concentration and temperature. Chlorophyll amount also matters.",
      },
      {
        question: "Where in a plant cell does photosynthesis take place?",
        choices: [
          "Chloroplasts",
          "Mitochondria",
          "The nucleus",
          "The vacuole",
        ],
        accept: [
          "Chloroplasts",
        ],
        answer: "Chloroplasts contain chlorophyll, which absorbs light. Root cells have none, which is why roots cannot photosynthesise.",
      },
      {
        question: "Doubling the distance of a lamp from a plant changes the light intensity by a factor of:", higherOnly: true,
        choices: [
          "One quarter",
          "One half",
          "Two",
          "Four",
        ],
        accept: [
          "One quarter",
        ],
        answer: "Light intensity follows an inverse square law: intensity is proportional to 1 divided by distance squared, so double the distance means a quarter the intensity.",
      },
      {
        question: "Calculate the rate of oxygen production in cm³ per hour for pondweed that makes 4.5 cm³ of oxygen in 15 minutes.",
        accept: [
          "18",
        ],
        answer: "15 minutes is a quarter of an hour, so multiply by 4: 4.5 × 4 = 18 cm³ per hour.",
      },
      {
        question: "A leaf kept in the dark for two days is tested with iodine and stays orange-brown. State what this shows about the leaf.",
        accept: [
          "no starch",
          "there is no starch",
          "no starch is present",
          "starch is absent",
          "it has no starch",
          "it contains no starch",
        ],
        answer: "Iodine turns blue-black only where starch is present. Staying orange-brown shows the leaf has no starch, because without light it could not photosynthesise and its stores have been used up.",
      },
      {
        question: "A greenhouse already has bright lighting and plenty of carbon dioxide, but is kept at 10 °C. Which change would increase the rate of photosynthesis most?",
        choices: [
          "Raising the temperature",
          "Adding more lamps",
          "Adding more carbon dioxide",
          "Watering the soil more often",
          "Increasing the humidity",
        ],
        accept: [
          "raising the temperature",
        ],
        answer: "Light and carbon dioxide are already plentiful, so neither is limiting and adding more of either changes nothing. At 10 °C the enzymes are working slowly, so temperature is the limiting factor.",
      },
      {
        question: "Using the balanced symbol equation for photosynthesis, work out how many oxygen molecules are released for every glucose molecule made.",
        accept: [
          "6",
        ],
        answer: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂, so one glucose molecule comes with 6 molecules of oxygen.",
      },
      {
        question: "A sunflower seed stores oils rather than starch. Name the substance made by photosynthesis that the plant converted into those oils.",
        accept: [
          "glucose",
        ],
        answer: "Photosynthesis makes only glucose. Everything else — starch, cellulose, amino acids, oils — is built from it afterwards, and oils are chosen for seeds because they store the most energy per gram.",
      },
      {
        question: "A grower's paraffin heater costs £4,000 a year to run and raises the value of the crop by £3,200 a year. State whether the grower should keep using it.", higherOnly: true,
        accept: [
          "no",
          "no they should not",
          "it is not worth it",
          "not worth it",
          "no it is not worth it",
        ],
        answer: "The heater loses £800 a year. Raising a limiting factor only pays if the extra yield is worth more than the fuel, which is why growers do the sums rather than simply maximising every factor.",
      },
      {
        question: "Higher tier: a lamp 10 cm from pondweed gives a relative light intensity of 1.00 arbitrary units. Using intensity ∝ 1 ÷ d², calculate the relative intensity at 25 cm.",
        accept: [
          "0.16",
        ],
        answer: "Intensity ∝ 1 ÷ d², so the ratio is (10 ÷ 25)² = 0.4² = 0.16. Moving the lamp 2.5 times further away leaves only 16% of the light, not 40%.",
        higherOnly: true,
      },
      {
        question: "Higher tier: using intensity = 1 ÷ d², calculate how many times greater the light intensity on pondweed is at 5 cm than at 20 cm from the lamp.",
        accept: [
          "16",
          "16 times",
        ],
        answer: "At 20 cm: 1 ÷ 400 = 0.0025. At 5 cm: 1 ÷ 25 = 0.04. 0.04 ÷ 0.0025 = 16 times greater — the same as (20 ÷ 5)², because intensity depends on the square of the distance.",
        higherOnly: true,
      },
      {
        question: "Pondweed produces 24 bubbles per minute at 15 °C, 42 at 25 °C and only 9 at 45 °C. Calculate the percentage decrease in rate between 25 °C and 45 °C, to one decimal place.",
        accept: [
          "78.6",
          "78.57",
        ],
        answer: "Decrease = 42 − 9 = 33. 33 ÷ 42 × 100 = 78.6%. The rate falls rather than levelling off because above the optimum the photosynthesis enzymes denature.",
      },
      {
        question: "Higher tier: with carbon dioxide at 0.04% the rate levels off at 30 units as light is increased; at 0.10% it levels off at 55 units. Name the factor limiting the rate on the plateau of the lower curve.",
        accept: [
          "carbon dioxide",
          "carbon dioxide concentration",
          "co2",
          "co2 concentration",
          "the carbon dioxide concentration",
        ],
        answer: "Once a curve is flat, light is no longer limiting — more of it changes nothing. The only difference between the two experiments is the carbon dioxide, and the curve with more of it plateaus higher, so carbon dioxide concentration is what caps the lower curve.",
        higherOnly: true,
      },
      {
        question: "In bright light a plant photosynthesises at 12 arbitrary units and respires at 4 arbitrary units at the same time. Calculate the net rate at which it releases oxygen.",
        accept: [
          "8",
        ],
        answer: "Respiration uses oxygen while photosynthesis makes it, so the plant only releases the difference: 12 − 4 = 8 units. At the compensation point the two are equal and no oxygen leaves the plant at all.",
      },
      {
        question: "Higher tier: explain why a grower who adds extra lamps to a greenhouse may see no increase in growth at all.",
        answer: "Only one factor limits the rate at any moment — the one in shortest supply relative to what the plant could use. If carbon dioxide or temperature is already the limiting factor, the plant cannot use any extra light, so the rate stays exactly where it was. The money spent on lamps and electricity is wasted until the factor that is actually limiting is raised as well. (Mark this one yourself.)",
        higherOnly: true,
      },
      {
        question: "Explain why a plant converts glucose into starch for storage instead of simply keeping the glucose.",
        answer: "Glucose is soluble, so storing it in quantity would make the cell contents far more concentrated and water would flood in by osmosis, swelling the cell. Starch is insoluble, so it has no effect on the water potential of the cell and can be stored in bulk safely. It is also compact and can be broken back down to glucose whenever the plant needs it. (Mark this one yourself.)",
      },
      {
        question: "Explain why a plant must be destarched in the dark for two days before a starch test is used to investigate photosynthesis.",
        answer: "Leaves already contain starch made on previous days, so a positive iodine test at the start would tell you nothing about the conditions being tested. Two days in the dark stops photosynthesis while respiration continues, so the existing store is used up and every leaf begins from no starch. Any starch found afterwards must therefore have been made during the experiment. (Mark this one yourself.)",
      },
      {
        question: "Explain why photosynthesis is endothermic and respiration is exothermic, in terms of energy transfer.",
        answer: "Photosynthesis takes in energy from light and stores it in the chemical bonds of glucose, so energy moves from the surroundings into the products — that is what endothermic means. Respiration breaks those bonds again and transfers the stored energy out to the cell and its surroundings, which is exothermic. The two are chemically the reverse of one another, which is why their energy changes run in opposite directions. (Mark this one yourself.)",
      },
      {
        question: "Which pigment absorbs light for photosynthesis?",
        choices: [
          "Haemoglobin",
          "Chlorophyll",
          "Glucose",
          "Starch",
        ],
        accept: [
          "Chlorophyll",
        ],
        answer: "Chlorophyll — the green pigment in chloroplasts that absorbs the light energy driving the reaction.",
      },
      {
        question: "Glucose is converted into what to build plant cell walls?",
        choices: [
          "Starch",
          "Glycogen",
          "Cellulose",
          "Lipids",
        ],
        accept: [
          "Cellulose",
        ],
        answer: "Cellulose — glucose molecules are joined into cellulose fibres, which strengthen plant cell walls.",
      },
      {
        question: "What is the chemical formula of glucose?",
        choices: [
          "C₆H₁₂O₆",
          "C₆H₆O₆",
          "C₁₂H₂₂O₁₁",
          "CH₄",
        ],
        accept: [
          "C₆H₁₂O₆",
        ],
        answer: "C₆H₁₂O₆ — six carbons, twelve hydrogens and six oxygens, made from 6CO₂ and 6H₂O.",
      },
      {
        question: "Where does the energy for photosynthesis come from?",
        choices: [
          "Glucose",
          "The soil",
          "Light",
          "Oxygen",
        ],
        accept: [
          "Light",
        ],
        answer: "Light — chlorophyll absorbs light energy, which is why photosynthesis is an endothermic reaction.",
      },
      {
        question: "Too high a temperature slows photosynthesis because enzymes:",
        choices: [
          "Multiply",
          "Denature",
          "Freeze",
          "Dissolve",
        ],
        accept: [
          "Denature",
        ],
        answer: "Denature — the enzymes change shape and stop working, so the rate falls rather than levelling off.",
      },
      {
        question: "Why do plants store glucose as starch?",
        choices: [
          "It is soluble",
          "It is sweeter",
          "It is insoluble",
          "It releases oxygen",
        ],
        accept: [
          "It is insoluble",
        ],
        answer: "It is insoluble — so stored starch does not affect osmosis in plant cells, unlike soluble glucose.",
      },
      {
        question: "In dim light, adding more CO₂ does not raise the rate. What is limiting?",
        choices: [
          "Carbon dioxide",
          "Light intensity",
          "Oxygen",
          "Nitrate ions",
        ],
        accept: [
          "Light intensity",
        ],
        answer: "Light intensity — it is in shortest supply, so raising another factor makes no difference to the rate.",
      },
      {
        question: "A graph of rate against light intensity levels off because:",
        choices: [
          "Light runs out",
          "Enzymes denature",
          "Another factor limits",
          "The plant dies",
        ],
        accept: [
          "Another factor limits",
        ],
        answer: "Another factor limits — CO₂, temperature or chlorophyll becomes in shortest supply, so more light adds nothing.",
      },
      {
        question: "Which gas does a paraffin heater add to a greenhouse?",
        choices: [
          "Carbon dioxide",
          "Oxygen",
          "Nitrogen",
          "Methane",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "Carbon dioxide — burning paraffin releases CO₂ and heat, raising two limiting factors at once.",
      },
      {
        question: "A lamp moves from 10 cm to 30 cm away. Light intensity becomes:",
        choices: [
          "1/3",
          "1/6",
          "1/9",
          "1/27",
        ],
        accept: [
          "1/9",
        ],
        answer: "1/9 — tripling the distance divides intensity by 3² = 9, because light intensity ∝ 1 ÷ d².",
        higherOnly: true,
      },
      {
        question: "A lamp moves from 20 cm to 10 cm away. Light intensity is multiplied by:",
        choices: [
          "2",
          "4",
          "0.5",
          "8",
        ],
        accept: [
          "4",
        ],
        answer: "4 — halving the distance multiplies intensity by 2² = 4, because light intensity ∝ 1 ÷ d².",
        higherOnly: true,
      },
      {
        question: "In the pondweed practical, which gas forms the bubbles counted?",
        choices: [
          "Carbon dioxide",
          "Oxygen",
          "Nitrogen",
          "Water vapour",
        ],
        accept: [
          "Oxygen",
        ],
        answer: "Oxygen — it is a product of photosynthesis, so more bubbles per minute means a faster rate.",
      },
      {
        question: "Growers light greenhouses after dark mainly to:",
        choices: [
          "Kill insect pests",
          "Add carbon dioxide",
          "Dry the soil",
          "Extend photosynthesis",
        ],
        accept: [
          "Extend photosynthesis",
        ],
        answer: "Extend photosynthesis — light is limiting after dark, so lamps let plants keep making glucose and grow faster.",
      },
      {
        question: "In terms of substances, photosynthesis is the reverse of:",
        choices: [
          "Respiration",
          "Digestion",
          "Transpiration",
          "Osmosis",
        ],
        accept: [
          "Respiration",
        ],
        answer: "Respiration — photosynthesis turns CO₂ and water into glucose and oxygen; respiration does the reverse.",
      },
      {
        question: "A disease destroys some of a leaf's chlorophyll. The rate of photosynthesis will:",
        choices: [
          "Increase",
          "Stay the same",
          "Decrease",
          "Double",
        ],
        accept: [
          "Decrease",
        ],
        answer: "Decrease — less chlorophyll absorbs less light, so less glucose is made and the plant grows more slowly.",
      },
      {
        question: "Which are the products in the balanced symbol equation for photosynthesis?",
        choices: [
          "6CO₂ + 6H₂O",
          "C₆H₁₂O₆ + 6O₂",
          "C₆H₁₂O₆ + 6H₂O",
          "6CO₂ + 6O₂",
        ],
        accept: [
          "C₆H₁₂O₆ + 6O₂",
        ],
        answer: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Glucose and oxygen are made; carbon dioxide and water are the reactants.",
      },
      {
        question: "In the pondweed practical, why is a beaker of water put between lamp and plant?",
        choices: [
          "Adds carbon dioxide",
          "Keeps temp constant",
          "Brightens the light",
          "Feeds the pondweed",
        ],
        accept: [
          "Keeps temp constant",
        ],
        answer: "The water absorbs heat from the lamp so temperature stays a control variable. Otherwise moving the lamp closer would warm the plant too.",
      },
      {
        question: "What is added to pondweed water to give it plenty of carbon dioxide?",
        choices: [
          "Sodium chloride",
          "Glucose syrup",
          "Hydrogencarbonate",
          "Iodine solution",
        ],
        accept: [
          "Hydrogencarbonate",
        ],
        answer: "Sodium hydrogencarbonate releases carbon dioxide, so CO₂ is not limiting. Glucose is a product of photosynthesis, not a raw material.",
      },
      {
        question: "In the pondweed and light practical, what is the independent variable?",
        choices: [
          "Number of bubbles",
          "Distance from lamp",
          "Water temperature",
          "Type of pondweed",
        ],
        accept: [
          "Distance from lamp",
        ],
        answer: "Moving the lamp changes light intensity, which is what you vary. The bubbles or gas volume are what you measure, the dependent variable.",
      },
      {
        question: "When testing a leaf for starch, why is it boiled in ethanol?",
        choices: [
          "To add starch",
          "To make it green",
          "To remove chlorophyll",
          "To test for sugar",
        ],
        accept: [
          "To remove chlorophyll",
        ],
        answer: "Ethanol removes the green chlorophyll so the colour change with iodine is easy to see. Iodine then turns blue-black where starch is.",
      },
      {
        question: "Why do the white parts of a variegated leaf stay orange with iodine?",
        choices: [
          "No chlorophyll",
          "No stomata",
          "No xylem",
          "Too much water",
        ],
        accept: [
          "No chlorophyll",
        ],
        answer: "White areas lack chlorophyll, so they cannot photosynthesise and make no starch. It shows chlorophyll is needed for photosynthesis.",
      },
      {
        question: "Where does the carbon in the glucose a plant makes come from?",
        choices: [
          "The soil",
          "Water",
          "Chlorophyll",
          "Carbon dioxide",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "The carbon comes from carbon dioxide taken in through the stomata. Water from the soil supplies hydrogen; chlorophyll only absorbs light.",
      },
      {
        question: "Which apparatus measures oxygen volume from pondweed better than counting bubbles?",
        choices: [
          "Potometer",
          "Gas syringe",
          "Light meter",
          "Thermometer",
        ],
        accept: [
          "Gas syringe",
        ],
        answer: "A gas syringe (or measuring cylinder) collects the gas so its volume can be read. Bubbles vary in size, so counts are less accurate.",
      },
      {
        question: "In a sealed greenhouse on a hot, sunny day, which factor is most likely limiting?",
        choices: [
          "Light intensity",
          "Temperature",
          "Carbon dioxide",
          "Oxygen",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "Light and warmth are plentiful, but the plants use up the CO₂ in the sealed air. Oxygen is a product, so it never limits photosynthesis.",
      },
      {
        question: "Why does warming a plant from 10 °C to 20 °C raise its rate of photosynthesis?",
        choices: [
          "More light absorbed",
          "Enzymes work faster",
          "More CO₂ in the air",
          "Stomata close",
        ],
        accept: [
          "Enzymes work faster",
        ],
        answer: "Photosynthesis is controlled by enzymes, which work faster as it warms up to their optimum. Warming does not add light or carbon dioxide, and closed stomata would slow it.",
      },
      {
        question: "In complete darkness, which of these gases does a leaf release?",
        choices: [
          "Oxygen",
          "Nitrogen",
          "Hydrogen",
          "Carbon dioxide",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "With no light there is no photosynthesis, but the leaf still respires, so it takes in oxygen and gives out carbon dioxide.",
      },
    ],
    misconceptions: [
      {
        wrong: "Plants respire at night and photosynthesise during the day.",
        right:
          "Plants respire ALL the time, day and night. During the day photosynthesis usually outpaces it, which hides the respiration.",
      },
      {
        wrong: "Photosynthesis is exothermic because plants make energy.",
        right:
          "It is endothermic: light energy is taken IN. Nothing makes energy — photosynthesis transfers it into chemical stores in glucose.",
      },
      {
        wrong: "(Higher tier) Doubling the distance of a lamp halves the light intensity.",
        right:
          "It quarters it. Intensity follows an inverse SQUARE law, so the effect of moving a lamp is much larger than students expect.",
      },
      {
        wrong: "Increasing any factor will speed up photosynthesis.",
        right:
          "Only the one that is currently limiting. Raising the others changes nothing, which is why greenhouse growers must work out which is short.",
      },
      {
        wrong: "Plants store glucose as glucose.",
        right:
          "They convert it to starch, which is insoluble. Storing soluble glucose would draw water in by osmosis and damage the cell.",
      },
    ],
  },

  "biology/respiration": {
    summary:
      "Respiration is the reaction that releases the energy in glucose, and it happens in every living cell of every organism, every second of its life. This topic covers aerobic and anaerobic respiration, what happens to your body during hard exercise, and why the two forms produce such different amounts of energy.",
    keyFacts: [
      {
        heading: "Aerobic respiration",
        points: [
          "Word equation: glucose + oxygen → carbon dioxide + water.",
          "Symbol equation: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O.",
          "It is EXOTHERMIC — energy is transferred TO the surroundings from the chemical store in glucose.",
          "It happens continuously in living cells; in plant and animal cells it takes place in the MITOCHONDRIA.",
          "It releases far more energy per glucose molecule than anaerobic respiration does.",
        ],
      },
      {
        heading: "What the energy is used for",
        points: [
          "Building larger molecules from smaller ones, such as proteins from amino acids.",
          "Muscle contraction, which is why exercise raises the rate of respiration.",
          "Keeping a steady body temperature in mammals and birds.",
          "In plants, building sugars into starch and cellulose, and making amino acids from nitrates.",
          "METABOLISM is the sum of all the reactions in a cell or organism.",
        ],
      },
      {
        heading: "Anaerobic respiration",
        diagrams: [
          "respiration-comparison",
        ],
        points: [
          "In MUSCLE: glucose → lactic acid. No oxygen is needed.",
          "In PLANTS AND YEAST: glucose → ethanol + carbon dioxide. This is called FERMENTATION.",
          "Fermentation is used to make bread rise and to brew alcohol.",
          "Anaerobic respiration releases much LESS energy per glucose, because the glucose is only partly broken down.",
          "It is useful when oxygen cannot be supplied fast enough — during a sprint, for example.",
        ],
      },
      {
        heading: "Exercise and oxygen debt",
        points: [
          "During exercise the heart rate, breathing rate and breath depth all increase, to supply more oxygen and glucose and remove carbon dioxide.",
          "If exercise is hard enough, muscles respire anaerobically and lactic acid builds up, causing muscle fatigue.",
          "(Higher tier) OXYGEN DEBT is the extra oxygen the body needs afterwards to react with the accumulated lactic acid and remove it from cells.",
          "That is why you keep breathing heavily after stopping.",
          "(Higher tier) Blood carries lactic acid to the LIVER, where it is converted back into glucose.",
        ],
      },
    ],
    flashcards: [
      { term: "Respiration", definition: "The exothermic reaction that releases energy from glucose, occurring continuously in all living cells." },
      { term: "Aerobic respiration", definition: "Respiration using oxygen: glucose + oxygen → carbon dioxide + water." },
      { term: "Anaerobic respiration", definition: "Respiration without oxygen, releasing much less energy per glucose molecule." },
      { term: "Exothermic", definition: "A reaction that transfers energy to the surroundings — respiration is exothermic." },
      { term: "Mitochondria", definition: "The parts of a cell where aerobic respiration takes place." },
      { term: "Lactic acid", definition: "The product of anaerobic respiration in muscle cells, which causes fatigue as it builds up." },
      { term: "Fermentation", definition: "Anaerobic respiration in yeast and plants, producing ethanol and carbon dioxide." },
      { term: "Ethanol", definition: "The alcohol produced by fermentation in yeast." },
      { term: "Oxygen debt", definition: "The extra oxygen needed after exercise to break down the lactic acid that built up." },
      { term: "Muscle fatigue", definition: "When muscles become tired and stop contracting efficiently, caused by lactic acid build-up." },
      { term: "Metabolism", definition: "The sum of all the chemical reactions taking place in a cell or organism." },
      { term: "Glycogen", definition: "The storage carbohydrate in animals, converted back to glucose when needed." },
      { term: "Breathing rate", definition: "The number of breaths taken per minute, which rises during exercise." },
      { term: "Heart rate", definition: "The number of heartbeats per minute, which rises during exercise to deliver more oxygen." },
    ],
    examTips: [
      {
        tip: "Respiration is not breathing",
        detail:
          "Breathing moves air in and out of the lungs. Respiration is a chemical reaction in every cell. Using them interchangeably loses marks constantly.",
      },
      {
        tip: "Respiration RELEASES energy — it does not make it",
        detail:
          "Energy cannot be created. Say 'releases energy from glucose'. Examiners mark 'makes energy' as wrong every time.",
      },
      {
        tip: "Learn both anaerobic equations, and which organism does which",
        detail:
          "Muscle gives lactic acid; yeast and plants give ethanol and carbon dioxide. Swapping them is the commonest error here.",
      },
      {
        tip: "Higher tier: explain oxygen debt through the LIVER",
        detail:
          "Lactic acid is carried in the blood to the liver, where it is converted back to glucose. That detail lifts an answer into the top band.",
      },
      {
        tip: "Anaerobic gives LESS energy — say why",
        detail:
          "Because the glucose is only partly broken down. The reason is a mark on its own, not just the fact.",
      },
      {
        tip: "Link every exercise response to a purpose",
        detail:
          "Heart rate rises to deliver more oxygen and glucose to muscles and remove carbon dioxide faster. The purpose is the mark.",
      },
    ],
    practice: [
      {
        question: "Complete: glucose + oxygen → carbon dioxide + ______.",
        accept: ["water", "h2o"],
        answer:
          "Water. The full aerobic equation is glucose + oxygen → carbon dioxide + water, and it is the exact reverse of photosynthesis in its substances.",
      },
      {
        question: "Is respiration endothermic or exothermic?",
        accept: ["exothermic"],
        answer:
          "Exothermic — it transfers energy TO the surroundings from the chemical store in glucose. Photosynthesis is the endothermic one.",
      },
      {
        question: "In which part of the cell does aerobic respiration take place?",
        accept: ["mitochondria", "mitochondrion", "the mitochondria"],
        answer:
          "The mitochondria. Cells needing a lot of energy — muscle, sperm — contain far more of them, a link examiners like to test.",
      },
      {
        question: "What is the product of anaerobic respiration in muscle cells?",
        accept: ["lactic acid", "lactate"],
        answer:
          "Lactic acid. It builds up during hard exercise and causes muscle fatigue, and it must be broken down afterwards using oxygen.",
      },
      {
        question: "What are the two products of anaerobic respiration in yeast?",
        accept: ["ethanol and carbon dioxide", "carbon dioxide and ethanol", "ethanol and co2", "alcohol and carbon dioxide"],
        answer:
          "Ethanol and carbon dioxide. Both are needed for the mark. This process is called fermentation and is used in brewing and baking.",
      },
      {
        question: "What is anaerobic respiration in yeast called?",
        accept: ["fermentation"],
        answer:
          "Fermentation. The carbon dioxide makes bread rise; the ethanol is what makes beer and wine alcoholic.",
      },
      {
        question: "Which releases more energy per glucose molecule: aerobic or anaerobic respiration?",
        accept: ["aerobic", "aerobic respiration"],
        answer:
          "Aerobic. Anaerobic respiration breaks glucose down only partly, so much of the energy is left locked in the lactic acid or ethanol.",
      },
      {
        question: "What is the extra oxygen needed after exercise called?", higherOnly: true,
        accept: ["oxygen debt", "the oxygen debt", "epoc"],
        answer:
          "Oxygen debt. It is why you keep breathing hard after you stop — the body is still working to break down accumulated lactic acid.",
      },
      {
        question: "Which organ converts lactic acid back into glucose?", higherOnly: true,
        accept: ["liver", "the liver"],
        answer:
          "The liver. Blood carries the lactic acid there from the muscles, which is a detail that lifts an oxygen debt answer into the top band.",
      },
      {
        question: "What is the sum of all the chemical reactions in a cell or organism called?",
        accept: ["metabolism"],
        answer:
          "Metabolism. It covers both building larger molecules and breaking them down, and all of it is powered by respiration.",
      },
      {
        question: "What causes muscle fatigue during hard exercise?",
        accept: ["lactic acid", "lactic acid build up", "build up of lactic acid", "lactate"],
        answer:
          "The build-up of lactic acid from anaerobic respiration. The muscles stop contracting efficiently until the acid is removed.",
      },
      {
        question: "Name one thing that increases during exercise to supply muscles with more oxygen.",
        accept: ["heart rate", "breathing rate", "breath depth", "pulse", "breathing", "blood flow", "breathing volume"],
        answer:
          "Heart rate, breathing rate and the depth of each breath all rise. Always say WHY: to deliver more oxygen and glucose and remove carbon dioxide faster.",
      },
      {
        question: "Do plants respire? Answer yes or no.",
        accept: ["yes", "y"],
        answer:
          "Yes — continuously, day and night. Every living cell respires. During daylight photosynthesis usually produces more oxygen than respiration uses, which disguises it.",
      },
      {
        question: "True or false: respiration and breathing are the same process.",
        accept: ["false", "f"],
        answer:
          "False. Breathing moves air into and out of the lungs; respiration is a chemical reaction happening inside every cell. Confusing them is a very common error.",
      },
      {
        question: "Explain why your breathing rate stays high for a while after you stop exercising. Write two or three sentences.", higherOnly: true,
        answer:
          "During hard exercise the muscles respire anaerobically because oxygen cannot be delivered fast enough, and lactic acid builds up. Once you stop, that lactic acid still has to be broken down, and doing so requires oxygen — this is the oxygen debt. Breathing therefore stays fast and deep until enough extra oxygen has been taken in, and the blood carries the lactic acid to the liver where it is converted back into glucose. Mark this one yourself: the oxygen debt and the liver are both worth credit.",
      },
      {
        question: "Compare aerobic and anaerobic respiration.",
        answer:
          "Aerobic respiration uses oxygen and breaks glucose down completely into carbon dioxide and water, releasing a large amount of energy. Anaerobic respiration happens without oxygen and breaks glucose down only partly, so it releases far less energy per molecule — in muscle it produces lactic acid, and in yeast and plants ethanol and carbon dioxide. Aerobic respiration happens in the mitochondria and runs continuously; anaerobic is a short-term measure used when oxygen cannot be supplied quickly enough, such as during a sprint. Mark this one yourself: full marks need the products, the energy difference AND the reason for that difference.",
      },
      {
        question: "What is the word equation for AEROBIC respiration?",
        choices: [
          "Glucose + oxygen -> carbon dioxide + water",
          "Carbon dioxide + water -> glucose + oxygen",
          "Glucose -> lactic acid",
          "Glucose -> ethanol + carbon dioxide",
        ],
        accept: [
          "Glucose + oxygen -> carbon dioxide + water",
        ],
        answer: "Aerobic respiration uses oxygen and releases far more energy per glucose molecule than anaerobic respiration.",
      },
      {
        question: "What does anaerobic respiration produce in HUMAN muscle cells?",
        choices: [
          "Lactic acid",
          "Ethanol and carbon dioxide",
          "Water and oxygen",
          "Glucose",
        ],
        accept: [
          "Lactic acid",
        ],
        answer: "Human muscle produces lactic acid. Yeast and plants produce ethanol and carbon dioxide, which is fermentation.",
      },
      {
        question: "Which statement about respiration is correct?",
        choices: [
          "It happens in every living cell, all the time",
          "It only happens in animals",
          "It only happens during exercise",
          "It only happens at night in plants",
        ],
        accept: [
          "It happens in every living cell, all the time",
        ],
        answer: "Plants respire constantly too. In daylight photosynthesis simply outpaces it, which is why they appear to release oxygen.",
      },
      {
        question: "What is meant by oxygen debt?", higherOnly: true,
        choices: [
          "The extra oxygen needed after exercise to break down lactic acid",
          "Oxygen lost through the skin",
          "Oxygen used up during photosynthesis",
          "The oxygen a person breathes in at rest",
        ],
        accept: [
          "The extra oxygen needed after exercise to break down lactic acid",
        ],
        answer: "It explains why you keep breathing hard after stopping — the lactic acid built up during anaerobic respiration still has to be oxidised.",
      },
      {
        question: "Compared with aerobic respiration, anaerobic respiration releases:",
        choices: [
          "Much less energy per glucose molecule",
          "Slightly more energy",
          "Exactly the same energy",
          "No energy at all",
        ],
        accept: [
          "Much less energy per glucose molecule",
        ],
        answer: "Anaerobic respiration is faster to start but incomplete, so it releases far less energy and cannot be sustained.",
      },
      {
        question: "Calculate a person's breathing rate in breaths per minute if they take 84 breaths in 3 minutes.",
        accept: [
          "28",
        ],
        answer: "84 ÷ 3 = 28 breaths per minute — roughly what you would expect part-way through exercise, against about 12 at rest.",
      },
      {
        question: "Using the balanced symbol equation for aerobic respiration, work out how many oxygen molecules are used for every glucose molecule.",
        accept: [
          "6",
        ],
        answer: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O, so 6 oxygen molecules are used and 6 carbon dioxide molecules are made per glucose.",
      },
      {
        question: "Bread dough rises because yeast releases a gas as it respires without oxygen. Name the gas.",
        accept: [
          "carbon dioxide",
          "co2",
        ],
        answer: "Anaerobic respiration in yeast is fermentation: glucose → ethanol + carbon dioxide. The carbon dioxide bubbles are trapped in the dough and make it rise; the ethanol evaporates during baking.",
      },
      {
        question: "Which process supplies the energy a plant uses to build amino acids from nitrates at night?",
        choices: [
          "Aerobic respiration",
          "Photosynthesis",
          "Transpiration",
          "Translocation",
          "Fermentation",
        ],
        accept: [
          "aerobic respiration",
        ],
        answer: "Plants respire day and night. Photosynthesis needs light and so stops at night, but respiration in the mitochondria keeps supplying energy for building larger molecules.",
      },
      {
        question: "Calculate the volume of carbon dioxide produced in 5 minutes by yeast releasing 4.2 cm³ per minute.",
        accept: [
          "21",
        ],
        answer: "4.2 × 5 = 21 cm³. Measuring gas volume over time is the standard way to follow the rate of fermentation.",
      },
      {
        question: "Work out the energy released, in kJ, when 4 g of glucose is respired, given that 1 g releases about 16 kJ.",
        accept: [
          "64",
        ],
        answer: "4 × 16 = 64 kJ. That is the aerobic figure — respiring the same glucose anaerobically would release only a fraction of it.",
      },
      {
        question: "At rest a person takes 12 breaths a minute of 0.5 dm³ each. Exercising, they take 30 breaths a minute of 2.5 dm³. Calculate how many times greater the volume of air breathed per minute becomes.",
        accept: [
          "12.5",
          "12.5 times",
        ],
        answer: "At rest: 12 × 0.5 = 6 dm³ per minute. Exercising: 30 × 2.5 = 75 dm³ per minute. 75 ÷ 6 = 12.5 times greater — rate and depth both rise, and their effects multiply.",
      },
      {
        question: "A muscle respiring aerobically uses 0.9 g of glucose a minute. Anaerobic respiration releases only one twentieth as much energy per gram. Calculate the mass of glucose, in grams, the muscle would need anaerobically to release the same energy in a minute.",
        accept: [
          "18",
        ],
        answer: "Getting one twentieth of the energy per gram means needing twenty times the glucose: 0.9 × 20 = 18 g a minute. Glucose is only partly broken down without oxygen, which is why a sprint cannot be kept up for long.",
      },
      {
        question: "After a sprint, a runner's oxygen uptake is 1.2 dm³ per minute for 6 minutes, against a resting rate of 0.8 dm³ per minute. Calculate the oxygen debt in dm³.", higherOnly: true,
        accept: [
          "2.4",
        ],
        answer: "Extra oxygen per minute = 1.2 − 0.8 = 0.4 dm³. Over 6 minutes that is 0.4 × 6 = 2.4 dm³. This is the oxygen needed to break down the lactic acid that built up.",
      },
      {
        question: "A poison destroys the mitochondria in a muscle cell. Name the type of respiration the cell can still carry out.",
        accept: [
          "anaerobic respiration",
          "anaerobic",
          "anaerobically",
        ],
        answer: "Aerobic respiration happens in the mitochondria, so it stops completely. Anaerobic respiration takes place in the cytoplasm, so the cell can still make lactic acid from glucose — but at a fraction of the energy yield, so it cannot survive long.",
      },
      {
        question: "Fermenting 180 g of glucose produces 88 g of carbon dioxide. Calculate the mass of glucose, in grams, used by yeast that has produced 44 g of carbon dioxide.",
        accept: [
          "90",
        ],
        answer: "44 g is half of 88 g, so half as much glucose was used: 180 ÷ 2 = 90 g. The ratio holds because the equation fixes two carbon dioxide molecules per glucose molecule.",
      },
      {
        question: "Explain why anaerobic respiration is useful during a sprint, even though it releases far less energy per glucose molecule.",
        answer: "During a sprint the heart and lungs cannot deliver oxygen to the leg muscles fast enough for aerobic respiration to keep up with demand. Anaerobic respiration needs no oxygen at all, so it can supply energy immediately and keep the muscles contracting. The cost is that much less energy is released per gram of glucose and lactic acid builds up, causing fatigue — so it buys speed for a short time, not endurance. (Mark this one yourself.)",
      },
      {
        question: "Explain why a trained athlete recovers from a hard sprint faster than an untrained person.", higherOnly: true,
        answer: "Recovery means repaying the oxygen debt: getting enough oxygen to the liver to convert the accumulated lactic acid back into glucose. A trained athlete has a larger, stronger heart and greater lung capacity, so they deliver more oxygen per minute and clear the lactic acid sooner. They also respire aerobically for longer before switching to anaerobic respiration, so less lactic acid builds up in the first place. (Mark this one yourself.)",
      },
      {
        question: "Explain the difference between respiration and breathing, and why treating them as the same thing loses marks.",
        answer: "Breathing, or ventilation, is a physical movement of the ribs and diaphragm that draws air in and pushes it out of the lungs. Respiration is a chemical reaction inside every living cell that releases energy from glucose, and it happens continuously whether or not the organism has lungs. Writing that a plant 'breathes' or that respiration happens in the lungs contradicts the definition, so an examiner cannot award the mark even if the rest of the answer is right. (Mark this one yourself.)",
      },
      {
        question: "Explain why a plant needs to respire at all, given that photosynthesis already makes glucose.",
        answer: "Photosynthesis stores energy in glucose, but a plant cannot use glucose directly — the energy has to be released again, and respiration is the only process that does that. It needs the released energy to build starch, cellulose and proteins, to take up minerals by active transport and to keep its cells working, day and night. So a plant does both: photosynthesis only in the light, respiration all the time. (Mark this one yourself.)",
      },
      {
        question: "Which gas is a reactant in aerobic respiration?",
        choices: [
          "Carbon dioxide",
          "Oxygen",
          "Nitrogen",
          "Methane",
        ],
        accept: [
          "Oxygen",
        ],
        answer: "Oxygen — glucose + oxygen → carbon dioxide + water; carbon dioxide is a product, not a reactant.",
      },
      {
        question: "Which cells carry out respiration?",
        choices: [
          "Only muscle cells",
          "Only animal cells",
          "All living cells",
          "Only leaf cells",
        ],
        accept: [
          "All living cells",
        ],
        answer: "All living cells — respiration happens continuously in every living cell of plants, animals and microorganisms.",
      },
      {
        question: "Fermentation by yeast is used to make bread rise and to:",
        choices: [
          "Make butter",
          "Brew beer",
          "Refine sugar",
          "Make paper",
        ],
        accept: [
          "Brew beer",
        ],
        answer: "Brew beer — yeast respiring without oxygen makes ethanol (the alcohol) and carbon dioxide.",
      },
      {
        question: "In anaerobic respiration, glucose is broken down:",
        choices: [
          "Completely",
          "Only partly",
          "Into oxygen",
          "Into starch",
        ],
        accept: [
          "Only partly",
        ],
        answer: "Only partly — so much less energy is released per glucose than in aerobic respiration.",
      },
      {
        question: "Why does heart rate rise during exercise?",
        choices: [
          "To cool the body",
          "More oxygen to muscles",
          "To make lactic acid",
          "To store glycogen",
        ],
        accept: [
          "More oxygen to muscles",
        ],
        answer: "More oxygen to muscles — and more glucose, with faster removal of CO₂, so aerobic respiration can keep up.",
      },
      {
        question: "Mammals use energy from respiration to keep what steady?",
        choices: [
          "Blood group",
          "Body temperature",
          "Heart size",
          "Eye colour",
        ],
        accept: [
          "Body temperature",
        ],
        answer: "Body temperature — mammals and birds release energy from respiration to stay warm in a cold environment.",
      },
      {
        question: "Energy from respiration is used to build proteins from:",
        choices: [
          "Amino acids",
          "Fatty acids",
          "Starch",
          "Cellulose",
        ],
        accept: [
          "Amino acids",
        ],
        answer: "Amino acids — joining small molecules into larger ones needs energy released by respiration.",
      },
      {
        question: "What carries lactic acid from the muscles to the liver?", higherOnly: true,
        choices: [
          "Nerves",
          "Blood",
          "Lungs",
          "Kidneys",
        ],
        accept: [
          "Blood",
        ],
        answer: "Blood — it takes lactic acid to the liver, where it is converted back into glucose.",
      },
      {
        question: "During a 100 m sprint, muscles get extra energy from:",
        choices: [
          "Photosynthesis",
          "Fermentation",
          "Anaerobic respiration",
          "Digestion",
        ],
        accept: [
          "Anaerobic respiration",
        ],
        answer: "Anaerobic respiration — oxygen cannot reach the muscles fast enough, so glucose is turned into lactic acid.",
      },
      {
        question: "What does 'aerobic' mean in aerobic respiration?",
        choices: [
          "Without oxygen",
          "Using light",
          "Using oxygen",
          "Making oxygen",
        ],
        accept: [
          "Using oxygen",
        ],
        answer: "Using oxygen — aerobic respiration needs oxygen; anaerobic respiration happens without it.",
      },
      {
        question: "Plants use energy from respiration to build sugars into:",
        choices: [
          "Oxygen",
          "Starch",
          "Carbon dioxide",
          "Water",
        ],
        accept: [
          "Starch",
        ],
        answer: "Starch — and cellulose; building large molecules from glucose uses energy released by respiration.",
      },
      {
        question: "When do plants respire?",
        choices: [
          "Only at night",
          "Only in sunlight",
          "Never",
          "All the time",
        ],
        accept: [
          "All the time",
        ],
        answer: "All the time — plants respire day and night; in daylight photosynthesis is simply happening as well.",
      },
      {
        question: "A very active muscle cell contains lots of which part?",
        choices: [
          "Chloroplasts",
          "Mitochondria",
          "Cell walls",
          "Vacuoles",
        ],
        accept: [
          "Mitochondria",
        ],
        answer: "Mitochondria — aerobic respiration happens there, so more mitochondria release more energy for contraction.",
      },
      {
        question: "Faster breathing during exercise helps to remove more:",
        choices: [
          "Carbon dioxide",
          "Oxygen",
          "Glucose",
          "Ethanol",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "Carbon dioxide — a waste product of respiration; deeper, faster breathing also takes in more oxygen.",
      },
      {
        question: "Complete: C₆H₁₂O₆ + 6O₂ → 6CO₂ + what?",
        choices: [
          "6O₂",
          "6H₂O",
          "C₂H₅OH",
          "H₂",
        ],
        accept: [
          "6H₂O",
        ],
        answer: "6H₂O — aerobic respiration: glucose + oxygen → carbon dioxide + water, with six of each.",
      },
      {
        question: "What does anaerobic respiration in plant cells produce?",
        choices: [
          "Lactic acid",
          "Ethanol and CO₂",
          "Glucose and oxygen",
          "Water only",
        ],
        accept: [
          "Ethanol and CO₂",
        ],
        answer: "Plant cells, like yeast, make ethanol and carbon dioxide when respiring anaerobically. Lactic acid is the product in animal muscle cells.",
      },
      {
        question: "Why does anaerobic respiration release less energy than aerobic?",
        choices: [
          "Too much oxygen",
          "It makes water",
          "It uses no glucose",
          "Incomplete oxidation",
        ],
        accept: [
          "Incomplete oxidation",
        ],
        answer: "Without oxygen, glucose is only partly broken down, so much of its energy stays locked in lactic acid (or ethanol in yeast and plants). Aerobic respiration oxidises it fully.",
      },
      {
        question: "During long exercise, what do muscles convert glycogen into?",
        choices: [
          "Glucose",
          "Lactic acid",
          "Protein",
          "Starch",
        ],
        accept: [
          "Glucose",
        ],
        answer: "Glycogen is a store of glucose; muscles turn it back into glucose to respire. Starch is the plant storage carbohydrate.",
      },
      {
        question: "Excess proteins are broken down in the body to form what for excretion?",
        choices: [
          "Lactic acid",
          "Glycogen",
          "Urea",
          "Ethanol",
        ],
        accept: [
          "Urea",
        ],
        answer: "Breaking down excess protein to form urea is part of metabolism. Urea is then removed by the kidneys in urine.",
      },
      {
        question: "Which molecules join together to make a lipid?",
        choices: [
          "Amino acids",
          "Glucose units",
          "Nitrate ions",
          "Glycerol, fatty acids",
        ],
        accept: [
          "Glycerol, fatty acids",
        ],
        answer: "A lipid forms from one glycerol molecule and three fatty acids. Glucose units build starch, glycogen and cellulose; amino acids build proteins.",
      },
      {
        question: "Which result shows yeast is giving off carbon dioxide?",
        choices: [
          "Splint relights",
          "Limewater goes cloudy",
          "Iodine goes blue-black",
          "Biuret goes purple",
        ],
        accept: [
          "Limewater goes cloudy",
        ],
        answer: "Carbon dioxide turns limewater milky. A glowing splint relighting is the test for oxygen, which fermenting yeast does not release.",
      },
      {
        question: "What is the main purpose of respiration?",
        choices: [
          "To take in oxygen",
          "To make glucose",
          "To transfer energy",
          "To remove water",
        ],
        accept: [
          "To transfer energy",
        ],
        answer: "Respiration releases energy from glucose for living processes. Taking in oxygen is breathing, a separate process; plants make glucose by photosynthesis.",
      },
      {
        question: "In the yeast practical, why is a layer of oil put on the sugar solution?",
        choices: [
          "To keep it warm",
          "To keep oxygen out",
          "To feed the yeast",
          "To add glucose",
        ],
        accept: [
          "To keep oxygen out",
        ],
        answer: "The oil stops oxygen dissolving in, so the yeast must respire anaerobically (fermentation). Food for the yeast comes from the sugar.",
      },
      {
        question: "Germinating peas in a vacuum flask get warmer. Which process causes this?",
        choices: [
          "Photosynthesis",
          "Transpiration",
          "Respiration",
          "Osmosis",
        ],
        accept: [
          "Respiration",
        ],
        answer: "Respiration is exothermic, so some of the energy released warms the surroundings. Photosynthesis takes in energy and needs light.",
      },
      {
        question: "Which of these uses energy released by respiration?",
        choices: [
          "Diffusion",
          "Osmosis",
          "Muscle contraction",
          "Transpiration",
        ],
        accept: [
          "Muscle contraction",
        ],
        answer: "Muscles need energy from respiration to contract. Diffusion, osmosis and transpiration are passive: they run down a gradient with no energy from respiration.",
      },
      {
        question: "In the liver, what is lactic acid converted back into?",
        choices: [
          "Ethanol",
          "Glucose",
          "Urea",
          "Amino acids",
        ],
        accept: [
          "Glucose",
        ],
        answer: "Blood carries lactic acid to the liver, which turns it back into glucose. The oxygen debt is the extra oxygen needed for this. Ethanol is made by yeast, not muscles.",
        higherOnly: true,
      },
    ],
    misconceptions: [
      {
        wrong: "Respiration is breathing.",
        right:
          "Breathing is moving air in and out of the lungs. Respiration is a chemical reaction in every cell that releases energy from glucose.",
      },
      {
        wrong: "Respiration makes energy.",
        right:
          "Energy cannot be made. Respiration RELEASES energy already stored chemically in glucose. Examiners mark 'makes energy' wrong.",
      },
      {
        wrong: "Only animals respire; plants photosynthesise instead.",
        right:
          "Plants respire constantly, day and night. Photosynthesis is an additional process, not a replacement for respiration.",
      },
      {
        wrong: "Anaerobic respiration produces lactic acid in all organisms.",
        right:
          "In muscle, yes. In yeast and plants it produces ethanol and carbon dioxide — fermentation. Which organism matters.",
      },
      {
        wrong: "Lactic acid causes muscle soreness days later.",
        right:
          "Lactic acid is cleared within about an hour. Soreness a day or two afterwards comes from microscopic muscle damage, not from lactic acid.",
      },
    ],
  },

  "biology/the-nervous-system": {
    summary:
      "The nervous system is how you detect a change and react to it in a fraction of a second. This topic covers the route a signal takes from receptor to effector, the reflex arc that bypasses conscious thought, and how the synapse works. Getting the ORDER of the pathway right is most of the marks in this topic.",
    keyFacts: [
      {
        heading: "The pathway",
        points: [
          "stimulus → receptor → sensory neurone → CNS → motor neurone → effector → response.",
          "A STIMULUS is a change in the environment; a RECEPTOR detects it.",
          "The CENTRAL NERVOUS SYSTEM (CNS) is the brain and spinal cord, where information is processed.",
          "An EFFECTOR is a muscle that contracts or a gland that releases a chemical, such as a hormone or enzymes.",
          "Receptors are often in sense organs: light in the eyes, sound in the ears, chemicals in the nose and tongue.",
        ],
      },
      {
        heading: "The reflex arc",
        diagrams: [
          "reflex-arc",
        ],
        points: [
          "A reflex is automatic and rapid, and does NOT involve the conscious part of the brain.",
          "This is what makes it fast, and why reflexes protect the body from harm.",
          "The arc adds a RELAY NEURONE inside the CNS, between the sensory and motor neurones.",
          "Full route: stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response.",
          "Examples: pulling your hand from something hot, blinking, the pupil narrowing in bright light.",
        ],
      },
      {
        heading: "Neurones and synapses",
        diagrams: [
          "synapse",
        ],
        points: [
          "A neurone carries an electrical impulse along its AXON.",
          "A SYNAPSE is the tiny gap between two neurones.",
          "The electrical impulse cannot cross the gap, so a CHEMICAL called a neurotransmitter is released instead.",
          "The chemical diffuses across the gap and triggers a new electrical impulse in the next neurone.",
          "Because diffusion takes time, synapses SLOW the signal slightly — which is why more synapses means a slower response.",
        ],
      },
      {
        heading: "Reaction time practicals",
        points: [
          "The ruler drop test: catch a falling ruler and convert the distance into a time.",
          "Control variables: the same hand, the same starting position, no warning, the same person dropping it.",
          "Repeat and take a mean, discarding anomalies and saying that you did.",
          "Caffeine is the usual independent variable, and it typically shortens reaction time.",
          "Reaction time also varies with age, tiredness and practice, which must be controlled or acknowledged.",
        ],
      },
    ],
    flashcards: [
      { term: "Stimulus", definition: "A change in the environment that an organism detects and responds to." },
      { term: "Receptor", definition: "A cell that detects a stimulus, often found in a sense organ." },
      { term: "Central nervous system", definition: "The brain and spinal cord, where information is processed and decisions made." },
      { term: "Sensory neurone", definition: "A neurone carrying impulses from a receptor to the central nervous system." },
      { term: "Relay neurone", definition: "A neurone inside the CNS that connects a sensory neurone to a motor neurone." },
      { term: "Motor neurone", definition: "A neurone carrying impulses from the CNS to an effector." },
      { term: "Effector", definition: "A muscle that contracts or a gland that secretes, producing the response." },
      { term: "Reflex", definition: "An automatic, rapid response that does not involve the conscious part of the brain." },
      { term: "Reflex arc", definition: "The pathway of a reflex: receptor, sensory neurone, relay neurone, motor neurone, effector." },
      { term: "Synapse", definition: "The gap between two neurones, crossed by a chemical rather than an electrical impulse." },
      { term: "Neurotransmitter", definition: "The chemical released at a synapse that diffuses across and triggers a new impulse." },
      { term: "Axon", definition: "The long fibre of a neurone along which the electrical impulse travels." },
      { term: "Reaction time", definition: "The time between a stimulus and the response to it." },
      { term: "Homeostasis", definition: "Maintaining a constant internal environment despite changes outside." },
    ],
    examTips: [
      {
        tip: "Learn the pathway in ORDER and write it in order",
        detail:
          "Stimulus, receptor, sensory, CNS, motor, effector, response. Most marks in this topic are for the sequence, so write it as a chain with arrows.",
      },
      {
        tip: "The reflex arc adds a RELAY neurone",
        detail:
          "That is the only difference from the ordinary pathway, and it is the mark. It sits inside the CNS between sensory and motor.",
      },
      {
        tip: "A synapse is crossed by a CHEMICAL",
        detail:
          "The impulse is electrical along the neurone and chemical across the gap. Saying electricity jumps the gap loses the mark.",
      },
      {
        tip: "Say WHY a reflex is fast",
        detail:
          "Because it bypasses the conscious brain, so the signal travels a shorter route with fewer synapses. The reason carries the mark.",
      },
      {
        tip: "An effector is a muscle OR a gland",
        detail:
          "Students almost always say muscle and forget glands. Both count, and questions sometimes require the gland.",
      },
      {
        tip: "Name specific control variables in the ruler test",
        detail:
          "Same hand, same starting height, no warning, same dropper. 'Keep everything else the same' scores nothing.",
      },
    ],
    practice: [
      {
        question: "What does CNS stand for?",
        accept: ["central nervous system", "the central nervous system"],
        answer:
          "Central nervous system — the brain and spinal cord. It processes information and decides on the response.",
      },
      {
        question: "Which two organs make up the central nervous system?",
        accept: ["brain and spinal cord", "spinal cord and brain", "brain and spine"],
        answer:
          "The brain and the spinal cord. Everything else — the sensory and motor neurones — is the peripheral nervous system.",
      },
      {
        question: "What is a change in the environment that an organism detects called?",
        accept: ["stimulus", "a stimulus"],
        answer:
          "A stimulus. The pathway always begins here: stimulus → receptor → sensory neurone → CNS → motor neurone → effector → response.",
      },
      {
        question: "What is the general name for a muscle or gland that produces a response?",
        accept: ["effector", "an effector", "effectors"],
        answer:
          "An effector. Remember it is a muscle OR a gland — students almost always forget glands, and some questions require them.",
      },
      {
        question: "Which neurone carries impulses from a receptor to the CNS?",
        accept: ["sensory", "sensory neurone", "sensory neuron"],
        answer:
          "The sensory neurone. The motor neurone carries impulses the other way, from the CNS out to an effector.",
      },
      {
        question: "Which extra neurone is found in a reflex arc, inside the CNS?",
        accept: ["relay", "relay neurone", "relay neuron", "connector neurone"],
        answer:
          "The relay neurone. It links the sensory neurone directly to the motor neurone, bypassing the conscious brain — which is what makes the reflex fast.",
      },
      {
        question: "What is the gap between two neurones called?",
        accept: ["synapse", "a synapse", "synapses"],
        answer:
          "A synapse. The electrical impulse cannot cross it, so a chemical neurotransmitter diffuses across and starts a new impulse.",
      },
      {
        question: "What crosses the gap at a synapse: an electrical impulse or a chemical?",
        accept: ["chemical", "a chemical", "neurotransmitter", "chemicals"],
        answer:
          "A chemical — a neurotransmitter. It diffuses across the gap and triggers a new electrical impulse in the next neurone.",
      },
      {
        question: "Does a reflex involve the conscious part of the brain? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No, and that is exactly why it is so fast. Bypassing conscious thought shortens the route, which matters when the stimulus is something harmful.",
      },
      {
        question: "Name one example of a reflex action.",
        accept: ["blinking", "pulling hand away", "pupil", "knee jerk", "sneezing", "coughing", "pulling away from heat", "dropping something hot"],
        answer:
          "Blinking, pulling your hand from something hot, the pupil narrowing in bright light, or the knee-jerk. All protect the body without conscious thought.",
      },
      {
        question: "What is the long fibre of a neurone along which impulses travel called?",
        accept: ["axon", "the axon"],
        answer:
          "The axon. It is often insulated with a fatty sheath, which speeds the impulse along it.",
      },
      {
        question: "Which sense organ contains receptors that detect light?",
        accept: ["eye", "the eye", "eyes", "retina"],
        answer:
          "The eye — specifically light receptors in the retina. Ears detect sound, and the nose and tongue detect chemicals.",
      },
      {
        question: "In the ruler drop test, what is usually the independent variable?",
        accept: ["caffeine", "caffeine intake", "drinking caffeine", "coffee", "whether caffeine was drunk"],
        answer:
          "Whether the person has consumed caffeine. The dependent variable is the distance the ruler falls, which is converted into reaction time.",
      },
      {
        question: "True or false: more synapses in a pathway make the response faster.",
        accept: ["false", "f"],
        answer:
          "False. Diffusion across each synapse takes time, so more synapses mean a SLOWER response. That is precisely why reflex arcs use as few as possible.",
      },
      {
        question: "Explain why a reflex action is faster than a conscious response. Write two or three sentences.",
        answer:
          "In a reflex the impulse passes straight from the sensory neurone to a relay neurone in the spinal cord and then to the motor neurone, without travelling to the conscious part of the brain. That makes the route much shorter and involves fewer synapses, and since diffusion across each synapse takes time, fewer synapses means less delay. The result is a response fast enough to protect the body from damage before you have even noticed. Mark this one yourself: the marks are for bypassing the conscious brain AND for fewer synapses.",
      },
      {
        question: "Describe how an impulse passes from one neurone to the next.",
        answer:
          "The electrical impulse travels along the axon of the first neurone until it reaches the synapse, the gap between the two cells. It cannot cross the gap as electricity, so it causes the release of a chemical neurotransmitter into the gap. That chemical diffuses across and binds to the membrane of the next neurone, which triggers a new electrical impulse to travel along it. Mark this one yourself: electrical along, chemical across, then electrical again — all three stages are needed.",
      },
      {
        question: "What is the correct order of a reflex arc?",
        choices: [
          "Stimulus, receptor, sensory neurone, relay neurone, motor neurone, effector",
          "Stimulus, motor neurone, relay neurone, sensory neurone, receptor, effector",
          "Receptor, stimulus, effector, motor neurone, relay neurone, sensory neurone",
          "Stimulus, receptor, motor neurone, sensory neurone, effector, relay neurone",
        ],
        accept: [
          "Stimulus, receptor, sensory neurone, relay neurone, motor neurone, effector",
        ],
        answer: "Sensory in, relay across, motor out. Reflexes bypass the conscious brain, which is what makes them fast and automatic.",
      },
      {
        question: "Which structure allows an impulse to pass from one neurone to the next?",
        choices: [
          "A synapse",
          "A dendrite",
          "An axon",
          "A receptor",
        ],
        accept: [
          "A synapse",
        ],
        answer: "At a synapse the electrical impulse triggers chemical neurotransmitters to diffuse across, which then start a new impulse. That diffusion slows transmission slightly.",
      },
      {
        question: "Which of these makes up the central nervous system?",
        choices: [
          "The brain and spinal cord",
          "The brain and all nerves",
          "The spinal cord and muscles",
          "All nerves outside the brain",
        ],
        accept: [
          "The brain and spinal cord",
        ],
        answer: "The CNS is brain and spinal cord only. Everything else is the peripheral nervous system.",
      },
      {
        question: "Why are reflex actions important?",
        choices: [
          "They protect the body by producing a fast, automatic response",
          "They allow careful decisions to be made",
          "They store memories",
          "They control long-term growth",
        ],
        accept: [
          "They protect the body by producing a fast, automatic response",
        ],
        answer: "Bypassing conscious thought saves time, which matters when the stimulus is something like a hot surface.",
      },
      {
        question: "Which part of the brain controls balance and coordination?",
        choices: [
          "The cerebellum",
          "The cerebral cortex",
          "The medulla",
          "The hypothalamus",
        ],
        accept: [
          "The cerebellum",
        ],
        answer: "Cerebellum for balance and coordination, cerebral cortex for consciousness and memory, medulla for unconscious activities such as heart rate.",
      },
      {
        question: "In the ruler drop test, name the receptor organ that detects the ruler beginning to fall.",
        accept: [
          "the eye",
          "eye",
          "eyes",
          "the eyes",
        ],
        answer: "The stimulus is a change in what you can see, so the receptors are the light receptors in the eye. From there the pathway runs eye → sensory neurone → CNS → motor neurone → hand muscles.",
      },
      {
        question: "A person touches a hot pan and snatches their hand away before they feel any pain. Name the type of response.",
        accept: [
          "reflex",
          "a reflex",
          "reflex action",
          "a reflex action",
          "reflex arc",
        ],
        answer: "The hand moves before the brain has processed the sensation, which is the giveaway: the pathway went through the spinal cord only. That is a reflex action, and it is fast precisely because the conscious brain is bypassed.",
      },
      {
        question: "In the pathway for pulling your hand away from something hot, name the effector.",
        accept: [
          "muscle",
          "a muscle",
          "muscles",
          "arm muscle",
          "the biceps",
          "biceps",
          "arm muscles",
        ],
        answer: "The effector is whatever carries out the response — here the muscle in the arm that contracts to pull the hand back. Effectors are always muscles or glands.",
      },
      {
        question: "A drug blocks the receptor molecules that neurotransmitters bind to on the far side of a synapse. What is the effect?",
        choices: [
          "The impulse cannot pass to the next neurone",
          "The impulse travels faster along the axon",
          "The relay neurone is bypassed",
          "The receptor detects a stronger stimulus",
          "The effector contracts more strongly",
        ],
        accept: [
          "the impulse cannot pass to the next neurone",
        ],
        answer: "The chemical still crosses the gap by diffusion, but with nothing to bind to it cannot trigger a new electrical impulse in the next neurone. The signal stops at that synapse.",
      },
      {
        question: "Calculate the speed of a nerve impulse in metres per second if it travels 1.2 m in 0.02 s.",
        accept: [
          "60",
        ],
        answer: "Speed = distance ÷ time = 1.2 ÷ 0.02 = 60 m/s.",
      },
      {
        question: "In a spinal reflex, name the part of the central nervous system where the relay neurone is found.",
        accept: [
          "spinal cord",
          "the spinal cord",
        ],
        answer: "The relay neurone sits in the spinal cord, connecting the sensory neurone straight to the motor neurone. Because the impulse never has to reach the brain, the response is much quicker.",
      },
      {
        question: "A ruler falls 12.2 cm before being caught. Using t = √(2s ÷ g) with g = 9.8 m/s², calculate the reaction time in seconds to two decimal places.",
        accept: [
          "0.16",
        ],
        answer: "Convert first: 12.2 cm = 0.122 m. 2s ÷ g = 0.244 ÷ 9.8 = 0.0249. √0.0249 = 0.158, so 0.16 s to two decimal places.",
      },
      {
        question: "A caffeine group has a mean reaction time of 0.19 s and the control group 0.25 s. Calculate the percentage decrease in reaction time.",
        accept: [
          "24",
          "24%",
        ],
        answer: "Decrease = 0.25 − 0.19 = 0.06 s. 0.06 ÷ 0.25 × 100 = 24%. The control group is the baseline, so it goes on the bottom of the fraction.",
      },
      {
        question: "Each synapse adds a 0.5 ms delay. A conscious response crosses 12 synapses and the impulses themselves take 14 ms to travel. Calculate the total time for the response, in milliseconds.",
        accept: [
          "20",
        ],
        answer: "Synapse delay = 12 × 0.5 = 6 ms. Total = 14 + 6 = 20 ms. A reflex crossing only two or three synapses saves most of that delay, which is why it is faster.",
      },
      {
        question: "A patient's spinal cord is cut high in the neck. A pin pricks their foot: they feel nothing at all, but the leg still jerks away. Name the intact pathway that produces the jerk.",
        accept: [
          "the reflex arc",
          "reflex arc",
          "the spinal reflex arc",
          "spinal reflex arc",
          "a reflex arc",
        ],
        answer: "Feeling the pin needs impulses to reach the brain, and the cut in the neck stops that, so there is no sensation. The reflex arc runs receptor → sensory neurone → relay neurone in the lower spinal cord → motor neurone → muscle, none of which crosses the cut, so the withdrawal still happens.",
      },
      {
        question: "Five reaction times are recorded: 0.22, 0.24, 0.23, 0.55 and 0.19 s. Exclude the anomalous result and calculate the mean of the rest, in seconds.",
        accept: [
          "0.22",
        ],
        answer: "0.55 s is far outside the others and is the anomaly — the student was probably distracted. Mean of the remaining four = (0.22 + 0.24 + 0.23 + 0.19) ÷ 4 = 0.88 ÷ 4 = 0.22 s. Always state which value you excluded.",
      },
      {
        question: "Explain why a synapse slows a signal down, and why the nervous system has synapses at all.",
        answer: "The electrical impulse cannot jump the gap, so the neurone releases a chemical neurotransmitter that has to diffuse across before triggering a new impulse, and diffusion takes time. The pay-off is control: because each junction is chemical, one neurone can connect to many others, signals can be routed or blocked, and pathways can be strengthened by learning. A single continuous wire would be faster but could not do any of that. (Mark this one yourself.)",
      },
      {
        question: "A student investigates whether caffeine shortens reaction time. Explain two control variables they must keep the same and why each matters.",
        answer: "The same hand and the same starting position for the ruler must be used, because a different hand or a bigger initial gap changes the distance fallen for reasons that have nothing to do with caffeine. The person dropping the ruler must give no warning and use the same pattern, or the subject can anticipate the drop and appear to react faster than they really do. Tiredness and practice also change reaction time, so testing at the same time of day and allowing practice attempts first stops them masking the effect being measured. (Mark this one yourself.)",
      },
      {
        question: "Explain how the ruler drop test turns a distance into a reaction time, and give one reason the result may be inaccurate.",
        answer: "The ruler is in free fall, so the distance it drops before being caught depends only on how long it has been falling, and the equation t = √(2s ÷ g) converts that distance into a time. It is inaccurate because the measurement is taken where the thumb lands, and a hand that closes slowly or grips low adds distance that is not reaction time. Repeating and taking a mean reduces random error but cannot remove a systematic one such as always gripping late. (Mark this one yourself.)",
      },
      {
        question: "Explain the difference between a receptor and an effector, using the pupil reflex as your example.",
        answer: "A receptor detects a stimulus, and in the pupil reflex those are the light receptors in the retina picking up a sudden increase in brightness. An effector carries out the response, and here they are the muscles of the iris: the circular muscles contract while the radial muscles relax, which makes the pupil smaller. Between the two sit the sensory neurone, the CNS and the motor neurone, so receptor and effector are the two ends of the pathway rather than two names for the same thing. (Mark this one yourself.)",
      },
      {
        question: "Which neurone carries impulses from the CNS to an effector?",
        choices: [
          "Sensory neurone",
          "Relay neurone",
          "Motor neurone",
          "Receptor",
        ],
        accept: [
          "Motor neurone",
        ],
        answer: "Motor neurone — it carries impulses out of the CNS to a muscle or gland; sensory neurones carry them in.",
      },
      {
        question: "When a gland acts as an effector, it:",
        choices: [
          "Contracts",
          "Secretes a hormone",
          "Detects light",
          "Sends an impulse",
        ],
        accept: [
          "Secretes a hormone",
        ],
        answer: "Secretes a hormone — glands secrete and muscles contract; both are effectors that bring about the response.",
      },
      {
        question: "Receptors in the tongue and nose detect:",
        choices: [
          "Light",
          "Sound",
          "Chemicals",
          "Pressure",
        ],
        accept: [
          "Chemicals",
        ],
        answer: "Chemicals — taste and smell are chemical stimuli; light is detected in the eyes and sound in the ears.",
      },
      {
        question: "In the pupil reflex, what is the stimulus?",
        choices: [
          "Bright light",
          "The iris muscle",
          "The retina",
          "The pupil narrowing",
        ],
        accept: [
          "Bright light",
        ],
        answer: "Bright light — receptors in the retina detect it; the iris muscles are the effector and the pupil narrowing is the response.",
      },
      {
        question: "What travels along the axon of a neurone?",
        choices: [
          "A hormone",
          "Blood",
          "An electrical impulse",
          "A neurotransmitter",
        ],
        accept: [
          "An electrical impulse",
        ],
        answer: "An electrical impulse — a chemical neurotransmitter is only used to cross the synapse at the end.",
      },
      {
        question: "How does a neurotransmitter cross a synapse?",
        choices: [
          "Diffusion",
          "Osmosis",
          "Active transport",
          "Along an axon",
        ],
        accept: [
          "Diffusion",
        ],
        answer: "Diffusion — the chemical diffuses across the gap and triggers a new impulse in the next neurone.",
      },
      {
        question: "Which of these is a reflex action?",
        choices: [
          "Writing a letter",
          "Blinking",
          "Catching a ball",
          "Choosing food",
        ],
        accept: [
          "Blinking",
        ],
        answer: "Blinking — it is automatic and rapid; the others involve the conscious part of the brain.",
      },
      {
        question: "In the pupil reflex, what is the effector?",
        choices: [
          "The retina",
          "The optic nerve",
          "The iris muscles",
          "The lens",
        ],
        accept: [
          "The iris muscles",
        ],
        answer: "The iris muscles — they contract to change pupil size; the retina contains the receptors.",
      },
      {
        question: "In the nerve pathway, what comes straight after the motor neurone?",
        choices: [
          "Response",
          "Effector",
          "CNS",
          "Receptor",
        ],
        accept: [
          "Effector",
        ],
        answer: "Effector — the order is motor neurone → effector → response.",
      },
      {
        question: "In the ruler drop test, a shorter catch distance means a:",
        choices: [
          "Slower reaction",
          "Faster reaction",
          "Heavier ruler",
          "Bigger hand",
        ],
        accept: [
          "Faster reaction",
        ],
        answer: "Faster reaction — the ruler fell less far before it was caught, so less time had passed.",
      },
      {
        question: "Caffeine usually makes reaction time:",
        choices: [
          "Longer",
          "Unchanged",
          "Shorter",
          "Zero",
        ],
        accept: [
          "Shorter",
        ],
        answer: "Shorter — caffeine is a stimulant, so the ruler is usually caught after falling a smaller distance.",
      },
      {
        question: "Which is a control variable in a caffeine ruler drop test?",
        choices: [
          "Caffeine dose",
          "Reaction time",
          "Same hand used",
          "Distance fallen",
        ],
        accept: [
          "Same hand used",
        ],
        answer: "Same hand used — it is kept the same; caffeine dose is the independent variable and distance is measured.",
      },
      {
        question: "What detects a stimulus?",
        choices: [
          "An effector",
          "A receptor",
          "A synapse",
          "A motor neurone",
        ],
        accept: [
          "A receptor",
        ],
        answer: "A receptor — a cell that detects a change, often in a sense organ; effectors produce the response.",
      },
      {
        question: "When you snatch your hand off a hot plate, where is the receptor?",
        choices: [
          "Arm muscle",
          "Spinal cord",
          "Brain",
          "Skin",
        ],
        accept: [
          "Skin",
        ],
        answer: "Skin — receptors in the skin of the hand detect the heat; the arm muscle is the effector.",
      },
      {
        question: "A reflex response is:",
        choices: [
          "Slow and learned",
          "Automatic and rapid",
          "Chosen consciously",
          "Controlled by hormones",
        ],
        accept: [
          "Automatic and rapid",
        ],
        answer: "Automatic and rapid — it does not involve the conscious part of the brain, which protects the body from harm.",
      },
      {
        question: "Which part of the brain is responsible for memory, language and consciousness?",
        choices: [
          "Cerebellum",
          "Cerebral cortex",
          "Medulla",
          "Spinal cord",
        ],
        accept: [
          "Cerebral cortex",
        ],
        answer: "The cerebral cortex handles conscious thought, memory and language. The cerebellum coordinates muscles and balance; the medulla runs unconscious activities.",
      },
      {
        question: "Which part of the brain controls unconscious activities such as heartbeat and breathing?",
        choices: [
          "Cerebral cortex",
          "Cerebellum",
          "Pituitary gland",
          "Medulla",
        ],
        accept: [
          "Medulla",
        ],
        answer: "The medulla controls automatic, unconscious actions like heart rate and breathing. The cerebellum coordinates movement; the pituitary is a gland, not a control region.",
      },
      {
        question: "In bright light, which muscles in the iris contract to make the pupil smaller?",
        choices: [
          "Radial muscles",
          "Circular muscles",
          "Ciliary muscles",
          "Suspensory ligaments",
        ],
        accept: [
          "Circular muscles",
        ],
        answer: "Circular iris muscles contract and radial ones relax, so the pupil narrows. Ciliary muscles and suspensory ligaments change the lens shape, not the pupil size.",
      },
      {
        question: "Which part of the eye changes shape to focus on near or distant objects?",
        choices: [
          "Lens",
          "Cornea",
          "Iris",
          "Retina",
        ],
        accept: [
          "Lens",
        ],
        answer: "Ciliary muscles and suspensory ligaments change the lens's shape (accommodation). The cornea also bends light but cannot change shape; the retina detects light.",
      },
      {
        question: "What is the medical name for long-sightedness?",
        choices: [
          "Myopia",
          "Astigmatism",
          "Hyperopia",
          "Cataracts",
        ],
        accept: [
          "Hyperopia",
        ],
        answer: "Hyperopia is long-sightedness: near objects look blurred and a convex lens corrects it. Myopia is short-sightedness, corrected with a concave lens.",
      },
      {
        question: "When a muscle acts as an effector, how does it respond to an impulse?",
        choices: [
          "It secretes a hormone",
          "It contracts",
          "It sends an impulse",
          "It detects a stimulus",
        ],
        accept: [
          "It contracts",
        ],
        answer: "Muscles respond by contracting; glands respond by secreting hormones. Detecting a stimulus is the receptor's job, not the effector's.",
      },
      {
        question: "Roughly how long is a typical human reaction time to something you see?",
        choices: [
          "0.02 s",
          "2 s",
          "20 s",
          "0.2 s",
        ],
        accept: [
          "0.2 s",
        ],
        answer: "Most people react to a visual stimulus in about 0.2 to 0.3 s. Reflexes are quicker still, because they skip the conscious brain.",
      },
      {
        question: "Which nerve carries impulses from the retina to the brain?",
        choices: [
          "Optic nerve",
          "Spinal cord",
          "Motor neurone",
          "Relay neurone",
        ],
        accept: [
          "Optic nerve",
        ],
        answer: "Rods and cones in the retina send impulses along the optic nerve to the brain. Motor neurones carry impulses away from the CNS to effectors.",
      },
      {
        question: "Which part of the eye contains the light-sensitive receptor cells?",
        choices: [
          "Cornea",
          "Iris",
          "Lens",
          "Retina",
        ],
        accept: [
          "Retina",
        ],
        answer: "The retina at the back of the eye holds the receptor cells. The cornea and lens focus light onto it, and the iris controls how much light gets in.",
      },
      {
        question: "Which part of the eye is the clear front layer that refracts light?",
        choices: [
          "Iris",
          "Cornea",
          "Sclera",
          "Retina",
        ],
        accept: [
          "Cornea",
        ],
        answer: "The cornea is the transparent front of the eye and bends light as it enters. The sclera is the tough white outer layer; the iris controls pupil size.",
      },
    ],
    misconceptions: [
      {
        wrong: "The electrical impulse jumps across the synapse.",
        right:
          "It does not. A chemical neurotransmitter diffuses across the gap and starts a NEW electrical impulse in the next neurone.",
      },
      {
        wrong: "Reflexes are controlled by the brain deciding very quickly.",
        right:
          "Reflexes bypass the conscious brain entirely, which is exactly why they are fast enough to protect you.",
      },
      {
        wrong: "An effector is always a muscle.",
        right:
          "It can be a muscle OR a gland. Glands respond by secreting hormones, and some exam questions specifically require that.",
      },
      {
        wrong: "The CNS includes all the nerves in the body.",
        right:
          "The CNS is the brain and spinal cord only. The sensory and motor neurones leading to and from it are the peripheral nervous system.",
      },
    ],
  },

  "biology/hormones-and-homeostasis": {
    summary:
      "Homeostasis is how your body holds its internal conditions steady while the outside world does whatever it likes. This topic covers the hormones that do it, how they differ from nerves, and how blood glucose is controlled — plus the negative feedback loops that are Higher tier only, and are flagged as such.",
    keyFacts: [
      {
        heading: "Homeostasis and the two control systems",
        points: [
          "HOMEOSTASIS is maintaining a constant internal environment despite external change.",
          "Conditions controlled include blood glucose concentration, body temperature and water levels.",
          "All control systems have RECEPTORS, a COORDINATION CENTRE, and EFFECTORS.",
          "The NERVOUS system uses electrical impulses: fast, short-lived, and precisely targeted.",
          "The ENDOCRINE system uses hormones in the blood: slower, longer-lasting, and more general in their effect.",
        ],
      },
      {
        heading: "The endocrine glands",
        points: [
          "The PITUITARY is the 'master gland' — it releases hormones that control other glands.",
          "The PANCREAS releases insulin and glucagon, controlling blood glucose.",
          "The THYROID releases thyroxine. (Higher tier: it controls the metabolic rate.)",
          "The ADRENAL glands release adrenaline. (Higher tier: it prepares the body for 'fight or flight'.)",
          "The OVARIES release oestrogen; the TESTES release testosterone.",
        ],
      },
      {
        heading: "Controlling blood glucose",
        points: [
          "Blood glucose is monitored by the pancreas.",
          "If glucose is TOO HIGH, the pancreas releases INSULIN. Liver and muscle cells take glucose in and store it as GLYCOGEN.",
          "(Higher tier) If glucose is TOO LOW, the pancreas releases GLUCAGON, which makes the liver convert glycogen back into glucose.",
          "TYPE 1 diabetes: the pancreas produces little or no insulin. Treated with insulin injections.",
          "TYPE 2 diabetes: body cells stop responding properly to insulin. Obesity is a risk factor; treated with diet, exercise and sometimes medication.",
          "Watch the spelling: glycoGEN is the store, glucaGON is the hormone.",
        ],
      },
      {
        heading: "Higher tier: negative feedback",
        diagrams: [
          "negative-feedback",
        ],
        higherOnly: true,
        points: [
          "NEGATIVE FEEDBACK means a change triggers a response that reverses the change, returning the level to normal.",
          "THYROXINE from the thyroid controls the basal metabolic rate and is needed for growth.",
          "When thyroxine is low, the pituitary releases TSH, which stimulates the thyroid to make more.",
          "When thyroxine rises above normal, TSH release is inhibited, so less thyroxine is made — the loop closes itself.",
          "ADRENALINE is NOT controlled by negative feedback: it is released in response to fear or stress, raising heart rate and delivering more oxygen and glucose to muscles.",
        ],
      },
    ],
    flashcards: [
      { term: "Homeostasis", definition: "Maintaining a constant internal environment despite changes in external conditions." },
      { term: "Hormone", definition: "A chemical messenger released by a gland and carried in the blood to a target organ." },
      { term: "Endocrine system", definition: "The system of glands that release hormones into the blood." },
      { term: "Pituitary gland", definition: "The master gland, which releases hormones controlling other glands." },
      { term: "Pancreas", definition: "The gland that monitors blood glucose and releases insulin and glucagon." },
      { term: "Insulin", definition: "The hormone that lowers blood glucose by making cells take it in and store it as glycogen." },
      { term: "Glucagon", definition: "The hormone that raises blood glucose by making the liver convert glycogen back into glucose." },
      { term: "Glycogen", definition: "The storage carbohydrate in the liver and muscles, made from excess glucose." },
      { term: "Type 1 diabetes", definition: "A condition where the pancreas produces little or no insulin, treated with injections." },
      { term: "Type 2 diabetes", definition: "A condition where body cells stop responding properly to insulin; obesity is a risk factor." },
      { term: "Thyroxine", definition: "The hormone from the thyroid that controls the basal metabolic rate." },
      { term: "Adrenaline", definition: "The hormone from the adrenal glands released in fear or stress, preparing the body for action." },
      { term: "Negative feedback", definition: "A control mechanism where a change triggers a response that reverses it. Higher tier only." },
      { term: "Target organ", definition: "The organ a particular hormone acts on." },
      { term: "Effector", definition: "A muscle or gland that carries out the response in a control system." },
      { term: "Basal metabolic rate", definition: "The rate at which chemical reactions occur in the body at rest." },
    ],
    examTips: [
      {
        tip: "GlycoGEN is stored; glucaGON is the hormone",
        detail:
          "The two words differ by two letters and the marker will not give you the benefit of the doubt. Write them out carefully.",
      },
      {
        tip: "Insulin LOWERS blood glucose",
        detail:
          "High glucose → insulin → cells take glucose in → glucose falls. Getting the direction backwards is the commonest error in this topic.",
      },
      {
        tip: "Know the nerves versus hormones comparison",
        detail:
          "Nerves: electrical, fast, short-lived, precise. Hormones: chemical, slower, longer-lasting, general. It is a standard question.",
      },
      {
        tip: "Type 1 and Type 2 have different causes",
        detail:
          "Type 1 is the pancreas not making insulin; Type 2 is cells not responding to it. Only Type 1 always requires injections.",
      },
      {
        tip: "Higher tier: describe the WHOLE feedback loop",
        detail:
          "Level falls → hormone released → level rises → hormone release inhibited. Both halves are needed. Foundation students can skip this.",
      },
      {
        tip: "Higher tier: adrenaline is not negative feedback",
        detail:
          "It is released in response to a threat, not to correct a level. Questions offer it as a trap in feedback questions.",
      },
    ],
    practice: [
      {
        question: "What is the maintenance of a constant internal environment called?",
        accept: ["homeostasis"],
        answer:
          "Homeostasis. The three conditions you must know are blood glucose concentration, body temperature and water levels.",
      },
      {
        question: "What is the name for a chemical messenger carried in the blood?",
        accept: ["hormone", "a hormone", "hormones"],
        answer:
          "A hormone. It is released by a gland and travels in the blood to its target organ — slower than a nerve impulse but longer lasting.",
      },
      {
        question: "Which gland is known as the master gland?",
        accept: ["pituitary", "the pituitary", "pituitary gland"],
        answer:
          "The pituitary. It releases hormones that control other glands, which is exactly what makes it the master of the endocrine system.",
      },
      {
        question: "Which organ monitors and controls blood glucose concentration?",
        accept: ["pancreas", "the pancreas"],
        answer:
          "The pancreas. It releases insulin when glucose is too high and glucagon when it is too low.",
      },
      {
        question: "Which hormone LOWERS blood glucose concentration?",
        accept: ["insulin"],
        answer:
          "Insulin. It causes liver and muscle cells to take glucose in and store it as glycogen, which brings the blood concentration down.",
      },
      {
        question: "Which hormone RAISES blood glucose concentration?", higherOnly: true,
        accept: ["glucagon"],
        answer:
          "Glucagon. It makes the liver convert stored glycogen back into glucose. Note the spelling — glucaGON is the hormone, glycoGEN the store.",
      },
      {
        question: "What is excess glucose stored as in the liver and muscles?",
        accept: ["glycogen"],
        answer:
          "Glycogen. It is insoluble, so storing glucose in this form does not affect the water balance of the cells.",
      },
      {
        question: "In which type of diabetes does the pancreas produce little or no insulin?",
        accept: ["type 1", "type one", "1", "type 1 diabetes"],
        answer:
          "Type 1. It is treated with insulin injections, because the hormone the body needs simply is not being made.",
      },
      {
        question: "In which type of diabetes do body cells stop responding properly to insulin?",
        accept: ["type 2", "type two", "2", "type 2 diabetes"],
        answer:
          "Type 2. Obesity is a major risk factor, and it is usually treated first with a controlled diet and more exercise.",
      },
      {
        question: "Which hormone is released by the adrenal glands in response to fear or stress?", higherOnly: true,
        accept: ["adrenaline", "adrenalin", "epinephrine"],
        answer:
          "Adrenaline. It raises heart rate and delivers more oxygen and glucose to the muscles and brain — the 'fight or flight' response.",
      },
      {
        question: "Which hormone from the thyroid controls the basal metabolic rate?", higherOnly: true,
        accept: ["thyroxine", "thyroxin"],
        answer:
          "Thyroxine. Its level is held steady by negative feedback involving TSH from the pituitary, which is Higher tier content.",
      },
      {
        question: "Which is faster: a nervous response or a hormonal one?",
        accept: ["nervous", "nervous response", "nerves", "nerve", "the nervous response"],
        answer:
          "The nervous response. Electrical impulses are very fast but short-lived and precisely targeted; hormones are slower, longer-lasting and more general.",
      },
      {
        question: "Higher tier: what is the mechanism called where a change triggers a response that reverses it?",
        accept: ["negative feedback", "negative feedback loop"],
        answer:
          "Negative feedback. Thyroxine is the standard example: low thyroxine → pituitary releases TSH → thyroid makes more → TSH release is then inhibited.",
        higherOnly: true,
      },
      {
        question: "Higher tier: which hormone from the pituitary stimulates the thyroid to release thyroxine?",
        accept: ["tsh", "thyroid stimulating hormone", "thyroid-stimulating hormone"],
        answer:
          "TSH — thyroid stimulating hormone. When thyroxine rises above normal, TSH release is inhibited, which closes the feedback loop.",
        higherOnly: true,
      },
      {
        question: "Explain how the body responds when blood glucose concentration rises after a meal. Write three or four sentences.",
        answer:
          "The pancreas detects that blood glucose has risen above normal and releases the hormone insulin into the blood. Insulin travels to the liver and muscle cells and causes them to take glucose out of the blood. Those cells then convert the glucose into glycogen, which is insoluble and can be stored. As a result the blood glucose concentration falls back towards normal. Mark this one yourself: pancreas, insulin, cells take glucose in, stored as glycogen — all four steps are needed.",
      },
      {
        question: "Compare the nervous system and the endocrine system as ways of controlling the body.",
        answer:
          "The nervous system sends electrical impulses along neurones, so responses are very fast, act on a precise target, and last only a short time — useful for reacting to immediate danger. The endocrine system releases hormones into the blood, so they travel more slowly, reach many organs rather than one precise spot, and their effects last far longer — better suited to processes such as growth or the menstrual cycle. Both use the same basic structure of receptor, coordination centre and effector. Mark this one yourself: speed, duration and how targeted each is are the three comparisons worth making.",
      },
      {
        question: "Which hormone prepares the body for action by raising heart rate and breathing rate?", higherOnly: true,
        choices: [
          "Adrenaline",
          "Insulin",
          "Glucagon",
          "Thyroxine",
        ],
        accept: [
          "Adrenaline",
        ],
        answer: "Adrenaline, released by the adrenal glands in a frightening or stressful situation. Insulin and glucagon control blood glucose, and thyroxine sets the basal metabolic rate — a slow background setting rather than a response to a sudden threat.",
      },
      {
        question: "What is homeostasis?",
        choices: [
          "Maintaining a constant internal environment",
          "Growing at a constant rate",
          "Producing identical offspring",
          "Responding to light",
        ],
        accept: [
          "Maintaining a constant internal environment",
        ],
        answer: "Homeostasis keeps conditions such as temperature, blood glucose and water levels within narrow limits so enzymes and cells work properly.",
      },
      {
        question: "Which gland is often called the master gland?",
        choices: [
          "The pituitary",
          "The pancreas",
          "The thyroid",
          "The adrenal gland",
        ],
        accept: [
          "The pituitary",
        ],
        answer: "The pituitary secretes hormones that control other glands, which is why it is called the master gland.",
      },
      {
        question: "Compared with nervous responses, hormonal responses are:",
        choices: [
          "Slower but longer lasting",
          "Faster and longer lasting",
          "Slower and shorter lasting",
          "Faster but shorter lasting",
        ],
        accept: [
          "Slower but longer lasting",
        ],
        answer: "Hormones travel in the blood, so they act more slowly but their effects persist. Nerve impulses are fast and short-lived.",
      },
      {
        question: "In Type 1 diabetes, the problem is that:",
        choices: [
          "The pancreas does not produce enough insulin",
          "The body produces too much insulin",
          "The liver cannot store glycogen at all",
          "The kidneys remove too much water",
        ],
        accept: [
          "The pancreas does not produce enough insulin",
        ],
        answer: "Type 1 is usually treated with insulin injections. Type 2 is where cells stop responding properly to insulin, and is often managed by diet and exercise.",
      },
      {
        question: "A person's blood glucose falls to 3.2 mmol/dm³ four hours after eating. Name the organ that converts its stored glycogen back into glucose.", higherOnly: true,
        accept: [
          "liver",
          "the liver",
        ],
        answer: "Low blood glucose makes the pancreas release glucagon, and glucagon acts on the liver. The liver breaks its glycogen store down into glucose and releases it into the blood.",
      },
      {
        question: "Calculate the mass of glucose, in grams, in 5 dm³ of blood at a concentration of 1.0 g per dm³.",
        accept: [
          "5",
        ],
        answer: "Mass = concentration × volume = 1.0 × 5 = 5 g. That is roughly a teaspoon of sugar dissolved in the whole of an adult's blood, which is why the level has to be controlled so tightly.",
      },
      {
        question: "A person with Type 1 diabetes needs 1 unit of insulin for every 10 g of carbohydrate. Work out the dose in units for a meal containing 60 g of carbohydrate.",
        accept: [
          "6",
        ],
        answer: "60 ÷ 10 = 6 units. Matching the dose to the meal is what keeps blood glucose from spiking, because the pancreas cannot do it for them.",
      },
      {
        question: "Which statement correctly matches a gland to a hormone it releases?",
        choices: [
          "The thyroid releases thyroxine",
          "The pancreas releases adrenaline",
          "The ovaries release testosterone",
          "The adrenal glands release insulin",
          "The pituitary releases oestrogen",
        ],
        accept: [
          "the thyroid releases thyroxine",
        ],
        answer: "Thyroxine comes from the thyroid and sets the metabolic rate. Adrenaline is adrenal, insulin is pancreatic, testosterone comes from the testes and oestrogen from the ovaries.",
      },
      {
        question: "A person is badly frightened. Name the gland that releases the hormone preparing them for fight or flight.", higherOnly: true,
        accept: [
          "adrenal gland",
          "adrenal glands",
          "the adrenal glands",
          "the adrenal gland",
          "adrenals",
        ],
        answer: "The adrenal glands, sitting on top of the kidneys, release adrenaline. It raises heart rate and breathing rate so more oxygen and glucose reach the muscles.",
      },
      {
        question: "Thyroxine sets the basal metabolic rate. State what happens to a person's metabolic rate if their thyroid gland produces too little of it.", higherOnly: true,
        accept: [
          "it decreases",
          "decreases",
          "it falls",
          "falls",
          "goes down",
          "it slows down",
          "slows down",
          "it is lower",
          "lower",
        ],
        answer: "Less thyroxine means a lower basal metabolic rate, so chemical reactions across the body run more slowly. That is why an underactive thyroid causes tiredness, weight gain and feeling cold.",
      },
      {
        question: "Blood glucose is 4.5 mmol/dm³ before a meal and peaks at 7.2 mmol/dm³ thirty minutes later. Calculate the mean rate of increase, in mmol/dm³ per minute.",
        accept: [
          "0.09",
          "0.090",
        ],
        answer: "Rise = 7.2 − 4.5 = 2.7 mmol/dm³ over 30 minutes. 2.7 ÷ 30 = 0.09 mmol/dm³ per minute. The pancreas detects that rise and releases insulin to bring it back down.",
      },
      {
        question: "A Type 1 diabetic's blood glucose is 18 mmol/dm³ and the target is 6 mmol/dm³. One unit of insulin lowers it by 2.5 mmol/dm³. Calculate the number of units needed.",
        accept: [
          "4.8",
        ],
        answer: "The fall needed is 18 − 6 = 12 mmol/dm³. 12 ÷ 2.5 = 4.8 units. Too much insulin would take the level below normal, which is dangerous in its own right.",
      },
      {
        question: "Higher tier: a patient's blood thyroxine concentration falls below normal. State what happens to the amount of TSH released by the pituitary gland.",
        accept: [
          "it increases",
          "increases",
          "it rises",
          "rises",
          "goes up",
          "it goes up",
          "increased",
          "more is released",
        ],
        answer: "Negative feedback reverses the change. Low thyroxine removes the inhibition on the pituitary, so it releases more TSH, which stimulates the thyroid to make more thyroxine until the level is back to normal.",
        higherOnly: true,
      },
      {
        question: "Higher tier: a tumour makes a patient's thyroid release thyroxine continuously, whatever the pituitary does. Predict what happens to their blood TSH concentration.",
        accept: [
          "it falls",
          "falls",
          "it decreases",
          "decreases",
          "it drops",
          "drops",
          "goes down",
          "it goes down",
          "very low",
          "low",
        ],
        answer: "Thyroxine is high, so the negative feedback loop inhibits the pituitary and TSH release is switched down. The loop cannot fix the problem because the thyroid is no longer listening to TSH, so thyroxine stays high while TSH stays very low — which is exactly the pattern a blood test would show.",
        higherOnly: true,
      },
      {
        question: "Adrenaline raises heart rate from 70 to 140 beats per minute and stroke volume from 70 cm³ to 105 cm³. Calculate how many times greater the cardiac output becomes.", higherOnly: true,
        accept: [
          "3",
          "3 times",
        ],
        answer: "Cardiac output = heart rate × stroke volume. At rest: 70 × 70 = 4900 cm³ per minute. With adrenaline: 140 × 105 = 14 700 cm³ per minute. 14 700 ÷ 4900 = 3 times greater, which is how the muscles get the extra oxygen and glucose.",
      },
      {
        question: "Explain why insulin has to be injected rather than taken as a tablet.",
        answer: "Insulin is a protein, and anything protein that reaches the stomach and small intestine meets protease enzymes. Those enzymes would digest it into amino acids, so it would never arrive in the blood as working insulin. Injecting puts it straight into the tissue under the skin, from where it is absorbed into the blood with the digestive system bypassed altogether. (Mark this one yourself.)",
      },
      {
        question: "Explain why the endocrine system, rather than the nervous system, is used to control growth and development.",
        answer: "Nervous impulses are fast, precisely targeted and very short-lived, which suits pulling a hand from a flame but is useless for a change that must last for years. Hormones travel in the blood, so they reach every cell in the body at once and their effects persist long after release. Growth needs exactly that: a slow, widespread, sustained signal, which is why hormones such as growth hormone and the sex hormones do the job. (Mark this one yourself.)",
      },
      {
        question: "Higher tier: explain how negative feedback keeps the concentration of thyroxine in the blood roughly constant.",
        answer: "The pituitary releases TSH, which stimulates the thyroid to make thyroxine, and the thyroxine concentration in the blood is monitored in turn. When thyroxine rises above normal it inhibits the pituitary, so less TSH is released and the thyroid slows down; when it falls, the inhibition is lifted and more TSH is released. Each change therefore triggers the response that reverses it, so the level oscillates around a set point rather than drifting away from it. (Mark this one yourself.)",
        higherOnly: true,
      },
      {
        question: "Explain why Type 2 diabetes can often be controlled by diet and exercise, while Type 1 cannot.",
        answer: "In Type 2 diabetes the pancreas still makes insulin; the problem is that body cells have stopped responding to it properly, and losing weight and exercising make the cells sensitive to insulin again. In Type 1 the insulin-producing cells of the pancreas have been destroyed, so there is little or no insulin in the blood however carefully the person eats. No amount of diet can replace a hormone that is not being made, which is why Type 1 always needs injected insulin. (Mark this one yourself.)",
      },
      {
        question: "Which of these is controlled by homeostasis?",
        choices: [
          "Eye colour",
          "Height",
          "Body temperature",
          "Blood group",
        ],
        accept: [
          "Body temperature",
        ],
        answer: "Body temperature — homeostasis also controls blood glucose and water levels, keeping them steady.",
      },
      {
        question: "Hormones travel to their target organs in the:",
        choices: [
          "Blood",
          "Nerves",
          "Axons",
          "Saliva",
        ],
        accept: [
          "Blood",
        ],
        answer: "Blood — glands release hormones into the bloodstream, which is why hormonal responses are slower than nerves.",
      },
      {
        question: "Which gland releases testosterone?",
        choices: [
          "Ovaries",
          "Testes",
          "Pituitary",
          "Thyroid",
        ],
        accept: [
          "Testes",
        ],
        answer: "Testes — they release testosterone; the ovaries release oestrogen.",
      },
      {
        question: "Which hormone do the ovaries release?",
        choices: [
          "Testosterone",
          "Insulin",
          "Oestrogen",
          "Adrenaline",
        ],
        accept: [
          "Oestrogen",
        ],
        answer: "Oestrogen — the testes release testosterone, the pancreas insulin and the adrenal glands adrenaline.",
      },
      {
        question: "Insulin makes liver and muscle cells:",
        choices: [
          "Release glucose",
          "Take in glucose",
          "Make glucagon",
          "Break down glycogen",
        ],
        accept: [
          "Take in glucose",
        ],
        answer: "Take in glucose — and store it as glycogen, lowering the blood glucose concentration.",
      },
      {
        question: "Glucagon makes the liver convert glycogen into:", higherOnly: true,
        choices: [
          "Insulin",
          "Starch",
          "Glucose",
          "Fat",
        ],
        accept: [
          "Glucose",
        ],
        answer: "Glucose — released into the blood to raise blood glucose concentration when it is too low.",
      },
      {
        question: "How is Type 1 diabetes treated?",
        choices: [
          "Antibiotics",
          "Insulin injections",
          "Glucagon tablets",
          "Statins",
        ],
        accept: [
          "Insulin injections",
        ],
        answer: "Insulin injections — the pancreas makes little or no insulin, so it has to be replaced.",
      },
      {
        question: "What is a main treatment for Type 2 diabetes?",
        choices: [
          "A vaccine",
          "Antibiotics",
          "A stent",
          "Diet and exercise",
        ],
        accept: [
          "Diet and exercise",
        ],
        answer: "Diet and exercise — losing weight helps body cells respond to insulin again; medication is sometimes added.",
      },
      {
        question: "Every control system has receptors, a coordination centre and:",
        choices: [
          "Effectors",
          "Hormones",
          "Neurones",
          "Vaccines",
        ],
        accept: [
          "Effectors",
        ],
        answer: "Effectors — muscles or glands that bring about the response; receptors detect the change first.",
      },
      {
        question: "What does adrenaline do to heart rate?", higherOnly: true,
        choices: [
          "Decreases it",
          "Increases it",
          "Stops it",
          "No effect",
        ],
        accept: [
          "Increases it",
        ],
        answer: "Increases it — adrenaline prepares the body for fight or flight, sending more oxygen and glucose to muscles.",
      },
      {
        question: "Which pair of hormones controls blood glucose?", higherOnly: true,
        choices: [
          "Insulin and glycogen",
          "Insulin and glucagon",
          "Adrenaline and TSH",
          "Oestrogen and insulin",
        ],
        accept: [
          "Insulin and glucagon",
        ],
        answer: "Insulin and glucagon — both from the pancreas; glycogen is the stored carbohydrate, not a hormone.",
      },
      {
        question: "As well as setting metabolic rate, thyroxine is needed for:",
        choices: [
          "Blood clotting",
          "Growth",
          "Digestion",
          "Vision",
        ],
        accept: [
          "Growth",
        ],
        answer: "Growth — thyroxine controls the basal metabolic rate and is needed for normal growth and development.",
        higherOnly: true,
      },
      {
        question: "TSH from the pituitary stimulates which gland?",
        choices: [
          "Pancreas",
          "Adrenal glands",
          "Thyroid",
          "Ovaries",
        ],
        accept: [
          "Thyroid",
        ],
        answer: "Thyroid — TSH makes it release thyroxine; high thyroxine then inhibits TSH, a negative feedback loop.",
        higherOnly: true,
      },
      {
        question: "Where is glycogen stored?",
        choices: [
          "Pancreas",
          "Liver and muscles",
          "Blood plasma",
          "Kidneys",
        ],
        accept: [
          "Liver and muscles",
        ],
        answer: "Liver and muscles — excess glucose is stored there as glycogen; the pancreas only makes the hormones.",
      },
      {
        question: "Blood glucose rises after a meal. Which hormone does the pancreas release?",
        choices: [
          "Glucagon",
          "Adrenaline",
          "Insulin",
          "Glycogen",
        ],
        accept: [
          "Insulin",
        ],
        answer: "Insulin — it makes cells take in glucose and store it as glycogen, bringing the level back down.",
      },
      {
        question: "Which hormone causes an egg to mature in an ovary?",
        choices: [
          "LH",
          "FSH",
          "Progesterone",
          "Oestrogen",
        ],
        accept: [
          "FSH",
        ],
        answer: "FSH from the pituitary makes an egg mature and stimulates the ovaries to make oestrogen. LH triggers the egg's release; progesterone maintains the uterus lining.",
      },
      {
        question: "Which hormone stimulates the release of an egg from the ovary?",
        choices: [
          "FSH",
          "Oestrogen",
          "Progesterone",
          "LH",
        ],
        accept: [
          "LH",
        ],
        answer: "A surge of LH from the pituitary triggers ovulation, around day 14. FSH matures the egg beforehand but does not release it.",
      },
      {
        question: "In the menstrual cycle, which hormone maintains the lining of the uterus?",
        choices: [
          "Progesterone",
          "FSH",
          "LH",
          "TSH",
        ],
        accept: [
          "Progesterone",
        ],
        answer: "Progesterone keeps the uterus lining in place; when it falls, the lining breaks down in a period. FSH and LH act on the ovaries, and TSH acts on the thyroid.",
      },
      {
        question: "How does the combined contraceptive pill mainly prevent pregnancy?",
        choices: [
          "It kills sperm",
          "It blocks sperm",
          "It inhibits FSH",
          "It boosts LH",
        ],
        accept: [
          "It inhibits FSH",
        ],
        answer: "Its oestrogen and progesterone inhibit FSH, so no eggs mature. Killing sperm is what spermicide does; blocking sperm is what condoms and diaphragms do.",
      },
      {
        question: "Where in the body are the adrenal glands found?",
        choices: [
          "In the neck",
          "On the kidneys",
          "Below the brain",
          "Behind the stomach",
        ],
        accept: [
          "On the kidneys",
        ],
        answer: "The adrenal glands sit on top of the kidneys and release adrenaline. The thyroid is in the neck, the pituitary below the brain, and the pancreas behind the stomach.",
      },
      {
        question: "Which is a major risk factor for Type 2 diabetes?",
        choices: [
          "Being underweight",
          "Low blood pressure",
          "Obesity",
          "A high-fibre diet",
        ],
        accept: [
          "Obesity",
        ],
        answer: "Obesity is a major risk factor for Type 2 diabetes, where cells stop responding to insulin. Type 1 is different: the pancreas makes too little insulin.",
      },
      {
        question: "Which hormone acts on the kidneys to control the water content of the blood?", higherOnly: true,
        choices: [
          "ADH",
          "FSH",
          "TSH",
          "LH",
        ],
        accept: [
          "ADH",
        ],
        answer: "ADH from the pituitary makes kidney tubules reabsorb more water, so less, more concentrated urine is made. TSH acts on the thyroid; FSH and LH act on the ovaries.",
      },
      {
        question: "Which part of the brain monitors and controls body temperature?",
        choices: [
          "Cerebellum",
          "Medulla",
          "Pituitary gland",
          "Hypothalamus",
        ],
        accept: [
          "Hypothalamus",
        ],
        answer: "The thermoregulatory centre in the hypothalamus detects blood temperature and triggers sweating or shivering. The pituitary sits just below it but is a gland.",
      },
      {
        question: "Which gland releases FSH and LH in the menstrual cycle?",
        choices: [
          "Ovaries",
          "Pituitary gland",
          "Thyroid gland",
          "Adrenal glands",
        ],
        accept: [
          "Pituitary gland",
        ],
        answer: "The pituitary gland in the brain releases FSH and LH. The ovaries respond by maturing and releasing an egg, and they make oestrogen and progesterone.",
      },
      {
        question: "In a typical 28-day menstrual cycle, on about which day is an egg released?",
        choices: [
          "Day 1",
          "Day 7",
          "Day 14",
          "Day 28",
        ],
        accept: [
          "Day 14",
        ],
        answer: "Ovulation happens around day 14, triggered by a surge of LH. Day 1 is the start of menstruation, when the uterus lining breaks down.",
      },
    ],
    misconceptions: [
      {
        wrong: "Insulin raises blood glucose.",
        right:
          "Insulin LOWERS it, by making cells take glucose in and store it as glycogen. Glucagon is the one that raises it.",
      },
      {
        wrong: "Glycogen and glucagon are the same word.",
        right:
          "GlycoGEN is the stored carbohydrate; glucaGON is the hormone that releases it. Spelling matters here — markers do not guess.",
      },
      {
        wrong: "Type 1 and Type 2 diabetes are the same illness at different stages.",
        right:
          "Type 1 is a failure to PRODUCE insulin; Type 2 is a failure to RESPOND to it. They have different causes and different treatments.",
      },
      {
        wrong: "Adrenaline works by negative feedback.",
        right:
          "It is released in response to fear or stress, not to correct a level that has drifted. Thyroxine is the negative feedback example.",
      },
      {
        wrong: "Hormones act faster than nerves because blood moves quickly.",
        right:
          "Nerve impulses are far faster. Hormones are slower but their effects last much longer, which suits different jobs.",
      },
    ],
  },

  "biology/the-circulatory-system": {
    summary:
      "The circulatory system moves oxygen, glucose and everything else to where it is needed, in a body far too large for diffusion alone. This topic covers the heart, the three types of blood vessel, what blood is made of, and why humans have a double circulatory system — plus the rate of blood flow calculation.",
    keyFacts: [
      {
        heading: "The heart and double circulation",
        diagrams: [
          "double-circulation",
        ],
        points: [
          "Humans have a DOUBLE circulatory system: blood passes through the heart TWICE for each full circuit.",
          "One loop goes to the lungs to pick up oxygen; the other goes to the rest of the body to deliver it.",
          "This keeps the pressure high on the way to the body, so oxygen is delivered faster.",
          "The right side pumps deoxygenated blood to the lungs; the left side pumps oxygenated blood to the body.",
          "The LEFT VENTRICLE has the thickest muscle wall, because it must push blood all the way round the body.",
          "The natural resting rate is set by a group of cells in the right atrium called the PACEMAKER.",
        ],
      },
      {
        heading: "The blood vessels",
        diagrams: [
          "blood-vessels",
        ],
        points: [
          "ARTERIES carry blood AWAY from the heart. Thick muscular and elastic walls, small lumen, high pressure.",
          "VEINS carry blood back TO the heart. Thinner walls, large lumen, low pressure, and VALVES to stop backflow.",
          "CAPILLARIES are one cell thick, so substances can diffuse in and out over a very short distance.",
          "Capillaries form vast networks, giving an enormous total surface area for exchange.",
          "Memory aid: Arteries carry blood Away.",
        ],
      },
      {
        heading: "What blood is made of",
        points: [
          "PLASMA is the liquid that carries everything else: cells, carbon dioxide, glucose, urea and hormones.",
          "RED BLOOD CELLS carry oxygen. They contain haemoglobin, have no nucleus, and are biconcave discs.",
          "No nucleus means more room for haemoglobin; the biconcave shape gives a larger surface area.",
          "WHITE BLOOD CELLS defend against pathogens by phagocytosis and by producing antibodies and antitoxins.",
          "PLATELETS are cell fragments that help the blood to clot at a wound.",
        ],
      },
      {
        heading: "Heart problems and treatments",
        points: [
          "CORONARY HEART DISEASE: the coronary arteries narrow with fatty deposits, so the heart muscle gets less oxygen.",
          "STENTS hold a narrowed artery open. Quick to fit, but do not treat the underlying cause.",
          "STATINS reduce blood cholesterol, slowing the build-up. They must be taken long term and can have side effects.",
          "Faulty valves can be replaced with biological or mechanical replacements.",
          "An artificial pacemaker corrects an irregular heartbeat.",
        ],
      },
      {
        heading: "Rate of blood flow",
        points: [
          "rate of blood flow = volume of blood ÷ time.",
          "The units follow from what you divided: cm³ per minute, or dm³ per minute.",
          "Convert the time first if the question mixes seconds and minutes.",
          "Both tiers can be asked this calculation, so it is worth practising.",
          "Check the answer is sensible: a resting adult heart pumps roughly 5 dm³ every minute.",
        ],
      },
    ],
    flashcards: [
      { term: "Double circulatory system", definition: "A system where blood passes through the heart twice for each complete circuit of the body." },
      { term: "Artery", definition: "A vessel carrying blood away from the heart, with thick elastic walls and a small lumen." },
      { term: "Vein", definition: "A vessel carrying blood back to the heart, with thin walls, a large lumen and valves." },
      { term: "Capillary", definition: "A vessel one cell thick, where substances diffuse between blood and tissue." },
      { term: "Lumen", definition: "The hollow space inside a blood vessel through which blood flows." },
      { term: "Plasma", definition: "The liquid part of blood, which carries cells, glucose, carbon dioxide, urea and hormones." },
      { term: "Red blood cell", definition: "A biconcave cell with no nucleus, packed with haemoglobin to carry oxygen." },
      { term: "Haemoglobin", definition: "The protein in red blood cells that binds oxygen, forming oxyhaemoglobin." },
      { term: "White blood cell", definition: "A cell that defends the body against pathogens by phagocytosis and by making antibodies." },
      { term: "Platelet", definition: "A cell fragment that helps blood clot at a wound." },
      { term: "Left ventricle", definition: "The chamber with the thickest wall, which pumps oxygenated blood around the whole body." },
      { term: "Pacemaker", definition: "A group of cells in the right atrium that sets the natural resting heart rate." },
      { term: "Coronary heart disease", definition: "Narrowing of the coronary arteries by fatty deposits, reducing oxygen supply to the heart muscle." },
      { term: "Stent", definition: "A mesh tube inserted to hold a narrowed artery open." },
      { term: "Statin", definition: "A drug that lowers blood cholesterol, slowing the build-up of fatty deposits." },
      { term: "Valve", definition: "A flap that prevents blood flowing backwards, found in veins and in the heart." },
    ],
    examTips: [
      {
        tip: "Arteries carry blood Away — both start with A",
        detail:
          "The simplest memory aid in the subject, and it stops the commonest error. Note that arteries are defined by DIRECTION, not by whether the blood is oxygenated.",
      },
      {
        tip: "The pulmonary artery carries DEOXYGENATED blood",
        detail:
          "It is still an artery because it leaves the heart. This is the classic trap, and it catches students who define arteries by their oxygen content.",
      },
      {
        tip: "Explain the left ventricle's thick wall",
        detail:
          "It pumps blood all the way round the body, against much greater resistance, so it needs more muscle. The right side only reaches the lungs.",
      },
      {
        tip: "Link every red blood cell adaptation to oxygen",
        detail:
          "No nucleus means more room for haemoglobin; biconcave means a larger surface area for diffusion. The reason is the mark.",
      },
      {
        tip: "Give a drawback with every treatment",
        detail:
          "Stents do not treat the cause; statins must be taken for life and have side effects. Balanced answers reach the top band.",
      },
      {
        tip: "Show the working for blood flow",
        detail:
          "Volume ÷ time, with the units stated. Convert seconds to minutes first if needed.",
      },
    ],
    workedExamples: [
      {
        question:
          "A heart pumps 4,500 cm³ of blood in 60 seconds. Calculate the rate of blood flow in cm³ per minute.",
        steps: [
          "rate of blood flow = volume ÷ time.",
          "60 seconds is exactly 1 minute, so no conversion is needed.",
          "= 4,500 cm³ ÷ 1 minute.",
          "= 4,500 cm³ per minute — close to the roughly 5,000 cm³ a resting adult heart manages, so the answer is sensible.",
        ],
        answer: "4,500 cm³ per minute",
      },
      {
        question:
          "During exercise, 9,000 cm³ of blood passes through the heart in 90 seconds. Calculate the rate of blood flow in cm³ per minute.",
        steps: [
          "Convert the time to minutes first: 90 ÷ 60 = 1.5 minutes.",
          "rate = volume ÷ time = 9,000 ÷ 1.5.",
          "= 6,000 cm³ per minute.",
          "Higher than at rest, as expected during exercise — always sanity-check against the context.",
        ],
        answer: "6,000 cm³ per minute",
      },
    ],
    practice: [
      {
        question: "Do arteries carry blood towards or away from the heart?",
        accept: ["away", "away from the heart", "away from heart"],
        answer:
          "Away. Arteries carry blood Away — both start with A. Note this is about DIRECTION, not about whether the blood carries oxygen.",
      },
      {
        question: "Which type of blood vessel contains valves to prevent backflow?",
        accept: ["veins", "vein", "a vein"],
        answer:
          "Veins. The blood in them is at low pressure, so valves are needed to stop it draining backwards, particularly in the legs.",
      },
      {
        question: "Which type of blood vessel is one cell thick?",
        accept: ["capillary", "capillaries", "a capillary"],
        answer:
          "Capillaries. Being one cell thick gives a very short diffusion distance, which is what makes exchange with the tissues efficient.",
      },
      {
        question: "Which chamber of the heart has the thickest muscular wall?",
        accept: ["left ventricle", "the left ventricle"],
        answer:
          "The left ventricle. It must generate enough pressure to push blood all the way around the body, whereas the right side only reaches the lungs.",
      },
      {
        question: "What is the liquid part of blood called?",
        accept: ["plasma", "blood plasma"],
        answer:
          "Plasma. It carries the blood cells plus glucose, carbon dioxide, urea, hormones and everything else being transported.",
      },
      {
        question: "What protein in red blood cells binds to oxygen?",
        accept: ["haemoglobin", "hemoglobin"],
        answer:
          "Haemoglobin. It combines with oxygen to form oxyhaemoglobin in the lungs, and releases it again in the respiring tissues.",
      },
      {
        question: "What do red blood cells lack, leaving more room for haemoglobin?",
        accept: ["a nucleus", "nucleus", "the nucleus"],
        answer:
          "A nucleus. Every adaptation of a red blood cell traces back to carrying more oxygen — that is the reason the mark is given for.",
      },
      {
        question: "Which blood component helps the blood to clot?",
        accept: ["platelets", "platelet"],
        answer:
          "Platelets — cell fragments rather than whole cells. Clotting seals a wound and stops pathogens getting in.",
      },
      {
        question: "How many times does blood pass through the heart in one full circuit of a human body?",
        accept: ["2", "twice", "two"],
        answer:
          "Twice — that is what 'double circulatory system' means. It keeps the pressure high on the journey to the body, so oxygen is delivered faster.",
      },
      {
        question: "Does the pulmonary artery carry oxygenated or deoxygenated blood?",
        accept: ["deoxygenated", "deoxygenated blood"],
        answer:
          "Deoxygenated — it is carrying blood to the lungs to collect oxygen. It is still an artery because it leaves the heart, which is the classic trap.",
      },
      {
        question: "What is the mesh tube used to hold a narrowed artery open called?",
        accept: ["stent", "a stent", "stents"],
        answer:
          "A stent. It restores blood flow quickly, but it does not treat the underlying cause, so the artery can narrow again.",
      },
      {
        question: "What drug is used to lower blood cholesterol?",
        accept: ["statin", "statins", "a statin"],
        answer:
          "Statins. They slow the build-up of fatty deposits, but must be taken long term and can cause side effects such as muscle pain.",
      },
      {
        question: "What is the group of cells in the right atrium that sets the resting heart rate called?",
        accept: ["pacemaker", "the pacemaker", "natural pacemaker", "sinoatrial node"],
        answer:
          "The pacemaker. If it becomes faulty, an artificial electrical pacemaker can be fitted to correct an irregular heartbeat.",
      },
      {
        question: "A heart pumps 3,000 cm³ of blood in 60 seconds. Calculate the rate in cm³ per minute. Give the number only.",
        accept: ["3000", "3,000"],
        answer:
          "3,000 cm³ per minute. Rate = volume ÷ time, and 60 seconds is 1 minute so no conversion is needed.",
      },
      {
        question: "Explain why humans need a double circulatory system. Write two or three sentences.",
        answer:
          "Blood loses a great deal of pressure passing through the tiny capillaries of the lungs. If it then travelled straight on to the body it would move slowly, and oxygen would be delivered too slowly for an active mammal. Returning it to the heart first lets the left ventricle raise the pressure again before sending it round the body, so oxygen and glucose reach respiring tissues quickly. Mark this one yourself: the marks are for pressure being lost in the lungs and restored by the heart.",
      },
      {
        question: "Explain how a red blood cell is adapted to its function.",
        answer:
          "It contains haemoglobin, which binds oxygen in the lungs and releases it in the tissues. It has no nucleus, which leaves more room inside for haemoglobin so it can carry more oxygen. Its biconcave disc shape gives a large surface area relative to its volume, so oxygen diffuses in and out quickly, and the flexible shape lets it squeeze through narrow capillaries. Mark this one yourself: each adaptation only scores when you also say what it achieves.",
      },
      {
        question: "Which blood vessel carries blood AWAY from the heart?",
        choices: [
          "An artery",
          "A vein",
          "A capillary",
          "The vena cava",
        ],
        accept: [
          "An artery",
        ],
        answer: "Arteries carry blood away from the heart at high pressure and have thick muscular walls. Veins return blood and have valves.",
      },
      {
        question: "Which chamber of the heart pumps blood to the body?",
        choices: [
          "The left ventricle",
          "The right ventricle",
          "The left atrium",
          "The right atrium",
        ],
        accept: [
          "The left ventricle",
        ],
        answer: "The left ventricle has the thickest muscular wall because it pumps to the whole body. The right ventricle only pumps to the lungs.",
      },
      {
        question: "Which component of blood transports oxygen?",
        choices: [
          "Red blood cells",
          "White blood cells",
          "Platelets",
          "Plasma",
        ],
        accept: [
          "Red blood cells",
        ],
        answer: "Red blood cells contain haemoglobin and have no nucleus, leaving more room for it. Platelets clot and white cells fight infection.",
      },
      {
        question: "Why do capillaries have walls one cell thick?",
        choices: [
          "To give a short diffusion distance for exchange",
          "To withstand high pressure",
          "To stop blood flowing backwards",
          "To store oxygen",
        ],
        accept: [
          "To give a short diffusion distance for exchange",
        ],
        answer: "A one-cell wall means substances diffuse quickly between blood and tissues, which is the whole purpose of a capillary.",
      },
      {
        question: "What is the role of valves in veins?",
        choices: [
          "To stop blood flowing backwards",
          "To speed the blood up",
          "To filter waste from the blood",
          "To add oxygen to the blood",
        ],
        accept: [
          "To stop blood flowing backwards",
        ],
        answer: "Blood in veins is at low pressure, so valves are needed to keep it moving in one direction back to the heart.",
      },
      {
        question: "Calculate the rate of blood flow in cm³ per minute for a heart that pumps 70 cm³ with each of its 72 beats per minute.",
        accept: [
          "5040",
        ],
        answer: "Volume per minute = 70 × 72 = 5040 cm³ per minute, which is close to the 5 dm³ a resting adult heart is expected to pump.",
      },
      {
        question: "Name the blood vessel that carries oxygenated blood from the lungs back to the heart.",
        accept: [
          "pulmonary vein",
          "the pulmonary vein",
          "pulmonary veins",
        ],
        answer: "The pulmonary vein. It is the exception to the usual rule, because veins normally carry deoxygenated blood — here the blood has just been oxygenated at the lungs.",
      },
      {
        question: "A patient's coronary arteries are narrowed by fatty deposits. State which muscle receives less oxygen as a result.",
        accept: [
          "the heart",
          "heart",
          "heart muscle",
          "the heart muscle",
          "cardiac muscle",
        ],
        answer: "The coronary arteries are the vessels that supply the wall of the heart itself. Narrowing them starves the heart muscle of oxygen, which causes chest pain and eventually a heart attack.",
      },
      {
        question: "A patient has one badly narrowed coronary artery and needs blood flow through it restored straight away. Which treatment fits best?",
        choices: [
          "A stent",
          "Statins",
          "A mechanical heart valve",
          "An artificial pacemaker",
          "A course of antibiotics",
        ],
        accept: [
          "a stent",
        ],
        answer: "A stent is a mesh tube pushed into the narrowed artery to hold it open, so flow is restored immediately. Statins work slowly and only slow further build-up, and the other options treat different problems altogether.",
      },
      {
        question: "Work out the percentage of a 5.0 dm³ blood volume that is plasma, given that the plasma volume is 2.75 dm³.",
        accept: [
          "55",
          "55%",
        ],
        answer: "2.75 ÷ 5.0 × 100 = 55%. The rest is mostly red blood cells, with a small fraction of white cells and platelets.",
      },
      {
        question: "A mature red blood cell has no nucleus. State the advantage this gives the cell.",
        accept: [
          "more room for haemoglobin",
          "more space for haemoglobin",
          "it can carry more haemoglobin",
          "more haemoglobin",
          "it can carry more oxygen",
          "more oxygen",
          "space for more haemoglobin",
        ],
        answer: "Losing the nucleus frees up the space it would occupy, so the cell can be packed with haemoglobin instead. More haemoglobin means more oxygen carried per cell.",
      },
      {
        question: "At rest a person's rate of blood flow is 4.2 dm³ per minute. Exercising, their heart beats 150 times a minute with a stroke volume of 112 cm³. Calculate how many times greater the rate of blood flow becomes.",
        accept: [
          "4",
          "4 times",
        ],
        answer: "Exercising: 150 × 112 = 16 800 cm³ per minute = 16.8 dm³ per minute. 16.8 ÷ 4.2 = 4 times greater. Both a faster rate and a bigger stroke volume contribute, and their effects multiply.",
      },
      {
        question: "A capillary is 8 µm in diameter and a red blood cell is 7 µm across. Calculate the percentage of the capillary's diameter taken up by one red blood cell.",
        accept: [
          "87.5",
          "87.5%",
        ],
        answer: "7 ÷ 8 × 100 = 87.5%. The cell almost fills the tube, so it is pressed against the one-cell-thick wall and has to travel in single file — both of which make oxygen diffusion out of it faster.",
      },
      {
        question: "A fish has a single circulation: blood leaves the gills at low pressure and travels straight on to the body. State whether a fish delivers oxygen to its tissues faster or more slowly than a mammal of the same size.",
        accept: [
          "more slowly",
          "slower",
          "slowly",
          "less quickly",
          "slower than a mammal",
          "more slowly than a mammal",
        ],
        answer: "Blood loses most of its pressure squeezing through the gill capillaries, and nothing raises it again before the body. Low pressure means slow flow, so oxygen arrives more slowly. A mammal's double circulation returns blood to the heart after the lungs and pumps it out again at high pressure.",
      },
      {
        question: "A person's blood delivers 250 cm³ of oxygen to the body each minute. Calculate the volume of oxygen delivered in one hour, in dm³.",
        accept: [
          "15",
        ],
        answer: "250 × 60 = 15 000 cm³ in an hour. 1 dm³ = 1000 cm³, so 15 000 ÷ 1000 = 15 dm³.",
      },
      {
        question: "Over five years, 84 of 1,200 patients taking statins had a heart attack, against 140 of 1,200 taking a placebo. Calculate the percentage reduction in heart attacks.",
        accept: [
          "40",
          "40%",
        ],
        answer: "Heart attacks prevented = 140 − 84 = 56. 56 ÷ 140 × 100 = 40%. The groups are the same size, so the counts can be compared directly, and the placebo group is the baseline.",
      },
      {
        question: "Explain why the wall of the left ventricle is much thicker than the wall of the right ventricle.",
        answer: "The right ventricle only has to push blood as far as the lungs, which are close by and easily damaged by high pressure. The left ventricle has to force blood all the way round the rest of the body and back, against far greater resistance. A thicker muscular wall contracts more powerfully and generates the higher pressure that longer journey needs. (Mark this one yourself.)",
      },
      {
        question: "Compare treating coronary heart disease with a stent and treating it with statins, giving an advantage and a drawback of each.",
        answer: "A stent works immediately and mechanically reopens a specific blocked artery, but it is surgery with a risk of infection or clotting, and it does nothing about the fatty deposits building up elsewhere. Statins lower blood cholesterol across the whole circulation, so they slow the disease everywhere and reduce the chance of future blockages. Their drawbacks are that they take effect slowly, must be taken for life, and cause side effects such as muscle pain in some patients. (Mark this one yourself.)",
      },
      {
        question: "Explain how the structure of a capillary suits exchange, and why an artery could not do the same job.",
        answer: "A capillary wall is a single cell thick, so the distance substances have to diffuse between blood and tissue is as short as it can be, and capillaries branch into vast networks giving an enormous total surface area. Their narrow lumen also slows the blood down, giving more time for exchange. An artery has thick muscular and elastic walls to withstand high pressure, and that thickness is exactly what would make diffusion across it far too slow. (Mark this one yourself.)",
      },
      {
        question: "Explain why veins contain valves but arteries do not.",
        answer: "Blood in an artery has just left the heart, so it is under high pressure and is pushed strongly in one direction with no chance of flowing backwards. By the time blood reaches the veins it has passed through the capillaries and lost almost all that pressure, and in the legs it also has to travel upwards against gravity. Valves let blood through in one direction and shut if it starts to fall back, so the slow, low-pressure return flow still reaches the heart. (Mark this one yourself.)",
      },
      {
        question: "Which chamber pumps deoxygenated blood to the lungs?",
        choices: [
          "Left ventricle",
          "Right ventricle",
          "Left atrium",
          "Right atrium",
        ],
        accept: [
          "Right ventricle",
        ],
        answer: "Right ventricle — the right side handles deoxygenated blood; the left ventricle pumps oxygenated blood to the body.",
      },
      {
        question: "Which vessel has thick muscular and elastic walls?",
        choices: [
          "Vein",
          "Capillary",
          "Artery",
          "Atrium",
        ],
        accept: [
          "Artery",
        ],
        answer: "Artery — thick muscle and elastic fibres cope with the high pressure of blood pumped out of the heart.",
      },
      {
        question: "Why are red blood cells biconcave discs?",
        choices: [
          "To fit a nucleus",
          "Larger surface area",
          "To make antibodies",
          "To clot blood",
        ],
        accept: [
          "Larger surface area",
        ],
        answer: "Larger surface area — the dimpled shape lets oxygen diffuse in and out of the cell faster.",
      },
      {
        question: "Urea, hormones and glucose are carried in the blood's:",
        choices: [
          "Red blood cells",
          "Platelets",
          "Plasma",
          "White blood cells",
        ],
        accept: [
          "Plasma",
        ],
        answer: "Plasma — the liquid part of blood dissolves and carries them; red blood cells carry oxygen.",
      },
      {
        question: "What does an artificial pacemaker correct?",
        choices: [
          "A blocked artery",
          "A leaky valve",
          "High cholesterol",
          "Irregular heartbeat",
        ],
        accept: [
          "Irregular heartbeat",
        ],
        answer: "Irregular heartbeat — it sends electrical signals to keep the heart beating at a steady rate.",
      },
      {
        question: "In coronary heart disease, the coronary arteries narrow because of:",
        choices: [
          "Fatty deposits",
          "Too much haemoglobin",
          "Faulty valves",
          "Low blood pressure",
        ],
        accept: [
          "Fatty deposits",
        ],
        answer: "Fatty deposits — they build up in the artery wall, so the heart muscle receives less oxygen.",
      },
      {
        question: "What is a drawback of taking statins?",
        choices: [
          "Need surgery to fit",
          "Possible side effects",
          "Raise cholesterol",
          "Work instantly",
        ],
        accept: [
          "Possible side effects",
        ],
        answer: "Possible side effects — and they must be taken long term; they slow fatty build-up rather than opening an artery.",
      },
      {
        question: "A faulty heart valve can be replaced with:",
        choices: [
          "A stent",
          "Statins",
          "A mechanical valve",
          "A pacemaker",
        ],
        accept: [
          "A mechanical valve",
        ],
        answer: "A mechanical valve — or a biological one; stents open arteries and pacemakers fix the heart's rhythm.",
      },
      {
        question: "Which vessel carries oxygenated blood from the heart to the body?",
        choices: [
          "Vena cava",
          "Aorta",
          "Pulmonary artery",
          "Pulmonary vein",
        ],
        accept: [
          "Aorta",
        ],
        answer: "Aorta — it leaves the left ventricle; the pulmonary artery takes deoxygenated blood to the lungs.",
      },
      {
        question: "Which vessel brings deoxygenated blood from the body into the heart?",
        choices: [
          "Aorta",
          "Pulmonary vein",
          "Vena cava",
          "Pulmonary artery",
        ],
        accept: [
          "Vena cava",
        ],
        answer: "Vena cava — it empties into the right atrium; the pulmonary vein brings oxygenated blood from the lungs.",
      },
      {
        question: "Which chamber receives oxygenated blood from the lungs?",
        choices: [
          "Right atrium",
          "Left atrium",
          "Right ventricle",
          "Left ventricle",
        ],
        accept: [
          "Left atrium",
        ],
        answer: "Left atrium — the pulmonary vein delivers it there, then the left ventricle pumps it to the body.",
      },
      {
        question: "What are suitable units for the rate of blood flow?",
        choices: [
          "cm³ per minute",
          "cm³",
          "Beats per minute",
          "Minutes per cm³",
        ],
        accept: [
          "cm³ per minute",
        ],
        answer: "cm³ per minute — rate of blood flow = volume ÷ time, so the units are a volume divided by a time.",
      },
      {
        question: "360 cm³ of blood flows in 6 seconds. What is the rate in cm³ per second?",
        choices: [
          "2160",
          "0.017",
          "366",
          "60",
        ],
        accept: [
          "60",
        ],
        answer: "60 — rate of blood flow = volume ÷ time = 360 ÷ 6 = 60 cm³ per second.",
      },
      {
        question: "Double circulation means blood is sent to the body at:",
        choices: [
          "Lower pressure",
          "Higher pressure",
          "Lower speed",
          "Lower oxygen levels",
        ],
        accept: [
          "Higher pressure",
        ],
        answer: "Higher pressure — the heart pumps it again after the lungs, so oxygen reaches the tissues faster.",
      },
      {
        question: "Capillaries form huge networks to give a large:",
        choices: [
          "Wall thickness",
          "Lumen",
          "Blood pressure",
          "Surface area",
        ],
        accept: [
          "Surface area",
        ],
        answer: "Surface area — lots of thin capillaries give a huge area for substances to diffuse between blood and tissues.",
      },
      {
        question: "Which blood component is a fragment of a cell rather than a whole cell?",
        choices: [
          "Red blood cells",
          "Platelets",
          "White blood cells",
          "Plasma",
        ],
        accept: [
          "Platelets",
        ],
        answer: "Platelets are small cell fragments with no nucleus that help blood clot. Plasma is the liquid, not a cell at all; red and white blood cells are whole cells.",
      },
      {
        question: "Which type of blood vessel has thin walls and a large lumen?",
        choices: [
          "Artery",
          "Capillary",
          "Aorta",
          "Vein",
        ],
        accept: [
          "Vein",
        ],
        answer: "Veins carry low-pressure blood, so thin walls and a wide lumen are enough. Capillaries have thin walls but a tiny lumen; the aorta is an artery.",
      },
      {
        question: "What can keep a patient alive while they wait for a heart transplant?",
        choices: [
          "An artificial heart",
          "A stent",
          "A statin",
          "A pacemaker",
        ],
        accept: [
          "An artificial heart",
        ],
        answer: "Artificial hearts pump blood when a heart fails, until a donor heart is found. Stents open one narrowed artery; pacemakers only correct an irregular beat.",
      },
      {
        question: "Which gas is mainly carried in the plasma rather than by red blood cells?",
        choices: [
          "Oxygen",
          "Nitrogen",
          "Carbon dioxide",
          "Hydrogen",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "Plasma carries carbon dioxide from the organs to the lungs. Oxygen is carried by haemoglobin inside red blood cells.",
      },
      {
        question: "Why do arteries have thick, elastic walls?",
        choices: [
          "Resist high pressure",
          "Let substances through",
          "Prevent backflow",
          "Slow the blood down",
        ],
        accept: [
          "Resist high pressure",
        ],
        answer: "Blood leaves the heart in high-pressure surges, so arteries need thick muscle and elastic fibres. Stopping backflow is the job of valves in veins.",
      },
      {
        question: "Which chambers of the heart receive blood returning to it?",
        choices: [
          "The ventricles",
          "The atria",
          "The arteries",
          "The valves",
        ],
        accept: [
          "The atria",
        ],
        answer: "Blood enters the atria from the veins, then passes into the ventricles, which pump it out. The thin-walled atria only push blood a short way.",
      },
      {
        question: "Which is a risk of having a stent fitted?",
        choices: [
          "Raised blood pressure",
          "A blood clot forming",
          "Raised cholesterol",
          "A slower heart rate",
        ],
        accept: [
          "A blood clot forming",
        ],
        answer: "Fitting a stent needs surgery, so there is a risk of infection or a blood clot forming at the stent. It doesn't change cholesterol, blood pressure or heart rate.",
      },
      {
        question: "Which of these blood components contains a nucleus?",
        choices: [
          "White blood cells",
          "Red blood cells",
          "Platelets",
          "Plasma",
        ],
        accept: [
          "White blood cells",
        ],
        answer: "White blood cells have a nucleus and fight infection. Red blood cells lose theirs to make room for haemoglobin, and platelets are just cell fragments.",
      },
      {
        question: "Which blood vessels supply the heart muscle itself with oxygen?",
        choices: [
          "Pulmonary veins",
          "Vena cava",
          "Coronary arteries",
          "Pulmonary arteries",
        ],
        accept: [
          "Coronary arteries",
        ],
        answer: "The coronary arteries branch off the aorta and run over the heart. The pulmonary veins carry oxygenated blood into the left atrium, not into the heart muscle.",
      },
      {
        question: "What is a drawback of an artificial heart compared with a donor heart?",
        choices: [
          "It is rejected",
          "Blood may clot in it",
          "It needs a donor",
          "Needs immune drugs",
        ],
        accept: [
          "Blood may clot in it",
        ],
        answer: "Artificial hearts are not rejected, so no immune-suppressing drugs, but blood can clot on their surfaces. A donor heart needs a donor and may be rejected.",
      },
    ],
    misconceptions: [
      {
        wrong: "Arteries always carry oxygenated blood.",
        right:
          "The pulmonary artery carries deoxygenated blood to the lungs. Arteries are defined by carrying blood AWAY from the heart, not by its oxygen content.",
      },
      {
        wrong: "The heart pumps blood; the lungs oxygenate it; that is one circuit.",
        right:
          "Blood passes through the heart TWICE per circuit — once for the lungs and once for the body. That is what makes it a double system.",
      },
      {
        wrong: "Red blood cells are just cells full of oxygen.",
        right:
          "They carry oxygen bound to haemoglobin, and they are not typical cells at all — they have no nucleus, which is what makes room for it.",
      },
      {
        wrong: "A stent cures coronary heart disease.",
        right:
          "It holds one narrowed section open. The underlying build-up of fatty deposits continues unless lifestyle changes or statins address it.",
      },
      {
        wrong: "Veins have thick walls because blood must get back to the heart.",
        right:
          "Vein walls are THINNER, because the pressure is low. Valves and surrounding muscles keep the blood moving instead.",
      },
    ],
  },

  // ─── YEAR 11 ──────────────────────────────────────────────────────────────

  "biology/dna-and-reproduction": {
    summary:
      "DNA is the instruction set for building an organism, and reproduction is how it gets passed on. This topic covers the structure of DNA, the difference between mitosis and meiosis, and why sexual reproduction produces variation while asexual reproduction does not — which turns out to matter enormously for evolution.",
    keyFacts: [
      {
        heading: "DNA and genes",
        diagrams: [
          "dna-double-helix",
        ],
        points: [
          "DNA is a polymer made of two strands coiled into a DOUBLE HELIX.",
          "A GENE is a small section of DNA that codes for a particular sequence of amino acids, making a specific protein.",
          "A CHROMOSOME is a long molecule of DNA carrying many genes.",
          "The GENOME is the entire genetic material of an organism.",
          "DNA has four bases: A, T, C and G. (Higher tier on AQA: A always pairs with T, and C always pairs with G.)",
          "The order of bases determines the order of amino acids, and so which protein is made.",
        ],
      },
      {
        heading: "Why the genome matters",
        points: [
          "Understanding the human genome helps identify genes linked to particular diseases.",
          "It allows doctors to understand and treat inherited disorders more effectively.",
          "It lets scientists trace human migration patterns across history.",
          "Concerns include privacy of genetic data and the possibility of discrimination by insurers or employers.",
          "The Human Genome Project published the human genome sequence in 2003, and sequencing has become vastly cheaper since.",
        ],
      },
      {
        heading: "Sexual and asexual reproduction",
        points: [
          "SEXUAL reproduction involves two parents and the fusion of GAMETES — sperm and egg cells in animals, pollen and egg cells in flowering plants.",
          "It produces genetic VARIATION, because offspring get a mixture of genes from both parents.",
          "ASEXUAL reproduction involves one parent and only mitosis. The offspring are CLONES — genetically identical.",
          "Asexual reproduction is faster and needs no mate, which suits stable, favourable conditions.",
          "Sexual reproduction is slower but the variation it creates is what natural selection acts on.",
          "Some organisms do BOTH: malarial parasites, fungi and many plants such as strawberries.",
        ],
      },
      {
        heading: "Meiosis",
        diagrams: [
          "mitosis-vs-meiosis",
        ],
        points: [
          "Meiosis happens in the reproductive organs and produces GAMETES.",
          "It produces FOUR cells, each with HALF the number of chromosomes — 23 in humans.",
          "Those cells are genetically DIFFERENT from each other and from the parent.",
          "At fertilisation two gametes fuse, restoring the full 46 chromosomes.",
          "The fertilised egg then divides by MITOSIS to form an embryo, and the cells later differentiate.",
          "Compare: mitosis gives 2 identical cells with a full set; meiosis gives 4 different cells with half a set.",
        ],
      },
    ],
    flashcards: [
      { term: "DNA", definition: "The polymer that carries genetic information, made of two strands in a double helix." },
      { term: "Double helix", definition: "The twisted-ladder shape of the two DNA strands." },
      { term: "Gene", definition: "A section of DNA that codes for a sequence of amino acids, making a specific protein." },
      { term: "Chromosome", definition: "A long molecule of DNA carrying many genes." },
      { term: "Genome", definition: "The entire genetic material of an organism." },
      { term: "Base", definition: "One of the four units of DNA — A, T, C or G — whose order carries the code." },
      { term: "Complementary base pairing", definition: "A always pairs with T, and C always pairs with G." },
      { term: "Gamete", definition: "A sex cell — sperm or egg in animals, pollen or an egg cell in flowering plants — with half the chromosomes." },
      { term: "Fertilisation", definition: "The fusion of two gametes, restoring the full number of chromosomes." },
      { term: "Meiosis", definition: "Cell division producing four genetically different gametes with half the chromosome number." },
      { term: "Mitosis", definition: "Cell division producing two genetically identical cells with the full chromosome number." },
      { term: "Sexual reproduction", definition: "Reproduction involving two parents and the fusion of gametes, producing variation." },
      { term: "Asexual reproduction", definition: "Reproduction involving one parent and only mitosis, producing genetically identical clones." },
      { term: "Clone", definition: "An organism genetically identical to its parent." },
      { term: "Variation", definition: "Differences between individuals of the same species." },
      { term: "Embryo", definition: "The ball of cells formed when a fertilised egg divides repeatedly by mitosis." },
    ],
    examTips: [
      {
        tip: "Learn the base pairs: A-T and C-G",
        detail:
          "Two letters, two pairs, and an easy mark (Higher tier on AQA; both tiers on other boards). Do not write A with C — the pairing is fixed and examiners test it directly.",
      },
      {
        tip: "Meiosis: FOUR cells, HALF the chromosomes, all DIFFERENT",
        detail:
          "Mitosis: two cells, full set, identical. Learn them as a contrasting pair rather than separately, because that is how they are examined.",
      },
      {
        tip: "Say WHY sexual reproduction matters",
        detail:
          "It produces variation, and variation is what natural selection acts on. Without that sentence the answer is only half complete.",
      },
      {
        tip: "Gene, chromosome and genome are different scales",
        detail:
          "Gene is a section; chromosome is one long molecule holding many genes; genome is the lot. Questions test that you can order them.",
      },
      {
        tip: "Give a benefit AND a concern about genome research",
        detail:
          "Better treatment of inherited disease against privacy and discrimination. Ethics questions want both sides and a conclusion.",
      },
      {
        tip: "The embryo forms by MITOSIS, not meiosis",
        detail:
          "Meiosis made the gametes. Once they fuse, all further growth is mitosis. Mixing these up is very common.",
      },
    ],
    practice: [
      {
        question: "What shape are the two strands of DNA coiled into?",
        accept: ["double helix", "a double helix", "helix"],
        answer:
          "A double helix — a twisted ladder. The two strands are held together by pairs of bases forming the rungs.",
      },
      {
        question: "Which base always pairs with A in DNA?", higherOnly: true,
        accept: ["t", "thymine"],
        answer:
          "T (thymine). The other pair is C with G. These two pairings are fixed. On AQA they are Higher tier, Separate Biology content; other boards ask both tiers.",
      },
      {
        question: "Which base always pairs with C in DNA?", higherOnly: true,
        accept: ["g", "guanine"],
        answer:
          "G (guanine). A pairs with T, C pairs with G — that complementary pairing is what lets DNA copy itself exactly.",
      },
      {
        question: "What is the entire genetic material of an organism called?",
        accept: ["genome", "the genome"],
        answer:
          "The genome. A gene is a section of DNA, a chromosome carries many genes, and the genome is all of it together.",
      },
      {
        question: "What is a section of DNA that codes for a specific protein called?",
        accept: ["gene", "a gene", "genes"],
        answer:
          "A gene. It codes for a sequence of amino acids, and the order of those amino acids determines which protein is made.",
      },
      {
        question: "What is the name for a sex cell such as a sperm or an egg?",
        accept: ["gamete", "a gamete", "gametes"],
        answer:
          "A gamete. Gametes carry half the normal number of chromosomes, so that fertilisation restores the full set.",
      },
      {
        question: "How many cells does meiosis produce from one parent cell? Give the number only.",
        accept: ["4", "four"],
        answer:
          "Four, each genetically different and each with half the chromosome number. Mitosis, by contrast, produces two identical cells.",
      },
      {
        question: "How many chromosomes does a human gamete contain? Give the number only.",
        accept: ["23", "twenty three", "twenty-three"],
        answer:
          "23 — half of 46. When two gametes fuse at fertilisation the full 46 is restored, which is why the number stays constant across generations.",
      },
      {
        question: "Which type of cell division produces gametes?",
        accept: ["meiosis"],
        answer:
          "Meiosis. It happens only in the reproductive organs, and it is the source of the variation that makes siblings different.",
      },
      {
        question: "Which type of cell division does a fertilised egg use to grow into an embryo?",
        accept: ["mitosis"],
        answer:
          "Mitosis. Meiosis made the gametes; once they have fused, all further growth is by mitosis, producing identical cells that then differentiate.",
      },
      {
        question: "Does asexual reproduction produce offspring that are identical or varied?",
        accept: ["identical", "genetically identical", "the same", "clones"],
        answer:
          "Genetically identical — clones. Only one parent is involved and only mitosis is used, so there is no mixing of genes.",
      },
      {
        question: "Give one advantage of asexual reproduction.",
        accept: ["faster", "no mate needed", "only one parent", "quick", "no partner", "time and energy", "many offspring"],
        answer:
          "It is faster, needs no mate, and produces many offspring quickly — which suits stable conditions where the parent is already well adapted.",
      },
      {
        question: "Give one advantage of sexual reproduction.",
        accept: ["variation", "genetic variation", "natural selection", "adapt", "survive change", "evolution", "disease resistance"],
        answer:
          "It produces genetic variation, which is what natural selection acts on. That variation lets a population adapt when conditions change.",
      },
      {
        question: "In which year was the human genome first sequenced? Give the number only.",
        accept: ["2003"],
        answer:
          "2003. Sequencing has become dramatically cheaper and faster since, which is what has made personalised medicine plausible.",
      },
      {
        question: "Explain why sexual reproduction produces variation but asexual reproduction does not. Write three sentences.",
        answer:
          "Sexual reproduction uses meiosis to make gametes, and each gamete receives a different mixture of the parent's chromosomes, so no two are the same. Fertilisation then combines a gamete from each of two different parents at random, so the offspring carries a new combination of genes from both. Asexual reproduction uses only mitosis and one parent, which produces genetically identical cells, so there is no mixing and no variation. Mark this one yourself: credit yourself for meiosis making different gametes AND for two parents combining at random.",
      },
      {
        question: "Discuss the benefits and concerns of understanding the human genome.",
        answer:
          "The benefits are substantial: genes linked to particular diseases can be identified, inherited disorders understood and treated more effectively, and treatment tailored to an individual's genetics. It also lets scientists trace human migration across history. The concerns are mainly about privacy and its consequences — genetic data could reveal a predisposition to illness, and insurers or employers might discriminate on that basis. There are also worries about who owns and stores the data. Mark this one yourself: full marks need both sides and a judgement, not a list of benefits followed by one token concern.",
      },
      {
        question: "What shape is a DNA molecule?",
        choices: [
          "A double helix",
          "A single straight strand",
          "A branched chain",
          "A flat sheet",
        ],
        accept: [
          "A double helix",
        ],
        answer: "DNA is a polymer of two strands coiled into a double helix, held together by complementary base pairs.",
      },
      {
        question: "In DNA, which base pairs with adenine?", higherOnly: true,
        choices: [
          "Thymine",
          "Guanine",
          "Cytosine",
          "Uracil",
        ],
        accept: [
          "Thymine",
        ],
        answer: "A pairs with T and C pairs with G. Uracil replaces thymine in RNA, not DNA.",
      },
      {
        question: "How many bases code for one amino acid?",
        choices: [
          "3",
          "1",
          "2",
          "4",
        ],
        accept: [
          "3",
        ],
        answer: "A triplet of three bases codes for one amino acid. The order of triplets determines the order of amino acids and so the protein's shape.",
      },
      {
        question: "Which is an advantage of SEXUAL reproduction?",
        choices: [
          "It produces variation, which helps a species survive change",
          "It is faster than asexual reproduction",
          "It needs only one parent",
          "It produces genetically identical offspring",
        ],
        accept: [
          "It produces variation, which helps a species survive change",
        ],
        answer: "Variation means some individuals may survive a new disease or changed conditions. Asexual reproduction is faster and needs one parent, but gives no variation.",
      },
      {
        question: "Where in a eukaryotic cell is DNA found?",
        choices: [
          "In the nucleus",
          "Free in the cytoplasm",
          "In the cell membrane",
          "In the ribosomes",
        ],
        accept: [
          "In the nucleus",
        ],
        answer: "Eukaryotes keep DNA in a nucleus as chromosomes. Prokaryotes have a single DNA loop free in the cytoplasm plus plasmids.",
      },
      {
        question: "One strand of a DNA molecule reads TACGGA. Write the base sequence of the complementary strand.", higherOnly: true,
        accept: [
          "atgcct",
        ],
        answer: "A pairs with T and C pairs with G, so working along: T→A, A→T, C→G, G→C, G→C, A→T. The complementary strand is ATGCCT.",
      },
      {
        question: "Three bases code for one amino acid. Calculate the number of amino acids coded for by a gene 900 bases long.",
        accept: [
          "300",
        ],
        answer: "900 ÷ 3 = 300 amino acids. The order of those bases sets the order of the amino acids, and that order determines which protein is made.",
      },
      {
        question: "Work out the percentage of thymine in a DNA sample that contains 20% adenine.", higherOnly: true,
        accept: [
          "20",
          "20%",
        ],
        answer: "A always pairs with T, so there must be exactly as much thymine as adenine: 20%. That leaves 60% split equally between C and G, 30% each.",
      },
      {
        question: "A strawberry plant sends out runners that root and grow into new plants. Which statement about those new plants is correct?",
        choices: [
          "They are genetically identical to the parent",
          "They have half the parent's number of chromosomes",
          "They are genetically different from each other",
          "They were produced by meiosis",
          "They each have two parents",
        ],
        accept: [
          "they are genetically identical to the parent",
        ],
        answer: "Runners are asexual reproduction using mitosis only, so every new plant is a clone of the parent with the full chromosome number. Halving and variation belong to meiosis and sexual reproduction.",
      },
      {
        question: "Name the process that restores the full 46 chromosomes when a sperm and an egg meet.",
        accept: [
          "fertilisation",
          "fertilization",
        ],
        answer: "Each gamete carries 23 chromosomes, and at fertilisation the two nuclei fuse to give a single cell with 46. That cell then divides by mitosis to build the embryo.",
      },
      {
        question: "Work out the percentage fall in the price of sequencing a genome if it dropped from £2,000 to £500.",
        accept: [
          "75",
          "75%",
        ],
        answer: "Fall = 2000 − 500 = £1500. 1500 ÷ 2000 × 100 = 75%. Falling costs are why genome sequencing has moved from a research project to something a hospital can order.",
      },
      {
        question: "A DNA molecule contains 3,000 base pairs, and 30% of its bases are adenine. Calculate the number of cytosine bases it contains.", higherOnly: true,
        accept: [
          "1200",
        ],
        answer: "3000 base pairs means 6000 bases in total. A = 30%, and T must match it at 30%, leaving 40% for C and G together. C is half of that, 20%, so 0.20 × 6000 = 1200 cytosine bases.",
      },
      {
        question: "Each of a human gamete's 23 chromosomes can be the one inherited from the mother or the one from the father. Calculate the number of genetically different gametes this alone could produce.",
        accept: [
          "8388608",
          "2^23",
        ],
        answer: "Each of the 23 chromosomes is an independent either-or choice, so the total is 2 × 2 × … twenty-three times, which is 2²³ = 8 388 608. That is before any mixing within chromosomes, which is why no two gametes are alike.",
      },
      {
        question: "A single base is changed in the middle of a gene, so the protein made contains one different amino acid. Name the part of an enzyme that could be altered enough by this to stop it working.", higherOnly: true,
        accept: [
          "the active site",
          "active site",
        ],
        answer: "One changed amino acid changes how the protein chain folds. If the change falls in or near the active site, its shape no longer matches the substrate, so the substrate cannot bind and the enzyme stops catalysing its reaction.",
      },
      {
        question: "A field holds 1,000 plants grown asexually from a single parent. A new fungal disease arrives that the parent had no resistance to. Work out the percentage of the field expected to survive.",
        accept: [
          "0",
          "0%",
          "none",
        ],
        answer: "Every plant is a clone, so every plant has exactly the same genes and exactly the same lack of resistance. There is no variation for any of them to survive by, so in principle none does. A sexually produced field would contain some resistant individuals.",
      },
      {
        question: "Sequencing a human genome cost about $100 million in 2001 and about $600 in 2021. Calculate how many times cheaper it became, to the nearest thousand.",
        accept: [
          "167000",
          "167 000",
        ],
        answer: "100 000 000 ÷ 600 = 166 667, which is 167 000 to the nearest thousand. A cost falling by that much in twenty years is why sequencing has become a routine medical tool.",
      },
      {
        question: "Explain why meiosis must halve the chromosome number, and what would happen over generations if it did not.",
        answer: "At fertilisation two gametes fuse, so each must carry half a set for the new cell to end up with the normal 46. If gametes kept the full 46, the fertilised egg would have 92, the next generation 184, and the number would double every generation. The cell could not organise or copy that much DNA, so the offspring would not be viable — halving in meiosis is what keeps the species' chromosome number constant. (Mark this one yourself.)",
      },
      {
        question: "Explain how the order of bases in a gene determines which protein a cell makes.", higherOnly: true,
        answer: "The bases are read in groups of three, and each group codes for one particular amino acid. Working along the gene therefore gives a specific sequence of amino acids, which are joined together in that order by the ribosomes. The sequence determines how the chain folds into a three-dimensional shape, and that shape is what makes the protein a particular enzyme, hormone or structural protein rather than another. (Mark this one yourself.)",
      },
      {
        question: "Explain why a species that reproduces only asexually is at risk when its environment changes.",
        answer: "Asexual reproduction uses mitosis alone, so every offspring is a clone and the population holds almost no genetic variation. If the conditions change — a new disease, a colder winter, a new predator — there are no individuals with a different combination of genes that happens to cope better. Natural selection has nothing to select from, so the whole population can be wiped out at once, which is why many organisms that reproduce asexually also reproduce sexually when conditions turn bad. (Mark this one yourself.)",
      },
      {
        question: "Explain the difference between a gene, a chromosome and a genome.",
        answer: "A gene is a short section of DNA coding for one sequence of amino acids, and so for one protein. A chromosome is a single very long DNA molecule carrying many genes along its length, and humans have 46 of them in each body cell. The genome is the whole lot — the entire genetic material of the organism, every chromosome and every gene on it. They are three different scales of the same molecule, not three different substances. (Mark this one yourself.)",
      },
      {
        question: "Which base always pairs with G in DNA?", higherOnly: true,
        choices: [
          "A",
          "T",
          "C",
          "U",
        ],
        accept: [
          "C",
        ],
        answer: "C (cytosine), because in DNA C always pairs with G, and A always pairs with T.",
      },
      {
        question: "A DNA strand reads ATG. What is the complementary strand?", higherOnly: true,
        choices: [
          "ATG",
          "GCA",
          "UAC",
          "TAC",
        ],
        accept: [
          "TAC",
        ],
        answer: "TAC, because A pairs with T, T pairs with A and G pairs with C.",
      },
      {
        question: "Which is largest: a gene, a chromosome or a genome?",
        choices: [
          "Gene",
          "Genome",
          "Chromosome",
          "They are equal",
        ],
        accept: [
          "Genome",
        ],
        answer: "Genome — it is all an organism's genetic material; a chromosome carries many genes, and a gene is one small section.",
      },
      {
        question: "How many chromosomes does a human body cell normally contain?",
        choices: [
          "23",
          "92",
          "46",
          "44",
        ],
        accept: [
          "46",
        ],
        answer: "46, in 23 pairs — gametes carry half (23), so fertilisation restores the full 46.",
      },
      {
        question: "Mitosis of one parent cell produces how many daughter cells?",
        choices: [
          "4",
          "2",
          "1",
          "8",
        ],
        accept: [
          "2",
        ],
        answer: "2 genetically identical cells with a full set of chromosomes; meiosis gives 4 different cells with half a set.",
      },
      {
        question: "Where in the body does meiosis take place?",
        choices: [
          "Bone marrow",
          "Skin",
          "Reproductive organs",
          "Liver",
        ],
        accept: [
          "Reproductive organs",
        ],
        answer: "In the reproductive organs, where meiosis makes gametes; growth and repair elsewhere use mitosis.",
      },
      {
        question: "What are the gametes of a flowering plant?",
        choices: [
          "Sperm and egg",
          "Pollen and egg cell",
          "Seeds and fruit",
          "Roots and shoots",
        ],
        accept: [
          "Pollen and egg cell",
        ],
        answer: "Pollen and egg cell — they fuse at fertilisation, just as sperm and egg cells do in animals.",
      },
      {
        question: "How many parents does asexual reproduction involve?",
        choices: [
          "2",
          "0",
          "1",
          "4",
        ],
        accept: [
          "1",
        ],
        answer: "1 parent and only mitosis, so the offspring are clones — genetically identical to the parent.",
      },
      {
        question: "What are offspring that are genetically identical to their parent called?",
        choices: [
          "Gametes",
          "Clones",
          "Mutants",
          "Hybrids",
        ],
        accept: [
          "Clones",
        ],
        answer: "Clones — asexual reproduction uses only mitosis and one parent, so there is no mixing of genes.",
      },
      {
        question: "Which of these reproduces both sexually and asexually?",
        choices: [
          "Strawberry plant",
          "Human",
          "Dog",
          "Cow",
        ],
        accept: [
          "Strawberry plant",
        ],
        answer: "Strawberry plant — runners give clones asexually, flowers give seeds sexually; fungi and malarial parasites also do both.",
      },
      {
        question: "Which is a CONCERN about human genome research?",
        choices: [
          "Better treatment",
          "Discrimination",
          "Tracing migration",
          "Finding disease genes",
        ],
        accept: [
          "Discrimination",
        ],
        answer: "Discrimination, e.g. by insurers or employers, along with privacy; the other three are benefits of genome research.",
      },
      {
        question: "What decides which protein a gene codes for?",
        choices: [
          "The order of bases",
          "Number of strands",
          "Size of the nucleus",
          "Length of the cell",
        ],
        accept: [
          "The order of bases",
        ],
        answer: "The order of bases, because it sets the order of amino acids, and that decides which protein is made.",
      },
      {
        question: "Compared with the parent cell, the cells made by meiosis are:",
        choices: [
          "Identical clones",
          "Genetically different",
          "Double the DNA",
          "Larger cells",
        ],
        accept: [
          "Genetically different",
        ],
        answer: "Genetically different, each with half the chromosomes, so every gamete carries its own mix of alleles.",
      },
      {
        question: "A sperm (23 chromosomes) fertilises an egg (23). How many does the fertilised egg have?",
        choices: [
          "23",
          "92",
          "46",
          "69",
        ],
        accept: [
          "46",
        ],
        answer: "46, because 23 + 23 = 46 — fertilisation restores the full set, then the egg divides by mitosis.",
      },
      {
        question: "Which type of reproduction suits stable, favourable conditions best?",
        choices: [
          "Sexual",
          "Asexual",
          "Fertilisation",
          "Meiosis",
        ],
        accept: [
          "Asexual",
        ],
        answer: "Asexual — it is fast and needs no mate, and clones of a well-adapted parent thrive while conditions stay the same.",
      },
      {
        question: "DNA is a polymer. What are its repeating units called?",
        choices: [
          "Amino acids",
          "Fatty acids",
          "Nucleotides",
          "Glucose units",
        ],
        accept: [
          "Nucleotides",
        ],
        answer: "Each nucleotide is a sugar, a phosphate and one of four bases (A, T, C or G). Amino acids are the units of proteins, not DNA.",
      },
      {
        question: "At which structure in a cell are amino acids joined to make a protein?",
        choices: [
          "Ribosomes",
          "Nucleus",
          "Mitochondria",
          "Cell membrane",
        ],
        accept: [
          "Ribosomes",
        ],
        answer: "Proteins are built on ribosomes in the cytoplasm. The nucleus holds the DNA code but the chain of amino acids is assembled at the ribosome.",
      },
      {
        question: "What carries a copy of a gene's code from the nucleus to a ribosome?",
        choices: [
          "A plasmid",
          "mRNA",
          "An enzyme",
          "A hormone",
        ],
        accept: [
          "mRNA",
        ],
        answer: "A template copy of the gene, called mRNA, is made in the nucleus and leaves it to reach a ribosome. Plasmids are rings of DNA found in bacteria.",
        higherOnly: true,
      },
      {
        question: "The malaria parasite reproduces sexually inside which host?",
        choices: [
          "Humans",
          "Bats",
          "Mosquitoes",
          "Birds",
        ],
        accept: [
          "Mosquitoes",
        ],
        answer: "Malaria parasites reproduce sexually in the mosquito and asexually in the human host, so they get the benefits of both types of reproduction.",
      },
      {
        question: "Many fungi reproduce asexually by producing what?",
        choices: [
          "Seeds",
          "Spores",
          "Runners",
          "Pollen",
        ],
        accept: [
          "Spores",
        ],
        answer: "Fungi release spores, which grow into new fungi; they can also reproduce sexually for variation. Runners are how strawberry plants reproduce asexually.",
      },
      {
        question: "Daffodils reproduce asexually using which structures?",
        choices: [
          "Runners",
          "Spores",
          "Pollen",
          "Bulbs",
        ],
        accept: [
          "Bulbs",
        ],
        answer: "Daffodils grow new identical plants from bulbs. Strawberries use runners; pollen is a male gamete, so it is part of sexual reproduction.",
      },
      {
        question: "In meiosis, how many times does the cell divide after copying its DNA?",
        choices: [
          "Once",
          "Twice",
          "Three times",
          "Four times",
        ],
        accept: [
          "Twice",
        ],
        answer: "The chromosomes are copied once, then the cell divides twice, giving four different gametes. Mitosis divides once to give two identical cells.",
      },
      {
        question: "Which type of cell division is used in asexual reproduction?",
        choices: [
          "Mitosis",
          "Meiosis",
          "Fertilisation",
          "Mutation",
        ],
        accept: [
          "Mitosis",
        ],
        answer: "Asexual reproduction uses mitosis, so offspring are genetically identical clones. Meiosis makes gametes for sexual reproduction.",
      },
      {
        question: "Which of these can studying the human genome help scientists to do?",
        choices: [
          "Predict exact height",
          "Trace past migration",
          "Remove all mutations",
          "Change eye colour",
        ],
        accept: [
          "Trace past migration",
        ],
        answer: "Comparing genomes lets scientists trace human migration patterns from the past and find genes linked to disease. Height depends on many genes and the environment too.",
      },
      {
        question: "A DNA nucleotide is a phosphate, a sugar and which other part?",
        choices: [
          "Amino acid",
          "Base",
          "Fatty acid",
          "Glycerol",
        ],
        accept: [
          "Base",
        ],
        answer: "Each nucleotide has a phosphate, a sugar and one of four bases (A, T, C or G). Amino acids are the units of proteins, not DNA.",
      },
    ],
    misconceptions: [
      {
        wrong: "A gene and a chromosome are the same thing.",
        right:
          "A chromosome is one long DNA molecule carrying MANY genes. A gene is a small section of it.",
      },
      {
        wrong: "Meiosis produces two cells like mitosis.",
        right:
          "Meiosis produces FOUR cells, each with half the chromosomes and each genetically different.",
      },
      {
        wrong: "The embryo grows by meiosis.",
        right:
          "Meiosis only makes gametes. After fertilisation everything grows by mitosis.",
      },
      {
        wrong: "Asexual reproduction is primitive and always worse.",
        right:
          "It is faster, needs no mate and works very well in stable conditions. Its weakness is only exposed when the environment changes.",
      },
      {
        wrong: "DNA bases can pair in any combination.",
        right:
          "A pairs only with T, and C only with G. That fixed pairing is what allows DNA to be copied accurately.",
      },
    ],
  },

  "biology/genetics-and-inheritance": {
    summary:
      "Genetics is where Biology becomes maths for a while. This topic covers the vocabulary — allele, dominant, recessive, genotype, phenotype — the Punnett square for predicting offspring, sex determination, and two inherited disorders. Getting the vocabulary exactly right is most of the battle, because the calculations themselves are straightforward once the words are clear.",
    keyFacts: [
      {
        heading: "The vocabulary",
        points: [
          "An ALLELE is a different version of the same gene.",
          "A DOMINANT allele is expressed even if only one copy is present. Written as a CAPITAL letter.",
          "A RECESSIVE allele is only expressed if BOTH copies are recessive. Written as a lower-case letter.",
          "HOMOZYGOUS means both alleles are the same (BB or bb). HETEROZYGOUS means they differ (Bb).",
          "GENOTYPE is the combination of alleles; PHENOTYPE is the characteristic you can actually observe.",
          "A CARRIER is heterozygous for a recessive disorder — they do not have it, but can pass it on.",
        ],
      },
      {
        heading: "Punnett squares",
        diagrams: [
          "punnett-square",
        ],
        points: [
          "Put one parent's alleles along the top and the other's down the side.",
          "Fill each box by combining the allele from its row and its column.",
          "Count the boxes to get the ratio of genotypes, then work out the phenotypes.",
          "Two heterozygous parents (Bb × Bb) give 3:1 dominant to recessive — the classic result.",
          "On AQA, Foundation gives you a square to complete and read; Higher can ask you to draw the whole square yourself.",
          "A heterozygous crossed with a homozygous recessive (Bb × bb) gives 1:1.",
          "The result is a PROBABILITY, not a guarantee. Four children of Bb × Bb parents can all have the disorder.",
        ],
      },
      {
        heading: "Sex determination",
        points: [
          "Humans have 23 pairs of chromosomes; the 23rd pair determines biological sex.",
          "Females are XX; males are XY.",
          "An egg always carries an X. A sperm carries either an X or a Y.",
          "So the sperm determines the sex of the offspring, and the ratio is 50:50.",
          "A Punnett square of XX × XY gives two XX and two XY — a 50% chance of each.",
        ],
      },
      {
        heading: "Inherited disorders and screening",
        points: [
          "POLYDACTYLY — extra fingers or toes. Caused by a DOMINANT allele, so one parent having it is enough.",
          "CYSTIC FIBROSIS — a disorder of cell membranes affecting the lungs and digestion. Caused by a RECESSIVE allele.",
          "Because cystic fibrosis is recessive, two carriers who do not have it can still have an affected child.",
          "Embryos can be screened during IVF, and unborn babies tested during pregnancy.",
          "Arguments against screening: it may lead to termination, tests carry a small risk, and it raises fears of choosing other characteristics.",
          "Arguments for: it reduces suffering, helps parents prepare, and can save treatment costs.",
        ],
      },
    ],
    flashcards: [
      { term: "Allele", definition: "A different version of the same gene." },
      { term: "Dominant allele", definition: "An allele expressed even when only one copy is present, written as a capital letter." },
      { term: "Recessive allele", definition: "An allele expressed only when both copies are present, written as a lower-case letter." },
      { term: "Homozygous", definition: "Having two identical alleles for a gene, such as BB or bb." },
      { term: "Heterozygous", definition: "Having two different alleles for a gene, such as Bb." },
      { term: "Genotype", definition: "The combination of alleles an organism has for a gene." },
      { term: "Phenotype", definition: "The observable characteristic that results from the genotype." },
      { term: "Carrier", definition: "A heterozygous individual who does not have a recessive disorder but can pass it on." },
      { term: "Punnett square", definition: "A grid used to predict the possible genotypes of offspring from two parents." },
      { term: "Polydactyly", definition: "An inherited disorder causing extra fingers or toes, caused by a dominant allele." },
      { term: "Cystic fibrosis", definition: "An inherited disorder of cell membranes affecting lungs and digestion, caused by a recessive allele." },
      { term: "Sex chromosomes", definition: "The 23rd pair of chromosomes: XX in females and XY in males." },
      { term: "Embryo screening", definition: "Testing an embryo for genetic disorders before it is implanted during IVF." },
      { term: "Gene", definition: "A section of DNA coding for a protein, and the unit that is inherited." },
      { term: "Probability", definition: "The chance of an outcome — what a Punnett square predicts, rather than a certainty." },
    ],
    examTips: [
      {
        tip: "Capital for dominant, lower case for the SAME letter",
        detail:
          "Use B and b, never B and c. Different letters mean different genes, and examiners will mark it wrong.",
      },
      {
        tip: "Genotype is the letters, phenotype is what you see",
        detail:
          "Bb is a genotype. 'Brown eyes' is a phenotype. Questions ask for one specifically, and giving the other scores nothing.",
      },
      {
        tip: "Always draw the Punnett square, even if you can do it in your head",
        detail:
          "The grid itself carries marks, and it stops arithmetic slips. Label which parent is which.",
      },
      {
        tip: "Answers are probabilities, not predictions",
        detail:
          "'A 25% chance' or '1 in 4', not 'one of the four children will have it'. That distinction is frequently the difference in an exam.",
      },
      {
        tip: "Remember which disorder is which",
        detail:
          "Polydactyly is DOMINANT; cystic fibrosis is RECESSIVE. Getting them the wrong way round wrecks the whole Punnett square.",
      },
      {
        tip: "Give both sides on screening",
        detail:
          "Reducing suffering and preparing parents, against the risk to the pregnancy and fears about selecting other traits. Then reach a judgement.",
      },
    ],
    workedExamples: [
      {
        question:
          "Both parents are carriers of cystic fibrosis (Ff). Use a Punnett square to find the probability of a child having the disorder.",
        steps: [
          "Cystic fibrosis is recessive, so an affected child must be ff.",
          "Put F and f along the top for one parent, and F and f down the side for the other.",
          "The four boxes give: FF, Ff, Ff, ff.",
          "Only one of the four is ff, so the probability is 1 in 4, or 25%.",
        ],
        answer: "25%, or a 1 in 4 chance",
      },
      {
        question:
          "One parent has polydactyly and is heterozygous (Dd); the other does not have it (dd). Find the probability of a child having polydactyly.",
        steps: [
          "Polydactyly is dominant, so having even one D means having the condition.",
          "Punnett square with D and d across the top, d and d down the side.",
          "The four boxes give: Dd, dd, Dd, dd.",
          "Two of the four contain a D, so the probability is 2 in 4 — 1 in 2, or 50%.",
        ],
        answer: "50%, or a 1 in 2 chance",
      },
    ],
    practice: [
      {
        question: "What is a different version of the same gene called?",
        accept: ["allele", "an allele", "alleles"],
        answer:
          "An allele. You inherit one of each pair from each parent, and which combination you get determines the characteristic.",
      },
      {
        question: "What word describes an allele expressed even when only one copy is present?",
        accept: ["dominant", "a dominant allele"],
        answer:
          "Dominant, written as a capital letter. A recessive allele is only expressed when both copies are recessive.",
      },
      {
        question: "What word describes having two identical alleles for a gene?",
        accept: ["homozygous"],
        answer:
          "Homozygous, such as BB or bb. Two different alleles — Bb — is heterozygous.",
      },
      {
        question: "What word describes having two different alleles for a gene?",
        accept: ["heterozygous"],
        answer:
          "Heterozygous, such as Bb. For a recessive disorder, a heterozygous person is a carrier — unaffected but able to pass it on.",
      },
      {
        question: "Is 'brown eyes' a genotype or a phenotype?",
        accept: ["phenotype", "a phenotype"],
        answer:
          "A phenotype — the characteristic you can observe. The genotype would be the alleles, such as Bb.",
      },
      {
        question: "What are the sex chromosomes of a human female?",
        accept: ["xx", "x and x"],
        answer:
          "XX. Males are XY, so an egg always carries an X and it is the sperm that determines the sex of the child.",
      },
      {
        question: "Which parent's gamete determines the sex of a child?",
        accept: ["father", "the father", "male", "sperm", "the sperm", "the male"],
        answer:
          "The father's, because the sperm may carry either an X or a Y while every egg carries an X. The ratio is 50:50.",
      },
      {
        question: "Is polydactyly caused by a dominant or a recessive allele?",
        accept: ["dominant", "a dominant allele"],
        answer:
          "Dominant. That is why one affected parent is enough to pass it on, unlike cystic fibrosis.",
      },
      {
        question: "Is cystic fibrosis caused by a dominant or a recessive allele?",
        accept: ["recessive", "a recessive allele"],
        answer:
          "Recessive. Both alleles must be recessive for the disorder to appear, which is why two unaffected carriers can have an affected child.",
      },
      {
        question: "Two carriers of cystic fibrosis (Ff) have a child. What is the percentage chance it has the disorder? Give the number only.",
        accept: ["25", "25%"],
        answer:
          "25%. The Punnett square gives FF, Ff, Ff, ff — only the ff child is affected, so 1 in 4.",
      },
      {
        question: "Two carriers (Ff) have a child. What is the percentage chance it is a carrier but unaffected? Give the number only.",
        accept: ["50", "50%"],
        answer:
          "50%. Two of the four boxes are Ff. Read the question carefully — 'carrier' and 'affected' are different outcomes.",
      },
      {
        question: "A heterozygous parent (Dd) and a homozygous recessive parent (dd) have a child. What percentage chance is there that it inherits D? Give the number only.",
        accept: ["50", "50%"],
        answer:
          "50%. The square gives Dd, dd, Dd, dd — two of four carry a D, so a 1 in 2 chance.",
      },
      {
        question: "What is the name for a heterozygous person who can pass on a recessive disorder without having it?",
        accept: ["carrier", "a carrier"],
        answer:
          "A carrier. It explains how a disorder can appear in a child when neither parent shows any sign of it.",
      },
      {
        question: "True or false: if a Punnett square shows a 25% chance, exactly one in every four children will be affected.",
        accept: ["false", "f"],
        answer:
          "False. It is a probability for each child independently. Four children of two carriers could all be affected, or none — chance does not even itself out.",
      },
      {
        question: "Explain how two parents without cystic fibrosis can have a child who has it. Write two or three sentences.",
        answer:
          "Cystic fibrosis is caused by a recessive allele, so a person only has the disorder if both of their alleles are recessive. Both parents can be heterozygous carriers — each has one recessive and one dominant allele, so neither shows the disorder. If each parent passes on their recessive allele, the child is homozygous recessive and has cystic fibrosis, which happens with a probability of 1 in 4. Mark this one yourself: credit yourself for 'carrier', for both parents passing the recessive allele, and for the 1 in 4.",
      },
      {
        question: "Discuss the arguments for and against screening embryos for genetic disorders.",
        answer:
          "In favour: it can prevent a child being born with a painful, life-shortening condition, allows parents to prepare or make an informed choice, and reduces the long-term cost of treatment to health services. Against: it may lead to the termination of embryos, which some people believe is wrong; the tests themselves carry a small risk to the pregnancy; and there is a concern that the same technology could be used to select non-medical characteristics such as appearance or intelligence. Mark this one yourself: full marks need genuine arguments on both sides and a reasoned conclusion.",
      },
      {
        question: "What does HOMOZYGOUS mean?",
        choices: [
          "Having two identical alleles for a gene",
          "Having two different alleles for a gene",
          "Having only one allele for a gene",
          "Having no alleles for a gene",
        ],
        accept: [
          "Having two identical alleles for a gene",
        ],
        answer: "Homozygous means both alleles are the same, such as BB or bb. Heterozygous means two different alleles, such as Bb.",
      },
      {
        question: "A cross between two heterozygous parents (Bb x Bb) gives what ratio of phenotypes?",
        choices: [
          "3 dominant to 1 recessive",
          "1 dominant to 1 recessive",
          "All dominant",
          "2 dominant to 2 recessive",
        ],
        accept: [
          "3 dominant to 1 recessive",
        ],
        answer: "The Punnett square gives BB, Bb, Bb, bb — three showing the dominant phenotype to one recessive. Note the GENOTYPE ratio is 1:2:1.",
      },
      {
        question: "Which pair of sex chromosomes does a human male have?",
        choices: [
          "XY",
          "XX",
          "YY",
          "XO",
        ],
        accept: [
          "XY",
        ],
        answer: "Males are XY and females XX. Since the father supplies either X or Y, it is the father's gamete that determines the sex.",
      },
      {
        question: "A recessive disorder appears in a child whose parents are both unaffected. This means the parents are:",
        choices: [
          "Both carriers",
          "Both homozygous dominant",
          "Both homozygous recessive",
          "Unrelated to the condition",
        ],
        accept: [
          "Both carriers",
        ],
        answer: "Each parent must be heterozygous, carrying one recessive allele without showing the condition. Cystic fibrosis is inherited this way.",
      },
      {
        question: "Which term describes the physical characteristics an organism actually shows?",
        choices: [
          "Phenotype",
          "Genotype",
          "Allele",
          "Gamete",
        ],
        accept: [
          "Phenotype",
        ],
        answer: "Genotype is the combination of alleles; phenotype is what you observe. The same phenotype can come from more than one genotype.",
      },
      {
        question: "In pea plants tall (T) is dominant to short (t). State the phenotype of a plant with the genotype Tt.",
        accept: [
          "tall",
        ],
        answer: "One copy of a dominant allele is enough for it to be expressed, so a Tt plant is tall. Only tt plants are short.",
      },
      {
        question: "Two pea plants with the genotype Tt are crossed, where tall (T) is dominant to short (t). Calculate the percentage of offspring expected to be short.",
        accept: [
          "25",
          "25%",
        ],
        answer: "The Punnett square gives TT, Tt, Tt, tt. Only tt is short, so 1 box in 4, which is 25%.",
      },
      {
        question: "A homozygous dominant pea plant is crossed with a homozygous recessive one. State whether the offspring are homozygous or heterozygous.",
        accept: [
          "heterozygous",
          "they are heterozygous",
          "all heterozygous",
        ],
        answer: "One parent can only give a dominant allele and the other can only give a recessive one, so every offspring receives one of each. All of them are heterozygous, and all show the dominant phenotype.",
      },
      {
        question: "Polydactyly is caused by a dominant allele D. A person with the genotype Dd has a child with someone whose genotype is dd. What is the chance the child has polydactyly?",
        choices: [
          "50%",
          "25%",
          "75%",
          "0%",
          "100%",
        ],
        accept: [
          "50%",
        ],
        answer: "The dd parent can only pass on d. The Dd parent passes D half the time, so half the children are Dd and have polydactyly, and half are dd and do not.",
      },
      {
        question: "A couple already have three girls. Calculate the percentage chance that their next child is a boy.",
        accept: [
          "50",
          "50%",
        ],
        answer: "The egg always carries X and the sperm carries X or Y with equal chance, so each pregnancy is an independent 50:50. Previous children change nothing — the gametes have no memory.",
      },
      {
        question: "A man with cystic fibrosis (ff) has children with a woman who is homozygous dominant (FF). Work out the percentage of their children expected to have cystic fibrosis.",
        accept: [
          "0",
          "0%",
          "none",
          "zero",
        ],
        answer: "The father can only pass on f and the mother can only pass on F, so every child is Ff. Cystic fibrosis is recessive and needs two copies, so none of the children has it — though every one of them is a carrier.",
      },
      {
        question: "Two carriers of cystic fibrosis have two children. Calculate the percentage probability that BOTH children have the disorder.",
        accept: [
          "6.25",
          "6.25%",
        ],
        answer: "Each child independently has a 1 in 4 chance, so both is 1/4 × 1/4 = 1/16. As a percentage that is 6.25%. Multiplying is right because the two pregnancies are independent events.",
      },
      {
        question: "Two carriers of cystic fibrosis have a child who does NOT have the disorder. Give, as a fraction, the probability that this child is a carrier.",
        accept: [
          "2/3",
          "two thirds",
        ],
        answer: "The Punnett square gives FF, Ff, Ff, ff. Knowing the child is unaffected rules out ff, leaving three equally likely outcomes, of which two are carriers. So the probability is 2/3, not 1/2 — information about the phenotype changes the odds.",
      },
      {
        question: "In a family tree, a mother and father both have polydactyly, which is caused by a dominant allele, but their daughter does not have it. State whether the mother is homozygous dominant, heterozygous or homozygous recessive.",
        accept: [
          "heterozygous",
          "she is heterozygous",
          "the mother is heterozygous",
        ],
        answer: "Heterozygous. The daughter does not have polydactyly, so both of her alleles must be recessive, and she got one of them from her mother. The mother has polydactyly, so her other allele must be dominant. One of each makes her heterozygous. In a family tree, always start from the person with the recessive phenotype, because you know both of their alleles for certain.",
      },
      {
        question: "A cross using alleles B and b gives 400 offspring: 302 show the dominant phenotype and 98 the recessive. State whether each parent was homozygous or heterozygous.",
        accept: [
          "both heterozygous",
          "heterozygous",
          "they are both heterozygous",
          "both were heterozygous",
          "both parents were heterozygous",
        ],
        answer: "302 : 98 is very close to 3 : 1, and the only cross giving a 3 : 1 phenotype ratio is heterozygous × heterozygous. The numbers are not exactly 300 : 100 because inheritance is a probability, and real samples scatter around the expected ratio.",
      },
      {
        question: "A woman whose father had cystic fibrosis does not have the disorder herself. She has children with a man who is a known carrier. Calculate the percentage chance that their first child has cystic fibrosis.",
        accept: [
          "25",
          "25%",
        ],
        answer: "Her father was ff, so she must have inherited one f from him; as she is unaffected she must be Ff. The father of the child is Ff too, so the cross is Ff × Ff, which gives a 1 in 4 chance of ff — 25%.",
      },
      {
        question: "Explain why a Punnett square gives a probability rather than a prediction of what will actually happen in a family.",
        answer: "A Punnett square shows the four equally likely combinations each fertilisation could produce, so a 1 in 4 box means each pregnancy independently has a 25% chance. Which sperm reaches the egg is random, and a previous child has no influence on the next. So two carrier parents can easily have four affected children or none at all — the ratio only emerges reliably across very large numbers of offspring. (Mark this one yourself.)",
      },
      {
        question: "Explain why a dominant disorder such as polydactyly cannot be carried silently, but a recessive one such as cystic fibrosis can.",
        answer: "A dominant allele is expressed whenever it is present, so anyone carrying even one copy shows the condition and can be identified. A recessive allele is only expressed when both copies are recessive, so a heterozygous person has a working allele that masks it and shows no symptoms at all. That person is a carrier, and the allele can pass down several generations unnoticed until two carriers happen to have children together. (Mark this one yourself.)",
      },
      {
        question: "Explain why roughly equal numbers of boys and girls are born, referring to gametes.",
        answer: "Every egg carries an X chromosome, so the mother contributes the same thing every time. The father makes equal numbers of X-carrying and Y-carrying sperm during meiosis, and which type fertilises the egg is random. An XX × XY Punnett square therefore gives two XX and two XY, a 50:50 chance at every fertilisation, which averages out to a near-equal ratio across a whole population. (Mark this one yourself.)",
      },
      {
        question: "Explain the difference between genotype and phenotype, and why two people with the same phenotype may have different genotypes.",
        answer: "The genotype is the combination of alleles an organism carries; the phenotype is the characteristic you can actually observe. Because a dominant allele masks a recessive one, both a homozygous dominant BB individual and a heterozygous Bb individual show exactly the same characteristic. So the same phenotype can hide two different genotypes, which is why family history and test crosses are needed to work out what someone is carrying. (Mark this one yourself.)",
      },
      {
        question: "Bb × Bb. What fraction of the offspring are expected to be bb?",
        choices: [
          "1/2",
          "1/4",
          "3/4",
          "0",
        ],
        accept: [
          "1/4",
        ],
        answer: "1/4, because the Punnett square gives BB, Bb, Bb and bb — one box in four is bb.",
      },
      {
        question: "Bb × bb. What is the expected ratio of dominant to recessive phenotype?",
        choices: [
          "3:1",
          "1:3",
          "1:1",
          "All dominant",
        ],
        accept: [
          "1:1",
        ],
        answer: "1:1, because the square gives Bb, Bb, bb, bb — two dominant phenotypes to two recessive.",
      },
      {
        question: "Which word describes the genotype Bb?",
        choices: [
          "Homozygous",
          "Heterozygous",
          "Recessive",
          "Phenotype",
        ],
        accept: [
          "Heterozygous",
        ],
        answer: "Heterozygous, because the two alleles are different; BB or bb would be homozygous.",
      },
      {
        question: "How many copies of a recessive allele are needed for it to be expressed?",
        choices: [
          "1",
          "2",
          "3",
          "4",
        ],
        accept: [
          "2",
        ],
        answer: "2 — a recessive allele only shows when both alleles are recessive, such as ff.",
      },
      {
        question: "What does polydactyly cause?",
        choices: [
          "Sticky mucus in lungs",
          "Extra fingers or toes",
          "Colour blindness",
          "Short height",
        ],
        accept: [
          "Extra fingers or toes",
        ],
        answer: "Extra fingers or toes; it is caused by a dominant allele, so one copy is enough to have it.",
      },
      {
        question: "Which body systems does cystic fibrosis mainly affect?",
        choices: [
          "Heart and kidneys",
          "Brain and nerves",
          "Lungs and digestion",
          "Skin and bones",
        ],
        accept: [
          "Lungs and digestion",
        ],
        answer: "Lungs and digestion — it is a disorder of cell membranes caused by a recessive allele.",
      },
      {
        question: "XX × XY: what percentage of offspring are expected to be XX?",
        choices: [
          "25%",
          "50%",
          "75%",
          "100%",
        ],
        accept: [
          "50%",
        ],
        answer: "50%, because the Punnett square gives XX, XX, XY, XY — two of the four boxes are XX.",
      },
      {
        question: "Which sex chromosome can a human sperm cell carry?",
        choices: [
          "X only",
          "Y only",
          "X or Y",
          "Both X and Y",
        ],
        accept: [
          "X or Y",
        ],
        answer: "X or Y — every egg carries an X, so the sperm decides whether the baby is XX or XY.",
      },
      {
        question: "How many PAIRS of chromosomes are in a human body cell?",
        choices: [
          "46",
          "23",
          "22",
          "24",
        ],
        accept: [
          "23",
        ],
        answer: "23 pairs (46 chromosomes in total); the 23rd pair are the sex chromosomes.",
      },
      {
        question: "Ff × FF: what percentage of children are expected to have cystic fibrosis?",
        choices: [
          "25%",
          "50%",
          "100%",
          "0%",
        ],
        accept: [
          "0%",
        ],
        answer: "0%, because every child gets an F from the FF parent, so none can be ff — though half may be carriers.",
      },
      {
        question: "Dd × Dd (polydactyly). What fraction of children are expected to have it?",
        choices: [
          "1/4",
          "1/2",
          "3/4",
          "All of them",
        ],
        accept: [
          "3/4",
        ],
        answer: "3/4, because DD, Dd and Dd all have polydactyly (dominant); only dd, 1 box in 4, does not.",
      },
      {
        question: "Which word means the combination of alleles an organism has?",
        choices: [
          "Phenotype",
          "Genotype",
          "Genome",
          "Gamete",
        ],
        accept: [
          "Genotype",
        ],
        answer: "Genotype — e.g. Bb; the phenotype is the characteristic you can observe, such as brown eyes.",
      },
      {
        question: "Short (t) is recessive to tall (T). What is the phenotype of tt?",
        choices: [
          "Tall",
          "Medium",
          "Short",
          "A carrier",
        ],
        accept: [
          "Short",
        ],
        answer: "Short, because tt has no dominant T allele, so the recessive allele is expressed.",
      },
      {
        question: "Embryos can be screened for genetic disorders during which treatment?",
        choices: [
          "Vaccination",
          "IVF",
          "Dialysis",
          "Chemotherapy",
        ],
        accept: [
          "IVF",
        ],
        answer: "IVF — embryos are tested before one is implanted; unborn babies can also be tested during pregnancy.",
      },
      {
        question: "Which is an argument FOR screening embryos?",
        choices: [
          "Risk to the pregnancy",
          "Could end a pregnancy",
          "Choosing other traits",
          "Reduces suffering",
        ],
        accept: [
          "Reduces suffering",
        ],
        answer: "Reduces suffering — it can prevent a painful disorder; the other three are arguments against screening.",
      },
      {
        question: "Most human characteristics, like height, are controlled by what?",
        choices: [
          "A single gene",
          "Several genes",
          "One allele",
          "Sex chromosomes",
        ],
        accept: [
          "Several genes",
        ],
        answer: "Most characteristics come from several genes interacting, often with the environment too. Only a few, like cystic fibrosis, are controlled by a single gene.",
      },
      {
        question: "A person has the genotype ff for the cystic fibrosis gene. Which describes them?",
        choices: [
          "Is a carrier",
          "Has cystic fibrosis",
          "Is unaffected",
          "Has polydactyly",
        ],
        accept: [
          "Has cystic fibrosis",
        ],
        answer: "Cystic fibrosis is recessive, so two copies (ff) cause the disorder. Ff is a carrier with no symptoms, and FF is unaffected and not a carrier.",
      },
      {
        question: "How many alleles of each gene does a human gamete carry?",
        choices: [
          "Two",
          "Four",
          "One",
          "23",
        ],
        accept: [
          "One",
        ],
        answer: "Gametes are made by meiosis, so they carry one allele of each gene. Fertilisation then gives the offspring two alleles, one from each parent.",
      },
      {
        question: "What fraction of a person's alleles were inherited from their mother?",
        choices: [
          "A quarter",
          "Half",
          "Three-quarters",
          "All of them",
        ],
        accept: [
          "Half",
        ],
        answer: "The egg and the sperm each bring 23 chromosomes, so half of a person's alleles come from each parent.",
      },
      {
        question: "Bb × BB. What percentage of the offspring are expected to be heterozygous?",
        choices: [
          "25%",
          "50%",
          "75%",
          "100%",
        ],
        accept: [
          "50%",
        ],
        answer: "BB only gives B gametes; Bb gives B or b equally. So offspring are half BB and half Bb: 50% heterozygous, though all show the dominant phenotype.",
      },
      {
        question: "Which inherited disorder is a disorder of cell membranes?",
        choices: [
          "Polydactyly",
          "Type 1 diabetes",
          "Haemophilia",
          "Cystic fibrosis",
        ],
        accept: [
          "Cystic fibrosis",
        ],
        answer: "Cystic fibrosis affects cell membranes, so thick, sticky mucus builds up in the lungs and digestive system. Polydactyly causes extra fingers or toes.",
      },
      {
        question: "The 'units' Mendel said were inherited from parents are now called what?",
        choices: [
          "Gametes",
          "Nuclei",
          "Genes",
          "Proteins",
        ],
        accept: [
          "Genes",
        ],
        answer: "Mendel's pea experiments showed characteristics pass on in separate 'units'; we now call them genes. Gametes are the sex cells that carry them.",
      },
      {
        question: "Polydactyly is caused by a dominant allele. A person without it must be what?",
        choices: [
          "Heterozygous",
          "Homozygous dominant",
          "A carrier",
          "Homozygous recessive",
        ],
        accept: [
          "Homozygous recessive",
        ],
        answer: "One dominant allele is enough to cause polydactyly, so anyone without it has two recessive alleles (dd). Dominant disorders cannot have symptom-free carriers.",
      },
      {
        question: "Which organism did Mendel use in his breeding experiments?",
        choices: [
          "Fruit flies",
          "Mice",
          "Pea plants",
          "Wheat",
        ],
        accept: [
          "Pea plants",
        ],
        answer: "Mendel crossed pea plants in the mid-1800s and showed traits are passed on as separate units, now called genes. His work was only recognised after his death.",
      },
      {
        question: "Which sex chromosome does every human egg cell carry?",
        choices: [
          "X or Y",
          "Y",
          "Both X and Y",
          "X",
        ],
        accept: [
          "X",
        ],
        answer: "A woman is XX, so every egg carries an X. Sperm carry either X or Y, which is why the father's gamete decides the baby's sex.",
      },
    ],
    misconceptions: [
      {
        wrong: "Genotype and phenotype mean the same thing.",
        right:
          "Genotype is the alleles you carry (Bb); phenotype is the characteristic that results (brown eyes). Questions ask for one specifically.",
      },
      {
        wrong: "A 1 in 4 chance means one of every four children will be affected.",
        right:
          "It is a probability applying independently to each child. All four could be affected, or none at all.",
      },
      {
        wrong: "Dominant means the allele is more common in the population.",
        right:
          "It means it is expressed when present. Polydactyly is dominant and rare; many recessive alleles are extremely common.",
      },
      {
        wrong: "The mother determines the sex of the baby.",
        right:
          "Every egg carries an X. The sperm carries X or Y, so the father's gamete determines it.",
      },
      {
        wrong: "Carriers have a mild form of the disorder.",
        right:
          "A carrier is heterozygous and is completely unaffected. They simply have one copy of the recessive allele to pass on.",
      },
    ],
  },

  "biology/variation-and-evolution": {
    summary:
      "Evolution is the single idea that ties the whole of Biology together. This topic covers where variation comes from, how natural selection turns it into adaptation over enormous stretches of time, the evidence that convinced biologists, and speciation — how one species becomes two. Speciation is in Separate Biology only, not Combined Science.",
    keyFacts: [
      {
        heading: "Variation",
        points: [
          "Differences between individuals of the same species arise from GENES, the ENVIRONMENT, or both together.",
          "Genetic variation comes from meiosis, the random fusion of gametes at fertilisation, and MUTATION.",
          "A MUTATION is a random change in DNA. Most have no effect at all on the phenotype.",
          "A few mutations change the protein enough to alter the phenotype.",
          "Very rarely, a mutation gives an advantage — and that is the raw material natural selection works on.",
        ],
      },
      {
        heading: "Natural selection",
        diagrams: [
          "natural-selection",
        ],
        points: [
          "Individuals within a species show variation.",
          "Those with characteristics best suited to the environment are more likely to SURVIVE.",
          "Survivors are more likely to BREED and pass on the alleles for those characteristics.",
          "Over many generations the beneficial alleles become more common in the population.",
          "Given enough time this changes the species — which is evolution.",
          "Darwin published 'On the Origin of Species' in 1859; the theory was accepted only slowly.",
        ],
      },
      {
        heading: "Evidence and objections",
        points: [
          "FOSSILS show how organisms have changed over millions of years.",
          "The fossil record is incomplete, because soft-bodied organisms rarely fossilise and many fossils have been destroyed.",
          "ANTIBIOTIC RESISTANCE in bacteria is evolution observable within a human lifetime.",
          "Darwin's theory was resisted because it conflicted with religious belief, there was little evidence at first, and genes were not yet understood.",
          "LAMARCK proposed that characteristics acquired during life are inherited — a giraffe stretching its neck. This was shown to be wrong.",
          "Mendel's work on inheritance, done in the 1860s, was not recognised until after his death, which delayed acceptance further.",
        ],
      },
      {
        heading: "Antibiotic resistance",
        points: [
          "A random mutation makes one bacterium resistant to an antibiotic.",
          "When the antibiotic is used, non-resistant bacteria die but the resistant one survives.",
          "With the competition removed it reproduces rapidly, and the whole population becomes resistant.",
          "Slowing it down: do not prescribe antibiotics for viral infections or minor conditions, and always FINISH the course.",
          "Finishing the course matters because stopping early leaves the partly-resistant bacteria alive to multiply.",
          "MRSA is the standard example, and developing new antibiotics is slow and expensive.",
        ],
      },
      {
        heading: "Speciation",
        points: [
          "A SPECIES is a group whose members can breed together to produce FERTILE offspring.",
          "Speciation begins when two populations of one species become ISOLATED, so they can no longer interbreed.",
          "The two populations experience different conditions, so natural selection favours different characteristics in each.",
          "Over many generations they become so genetically different that, even if reunited, they can no longer produce fertile offspring.",
          "At that point they are two separate species.",
          "Speciation is examined on both tiers, but only in Separate Biology, not Combined Science.",
        ],
      },
    ],
    flashcards: [
      { term: "Variation", definition: "Differences between individuals of the same species, caused by genes, environment or both." },
      { term: "Mutation", definition: "A random change in DNA. Most have no effect on the phenotype." },
      { term: "Natural selection", definition: "The process by which individuals best suited to their environment survive, breed and pass on their alleles." },
      { term: "Evolution", definition: "The change in the inherited characteristics of a population over time through natural selection." },
      { term: "Adaptation", definition: "A characteristic that makes an organism better suited to its environment." },
      { term: "Fossil", definition: "The preserved remains or traces of an organism from millions of years ago." },
      { term: "Fossil record", definition: "The collected evidence from fossils, which is incomplete because soft tissue rarely fossilises." },
      { term: "Antibiotic resistance", definition: "When bacteria evolve so that an antibiotic no longer kills them." },
      { term: "MRSA", definition: "A strain of bacteria resistant to many antibiotics, and the standard example of resistance." },
      { term: "Lamarck", definition: "A scientist who wrongly proposed that characteristics acquired during an organism's life are inherited." },
      { term: "Darwin", definition: "The scientist who proposed evolution by natural selection, publishing On the Origin of Species in 1859." },
      { term: "Species", definition: "A group of organisms that can breed together to produce fertile offspring." },
      { term: "Speciation", definition: "The formation of a new species when isolated populations become too different to interbreed. Separate Biology only." },
      { term: "Isolation", definition: "When two populations are separated so they can no longer interbreed — the first step in speciation." },
      { term: "Extinction", definition: "When no individuals of a species remain anywhere." },
    ],
    examTips: [
      {
        tip: "Write natural selection as four steps, in order",
        detail:
          "Variation exists → the best suited survive → they breed and pass on alleles → the alleles become more common. Each step carries a mark.",
      },
      {
        tip: "Individuals do NOT adapt — populations evolve",
        detail:
          "A bacterium does not become resistant because it met an antibiotic. It was already resistant by chance mutation, and it survived. This is the most examined misunderstanding in the topic.",
      },
      {
        tip: "Say 'more likely to survive', not 'will survive'",
        detail:
          "Natural selection works on probabilities. Absolute language loses marks in the higher bands.",
      },
      {
        tip: "Explain the fossil record's gaps",
        detail:
          "Soft-bodied organisms rarely fossilise, many fossils have been destroyed by geological activity, and many remain undiscovered. Any one of the three scores.",
      },
      {
        tip: "Know WHY Darwin was resisted",
        detail:
          "It conflicted with religious belief, the evidence was thin at first, and the mechanism of inheritance was unknown. Three separate reasons, three possible marks.",
      },
      {
        tip: "Speciation needs ISOLATION first",
        detail:
          "Isolation, then different selection pressures, then genetic difference, then inability to produce fertile offspring.",
      },
    ],
    practice: [
      {
        question: "What is a random change in DNA called?",
        accept: ["mutation", "a mutation", "mutations"],
        answer:
          "A mutation. Most have no effect on the phenotype at all; very rarely one gives an advantage, and that is what natural selection can act on.",
      },
      {
        question: "Who published 'On the Origin of Species'?",
        accept: ["darwin", "charles darwin"],
        answer:
          "Charles Darwin, in 1859. His theory was accepted only slowly, partly because the mechanism of inheritance was not yet understood.",
      },
      {
        question: "In which year was 'On the Origin of Species' published? Give the number only.",
        accept: ["1859"],
        answer:
          "1859. Mendel's work on inheritance came a few years later but went unrecognised until after his death, which delayed acceptance of Darwin's theory.",
      },
      {
        question: "Which scientist wrongly proposed that characteristics acquired during life are inherited?",
        accept: ["lamarck", "jean-baptiste lamarck"],
        answer:
          "Lamarck. His giraffe stretching its neck and passing on a longer neck is the standard example of why the idea fails.",
      },
      {
        question: "What is a group of organisms that can breed to produce fertile offspring called?",
        accept: ["species", "a species"],
        answer:
          "A species. The word FERTILE matters: a horse and a donkey can breed, but the mule is infertile, so they remain separate species.",
      },
      {
        question: "What is the formation of a new species called?",
        accept: ["speciation"],
        answer:
          "Speciation. It begins with isolation, then different selection pressures act on each population until they can no longer interbreed.",
      },
      {
        question: "What must happen to two populations FIRST for speciation to begin?",
        accept: ["isolation", "isolated", "separated", "become isolated", "geographical isolation"],
        answer:
          "They must become isolated, so they can no longer interbreed. Only then can natural selection push them in different directions.",
      },
      {
        question: "What is the main evidence from the distant past for evolution?",
        accept: ["fossils", "fossil record", "the fossil record", "fossil"],
        answer:
          "Fossils. The record is incomplete, though — soft-bodied organisms rarely fossilise, and many fossils have been destroyed or not yet found.",
      },
      {
        question: "Give one reason the fossil record is incomplete.",
        accept: ["soft bodies", "soft tissue", "destroyed", "not found", "undiscovered", "geological activity", "soft bodied organisms", "decay"],
        answer:
          "Soft-bodied organisms rarely fossilise, many fossils have been destroyed by geological activity, and many are still undiscovered.",
      },
      {
        question: "What example of evolution can be observed within a human lifetime?",
        accept: ["antibiotic resistance", "resistance", "bacteria", "mrsa", "antibiotic resistant bacteria"],
        answer:
          "Antibiotic resistance in bacteria. They reproduce so fast that natural selection produces visible change in months rather than millennia.",
      },
      {
        question: "Give one way to slow the development of antibiotic resistance.",
        accept: ["finish the course", "dont prescribe for viruses", "fewer prescriptions", "complete the course", "only when necessary", "not for viral infections", "reduce use"],
        answer:
          "Finish the whole course, and do not prescribe antibiotics for viral or minor infections. Stopping early leaves the hardiest bacteria alive to multiply.",
      },
      {
        question: "What is a strain of bacteria resistant to many antibiotics, often used as the standard example, called?",
        accept: ["mrsa"],
        answer:
          "MRSA. Developing new antibiotics is slow and expensive, which is why slowing resistance matters so much.",
      },
      {
        question: "True or false: bacteria become resistant because the antibiotic makes them change.",
        accept: ["false", "f"],
        answer:
          "False, and this is the most examined misunderstanding in the topic. A random mutation makes one bacterium resistant BEFORE the antibiotic arrives; the antibiotic then kills the rest.",
      },
      {
        question: "What is it called when no individuals of a species remain anywhere?",
        accept: ["extinction", "extinct"],
        answer:
          "Extinction. Causes include a changing environment, a new predator or disease, a catastrophic event, or competition from another species.",
      },
      {
        question: "Explain how bacteria become resistant to an antibiotic. Write three or four sentences.",
        answer:
          "A random mutation in one bacterium's DNA happens to make it resistant to the antibiotic — this occurs by chance, before the antibiotic is used. When the antibiotic is then given, the non-resistant bacteria are killed but the resistant one survives. With its competitors gone it reproduces rapidly, and since bacteria divide very quickly the whole population soon carries the resistant allele. The important point is that the antibiotic does not CAUSE the resistance; it selects for a mutation that was already there. Mark this one yourself: the last sentence is the one that separates a good answer from a top one.",
      },
      {
        question: "Explain why Darwin's theory of evolution was only slowly accepted.",
        answer:
          "It challenged the widely held religious belief that God created all life, so many people rejected it on principle. There was also very little evidence when he published: the fossil record was patchy and no transitional forms were known. Most importantly, nobody yet understood how characteristics were inherited — Mendel's work on genetics was done in the 1860s but not recognised until decades later — so Darwin could not explain the mechanism by which variation was passed on. Mark this one yourself: three distinct reasons is full marks; religion alone is not enough.",
      },
      {
        question: "Who proposed the theory of evolution by natural selection?",
        choices: [
          "Charles Darwin",
          "Gregor Mendel",
          "Alfred Wallace alone",
          "Jean-Baptiste Lamarck",
        ],
        accept: [
          "Charles Darwin",
        ],
        answer: "Darwin published On the Origin of Species in 1859. Wallace reached similar conclusions independently and the two presented jointly, but the theory is credited to Darwin.",
      },
      {
        question: "Which statement describes natural selection correctly?",
        choices: [
          "Individuals best suited to the environment are more likely to survive and reproduce",
          "Individuals change their bodies to suit the environment and pass this on",
          "All individuals in a population change together",
          "Organisms choose which characteristics to pass on",
        ],
        accept: [
          "Individuals best suited to the environment are more likely to survive and reproduce",
        ],
        answer: "Variation already exists; the environment selects. Individuals do not adapt themselves during their lifetime and pass that on — that is the Lamarckian error.",
      },
      {
        question: "What causes the variation that natural selection acts on?",
        choices: [
          "Mutations and sexual reproduction",
          "Only the environment",
          "Only diet",
          "Deliberate change by the organism",
        ],
        accept: [
          "Mutations and sexual reproduction",
        ],
        answer: "Mutations create new alleles and sexual reproduction shuffles existing ones. Environmental factors cause variation that is not inherited.",
      },
      {
        question: "How do bacteria become resistant to antibiotics?",
        choices: [
          "A random mutation makes some resistant, and these survive and reproduce",
          "The bacteria decide to resist the antibiotic",
          "Antibiotics create the resistance gene",
          "All bacteria become resistant at the same time",
        ],
        accept: [
          "A random mutation makes some resistant, and these survive and reproduce",
        ],
        answer: "The mutation comes first and is random; the antibiotic then selects for it. This is natural selection happening fast enough to observe.",
      },
      {
        question: "What is SELECTIVE breeding?",
        choices: [
          "Humans choosing which organisms reproduce to develop desired characteristics",
          "Organisms choosing their own mates",
          "Transferring genes between species",
          "Producing genetically identical clones",
        ],
        accept: [
          "Humans choosing which organisms reproduce to develop desired characteristics",
        ],
        answer: "Selective breeding is artificial selection over generations. Transferring genes between species is genetic engineering, which is different.",
      },
      {
        question: "A culture of 2,000 bacteria is treated with an antibiotic and 4 cells survive. Calculate the percentage of the original population that was resistant.",
        accept: [
          "0.2",
          "0.2%",
        ],
        answer: "4 ÷ 2000 × 100 = 0.2%. Those few cells were already resistant before the antibiotic arrived — the antibiotic selected them, it did not create them.",
      },
      {
        question: "'A giraffe stretched its neck reaching for leaves, and its offspring inherited the longer neck.' Name the scientist whose rejected theory this describes.",
        accept: [
          "lamarck",
          "lamarcks",
          "jean baptiste lamarck",
        ],
        answer: "This is Lamarck's idea of inherited acquired characteristics. It was shown to be wrong: changes made to a body during life do not alter the alleles in its gametes, so they are not passed on.",
      },
      {
        question: "Which of these is variation caused by the environment alone?",
        choices: [
          "A scar from an accident",
          "Eye colour",
          "Blood group",
          "Natural hair colour",
          "Biological sex",
        ],
        accept: [
          "a scar from an accident",
        ],
        answer: "A scar is caused entirely by what happened to the individual and is not coded for by any allele. The other four are determined by genes inherited at fertilisation.",
      },
      {
        question: "A mutation changes a single base in a stretch of DNA that does not code for any protein. State the most likely effect on the organism's phenotype.", higherOnly: true,
        accept: [
          "none",
          "no effect",
          "nothing",
          "it has no effect",
          "no change",
          "none at all",
          "no effect at all",
        ],
        answer: "Most mutations have no effect on the phenotype, and a change outside any gene is very unlikely to alter a protein at all. Only the rare mutation that changes a protein enough to matter can be acted on by natural selection.",
      },
      {
        question: "Four resistant bacteria are left after an antibiotic course and divide every 30 minutes. Calculate how many there are after 6 hours.",
        accept: [
          "16384",
        ],
        answer: "6 hours = 360 minutes, so 360 ÷ 30 = 12 divisions. 4 × 2¹² = 4 × 4096 = 16 384. With the competition wiped out, the resistant strain takes over very quickly.",
      },
      {
        question: "A new river divides one population of beetles into two groups that can no longer meet. Name what this separation is called in the process of speciation.",
        accept: [
          "isolation",
          "geographical isolation",
          "geographic isolation",
        ],
        answer: "This is geographical isolation, the first step in speciation. Once the two groups can no longer interbreed, their gene pools are separate and natural selection can push them in different directions.",
      },
      {
        question: "MRSA made up 2% of a hospital's Staphylococcus samples in 1998 and 42% in 2004. Calculate the mean increase in percentage points per year.",
        accept: [
          "6.7",
          "6.67",
        ],
        answer: "Increase = 42 − 2 = 40 percentage points, over 1998 to 2004, which is 6 years. 40 ÷ 6 = 6.7 percentage points a year.",
      },
      {
        question: "A population of 1,000,000 bacteria contains a single resistant cell. An antibiotic kills every non-resistant cell, and the survivor then divides every 20 minutes. Calculate how long it takes to rebuild a population of 1,000,000, to the nearest hour.",
        accept: [
          "7",
        ],
        answer: "2¹⁹ = 524 288, which is not enough; 2²⁰ = 1 048 576, which is. That is 20 divisions, so 20 × 20 = 400 minutes = 6.7 hours, which is 7 hours to the nearest hour.",
      },
      {
        question: "A peppered moth population is 90% pale and 10% dark. After 50 years of soot-blackened bark it is 5% pale and 95% dark. Calculate the percentage increase in the dark form.",
        accept: [
          "850",
          "850%",
        ],
        answer: "Increase = 95 − 10 = 85 percentage points. As a percentage of the original 10: 85 ÷ 10 × 100 = 850%. Dark moths were better camouflaged on sooty bark, so more of them survived to breed.",
      },
      {
        question: "A patient stops taking an antibiotic after three days because they feel better. Name the group of bacteria most likely to be left alive to multiply.",
        accept: [
          "the most resistant",
          "most resistant",
          "the most resistant bacteria",
          "the partly resistant ones",
          "partly resistant",
          "the resistant ones",
          "resistant bacteria",
          "the resistant bacteria",
        ],
        answer: "The antibiotic kills the least resistant bacteria first, which is why the patient starts feeling better before the infection is cleared. Stopping early leaves the most resistant individuals alive with no competition, so they reproduce and the next infection is harder to treat.",
      },
      {
        question: "Two squirrel populations are separated by a canyon for 10,000 generations. When reunited they will mate, but their offspring are always sterile. State whether they are now one species or two.",
        accept: [
          "two species",
          "two",
          "2",
          "2 species",
        ],
        answer: "A species is defined by being able to breed and produce FERTILE offspring. Mating successfully is not enough — sterile offspring means the two gene pools can no longer mix, so speciation is complete and they are two separate species.",
      },
      {
        question: "Explain why antibiotic resistance is described as natural selection happening fast enough to watch.",
        answer: "Bacteria divide every twenty minutes or so and there are billions of them, so random mutations that happen to confer resistance appear regularly. When an antibiotic is used it kills the non-resistant bacteria, and the resistant ones survive, reproduce and pass the allele on with no competition. Within weeks the whole population can be resistant, so a process that takes millions of years in a large animal plays out in front of us — which is why it is such strong evidence for evolution. (Mark this one yourself.)",
      },
      {
        question: "Explain how one population of a species can become two separate species over time.",
        answer: "The population is first split so the two groups can no longer interbreed, for example by a mountain range, a new river or being carried to an island. The two environments differ, so natural selection favours different characteristics in each group, and different alleles become common in each population. Mutations also accumulate independently in the two gene pools, and after enough generations the groups are so genetically different that even if reunited they cannot produce fertile offspring — at which point they are two species. (Mark this one yourself.)",
      },
      {
        question: "Explain why most mutations make no difference to an organism.", higherOnly: true,
        answer: "Much of an organism's DNA does not code for protein at all, so a change there usually alters nothing. Even within a gene, several different base triplets can code for the same amino acid, so the protein often comes out identical, and a single changed amino acid far from the active or binding site frequently leaves the protein working normally. Only the small minority of mutations that change a protein's shape enough to change what it does can affect the phenotype, and rarer still is one that helps. (Mark this one yourself.)",
      },
      {
        question: "Explain what the fossil record can and cannot tell us about the history of life.",
        answer: "Fossils show that organisms alive in the distant past were different from those alive now, and that some groups changed gradually over millions of years, which is direct evidence that species are not fixed. But the record is badly incomplete: soft-bodied organisms almost never fossilise, most fossils that did form have been destroyed by heat, pressure or erosion, and many remain undiscovered. So it cannot show how life began, and gaps in a lineage are evidence of missing fossils rather than evidence against evolution. (Mark this one yourself.)",
      },
      {
        question: "Identical twins differ in body mass. What mainly causes this difference?",
        choices: [
          "Genes",
          "Environment",
          "Meiosis",
          "Fertilisation",
        ],
        accept: [
          "Environment",
        ],
        answer: "The environment — identical twins share the same genes, so differences like mass come from diet and lifestyle.",
      },
      {
        question: "Blood group is an example of which type of variation?",
        choices: [
          "Environmental",
          "Caused by diet",
          "Genetic",
          "Caused by injury",
        ],
        accept: [
          "Genetic",
        ],
        answer: "Genetic — your blood group is set by the alleles you inherit and is not changed by your surroundings.",
      },
      {
        question: "What effect do most mutations have on the phenotype?",
        choices: [
          "Harmful",
          "Beneficial",
          "No effect",
          "Always fatal",
        ],
        accept: [
          "No effect",
        ],
        answer: "No effect — most mutations do not change a protein enough to alter the phenotype; very rarely one helps.",
      },
      {
        question: "In natural selection, which individuals are most likely to survive?",
        choices: [
          "The strongest",
          "The largest",
          "The oldest",
          "The best adapted",
        ],
        accept: [
          "The best adapted",
        ],
        answer: "The best adapted to the environment — that may mean the best camouflaged or smallest, not the strongest.",
      },
      {
        question: "What must survivors do to pass on their useful alleles?",
        choices: [
          "Breed",
          "Migrate",
          "Hibernate",
          "Grow larger",
        ],
        accept: [
          "Breed",
        ],
        answer: "Breed — survivors reproduce and pass the alleles for their useful characteristics to their offspring.",
      },
      {
        question: "Whose work on inheritance went unrecognised until after his death?",
        choices: [
          "Darwin",
          "Lamarck",
          "Mendel",
          "Woese",
        ],
        accept: [
          "Mendel",
        ],
        answer: "Mendel — his 1860s work on inheritance was only recognised after he died, delaying acceptance of evolution.",
      },
      {
        question: "Which kind of organism rarely forms fossils?",
        choices: [
          "Hard-shelled",
          "Soft-bodied",
          "Bony",
          "Large",
        ],
        accept: [
          "Soft-bodied",
        ],
        answer: "Soft-bodied organisms — they decay before they can fossilise, one reason the fossil record is incomplete.",
      },
      {
        question: "What should a patient always do with a course of antibiotics?",
        choices: [
          "Stop when better",
          "Halve the dose",
          "Finish it",
          "Share it",
        ],
        accept: [
          "Finish it",
        ],
        answer: "Finish it — stopping early leaves the partly resistant bacteria alive to multiply.",
      },
      {
        question: "Antibiotics are useless against which kind of infection?",
        choices: [
          "Bacterial",
          "Viral",
          "Strep throat",
          "Infected cut",
        ],
        accept: [
          "Viral",
        ],
        answer: "Viral — antibiotics do not kill viruses, so using them only gives bacteria more chance to become resistant.",
      },
      {
        question: "Darwin's theory was resisted partly because it conflicted with what?",
        choices: [
          "DNA evidence",
          "Mendel's genetics",
          "Religious belief",
          "Lamarck's data",
        ],
        accept: [
          "Religious belief",
        ],
        answer: "Religious belief that God made all life; there was also little evidence at first and genes were not understood.",
      },
      {
        question: "After isolation, why do two populations evolve differently?",
        choices: [
          "Same mutations",
          "They interbreed",
          "Different conditions",
          "Lamarck's theory",
        ],
        accept: [
          "Different conditions",
        ],
        answer: "Different conditions, so natural selection favours different characteristics in each population.",
      },
      {
        question: "A horse and a donkey breed to give an infertile mule. How many species are involved?",
        choices: [
          "One species",
          "Two species",
          "Three species",
          "A subspecies",
        ],
        accept: [
          "Two species",
        ],
        answer: "Two species — horse and donkey; a species must produce FERTILE offspring, and the infertile mule is not a species.",
      },
      {
        question: "MRSA is a strain of bacteria resistant to which drugs?",
        choices: [
          "Vaccines",
          "Painkillers",
          "Antibiotics",
          "Antiseptics",
        ],
        accept: [
          "Antibiotics",
        ],
        answer: "Antibiotics — many of them; MRSA is the standard example of antibiotic resistance.",
      },
      {
        question: "Peppered moths became mostly dark where bark was sooty. What caused this?",
        choices: [
          "Moths chose dark",
          "Soot dyed them",
          "Natural selection",
          "Lamarckism",
        ],
        accept: [
          "Natural selection",
        ],
        answer: "Natural selection — dark moths were better camouflaged on sooty bark, so more survived and bred.",
      },
      {
        question: "Gradual change in a species through natural selection is called what?",
        choices: [
          "Mutation",
          "Extinction",
          "Cloning",
          "Evolution",
        ],
        accept: [
          "Evolution",
        ],
        answer: "Evolution — over many generations natural selection makes useful alleles more common, changing the species.",
      },
      {
        question: "Which scientist proposed natural selection independently, at the same time as Darwin?",
        choices: [
          "Lamarck",
          "Wallace",
          "Mendel",
          "Linnaeus",
        ],
        accept: [
          "Wallace",
        ],
        answer: "Alfred Russel Wallace reached the same idea and published with Darwin in 1858; he also worked on speciation. Lamarck's idea was inheritance of acquired traits.",
      },
      {
        question: "In many fossils, what has gradually replaced the hard parts of the organism?",
        choices: [
          "Minerals",
          "Ice",
          "Bacteria",
          "Water",
        ],
        accept: [
          "Minerals",
        ],
        answer: "Hard parts such as bones and shells are slowly replaced by minerals as they decay, forming rock. Ice preserves whole organisms because decay can't happen.",
      },
      {
        question: "Human height is an example of variation caused by what?",
        choices: [
          "Genes only",
          "Environment only",
          "Genes and environment",
          "Mutations only",
        ],
        accept: [
          "Genes and environment",
        ],
        answer: "Your genes set a range for height, but diet and health during growth affect where you end up in it. Blood group, by contrast, is genes only.",
      },
      {
        question: "What is a feature that helps an organism survive in its environment called?",
        choices: [
          "A mutation",
          "A variation",
          "An adaptation",
          "A selection",
        ],
        accept: [
          "An adaptation",
        ],
        answer: "An adaptation, like a cactus's spines, helps survival. A mutation is a change in DNA; only a few mutations ever lead to useful adaptations.",
      },
      {
        question: "Which of these could cause a species to become extinct?",
        choices: [
          "Seasonal migration",
          "Asexual reproduction",
          "A new disease",
          "Selective breeding",
        ],
        accept: [
          "A new disease",
        ],
        answer: "Extinction can follow new diseases, new predators, more successful competitors or big environmental changes. Migration, asexual reproduction and selective breeding don't wipe a species out.",
      },
      {
        question: "Life on Earth evolved from simple forms that first appeared more than how long ago?",
        choices: [
          "3 million years",
          "300 million years",
          "3 billion years",
          "30,000 years",
        ],
        accept: [
          "3 billion years",
        ],
        answer: "Simple life forms first developed over three billion years ago. 300 million years ago is far more recent, around the time of early reptiles.",
      },
      {
        question: "Why can bacteria evolve antibiotic resistance so quickly?",
        choices: [
          "They are very small",
          "They reproduce fast",
          "They have a nucleus",
          "They make antibiotics",
        ],
        accept: [
          "They reproduce fast",
        ],
        answer: "Bacteria can divide every 20 minutes or so, so a resistant mutant soon has millions of descendants. Bacteria do not have a nucleus.",
      },
      {
        question: "In undisturbed rock, where are the oldest fossils usually found?",
        choices: [
          "In the top layers",
          "In the deepest layers",
          "In the middle layers",
          "In every layer equally",
        ],
        accept: [
          "In the deepest layers",
        ],
        answer: "Rock layers build up over time, so deeper layers are older. Comparing fossils from deep to shallow shows how organisms changed.",
      },
      {
        question: "Which condition stops a dead organism decaying, so it may form a fossil?",
        choices: [
          "Warm and moist",
          "Lots of oxygen",
          "Many decomposers",
          "Lack of oxygen",
        ],
        accept: [
          "Lack of oxygen",
        ],
        answer: "Decomposers need oxygen, warmth and moisture. Where oxygen is missing (or it is too cold or acidic), decay cannot happen and the remains can be preserved.",
      },
      {
        question: "Footprints, burrows and root traces preserved in rock are all types of what?",
        choices: [
          "Minerals",
          "Fossils",
          "Sediments",
          "Mutations",
        ],
        accept: [
          "Fossils",
        ],
        answer: "Fossils are any remains or traces of organisms from long ago, preserved in rock, so footprints and burrows count as well as bones and shells.",
      },
    ],
    misconceptions: [
      {
        wrong: "Organisms adapt during their lifetime and pass the change on.",
        right:
          "That is Lamarck's idea, and it is wrong. Variation exists by chance BEFORE selection acts; individuals do not change to suit the environment.",
      },
      {
        wrong: "Antibiotics make bacteria become resistant.",
        right:
          "The mutation happens randomly first. The antibiotic then kills everything except the bacterium that already had it, which is selection, not cause.",
      },
      {
        wrong: "Evolution has a goal and organisms are becoming more advanced.",
        right:
          "Natural selection favours whatever works in the current environment. Change the environment and yesterday's advantage becomes today's handicap.",
      },
      {
        wrong: "The strongest always survive.",
        right:
          "It is the best SUITED to the environment, which can mean smallest, best camouflaged or most resistant to disease. 'Strongest' is a misreading.",
      },
      {
        wrong: "Two organisms that can breed are the same species.",
        right:
          "The offspring must be FERTILE. A horse and donkey produce a mule, which cannot reproduce, so they remain separate species.",
      },
    ],
  },

  "biology/classification-and-selection": {
    summary:
      "Classification is how biologists organise millions of species into a system that reflects how they are actually related. This topic covers the traditional system and how DNA changed it, evolutionary trees, and selective breeding and genetic engineering — where humans do deliberately what natural selection does slowly.",
    keyFacts: [
      {
        heading: "Traditional classification",
        diagrams: [
          "classification-hierarchy",
        ],
        points: [
          "LINNAEUS classified organisms by their structure and characteristics.",
          "His groups run: kingdom, phylum, class, order, family, genus, species.",
          "The BINOMIAL name uses the genus and species, in italics, with the genus capitalised — Homo sapiens.",
          "Binomial naming means every scientist worldwide uses the same name for the same organism.",
          "This system was built on visible features, which is why improved microscopes and biochemistry later forced changes.",
        ],
      },
      {
        heading: "The three-domain system",
        points: [
          "CARL WOESE proposed three domains using RNA sequencing rather than appearance.",
          "ARCHAEA — primitive bacteria, often living in extreme environments.",
          "BACTERIA — true bacteria.",
          "EUKARYOTA — everything with a nucleus: protists, fungi, plants and animals.",
          "The change happened because new evidence — chemical analysis and DNA — revealed relationships appearance had hidden.",
          "This is a good example of a scientific model changing when better evidence arrives.",
        ],
      },
      {
        heading: "Evolutionary trees",
        points: [
          "An evolutionary tree shows how closely species are related and when they shared a common ancestor.",
          "Living organisms are placed using DNA evidence; extinct ones using fossils.",
          "A branch point is a COMMON ANCESTOR.",
          "The closer together two species branch, the more recently they diverged and the more closely related they are.",
          "Reading a tree correctly is a common exam question — count back to the shared branch point, not across the page.",
        ],
      },
      {
        heading: "Selective breeding and genetic engineering",
        points: [
          "SELECTIVE BREEDING: choose parents with the desired characteristic, breed them, then repeat over many generations.",
          "Used for disease resistance in crops, high milk yield in cattle, gentle temperament in dogs, large flowers.",
          "Risk: it reduces the gene pool, so a population becomes vulnerable to disease and to inherited defects.",
          "GENETIC ENGINEERING: a gene from one organism is transferred into the genome of another. (Higher tier: enzymes cut out the gene and a vector, such as a plasmid or virus, carries it in.)",
          "Examples: bacteria producing human insulin, crops resistant to insects or herbicide, crops with added vitamins.",
          "Concerns: effects on wild flowers and insects, unknown long-term health effects, and whether it is right to alter genomes at all.",
        ],
      },
    ],
    flashcards: [
      { term: "Classification", definition: "Organising living things into groups based on how closely they are related." },
      { term: "Linnaeus", definition: "The scientist who classified organisms by structure into kingdom, phylum, class, order, family, genus and species." },
      { term: "Binomial name", definition: "The two-part scientific name of an organism, using its genus and species." },
      { term: "Genus", definition: "The classification group just above species, and the first part of a binomial name." },
      { term: "Three-domain system", definition: "Woese's classification into Archaea, Bacteria and Eukaryota, based on RNA sequencing." },
      { term: "Archaea", definition: "Primitive single-celled organisms, often found in extreme environments." },
      { term: "Eukaryota", definition: "The domain containing all organisms whose cells have a nucleus." },
      { term: "Evolutionary tree", definition: "A diagram showing how closely species are related and when they shared common ancestors." },
      { term: "Common ancestor", definition: "A species from which two or more later species both descended." },
      { term: "Selective breeding", definition: "Choosing parents with a desired characteristic and breeding them over many generations." },
      { term: "Gene pool", definition: "The total variety of alleles in a population — reduced by selective breeding." },
      { term: "Inbreeding", definition: "Breeding closely related individuals, which increases the risk of inherited disease." },
      { term: "Genetic engineering", definition: "Transferring a gene from one organism into another to give it a desired characteristic." },
      { term: "Vector", definition: "Something used to carry a gene into a cell, such as a plasmid or a virus." },
      { term: "GM crop", definition: "A genetically modified crop, altered for higher yield, pest resistance or added nutrients." },
    ],
    examTips: [
      {
        tip: "Learn the order of Linnaeus's groups",
        detail:
          "Kingdom, phylum, class, order, family, genus, species. Make up a mnemonic — the order is worth a mark and is easy to muddle.",
      },
      {
        tip: "Write binomial names correctly",
        detail:
          "Genus capitalised, species lower case, both italicised: Homo sapiens. The convention itself can be examined.",
      },
      {
        tip: "Say WHY classification changed",
        detail:
          "New evidence — microscopes, chemical analysis and DNA — revealed relationships that appearance had hidden. It is a model changing with evidence.",
      },
      {
        tip: "Read evolutionary trees by branch point",
        detail:
          "The more recently two species share a branch, the more closely related they are. Being physically near on the page means nothing.",
      },
      {
        tip: "Always give the gene pool risk for selective breeding",
        detail:
          "Reduced variation means vulnerability to a single disease and more inherited defects. It is the standard drawback and an easy mark.",
      },
      {
        tip: "Give both sides on genetic engineering",
        detail:
          "Higher yields and medical benefits against ecological and health uncertainty. Then reach a judgement — the conclusion is where the top marks are.",
      },
    ],
    practice: [
      {
        question: "Which scientist devised the classification system of kingdom, phylum, class, order, family, genus, species?",
        accept: ["linnaeus", "carl linnaeus", "carolus linnaeus"],
        answer:
          "Linnaeus. He classified organisms by their visible structure, which is exactly why the system had to change once DNA evidence arrived.",
      },
      {
        question: "Which two classification groups make up an organism's binomial name?",
        accept: ["genus and species", "species and genus", "genus, species"],
        answer:
          "Genus and species — as in Homo sapiens. The genus is capitalised, the species is not, and both are italicised.",
      },
      {
        question: "Which scientist proposed the three-domain system?",
        accept: ["woese", "carl woese"],
        answer:
          "Carl Woese. He used RNA sequencing rather than appearance, which revealed relationships that structure alone had completely hidden.",
      },
      {
        question: "Name one of the three domains.",
        accept: ["archaea", "bacteria", "eukaryota", "eukaryote", "eukarya"],
        answer:
          "Archaea, Bacteria or Eukaryota. Eukaryota contains everything with a nucleus — protists, fungi, plants and animals.",
      },
      {
        question: "Which domain contains all organisms whose cells have a nucleus?",
        accept: ["eukaryota", "eukarya", "eukaryotes", "eukaryote"],
        answer:
          "Eukaryota. That single domain covers protists, fungi, plants and animals — everything from a mushroom to a whale.",
      },
      {
        question: "What is shown at a branch point on an evolutionary tree?",
        accept: ["common ancestor", "a common ancestor", "shared ancestor", "ancestor"],
        answer:
          "A common ancestor. The more recently two species share a branch point, the more closely related they are.",
      },
      {
        question: "What is the process of choosing parents with desired characteristics and breeding them called?",
        accept: ["selective breeding", "artificial selection"],
        answer:
          "Selective breeding, sometimes called artificial selection. Humans do deliberately over decades what natural selection does slowly over millennia.",
      },
      {
        question: "What is the main risk of selective breeding?",
        accept: ["reduced gene pool", "inbreeding", "less variation", "gene pool", "disease", "inherited disease", "reduced variation"],
        answer:
          "It reduces the gene pool. With less variation the population is vulnerable to a single disease wiping it out, and inherited defects become more common.",
      },
      {
        question: "What is the total variety of alleles in a population called?",
        accept: ["gene pool", "the gene pool"],
        answer:
          "The gene pool. Selective breeding shrinks it, which is why pedigree dog breeds suffer so many inherited health problems.",
      },
      {
        question: "What is the process of transferring a gene from one organism into another called?",
        accept: ["genetic engineering", "genetic modification", "gm", "genetic engineering"],
        answer:
          "Genetic engineering. Enzymes cut out the gene and a vector, such as a plasmid or a virus, carries it into the target cell.",
      },
      {
        question: "What is used to carry a gene into a cell during genetic engineering?", higherOnly: true,
        accept: ["vector", "a vector", "plasmid", "virus", "plasmids"],
        answer:
          "A vector — usually a plasmid or a virus. It is the delivery mechanism that gets the gene inside the target cell.",
      },
      {
        question: "Name one useful product made by genetically engineered bacteria.",
        accept: ["insulin", "human insulin", "hormones", "medicine", "drugs"],
        answer:
          "Human insulin. Before genetic engineering it had to be extracted from animals, which was expensive and produced a slightly different molecule.",
      },
      {
        question: "Give one concern about genetically modified crops.",
        accept: ["effects on insects", "wild flowers", "health", "unknown effects", "biodiversity", "ecology", "long term effects", "environment", "ethics"],
        answer:
          "Effects on wild flowers and insect populations, unknown long-term health effects, and the ethical question of whether altering genomes is right.",
      },
      {
        question: "Why does every scientist worldwide use the same binomial name for an organism?",
        accept: ["avoid confusion", "same name", "universal", "common names differ", "clarity", "international", "no confusion"],
        answer:
          "Because common names differ between languages and even between regions. A single agreed scientific name removes all ambiguity.",
      },
      {
        question: "Explain why the classification of living things changed to the three-domain system. Write two or three sentences.",
        answer:
          "Linnaeus classified organisms by their visible structure, which was the only evidence available at the time. Improved microscopes, chemical analysis and especially RNA and DNA sequencing later revealed relationships that appearance had concealed — some organisms that looked similar turned out to be only distantly related. Woese therefore proposed three domains based on genetic evidence, which is a clear example of a scientific model being revised when better evidence arrives. Mark this one yourself: the point about models changing with evidence is worth credit in itself.",
      },
      {
        question: "Discuss the benefits and risks of genetically modifying crops.",
        answer:
          "The benefits are real: crops can be made resistant to insects or herbicide, which raises yield and reduces pesticide use, and vitamins can be added to staple crops to address deficiency in poorer countries. Against that, the effect on wild plants and insect populations is not fully understood, and there is concern that reduced insect numbers could damage food chains. Some people also worry about unknown long-term effects on human health, and others object in principle to altering an organism's genome. On balance the technology offers clear benefits where hunger and malnutrition are severe, but it warrants careful regulation and long-term monitoring rather than blanket approval or blanket rejection. Mark this one yourself: full marks need both sides plus a reasoned judgement.",
      },
      {
        question: "Which is the correct order, from largest group to smallest?",
        choices: [
          "Kingdom, phylum, class, order, family, genus, species",
          "Species, genus, family, order, class, phylum, kingdom",
          "Kingdom, class, phylum, family, order, genus, species",
          "Phylum, kingdom, order, class, family, species, genus",
        ],
        accept: [
          "Kingdom, phylum, class, order, family, genus, species",
        ],
        answer: "Linnaeus's system runs kingdom down to species. The binomial name uses the last two: genus then species.",
      },
      {
        question: "In the binomial name Homo sapiens, what does 'Homo' represent?",
        choices: [
          "The genus",
          "The species",
          "The family",
          "The kingdom",
        ],
        accept: [
          "The genus",
        ],
        answer: "Genus first with a capital letter, species second in lower case. The whole name is italicised or underlined.",
      },
      {
        question: "What are the three domains in Woese's system?",
        choices: [
          "Archaea, Bacteria and Eukaryota",
          "Animals, Plants and Fungi",
          "Prokaryotes, Eukaryotes and Viruses",
          "Vertebrates, Invertebrates and Plants",
        ],
        accept: [
          "Archaea, Bacteria and Eukaryota",
        ],
        answer: "Woese used RNA sequencing to show archaea and bacteria are fundamentally different, which the older five-kingdom system had grouped together.",
      },
      {
        question: "An evolutionary tree is built using:",
        choices: [
          "Fossil evidence and DNA analysis",
          "Only the size of the organisms",
          "Only where organisms live today",
          "The order in which species were discovered",
        ],
        accept: [
          "Fossil evidence and DNA analysis",
        ],
        answer: "DNA evidence has confirmed some traditional groupings and overturned others, which is why classification has changed over time.",
      },
      {
        question: "Which of these is a risk of selective breeding?",
        choices: [
          "Reduced genetic variation, leaving a population vulnerable to disease",
          "Organisms becoming unable to reproduce at all",
          "Immediate extinction of the species",
          "The offspring being unrelated to the parents",
        ],
        accept: [
          "Reduced genetic variation, leaving a population vulnerable to disease",
        ],
        answer: "Inbreeding concentrates alleles, including harmful ones, and narrows the gene pool so one disease can affect the whole population.",
      },
      {
        question: "In the binomial name Canis lupus, name the classification group that 'lupus' represents.",
        accept: [
          "species",
          "the species",
        ],
        answer: "A binomial name is genus then species, so Canis is the genus and lupus is the species. The genus takes a capital and the species does not.",
      },
      {
        question: "Two organisms share the same genus but are different species. Another two share only the same family. State which pair is more closely related.",
        accept: [
          "the first pair",
          "the first",
          "the same genus pair",
          "the two in the same genus",
          "the ones in the same genus",
          "the genus pair",
        ],
        answer: "Genus is a smaller, more specific group than family, so organisms sharing a genus share a much more recent common ancestor. The first pair is therefore more closely related.",
      },
      {
        question: "Bacteria are given a human gene so that they produce human insulin. Which technique is being used?",
        choices: [
          "Genetic engineering",
          "Selective breeding",
          "Cloning by tissue culture",
          "Natural selection",
          "Classification",
        ],
        accept: [
          "genetic engineering",
        ],
        answer: "A gene has been cut from one organism and inserted into another using enzymes and a vector, which is genetic engineering. Selective breeding could never move a gene between a human and a bacterium.",
      },
      {
        question: "A dog breed produced by decades of selective breeding now has a very high rate of inherited hip problems. Name the underlying cause, in terms of the population's alleles.",
        accept: [
          "a reduced gene pool",
          "reduced gene pool",
          "inbreeding",
          "a smaller gene pool",
          "smaller gene pool",
          "loss of genetic variation",
          "reduced variation",
          "less genetic variation",
        ],
        answer: "Breeding only from a small number of chosen parents over many generations removes alleles from the population. The gene pool shrinks, closely related animals are bred together, and rare harmful recessive alleles end up paired far more often than they would in a varied population.",
      },
      {
        question: "Selective breeding raises a wheat yield by 0.25 tonnes per hectare each generation. Calculate the number of generations needed to take the yield from 4.0 to 6.0 tonnes per hectare.",
        accept: [
          "8",
        ],
        answer: "Increase needed = 6.0 − 4.0 = 2.0 tonnes. 2.0 ÷ 0.25 = 8 generations. Selective breeding is slow, which is one reason genetic engineering is attractive.",
      },
      {
        question: "A single-celled organism with no nucleus lives in a hot spring at 90 °C, and its RNA sequence differs greatly from that of true bacteria. Name its domain.",
        accept: [
          "archaea",
          "the archaea",
          "archaeon",
        ],
        answer: "Looking like a bacterium is not enough — Woese's domains are based on RNA sequence, and on that evidence these extremophiles form a separate domain, the Archaea.",
      },
      {
        question: "On an evolutionary tree, species A and B share a common ancestor 2 million years ago, while A and C, and B and C, both share one 8 million years ago. Name the species most closely related to A.",
        accept: [
          "b",
          "species b",
        ],
        answer: "Closeness is measured by how recently two species share a branch point, not by how near they are drawn on the page. A and B diverged only 2 million years ago, against 8 million for A and C, so B is A's closest relative.",
      },
      {
        question: "A cattle herd that once used 50 breeding bulls now uses only 8 after 30 years of selective breeding. Calculate the percentage reduction in the number of bulls contributing alleles.",
        accept: [
          "84",
          "84%",
        ],
        answer: "Reduction = 50 − 8 = 42. 42 ÷ 50 × 100 = 84%. With so few fathers, the gene pool narrows sharply and the herd becomes vulnerable to a disease that none of them resists.",
      },
      {
        question: "Golden Rice contains 30 µg of beta-carotene per gram, and a child needs 1,500 µg a day. Calculate the mass of rice, in grams, needed to supply a full day's requirement.",
        accept: [
          "50",
        ],
        answer: "1500 ÷ 30 = 50 g of rice a day. Adding a vitamin pathway to a staple crop is one of the strongest arguments made for genetic engineering, since 50 g is a realistic portion.",
      },
      {
        question: "An insect-resistant GM maize yields 11.5 tonnes per hectare against 9.2 for the non-GM variety, but the seed costs £180 more per hectare. Maize sells for £160 a tonne. Calculate the extra profit per hectare in pounds.",
        accept: [
          "188",
        ],
        answer: "Extra yield = 11.5 − 9.2 = 2.3 tonnes, worth 2.3 × 160 = £368. Subtract the extra seed cost: 368 − 180 = £188 more profit per hectare.",
      },
      {
        question: "Two microorganisms look almost identical under a light microscope, but their RNA sequences differ more than a human's does from a mushroom's. State how many domains they belong to.",
        accept: [
          "two",
          "2",
          "two domains",
          "2 domains",
        ],
        answer: "Appearance turned out to be a poor guide to relatedness, which is exactly why Woese used RNA instead. A difference that large means they belong to two different domains, even though Linnaeus's system would have placed them side by side.",
      },
      {
        question: "Explain how selective breeding and natural selection produce similar results by different means.",
        answer: "Both work by letting only some individuals pass their alleles on, so over many generations the chosen characteristics become more common in the population. In natural selection it is the environment that decides which individuals survive and breed, and the characteristics favoured are whatever helps in those conditions. In selective breeding a human chooses the parents, so the characteristics favoured are whatever people want — high milk yield or a gentle temperament — even when they would be no advantage in the wild. (Mark this one yourself.)",
      },
      {
        question: "Explain what genetic engineering can achieve that selective breeding cannot.",
        answer: "Selective breeding can only work with alleles that already exist somewhere in the species, because the parents must be able to breed together. Genetic engineering cuts a gene out of one organism and inserts it into a completely unrelated one, so a human gene can be put into a bacterium or a vitamin pathway into rice. It is also far faster, producing the desired organism in one step rather than over dozens of generations. (Mark this one yourself.)",
      },
      {
        question: "Explain how you work out from an evolutionary tree which species is most closely related to a named one.",
        answer: "Start at the named species and trace its line backwards until it meets another line, because each branch point is a common ancestor. The species whose line joins yours at the most recent branch point is the closest relative, since they shared an ancestor most recently. How near two species are drawn across the page is irrelevant — only where and when the branches meet counts, which is the mistake that costs most marks. (Mark this one yourself.)",
      },
      {
        question: "Explain why Linnaeus's binomial naming is still used even though his classification has been replaced in part.",
        answer: "A binomial name gives every organism one unique label, in one language, that every scientist in the world recognises, which common names cannot do — the same bird has dozens of local names. It also carries information, because two species sharing a genus are known to be closely related. Woese's domains changed the highest levels of the hierarchy, but the genus and species names underneath still work, so there was no reason to throw them away. (Mark this one yourself.)",
      },
      {
        question: "In Linnaeus's system, which group comes directly after class?",
        choices: [
          "Family",
          "Order",
          "Phylum",
          "Genus",
        ],
        accept: [
          "Order",
        ],
        answer: "Order — the sequence is kingdom, phylum, class, order, family, genus, species.",
      },
      {
        question: "Which is the smallest group in Linnaeus's system?",
        choices: [
          "Genus",
          "Kingdom",
          "Family",
          "Species",
        ],
        accept: [
          "Species",
        ],
        answer: "Species — the groups run kingdom, phylum, class, order, family, genus, species.",
      },
      {
        question: "Which is the largest group in Linnaeus's system?",
        choices: [
          "Phylum",
          "Kingdom",
          "Class",
          "Species",
        ],
        accept: [
          "Kingdom",
        ],
        answer: "Kingdom — it is the first and biggest group, followed by phylum, class, order, family, genus, species.",
      },
      {
        question: "In a binomial name, which part starts with a capital letter?",
        choices: [
          "The species",
          "Both parts",
          "The genus",
          "Neither part",
        ],
        accept: [
          "The genus",
        ],
        answer: "The genus — as in Homo sapiens: genus capitalised, species lower case, both in italics.",
      },
      {
        question: "What did Linnaeus base his classification on?",
        choices: [
          "DNA sequences",
          "Visible features",
          "RNA sequences",
          "Blood groups",
        ],
        accept: [
          "Visible features",
        ],
        answer: "Visible features — structure and characteristics; DNA and RNA evidence came much later and changed the system.",
      },
      {
        question: "What evidence did Carl Woese use to propose three domains?",
        choices: [
          "Body shape",
          "Habitat",
          "RNA sequencing",
          "Diet",
        ],
        accept: [
          "RNA sequencing",
        ],
        answer: "RNA sequencing — chemical analysis revealed relationships that appearance alone had hidden.",
      },
      {
        question: "Which domain contains primitive bacteria often found in extreme places?",
        choices: [
          "Bacteria",
          "Archaea",
          "Eukaryota",
          "Protista",
        ],
        accept: [
          "Archaea",
        ],
        answer: "Archaea — primitive bacteria, often in extreme environments; the Bacteria domain holds the 'true' bacteria.",
      },
      {
        question: "Fungi belong to which domain?",
        choices: [
          "Archaea",
          "Bacteria",
          "Prokaryota",
          "Eukaryota",
        ],
        accept: [
          "Eukaryota",
        ],
        answer: "Eukaryota — fungal cells have a nucleus, as do the cells of protists, plants and animals.",
      },
      {
        question: "How are extinct species placed on an evolutionary tree?",
        choices: [
          "Using DNA",
          "Using fossils",
          "By their size",
          "By their diet",
        ],
        accept: [
          "Using fossils",
        ],
        answer: "Using fossils — living organisms are placed using DNA, but extinct ones are placed using fossil evidence.",
      },
      {
        question: "Two species share a very recent branch point on a tree. What does this show?",
        choices: [
          "Distantly related",
          "Same species",
          "Closely related",
          "Unrelated",
        ],
        accept: [
          "Closely related",
        ],
        answer: "Closely related — a recent common ancestor means they diverged recently.",
      },
      {
        question: "Which is a use of selective breeding?",
        choices: [
          "Insulin bacteria",
          "High milk yield",
          "Cloning embryos",
          "Treating viruses",
        ],
        accept: [
          "High milk yield",
        ],
        answer: "High milk yield in cattle — the best parents are bred over generations; insulin bacteria are genetic engineering.",
      },
      {
        question: "Selective breeding often leads to more of what in a population?",
        choices: [
          "Genetic variation",
          "New species",
          "Inherited defects",
          "Fertility",
        ],
        accept: [
          "Inherited defects",
        ],
        answer: "Inherited defects — a smaller gene pool means harmful recessive alleles are more likely to pair up.",
      },
      {
        question: "In genetic engineering, what cuts the gene out of the DNA?", higherOnly: true,
        choices: [
          "Vectors",
          "Enzymes",
          "Hormones",
          "Antibodies",
        ],
        accept: [
          "Enzymes",
        ],
        answer: "Enzymes cut the gene out; a vector such as a plasmid or virus then carries it into the new cell.",
      },
      {
        question: "What is the small ring of bacterial DNA often used as a vector?", higherOnly: true,
        choices: [
          "Chromosome",
          "Ribosome",
          "Plasmid",
          "Nucleus",
        ],
        accept: [
          "Plasmid",
        ],
        answer: "A plasmid — a small loop of bacterial DNA that can carry an inserted gene into a cell.",
      },
      {
        question: "Farmers breed the most disease-resistant wheat together for years. Name the method.",
        choices: [
          "Genetic engineering",
          "Selective breeding",
          "Cloning",
          "Natural selection",
        ],
        accept: [
          "Selective breeding",
        ],
        answer: "Selective breeding — choosing parents with a wanted trait and breeding them over many generations.",
      },
      {
        question: "In Linnaeus's system, which group comes directly after kingdom?",
        choices: [
          "Class",
          "Order",
          "Phylum",
          "Family",
        ],
        accept: [
          "Phylum",
        ],
        answer: "The order is kingdom, phylum, class, order, family, genus, species. A handy memory aid: King Philip Came Over For Good Soup.",
      },
      {
        question: "What is another name for selective breeding?",
        choices: [
          "Natural selection",
          "Artificial selection",
          "Genetic engineering",
          "Cloning",
        ],
        accept: [
          "Artificial selection",
        ],
        answer: "Humans, not nature, choose which parents breed, so it is called artificial selection. Natural selection happens without human choice.",
      },
      {
        question: "Which feature is commonly engineered into GM crops?",
        choices: [
          "Woodier stems",
          "Nitrogen fixation",
          "Resistance to insects",
          "Faster mutation rate",
        ],
        accept: [
          "Resistance to insects",
        ],
        answer: "Crops are modified to resist insect attack or herbicides, or to give bigger, better fruit. Woodier stems, nitrogen fixation and faster mutation are not standard GM traits.",
      },
      {
        question: "Correcting a faulty gene in a person using genetic engineering is called what?",
        choices: [
          "Embryo screening",
          "Selective breeding",
          "Cloning",
          "Gene therapy",
        ],
        accept: [
          "Gene therapy",
        ],
        answer: "Gene therapy aims to treat inherited disorders by inserting working genes into a patient's cells. Embryo screening only tests embryos; it changes nothing.",
      },
      {
        question: "Apart from a bacterial plasmid, what else is often used as a vector?",
        choices: [
          "A ribosome",
          "A virus",
          "A chloroplast",
          "A red blood cell",
        ],
        accept: [
          "A virus",
        ],
        answer: "Viruses naturally inject their genetic material into cells, so they can carry a new gene in. Ribosomes and chloroplasts cannot transfer genes between organisms.",
        higherOnly: true,
      },
      {
        question: "Growing new plants from small groups of cells from a parent plant is called what?",
        choices: [
          "Tissue culture",
          "Taking cuttings",
          "Embryo transplant",
          "Adult cell cloning",
        ],
        accept: [
          "Tissue culture",
        ],
        answer: "Tissue culture grows clones from a few cells on nutrient jelly, which is useful for rare plants. Cuttings use a whole piece of stem with leaves.",
      },
      {
        question: "Dolly the sheep was produced by which technique?",
        choices: [
          "Embryo transplant",
          "Tissue culture",
          "Selective breeding",
          "Adult cell cloning",
        ],
        accept: [
          "Adult cell cloning",
        ],
        answer: "Dolly came from an adult body cell nucleus put into an empty egg cell, then given an electric shock. Embryo transplants split an embryo made by fertilisation.",
      },
      {
        question: "Splitting an early embryo and placing the cells in host mothers is called what?",
        choices: [
          "Embryo transplant",
          "Adult cell cloning",
          "Tissue culture",
          "IVF",
        ],
        accept: [
          "Embryo transplant",
        ],
        answer: "Embryo transplants give several identical animals from one embryo. In adult cell cloning, the nucleus comes from a body cell, not from an embryo.",
      },
      {
        question: "Why is a new gene put into a crop plant at an early stage of development?", higherOnly: true,
        choices: [
          "To speed up growth",
          "So every cell gets it",
          "To stop mutations",
          "To make it sterile",
        ],
        accept: [
          "So every cell gets it",
        ],
        answer: "A gene added early is copied into every new cell by mitosis, so the whole plant develops the desired characteristic. Adding it later would change only a few cells.",
      },
      {
        question: "In Linnaeus's system, which group comes directly after order?",
        choices: [
          "Class",
          "Genus",
          "Species",
          "Family",
        ],
        accept: [
          "Family",
        ],
        answer: "The order runs kingdom, phylum, class, order, family, genus, species. Genus comes after family, and class comes before order.",
      },
    ],
    misconceptions: [
      {
        wrong: "Species that look similar must be closely related.",
        right:
          "Appearance can mislead — a dolphin looks like a fish. DNA evidence is what actually establishes relatedness, which is why classification changed.",
      },
      {
        wrong: "Species next to each other on an evolutionary tree are the most closely related.",
        right:
          "What matters is where they share a BRANCH POINT, not how near they are drawn on the page.",
      },
      {
        wrong: "Selective breeding and genetic engineering are the same thing.",
        right:
          "Selective breeding chooses which existing organisms breed, over many generations. Genetic engineering moves a specific gene directly.",
      },
      {
        wrong: "Selective breeding has no downsides because it is natural.",
        right:
          "It shrinks the gene pool, which is why many pedigree breeds suffer inherited disease and why monoculture crops are vulnerable to a single pathogen.",
      },
    ],
  },

  "biology/ecosystems-and-food-chains": {
    summary:
      "An ecosystem is every living thing in an area plus everything non-living they depend on. This topic covers how organisms compete and depend on each other, how energy and biomass move along a food chain, how materials are recycled, and the sampling techniques you are expected to be able to describe and criticise.",
    keyFacts: [
      {
        heading: "Communities and interdependence",
        points: [
          "A HABITAT is where an organism lives; a POPULATION is all the organisms of one species there.",
          "A COMMUNITY is all the populations of all species in an area; an ECOSYSTEM is the community plus the non-living surroundings.",
          "INTERDEPENDENCE means species rely on each other for food, shelter, pollination and seed dispersal.",
          "Remove one species and others are affected — a STABLE community is one where all species and conditions are in balance.",
          "Plants compete for light, space, water and mineral ions. Animals compete for food, territory and mates.",
        ],
      },
      {
        heading: "Abiotic and biotic factors",
        points: [
          "ABIOTIC means non-living: light intensity, temperature, moisture, soil pH, wind, and carbon dioxide or oxygen levels.",
          "BIOTIC means living: availability of food, new predators, new pathogens, and competition from other species.",
          "A change in either can dramatically change the size of a population.",
          "ADAPTATIONS let organisms survive their conditions: structural (body shape), behavioural (migration), and functional (metabolism).",
          "EXTREMOPHILES live in conditions such as high temperature, pressure or salt concentration — many are bacteria.",
        ],
      },
      {
        heading: "Food chains and biomass",
        diagrams: [
          "food-chain",
        ],
        points: [
          "PRODUCERS are usually green plants or algae, which make glucose by photosynthesis.",
          "PRIMARY consumers eat producers; SECONDARY consumers eat primary consumers, and so on.",
          "An APEX PREDATOR is at the top of a food chain with no natural predators.",
          "Only about 10% of the biomass at each level is passed on to the next.",
          "Biomass is lost because not all of an organism is eaten or digestible, and because energy is used in respiration and lost in waste and as heat.",
          "That loss is why food chains rarely have more than four or five links.",
        ],
      },
      {
        heading: "Cycling materials and decay",
        points: [
          "Materials are constantly recycled between the living world and the environment.",
          "The CARBON CYCLE: photosynthesis removes CO₂; respiration, decay and combustion return it.",
          "The WATER CYCLE: evaporation, condensation, precipitation, and transpiration from plants.",
          "DECOMPOSERS — bacteria and fungi — break down dead material and release mineral ions back into the soil.",
          "Decay is faster when it is warm, moist and there is plenty of oxygen, because those conditions suit the decomposers.",
          "Compost heaps and biogas generators are practical applications of controlling decay conditions.",
        ],
      },
      {
        heading: "Sampling",
        points: [
          "A QUADRAT is a square frame used to count organisms in a set area.",
          "Place quadrats RANDOMLY to avoid bias — using random number coordinates rather than choosing where to put them.",
          "Mean per quadrat × total area ÷ quadrat area estimates the population size.",
          "A TRANSECT is a line along which quadrats are placed at intervals, used to study how distribution CHANGES across a gradient.",
          "More quadrats give a more reliable estimate, at the cost of more time.",
        ],
      },
    ],
    flashcards: [
      { term: "Habitat", definition: "The place where an organism lives." },
      { term: "Population", definition: "All the organisms of one species living in a habitat." },
      { term: "Community", definition: "All the populations of all the different species living in an area." },
      { term: "Ecosystem", definition: "A community of organisms together with the non-living parts of their environment." },
      { term: "Interdependence", definition: "The way species in a community rely on each other for food, shelter, pollination and seed dispersal." },
      { term: "Abiotic factor", definition: "A non-living factor affecting a community, such as light, temperature or soil pH." },
      { term: "Biotic factor", definition: "A living factor affecting a community, such as predators, food availability or disease." },
      { term: "Producer", definition: "An organism that makes its own food by photosynthesis, at the start of a food chain." },
      { term: "Primary consumer", definition: "An animal that eats producers." },
      { term: "Apex predator", definition: "A carnivore at the top of a food chain with no natural predators." },
      { term: "Biomass", definition: "The mass of living material in an organism or trophic level." },
      { term: "Decomposer", definition: "A bacterium or fungus that breaks down dead material, releasing minerals back into the soil." },
      { term: "Quadrat", definition: "A square frame used to sample the number of organisms in a set area." },
      { term: "Transect", definition: "A line along which samples are taken, used to study how distribution changes across an area." },
      { term: "Extremophile", definition: "An organism adapted to live in extreme conditions of temperature, pressure or salt concentration." },
      { term: "Stable community", definition: "One where all species and environmental factors are in balance, so population sizes stay roughly constant." },
    ],
    examTips: [
      {
        tip: "Learn the hierarchy: habitat, population, community, ecosystem",
        detail:
          "Each contains the one before. Questions ask you to define or distinguish them, and mixing them up is an easy mark to lose.",
      },
      {
        tip: "Abiotic is non-living, biotic is living",
        detail:
          "The prefix 'a-' means without. Sorting factors into the two columns is a standard question worth several quick marks.",
      },
      {
        tip: "Explain biomass loss with more than one reason",
        detail:
          "Not all of it is eaten, not all is digestible, and energy is used in respiration and lost as heat and in waste. Two reasons is usually the minimum.",
      },
      {
        tip: "Say RANDOM when describing quadrat placement",
        detail:
          "Random placement avoids bias. Use a transect only when you are studying how distribution CHANGES across a gradient — the two are not interchangeable.",
      },
      {
        tip: "Give the conditions decay needs",
        detail:
          "Warm, moist and oxygen-rich, because decomposers respire. Linking it back to the decomposers' own needs is what earns the explanation mark.",
      },
      {
        tip: "Use the data given in population questions",
        detail:
          "Mean per quadrat × total area ÷ quadrat area. Show every step, and check the answer is a sensible size for the field described.",
      },
    ],
    workedExamples: [
      {
        question:
          "Ten 1 m² quadrats are placed randomly in a 500 m² field. The total number of daisies counted is 65. Estimate the daisy population.",
        steps: [
          "Find the mean per quadrat: 65 ÷ 10 = 6.5 daisies per m².",
          "The quadrat area is 1 m², so the mean per m² is 6.5.",
          "Multiply by the total area: 6.5 × 500.",
          "= 3,250 daisies. Estimates like this assume the quadrats were representative, which is why random placement matters.",
        ],
        answer: "About 3,250 daisies",
      },
      {
        question:
          "A trophic level contains 8,000 kJ of energy. Roughly how much is passed to the next level, assuming 10% transfer?",
        steps: [
          "10% transfer means the next level receives one tenth.",
          "8,000 × 10 ÷ 100.",
          "= 800 kJ.",
          "The other 7,200 kJ is lost — uneaten, indigestible, or used in respiration and lost as heat and waste.",
        ],
        answer: "800 kJ",
      },
    ],
    practice: [
      {
        question: "What is the place where an organism lives called?",
        accept: ["habitat", "a habitat", "its habitat"],
        answer:
          "A habitat. A population is all the organisms of one species in it, a community is all the species, and an ecosystem adds the non-living surroundings.",
      },
      {
        question: "What is all the populations of all species in an area called?",
        accept: ["community", "a community"],
        answer:
          "A community. Add the non-living factors — light, temperature, soil — and you have an ecosystem.",
      },
      {
        question: "Is temperature an abiotic or a biotic factor?",
        accept: ["abiotic", "an abiotic factor"],
        answer:
          "Abiotic — non-living. The prefix 'a-' means without, so abiotic factors are the physical conditions rather than the organisms.",
      },
      {
        question: "Is the arrival of a new predator an abiotic or a biotic factor?",
        accept: ["biotic", "a biotic factor"],
        answer:
          "Biotic — it is a living factor. Others include food availability, new pathogens and competition from other species.",
      },
      {
        question: "What is the name for an organism at the start of a food chain that makes its own food?",
        accept: ["producer", "a producer", "producers"],
        answer:
          "A producer — usually a green plant or algae, using photosynthesis. Everything else in the chain ultimately depends on them.",
      },
      {
        question: "What is a carnivore at the top of a food chain with no predators called?",
        accept: ["apex predator", "an apex predator", "apex"],
        answer:
          "An apex predator. Because so much biomass is lost at each level, there is rarely enough energy to support a level above them.",
      },
      {
        question: "Roughly what percentage of biomass is transferred to the next trophic level? Give the number only.",
        accept: ["10", "10%"],
        answer:
          "About 10%. The other 90% is lost because not all is eaten or digestible, and because energy is used in respiration and lost as heat and waste.",
      },
      {
        question: "A trophic level has 5,000 kJ. How many kJ pass to the next level at 10% transfer? Give the number only.",
        accept: ["500"],
        answer:
          "500 kJ. 5,000 × 10 ÷ 100 = 500. That steep loss is exactly why food chains rarely have more than four or five links.",
      },
      {
        question: "What is the name for bacteria and fungi that break down dead material?",
        accept: ["decomposers", "decomposer", "detritivores"],
        answer:
          "Decomposers. They release mineral ions back into the soil, which is what allows plants to keep growing — without them nutrients would lock up in dead matter.",
      },
      {
        question: "Name one condition that speeds up decay.",
        accept: ["warm", "warmth", "moisture", "oxygen", "moist", "water", "temperature", "air", "high temperature"],
        answer:
          "Warmth, moisture and plenty of oxygen. All three help because decomposers respire, and their enzymes work faster when warm.",
      },
      {
        question: "What square frame is used to sample organisms in a set area?",
        accept: ["quadrat", "a quadrat", "quadrats"],
        answer:
          "A quadrat. It must be placed RANDOMLY — using random coordinates — because choosing where to put it introduces bias.",
      },
      {
        question: "What is a line along which samples are taken to study how distribution changes called?",
        accept: ["transect", "a transect", "line transect"],
        answer:
          "A transect. Use it when studying a gradient — from the sea to inland, or from shade into sunlight — rather than for estimating a total population.",
      },
      {
        question: "Twenty 1 m² quadrats in a 400 m² field give 100 plants in total. Estimate the population. Give the number only.",
        accept: ["2000", "2,000"],
        answer:
          "2,000 plants. Mean per m² = 100 ÷ 20 = 5; 5 × 400 = 2,000. Show both steps — the method carries marks even if the arithmetic slips.",
      },
      {
        question: "Why must quadrats be placed randomly?",
        accept: ["avoid bias", "bias", "to be representative", "unbiased", "representative", "reliable", "prevent bias", "fair"],
        answer:
          "To avoid bias. If you choose where to put them you will unconsciously pick interesting patches, and the estimate will not represent the whole area.",
      },
      {
        question: "Explain why only about 10% of biomass passes to the next trophic level. Write three sentences.",
        answer:
          "Not all of an organism is eaten — bones, roots and other parts are left — and some of what is eaten cannot be digested and passes out as waste. Of the energy that is absorbed, a large proportion is used in respiration to power movement, growth and, in mammals and birds, maintaining body temperature, and that energy is eventually lost as heat to the surroundings. Only what is left is stored as new biomass and available to the next level. Mark this one yourself: three distinct reasons — uneaten, indigestible, and respiration — is full marks.",
      },
      {
        question: "Describe how you would estimate the number of dandelions in a field using quadrats.",
        answer:
          "Divide the field into a grid and use random number pairs as coordinates to decide where each quadrat goes, so that placement is unbiased. Place a quadrat of known area — say 1 m² — at each position and count the dandelions inside it, using a consistent rule for plants on the boundary. Repeat at least ten times, then calculate the mean number per quadrat. Multiply the mean per square metre by the total area of the field to estimate the population. Mark this one yourself: random placement, a stated quadrat size, enough repeats and the final multiplication are the four things being looked for.",
      },
      {
        question: "What is the source of energy for almost all food chains?",
        choices: [
          "The Sun",
          "The soil",
          "Water",
          "Decomposers",
        ],
        accept: [
          "The Sun",
        ],
        answer: "Producers capture light energy by photosynthesis. Everything above them in the chain depends on that energy transfer.",
      },
      {
        question: "Roughly how much energy is transferred to the next trophic level?",
        choices: [
          "About 10%",
          "About 50%",
          "About 90%",
          "About 100%",
        ],
        accept: [
          "About 10%",
        ],
        answer: "Around 10% passes on; the rest is lost in respiration, movement, heat and undigested waste. That is why food chains are short.",
      },
      {
        question: "Which organisms return nutrients to the soil?",
        choices: [
          "Decomposers",
          "Producers",
          "Primary consumers",
          "Apex predators",
        ],
        accept: [
          "Decomposers",
        ],
        answer: "Bacteria and fungi break down dead material and waste, releasing mineral ions that plants reabsorb — the basis of nutrient cycling.",
      },
      {
        question: "Two species competing for the same limited resource is an example of:",
        choices: [
          "Interspecific competition",
          "Intraspecific competition",
          "Predation",
          "Mutualism",
        ],
        accept: [
          "Interspecific competition",
        ],
        answer: "Interspecific is BETWEEN species; intraspecific is WITHIN one species. Both limit population size.",
      },
      {
        question: "Which is an ABIOTIC factor in an ecosystem?",
        choices: [
          "Light intensity",
          "Number of predators",
          "Availability of food",
          "Presence of disease",
        ],
        accept: [
          "Light intensity",
        ],
        answer: "Abiotic factors are non-living — light, temperature, moisture, pH, wind. Predators, food and disease are biotic.",
      },
      {
        question: "Grass is eaten by rabbits, which are eaten by foxes. Name the trophic level the fox occupies.",
        accept: [
          "secondary consumer",
          "a secondary consumer",
          "secondary",
        ],
        answer: "Grass is the producer, the rabbit is the primary consumer and the fox, eating the primary consumer, is the secondary consumer.",
      },
      {
        question: "A compost heap is turned over regularly to let air into it. Name the condition for decay that this improves.",
        accept: [
          "oxygen",
          "oxygen supply",
          "more oxygen",
          "the oxygen level",
          "oxygen availability",
          "aerobic conditions",
        ],
        answer: "Decomposers respire aerobically, so more oxygen means faster respiration, faster growth and faster breakdown of the dead material. Warmth and moisture are the other two conditions a compost heap is designed to provide.",
      },
      {
        question: "Which pair are BOTH abiotic factors?",
        choices: [
          "Light intensity and soil pH",
          "Food availability and temperature",
          "New predators and new pathogens",
          "Competition and moisture",
          "Wind and disease",
        ],
        accept: [
          "light intensity and soil pH",
        ],
        answer: "Abiotic means non-living, and both light intensity and soil pH are physical or chemical conditions. Every other pair contains at least one living factor — food, predators, pathogens, competition or disease.",
      },
      {
        question: "Calculate the mean number of daisies per quadrat, given that ten quadrats contained 85 daisies in total.",
        accept: [
          "8.5",
        ],
        answer: "85 ÷ 10 = 8.5 daisies per quadrat. A mean can be a decimal even though you cannot have half a daisy — it is an average across the samples.",
      },
      {
        question: "A polar bear has small ears and a thick layer of fat under its skin. State which type of adaptation this is.",
        accept: [
          "structural",
          "structural adaptation",
          "a structural adaptation",
        ],
        answer: "These are features of the animal's body shape and build, so they are structural adaptations. Migrating would be behavioural, and a change in metabolism would be functional.",
      },
      {
        question: "Coal is burned in a power station. Name the process in the carbon cycle that returns its carbon to the atmosphere.",
        accept: [
          "combustion",
          "burning",
        ],
        answer: "Combustion releases carbon locked in fossil fuels as carbon dioxide. Respiration and decay do the same for carbon in living and dead organisms, while photosynthesis is the only process that removes it.",
      },
      {
        question: "A 400 m² field is sampled with twelve quadrats of 0.25 m² each, containing 96 plants in total. Estimate the total number of plants in the field.",
        accept: [
          "12800",
          "12 800",
        ],
        answer: "Mean per quadrat = 96 ÷ 12 = 8. Each quadrat is 0.25 m², so that is 8 ÷ 0.25 = 32 plants per m². Across the field: 32 × 400 = 12 800 plants. Forgetting that the quadrat is not 1 m² is the usual mistake.",
      },
      {
        question: "Producers in a food chain fix 80,000 kJ. Calculate the energy in kJ available to a tertiary consumer, assuming 10% transfer at each level.",
        accept: [
          "80",
        ],
        answer: "Producers 80 000 → primary consumer 8000 → secondary consumer 800 → tertiary consumer 80 kJ. Three transfers means multiplying by 0.1 three times, so only a thousandth of the original energy is left.",
      },
      {
        question: "A pyramid of biomass shows 10,000 kg of producers supporting 800 kg of primary consumers. Calculate the percentage of biomass transferred.",
        accept: [
          "8",
          "8%",
        ],
        answer: "800 ÷ 10 000 × 100 = 8%, slightly below the usual 10% figure. Much of the plant material is never eaten, and of what is eaten, some passes through undigested and much is used in respiration.",
      },
      {
        question: "Along a transect from an open path into woodland, daisy numbers per m² are 22, 14, 6 and 1, while light intensity falls from 900 to 120 arbitrary units. Name the abiotic factor most likely limiting the daisies.",
        accept: [
          "light",
          "light intensity",
          "the light intensity",
          "the light",
        ],
        answer: "Both the daisy count and the light intensity fall steadily along the same transect, so they are strongly correlated. Daisies are low-growing plants that need direct light to photosynthesise, so light intensity is the abiotic factor limiting them under the tree canopy.",
      },
      {
        question: "A rabbit population falls from 500 to 150 after a new predator arrives. Calculate the percentage decrease in the population.",
        accept: [
          "70",
          "70%",
        ],
        answer: "Decrease = 500 − 150 = 350. 350 ÷ 500 × 100 = 70%. A new predator is a biotic factor, because it is a living part of the ecosystem.",
      },
      {
        question: "Explain why removing a single species can destabilise a whole community. Use an example.",
        answer: "Species in a community are interdependent: they rely on each other for food, shelter, pollination and seed dispersal, so a change to one ripples outwards. If bees disappear, the plants they pollinate set far less seed, so those plant populations fall and the animals that eat them or shelter in them fall too. A stable community is one where all the populations and the physical conditions stay in balance, and removing a link breaks that balance in both directions along the food chain. (Mark this one yourself.)",
      },
      {
        question: "Explain how a compost heap is set up to make decay as fast as possible.",
        answer: "Decomposers are bacteria and fungi, so anything that makes them respire and reproduce faster speeds up decay. The heap is kept moist so enzymes can work and material can be digested, turned so oxygen reaches the microorganisms for aerobic respiration, and made large enough to trap the heat their respiration releases, which raises the temperature further. Material is also shredded first, because smaller pieces have a far greater surface area for the decomposers to work on. (Mark this one yourself.)",
      },
      {
        question: "Explain why quadrats must be placed randomly, and why using more of them gives a better estimate.",
        answer: "Choosing where to put a quadrat introduces bias, because people unconsciously pick patches that look interesting or are easy to reach, and the sample then over-represents those areas. Using random number coordinates means every part of the area has an equal chance of being sampled, so the mean reflects the whole field. More quadrats reduce the effect of any one unusual patch on the mean, so the estimate becomes more reliable — at the cost of taking longer. (Mark this one yourself.)",
      },
      {
        question: "Explain how the carbon atoms in a fallen tree end up back in the atmosphere.",
        answer: "Decomposers — bacteria and fungi — feed on the dead wood, secreting enzymes that digest the cellulose and absorbing the products. They respire those products, which releases carbon dioxide into the air, and the process is faster when conditions are warm, moist and well aerated. If the wood is burned instead, combustion releases the same carbon as carbon dioxide in minutes rather than years, and either way the carbon becomes available for photosynthesis again. (Mark this one yourself.)",
      },
      {
        question: "All the organisms of one species in a habitat make up a what?",
        choices: [
          "Community",
          "Population",
          "Ecosystem",
          "Habitat",
        ],
        accept: [
          "Population",
        ],
        answer: "A population — all the species together form a community, and adding non-living parts gives an ecosystem.",
      },
      {
        question: "A community plus its non-living surroundings is called what?",
        choices: [
          "Population",
          "Habitat",
          "Ecosystem",
          "Biomass",
        ],
        accept: [
          "Ecosystem",
        ],
        answer: "An ecosystem — the living community together with abiotic parts such as light, water and soil.",
      },
      {
        question: "Which is a BIOTIC factor?",
        choices: [
          "Soil pH",
          "Wind speed",
          "Temperature",
          "New pathogens",
        ],
        accept: [
          "New pathogens",
        ],
        answer: "New pathogens — a living factor; soil pH, wind and temperature are abiotic (non-living).",
      },
      {
        question: "Which resource do plants compete for?",
        choices: [
          "Light",
          "Mates",
          "Territory",
          "Food",
        ],
        accept: [
          "Light",
        ],
        answer: "Light — plants also compete for space, water and mineral ions; animals compete for food, territory and mates.",
      },
      {
        question: "Which resource do animals compete for?",
        choices: [
          "Light",
          "Mineral ions",
          "Mates",
          "Carbon dioxide",
        ],
        accept: [
          "Mates",
        ],
        answer: "Mates (plus food and territory); light and mineral ions are what plants compete for.",
      },
      {
        question: "Grass → rabbit → fox. What is the rabbit?",
        choices: [
          "Producer",
          "Primary consumer",
          "Secondary consumer",
          "Apex predator",
        ],
        accept: [
          "Primary consumer",
        ],
        answer: "A primary consumer — it eats the producer (grass); the fox is the secondary consumer.",
      },
      {
        question: "In a food chain, what do the arrows show?",
        choices: [
          "Predator to prey",
          "Direction of energy",
          "Size of organism",
          "Number of organisms",
        ],
        accept: [
          "Direction of energy",
        ],
        answer: "Direction of energy — it flows from the organism eaten to the eater, e.g. grass → rabbit.",
      },
      {
        question: "Which method shows how a plant's numbers change from shade into sun?",
        choices: [
          "Random quadrats",
          "A transect",
          "A single quadrat",
          "A food chain",
        ],
        accept: [
          "A transect",
        ],
        answer: "A transect — quadrats placed at intervals along a line show how distribution changes across a gradient.",
      },
      {
        question: "A level holds 2,000 kg of biomass. About how much (kg) reaches the next level?",
        choices: [
          "20",
          "1800",
          "200",
          "1000",
        ],
        accept: [
          "200",
        ],
        answer: "200 kg, because only about 10% is passed on: 10% of 2,000 = 200.",
      },
      {
        question: "Why do food chains rarely have more than five links?",
        choices: [
          "Too many predators",
          "Plants run out",
          "Biomass is lost",
          "Decay is too fast",
        ],
        accept: [
          "Biomass is lost",
        ],
        answer: "Biomass is lost at each level (about 90%), so too little is left to support more levels.",
      },
      {
        question: "Which organisms are decomposers?",
        choices: [
          "Plants and algae",
          "Bacteria and fungi",
          "Viruses",
          "Herbivores",
        ],
        accept: [
          "Bacteria and fungi",
        ],
        answer: "Bacteria and fungi — they break down dead material and return mineral ions to the soil.",
      },
      {
        question: "Which process in the carbon cycle removes CO₂ from the air?",
        choices: [
          "Respiration",
          "Combustion",
          "Decay",
          "Photosynthesis",
        ],
        accept: [
          "Photosynthesis",
        ],
        answer: "Photosynthesis — plants take in CO₂ to make glucose; respiration, decay and combustion return it.",
      },
      {
        question: "Which process releases water vapour from plant leaves?",
        choices: [
          "Condensation",
          "Transpiration",
          "Precipitation",
          "Germination",
        ],
        accept: [
          "Transpiration",
        ],
        answer: "Transpiration — water evaporates from leaves; with evaporation, condensation and rain it makes up the water cycle.",
      },
      {
        question: "In which conditions is decay slowest?",
        choices: [
          "Warm and moist",
          "Warm with oxygen",
          "Cold and dry",
          "Moist with oxygen",
        ],
        accept: [
          "Cold and dry",
        ],
        answer: "Cold and dry — decomposers respire and their enzymes work slowly; warm, moist and oxygen-rich speeds decay.",
      },
      {
        question: "Quadrats (1 m²) average 4 plants. Estimate the plants in a 50 m² field.",
        choices: [
          "54",
          "12.5",
          "46",
          "200",
        ],
        accept: [
          "200",
        ],
        answer: "200, because mean per m² × total area = 4 × 50 = 200 plants.",
      },
      {
        question: "What is an organism that lives in extreme conditions, such as hot springs, called?",
        choices: [
          "A decomposer",
          "An extremophile",
          "A producer",
          "A parasite",
        ],
        accept: [
          "An extremophile",
        ],
        answer: "Extremophiles survive very high temperatures, pressures or salt levels; many are archaea. Decomposers break down dead material.",
      },
      {
        question: "What is it called when species depend on each other for food, shelter or pollination?",
        choices: [
          "Competition",
          "Adaptation",
          "Interdependence",
          "Biodiversity",
        ],
        accept: [
          "Interdependence",
        ],
        answer: "Interdependence means a change to one species affects others in the community. Competition is when species struggle for the same resource.",
      },
      {
        question: "On a predator–prey graph, when does the predator population peak?",
        choices: [
          "Before the prey peak",
          "After the prey peak",
          "At the same time",
          "Only in winter",
        ],
        accept: [
          "After the prey peak",
        ],
        answer: "Predator numbers rise only once there is plenty of prey to eat, so their peak lags behind. Then prey numbers fall as more are eaten.",
      },
      {
        question: "In the water cycle, which process turns water vapour back into liquid in clouds?",
        choices: [
          "Evaporation",
          "Transpiration",
          "Precipitation",
          "Condensation",
        ],
        accept: [
          "Condensation",
        ],
        answer: "Water vapour cools and condenses into droplets that form clouds. Precipitation is the rain that falls afterwards; evaporation is the opposite change.",
      },
      {
        question: "Birds migrating south for the winter is which type of adaptation?",
        choices: [
          "Structural",
          "Behavioural",
          "Functional",
          "Environmental",
        ],
        accept: [
          "Behavioural",
        ],
        answer: "Behavioural adaptations are things an organism does, like migrating. Structural ones are body features, and functional ones are body processes.",
      },
      {
        question: "Which organisms make up the second trophic level?",
        choices: [
          "Primary consumers",
          "Producers",
          "Secondary consumers",
          "Decomposers",
        ],
        accept: [
          "Primary consumers",
        ],
        answer: "Level 1 is producers, level 2 is primary consumers (herbivores) that eat them, and level 3 is secondary consumers.",
      },
      {
        question: "Which of these is a way biomass is lost between trophic levels?",
        choices: [
          "Stored in muscle",
          "Built into new cells",
          "Eaten by predators",
          "Egested as faeces",
        ],
        accept: [
          "Egested as faeces",
        ],
        answer: "Undigested material leaves as faeces, so it never reaches the next level. Biomass stored in muscle or new cells is what does get passed on.",
      },
      {
        question: "Which piece of equipment measures light intensity along a transect?",
        choices: [
          "A light meter",
          "A quadrat",
          "A pooter",
          "A thermometer",
        ],
        accept: [
          "A light meter",
        ],
        answer: "A light meter gives a reading at each point so you can link it to plant numbers. A quadrat marks out the sample area; a pooter collects small insects.",
      },
      {
        question: "In a stable community, what happens to the sizes of the populations?",
        choices: [
          "Rise steadily",
          "Stay fairly constant",
          "Fall steadily",
          "Change rapidly",
        ],
        accept: [
          "Stay fairly constant",
        ],
        answer: "In a stable community the species and the environmental factors are in balance, so populations stay roughly constant. Tropical rainforests and old oak woods are examples.",
      },
      {
        question: "Decomposers return carbon to the air by which process?",
        choices: [
          "Respiration",
          "Photosynthesis",
          "Combustion",
          "Condensation",
        ],
        accept: [
          "Respiration",
        ],
        answer: "Bacteria and fungi respire as they feed on dead material, releasing carbon dioxide. Photosynthesis takes carbon out of the air; combustion is burning.",
      },
    ],
    misconceptions: [
      {
        wrong: "Arrows in a food chain show what eats what.",
        right:
          "Arrows show the direction ENERGY flows — from the eaten to the eater. Grass → rabbit → fox, not the other way round.",
      },
      {
        wrong: "A community and an ecosystem are the same thing.",
        right:
          "A community is the living organisms only. An ecosystem is the community PLUS the non-living surroundings.",
      },
      {
        wrong: "Energy is recycled in an ecosystem like carbon is.",
        right:
          "Materials are recycled; energy is not. It enters as light and is progressively lost as heat, which is why every food chain needs a constant energy input.",
      },
      {
        wrong: "Decomposers eat dead things the way animals do.",
        right:
          "They secrete enzymes onto the material and absorb the digested products. That is why warmth, moisture and oxygen speed decay — they suit the enzymes and respiration.",
      },
      {
        wrong: "Placing quadrats where the plants are gives a better estimate.",
        right:
          "That is bias, and it produces a confidently wrong answer. Random placement is what makes the sample representative.",
      },
    ],
  },

  "biology/biodiversity-and-human-impact": {
    summary:
      "Human activity is changing ecosystems faster than at almost any point in history. This topic covers what biodiversity is and why it matters, the pressures of population growth, pollution, land use and climate change, and what is being done about it. It is a topic where examiners want balanced argument rather than outrage.",
    keyFacts: [
      {
        heading: "Biodiversity",
        points: [
          "BIODIVERSITY is the variety of all the different species of organisms on Earth, or within an ecosystem.",
          "High biodiversity makes an ecosystem STABLE, because species are less dependent on any single other species.",
          "It reduces the impact of one species being lost, and protects against disease spreading through a population.",
          "Human activity is reducing biodiversity, and only recently have serious efforts been made to slow this.",
          "Loss of biodiversity is generally irreversible: an extinct species does not come back.",
        ],
      },
      {
        heading: "Population and waste",
        points: [
          "The human population has grown rapidly, and the standard of living has risen alongside it.",
          "More people using more resources means more waste, unless it is managed.",
          "WATER pollution: sewage, fertiliser and toxic chemicals.",
          "AIR pollution: smoke, and acidic gases such as sulfur dioxide which cause acid rain.",
          "LAND pollution: landfill and toxic chemicals from farming and industry.",
          "Pollution kills plants and animals directly and can reduce biodiversity across a whole area.",
        ],
      },
      {
        heading: "Land use and deforestation",
        points: [
          "Humans use land for building, quarrying, farming and dumping waste, all of which reduce habitat.",
          "PEAT BOGS are destroyed for compost and to create farmland. Peat contains enormous quantities of stored carbon.",
          "Decay or burning of peat releases that carbon dioxide, adding to the greenhouse effect.",
          "DEFORESTATION happens to clear land for cattle and rice fields, and to grow crops for biofuels.",
          "Consequences: less carbon dioxide absorbed, more released by burning, loss of habitat, and reduced biodiversity.",
        ],
      },
      {
        heading: "Climate change and conservation",
        diagrams: [
          "carbon-cycle",
        ],
        points: [
          "Levels of carbon dioxide and methane in the atmosphere are increasing, contributing to global warming.",
          "Consequences include rising sea levels, changes in the distribution and migration patterns of species, and reduced biodiversity.",
          "Some effects are disputed in scale, but the direction is supported by very strong evidence.",
          "Conservation measures: breeding programmes for endangered species, protection and regeneration of rare habitats, and hedgerow and field margin schemes on farms.",
          "Also: reducing deforestation and carbon emissions, and recycling rather than landfilling.",
          "The main conflicts are cost, and the competing need for food, housing and jobs.",
        ],
      },
    ],
    flashcards: [
      { term: "Biodiversity", definition: "The variety of different species of organisms on Earth or within an ecosystem." },
      { term: "Stable ecosystem", definition: "One with high biodiversity, where species are less dependent on any single other species." },
      { term: "Deforestation", definition: "The large-scale clearing of forests, usually for farming or biofuel crops." },
      { term: "Peat bog", definition: "Waterlogged land where partly decayed plant material stores large amounts of carbon." },
      { term: "Global warming", definition: "The rise in average global temperature caused by increasing greenhouse gases." },
      { term: "Greenhouse gas", definition: "A gas such as carbon dioxide or methane that traps heat in the atmosphere." },
      { term: "Acid rain", definition: "Rain made acidic by gases such as sulfur dioxide, which damages trees and aquatic life." },
      { term: "Conservation", definition: "Protecting and managing species and habitats to maintain biodiversity." },
      { term: "Breeding programme", definition: "A scheme to breed endangered species in captivity to increase their numbers." },
      { term: "Field margin", definition: "A strip of uncultivated land at the edge of a field, left to support wildlife." },
      { term: "Hedgerow", definition: "A line of shrubs bordering a field, providing habitat and connecting fragmented areas." },
      { term: "Landfill", definition: "Waste disposal by burial, which uses land and can pollute soil and groundwater." },
      { term: "Endangered species", definition: "A species at serious risk of extinction." },
      { term: "Sustainability", definition: "Meeting present needs without preventing future generations from meeting theirs." },
    ],
    examTips: [
      {
        tip: "Say WHY high biodiversity matters",
        detail:
          "It makes an ecosystem stable, because species are less dependent on any one other species. 'It is good' is not an answer.",
      },
      {
        tip: "Give the peat bog carbon link explicitly",
        detail:
          "Peat stores carbon; destroying or burning it releases carbon dioxide. That chain is the mark, not the fact that peat bogs are being destroyed.",
      },
      {
        tip: "List consequences of deforestation in full",
        detail:
          "Less CO₂ absorbed, more CO₂ released by burning, habitat destroyed, biodiversity reduced. Four separate points, four possible marks.",
      },
      {
        tip: "Acknowledge the conflicts in conservation",
        detail:
          "Protecting habitat costs money and competes with the need for food, housing and jobs. Answers that ignore the trade-off cap themselves.",
      },
      {
        tip: "Be measured about climate change",
        detail:
          "The evidence for the direction is very strong; the precise scale of some consequences is genuinely debated. Examiners reward that precision.",
      },
      {
        tip: "Use data from the question",
        detail:
          "This topic is nearly always examined with a graph or table. Quote the figures — an answer that ignores the data rarely reaches the top band.",
      },
    ],
    practice: [
      {
        question: "What is the variety of different species in an ecosystem called?",
        accept: ["biodiversity"],
        answer:
          "Biodiversity. High biodiversity makes an ecosystem more stable, because no species depends too heavily on any single other one.",
      },
      {
        question: "Why does high biodiversity make an ecosystem more stable?",
        accept: ["less dependent", "species less dependent", "not reliant on one species", "less reliance", "more food sources", "alternatives", "resilient"],
        answer:
          "Because species are less dependent on any single other species. If one is lost, others can fill the gap, so the whole system does not collapse.",
      },
      {
        question: "What is the large-scale clearing of forests called?",
        accept: ["deforestation"],
        answer:
          "Deforestation. It reduces the carbon dioxide absorbed by photosynthesis, releases more when trees are burned, and destroys habitat.",
      },
      {
        question: "What do peat bogs store large amounts of?",
        accept: ["carbon", "co2", "carbon dioxide"],
        answer:
          "Carbon, locked in partly decayed plant material. Destroying or burning peat releases it as carbon dioxide, adding to the greenhouse effect.",
      },
      {
        question: "Name one greenhouse gas.",
        accept: ["carbon dioxide", "co2", "methane", "water vapour", "ch4"],
        answer:
          "Carbon dioxide or methane. Both trap heat in the atmosphere, and levels of both have risen substantially through human activity.",
      },
      {
        question: "Which gas released by burning fossil fuels causes acid rain?",
        accept: ["sulfur dioxide", "sulphur dioxide", "so2", "nitrogen oxides"],
        answer:
          "Sulfur dioxide (nitrogen oxides also contribute). Acid rain damages trees and makes lakes too acidic for fish and other aquatic life.",
      },
      {
        question: "Name one cause of water pollution.",
        accept: ["sewage", "fertiliser", "fertilizer", "toxic chemicals", "chemicals", "pesticides", "waste"],
        answer:
          "Sewage, fertiliser run-off or toxic chemicals from industry. Fertiliser is particularly damaging because it triggers algal growth that starves water of oxygen.",
      },
      {
        question: "Name one conservation measure used to protect biodiversity.",
        accept: ["breeding programmes", "breeding programme", "protecting habitats", "field margins", "hedgerows", "recycling", "reducing deforestation", "nature reserves", "captive breeding"],
        answer:
          "Breeding programmes for endangered species, protecting and regenerating rare habitats, or field margin and hedgerow schemes on farms.",
      },
      {
        question: "What is a strip of uncultivated land at the edge of a field, left for wildlife, called?",
        accept: ["field margin", "field margins", "margin"],
        answer:
          "A field margin. Along with hedgerows, it provides habitat and connects fragmented areas so wildlife can move between them.",
      },
      {
        question: "Give one consequence of global warming for living organisms.",
        accept: ["rising sea levels", "sea level", "migration", "distribution changes", "loss of habitat", "reduced biodiversity", "extinction", "changed migration patterns", "flooding"],
        answer:
          "Rising sea levels flooding habitats, changes to species distribution and migration patterns, and reduced biodiversity as species that cannot adapt die out.",
      },
      {
        question: "Give one reason conservation schemes are difficult to put into practice.",
        accept: ["cost", "money", "need for food", "housing", "jobs", "land needed", "expensive", "competing needs", "farming"],
        answer:
          "They cost money, and they compete with the need for farmland, housing and jobs. Acknowledging that trade-off is what lifts an answer into the top band.",
      },
      {
        question: "What is a species at serious risk of extinction called?",
        accept: ["endangered", "endangered species", "an endangered species"],
        answer:
          "Endangered. Captive breeding programmes aim to increase numbers enough for a species to be reintroduced to the wild.",
      },
      {
        question: "True or false: an extinct species can usually be restored later.",
        accept: ["false", "f"],
        answer:
          "False. Extinction is effectively permanent, which is exactly why conservation focuses on preventing it rather than reversing it.",
      },
      {
        question: "Why does a growing human population increase pollution?",
        accept: ["more waste", "more resources", "more people", "more demand", "more rubbish", "more consumption", "resources"],
        answer:
          "More people using more resources produce more waste, and rising standards of living increase resource use per person on top of that.",
      },
      {
        question: "Explain how deforestation contributes to increased carbon dioxide in the atmosphere. Write two or three sentences.",
        answer:
          "Trees remove carbon dioxide from the atmosphere by photosynthesis and lock the carbon into their biomass, so cutting them down removes that ongoing absorption. When the felled trees are burned, or when they decay, the carbon stored in them is released back into the atmosphere as carbon dioxide. The effect therefore works in both directions at once — less removed and more released. Mark this one yourself: both halves are needed for full marks, not just 'trees absorb CO₂'.",
      },
      {
        question: "Discuss the difficulties of protecting biodiversity when land is also needed for farming and housing.",
        answer:
          "Protecting habitat means not using that land for anything else, which conflicts directly with a growing population's need for food and homes, and with the jobs those industries provide. Conservation also costs money — breeding programmes, habitat regeneration and monitoring all need long-term funding that competes with health and education budgets. Against that, biodiversity loss is largely irreversible, and stable ecosystems provide services people depend on such as pollination, clean water and soil fertility. Compromises such as field margins, hedgerows and building on already-developed land let some biodiversity be protected without giving up all productive use. Mark this one yourself: full marks need the conflict taken seriously on both sides, plus at least one realistic compromise.",
      },
      {
        question: "What does BIODIVERSITY measure?",
        choices: [
          "The variety of different species in an ecosystem",
          "The total number of animals only",
          "The size of the largest species",
          "The area an ecosystem covers",
        ],
        accept: [
          "The variety of different species in an ecosystem",
        ],
        answer: "High biodiversity makes an ecosystem more stable, because species are less dependent on any single other species.",
      },
      {
        question: "Which gas is released by deforestation and contributes to global warming?",
        choices: [
          "Carbon dioxide",
          "Oxygen",
          "Nitrogen",
          "Helium",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "Burning and decay release carbon dioxide, and removing the trees also removes the photosynthesis that was absorbing it.",
      },
      {
        question: "Which of these is a cause of eutrophication?",
        choices: [
          "Fertiliser running off farmland into rivers",
          "Burning fossil fuels",
          "Overfishing",
          "Building on greenfield sites",
        ],
        accept: [
          "Fertiliser running off farmland into rivers",
        ],
        answer: "Nutrients cause algal blooms, which block light. Plants die, bacteria decompose them and use up the oxygen, so fish suffocate.",
      },
      {
        question: "Peat bogs are important to conserve because they:",
        choices: [
          "Store large amounts of carbon",
          "Provide most of the world's timber",
          "Are the main source of drinking water",
          "Produce most of the oxygen in the air",
        ],
        accept: [
          "Store large amounts of carbon",
        ],
        answer: "Destroying peat releases stored carbon dioxide and destroys habitats. Peat forms extremely slowly, so the loss is effectively permanent.",
      },
      {
        question: "Which is a way of maintaining biodiversity?",
        choices: [
          "Establishing breeding programmes for endangered species",
          "Increasing the use of fertilisers",
          "Clearing land for single-crop farming",
          "Draining wetlands for building",
        ],
        accept: [
          "Establishing breeding programmes for endangered species",
        ],
        answer: "Breeding programmes, protected habitats, reduced deforestation and field margins all help. The other options reduce biodiversity.",
      },
      {
        question: "Calculate the percentage decrease in a forest's area if it falls from 4,500 km² to 2,700 km².",
        accept: [
          "40",
          "40%",
        ],
        answer: "Decrease = 4500 − 2700 = 1800 km². 1800 ÷ 4500 × 100 = 40%.",
      },
      {
        question: "Sulfur dioxide from a coal-fired power station dissolves in rain clouds. Name the environmental problem this causes.",
        accept: [
          "acid rain",
        ],
        answer: "Sulfur dioxide is an acidic gas, so rain falling through it becomes acidic. Acid rain damages trees, and acidifies lakes and soils, killing organisms and reducing biodiversity a long way from the power station.",
      },
      {
        question: "Which action would most directly increase the biodiversity of an intensively farmed field?",
        choices: [
          "Leaving uncultivated field margins",
          "Applying more nitrate fertiliser",
          "Removing hedgerows to make larger fields",
          "Spraying a broad-spectrum insecticide",
          "Draining a nearby peat bog",
        ],
        accept: [
          "leaving uncultivated field margins",
        ],
        answer: "A field margin left uncultivated provides habitat and food for wild flowers, insects, birds and small mammals within farmland that otherwise holds one crop species. Every other option removes habitat or kills organisms.",
      },
      {
        question: "A tropical forest absorbs 6 tonnes of carbon dioxide per hectare per year. Calculate the annual absorption of a 350 hectare forest, in tonnes.",
        accept: [
          "2100",
        ],
        answer: "6 × 350 = 2100 tonnes of carbon dioxide a year. Clearing that forest removes the absorption as well as releasing the carbon already stored in the trees.",
      },
      {
        question: "Twenty-four captive-bred birds of a rare species are released into a protected reserve. Name the general type of measure this is.",
        accept: [
          "conservation",
          "a conservation measure",
          "conservation measure",
          "a breeding programme",
          "breeding programme",
        ],
        answer: "This is conservation: a breeding programme combined with habitat protection. Conservation works to maintain biodiversity by keeping endangered species alive and giving them somewhere to live.",
      },
      {
        question: "Cattle farming and flooded rice fields both release a greenhouse gas other than carbon dioxide. Name it.",
        accept: [
          "methane",
          "ch4",
        ],
        answer: "Methane. It is released by cattle digesting their food and by bacteria in the waterlogged soil of rice paddies, and it is a far more powerful greenhouse gas than carbon dioxide.",
      },
      {
        question: "A peat bog holds 500 tonnes of carbon per hectare. 240 hectares are drained and the peat decays. Each tonne of carbon produces 3.67 tonnes of carbon dioxide. Calculate the mass of carbon dioxide released, in tonnes.",
        accept: [
          "440400",
          "440 400",
        ],
        answer: "Carbon released = 500 × 240 = 120 000 tonnes. Carbon dioxide = 120 000 × 3.67 = 440 400 tonnes. The carbon dioxide figure is larger than the carbon figure because each carbon atom gains two oxygen atoms.",
      },
      {
        question: "Atmospheric carbon dioxide rose from 315 ppm in 1958 to 420 ppm in 2023. Calculate the mean increase in ppm per year, to one decimal place.",
        accept: [
          "1.6",
          "1.62",
        ],
        answer: "Rise = 420 − 315 = 105 ppm, over 2023 − 1958 = 65 years. 105 ÷ 65 = 1.6 ppm per year. The real rate has not been steady — it has accelerated — so a mean hides part of the picture.",
      },
      {
        question: "Fertiliser washes into a lake, algae grow rapidly across the surface, then die and are broken down by bacteria. Name the substance that runs short in the water and kills the fish.",
        accept: [
          "oxygen",
          "dissolved oxygen",
          "the oxygen",
        ],
        answer: "The bloom blocks light so plants below die, and the huge numbers of decomposers respiring aerobically on all that dead material use up the dissolved oxygen. The fish suffocate — the fertiliser never touched them directly.",
      },
      {
        question: "Woodland A has 40 species and its commonest makes up 12% of individuals. Woodland B has 8 species and its commonest makes up 70%. State which woodland is more likely to survive a disease that attacks its commonest species.",
        accept: [
          "woodland a",
          "a",
          "woodland a is",
        ],
        answer: "In B, losing the commonest species removes 70% of the individuals and one eighth of the species, and everything that depended on it. In A the same disease removes only 12% of individuals from a community of 40 species, so other species can fill the gap. High biodiversity means less dependence on any single species.",
      },
      {
        question: "A town of 40,000 people produces 1.2 kg of waste per person per day. Calculate the mass of waste produced in a year, in tonnes.",
        accept: [
          "17520",
          "17 520",
        ],
        answer: "Daily: 40 000 × 1.2 = 48 000 kg. Yearly: 48 000 × 365 = 17 520 000 kg. There are 1000 kg in a tonne, so that is 17 520 tonnes a year from one town.",
      },
      {
        question: "Explain why the loss of a species is described as irreversible, and why that matters when decisions are being made now.",
        answer: "Extinction removes a unique combination of alleles that took millions of years of natural selection to assemble, and nothing in biology can put it back — there is no store to draw the species from again. That makes it different from most environmental damage, where a polluted river or a felled wood can recover over time. So a decision that drives a species extinct cannot be reversed by a later change of mind, which is the argument for acting before the population reaches the point of no return. (Mark this one yourself.)",
      },
      {
        question: "Explain how digging up a peat bog to sell as compost contributes to global warming.",
        answer: "Peat is partly decayed plant material that has built up over thousands of years in waterlogged, low-oxygen conditions that stop decomposers finishing the job, so it holds an enormous store of carbon. Digging it up and draining the bog exposes that material to air, so decomposers respire it and release carbon dioxide, and peat burned as fuel releases it faster still. The bog also stops absorbing any more carbon, so the same action both adds a greenhouse gas and removes a store. (Mark this one yourself.)",
      },
      {
        question: "Explain why a rising standard of living increases pollution, not just a rising population.",
        answer: "Pollution depends on how much each person consumes as well as how many people there are, and a higher standard of living means more energy, more manufactured goods, more travel and more packaging per person. Producing and transporting those goods burns more fuel, releasing carbon dioxide and acidic gases, and discarding them fills more landfill and releases more toxic chemicals. So a wealthy country with a stable population can still have a rising environmental impact, which is why consumption and recycling matter alongside population. (Mark this one yourself.)",
      },
      {
        question: "Explain why a warming climate changes where species live, and why that can reduce biodiversity.",
        answer: "Every species is adapted to a particular range of temperature, rainfall and seasonal timing, so as an area warms, conditions drift outside what some species can tolerate and they move towards the poles or higher up mountains. Species that cannot move fast enough, or that run out of land to move into, die out locally and sometimes completely. Migration timings also fall out of step with the food they depend on, so populations that survive the temperature change can still collapse, and every local extinction lowers biodiversity. (Mark this one yourself.)",
      },
      {
        question: "High biodiversity makes an ecosystem more what?",
        choices: [
          "Fragile",
          "Polluted",
          "Stable",
          "Uniform",
        ],
        accept: [
          "Stable",
        ],
        answer: "Stable — species depend less on any single other species, so losing one does less damage.",
      },
      {
        question: "High biodiversity helps protect against the spread of what through a population?",
        choices: [
          "Disease",
          "Sunlight",
          "Rainfall",
          "Mutation",
        ],
        accept: [
          "Disease",
        ],
        answer: "Disease — with many species, a pathogen is less able to sweep through and collapse the whole ecosystem.",
      },
      {
        question: "Sewage and fertiliser run-off mainly pollute what?",
        choices: [
          "Air",
          "Water",
          "The ozone layer",
          "Landfill",
        ],
        accept: [
          "Water",
        ],
        answer: "Water — sewage, fertiliser and toxic chemicals pollute rivers and lakes.",
      },
      {
        question: "Smoke and sulfur dioxide are which type of pollution?",
        choices: [
          "Water",
          "Land",
          "Air",
          "Noise",
        ],
        accept: [
          "Air",
        ],
        answer: "Air pollution — sulfur dioxide is an acidic gas that causes acid rain.",
      },
      {
        question: "Landfill and toxic farm chemicals are which type of pollution?",
        choices: [
          "Air",
          "Noise",
          "Water",
          "Land",
        ],
        accept: [
          "Land",
        ],
        answer: "Land pollution — landfill and toxic chemicals from farming and industry contaminate the land.",
      },
      {
        question: "Why are peat bogs often dug up?",
        choices: [
          "To store carbon",
          "To make compost",
          "To make oil",
          "For hydroelectricity",
        ],
        accept: [
          "To make compost",
        ],
        answer: "To make compost (and to create farmland) — destroying peat releases its stored carbon as CO₂.",
      },
      {
        question: "Decaying or burning peat adds which gas to the atmosphere?",
        choices: [
          "Oxygen",
          "Nitrogen",
          "Carbon dioxide",
          "Ozone",
        ],
        accept: [
          "Carbon dioxide",
        ],
        answer: "Carbon dioxide — peat stores huge amounts of carbon, released when it decays or burns.",
      },
      {
        question: "Tropical forests are cleared for cattle, rice fields and what else?",
        choices: [
          "Peat bogs",
          "Coral reefs",
          "Hedgerows",
          "Biofuel crops",
        ],
        accept: [
          "Biofuel crops",
        ],
        answer: "Biofuel crops — deforestation also clears land for cattle and for rice fields.",
      },
      {
        question: "Which is a consequence of deforestation?",
        choices: [
          "More habitat",
          "Less CO₂ absorbed",
          "More biodiversity",
          "Less CO₂ released",
        ],
        accept: [
          "Less CO₂ absorbed",
        ],
        answer: "Less CO₂ absorbed by photosynthesis — and burning trees releases more, habitats are lost and biodiversity falls.",
      },
      {
        question: "Which is a consequence of global warming?",
        choices: [
          "Falling sea levels",
          "Growing ice caps",
          "Rising sea levels",
          "Less CO₂ in the air",
        ],
        accept: [
          "Rising sea levels",
        ],
        answer: "Rising sea levels — plus changes to where species live and migrate, and reduced biodiversity.",
      },
      {
        question: "Global warming changes where species live and their what?",
        choices: [
          "Blood groups",
          "Migration patterns",
          "DNA bases",
          "Chromosome number",
        ],
        accept: [
          "Migration patterns",
        ],
        answer: "Migration patterns — as temperatures change, species shift to new areas or migrate at different times.",
      },
      {
        question: "Which farming practice helps biodiversity?",
        choices: [
          "Monoculture crops",
          "Draining wetlands",
          "Planting hedgerows",
          "Using more fertiliser",
        ],
        accept: [
          "Planting hedgerows",
        ],
        answer: "Planting hedgerows — with field margins, they give wildlife habitat and link fragmented areas.",
      },
      {
        question: "Which is a conservation measure for endangered species?",
        choices: [
          "Deforestation",
          "Breeding programmes",
          "Landfill",
          "Draining peat",
        ],
        accept: [
          "Breeding programmes",
        ],
        answer: "Breeding programmes — captive breeding raises numbers so a species can be returned to the wild.",
      },
      {
        question: "A forest had 200 species and loses 50. What percentage of species is lost?",
        choices: [
          "50%",
          "4%",
          "75%",
          "25%",
        ],
        accept: [
          "25%",
        ],
        answer: "25%, because 50 ÷ 200 × 100 = 25%.",
      },
      {
        question: "CO₂ rose from 400 to 420 ppm in 10 years. What is the mean rise per year in ppm?",
        choices: [
          "20",
          "2",
          "42",
          "0.5",
        ],
        accept: [
          "2",
        ],
        answer: "2 ppm per year, because (420 − 400) ÷ 10 = 20 ÷ 10 = 2.",
      },
      {
        question: "Deforestation raises carbon dioxide levels partly because there is less of what?",
        choices: [
          "Respiration",
          "Photosynthesis",
          "Decay",
          "Combustion",
        ],
        accept: [
          "Photosynthesis",
        ],
        answer: "Fewer trees means less photosynthesis to remove CO₂. Burning the cleared wood (combustion) and its decay add CO₂, so they increase rather than fall.",
      },
      {
        question: "Peat bogs are dug up mainly to produce what?",
        choices: [
          "Building stone",
          "Garden compost",
          "Drinking water",
          "Clay for bricks",
        ],
        accept: [
          "Garden compost",
        ],
        answer: "Peat is dug up for garden compost (and burned as fuel). That destroys a habitat and releases the carbon dioxide the peat had stored.",
      },
      {
        question: "Which is a direct effect of acid rain?",
        choices: [
          "Melting ice caps",
          "Eutrophication",
          "Damaging trees",
          "Rising sea levels",
        ],
        accept: [
          "Damaging trees",
        ],
        answer: "Acid rain from sulfur dioxide damages trees and makes lakes too acidic for life. Melting ice and rising seas come from global warming instead.",
      },
      {
        question: "Why does producing meat need more land than growing crops to eat?",
        choices: [
          "Animals grow slowly",
          "Biomass lost per level",
          "Meat has more protein",
          "Grass needs more rain",
        ],
        accept: [
          "Biomass lost per level",
        ],
        answer: "Only about 10% of biomass passes to the next trophic level, so feeding crops to animals and then eating them needs far more land than eating the crops.",
      },
      {
        question: "Why are rules set on the mesh size of fishing nets?",
        choices: [
          "To catch fish faster",
          "To stop fish breeding",
          "To let young fish go",
          "To catch more fish",
        ],
        accept: [
          "To let young fish go",
        ],
        answer: "Large mesh lets young fish escape to grow and breed, keeping fish stocks sustainable. Fishing quotas limit how many fish can be caught.",
      },
      {
        question: "Why do some farmers remove hedgerows?",
        choices: [
          "To shelter animals",
          "To make bigger fields",
          "To reduce erosion",
          "To protect wildlife",
        ],
        accept: [
          "To make bigger fields",
        ],
        answer: "Bigger fields suit large machinery and grow more crops, but habitats are lost, so biodiversity falls. Replanting hedgerows helps reverse this.",
      },
      {
        question: "Growing one crop over a huge area (monoculture) tends to do what?",
        choices: [
          "Reduce biodiversity",
          "Increase biodiversity",
          "Stop pollution",
          "Add more habitats",
        ],
        accept: [
          "Reduce biodiversity",
        ],
        answer: "A single crop gives food and shelter to very few species, so biodiversity falls. Field margins and hedgerows are used to bring some back.",
      },
      {
        question: "Why are some farm animals kept warm with little room to move?",
        choices: [
          "Less energy is wasted",
          "They eat more food",
          "They catch fewer pests",
          "They breed less often",
        ],
        accept: [
          "Less energy is wasted",
        ],
        answer: "Less movement and heat loss means more energy goes into growth, so food production is more efficient. Many people see this as cruel, though.",
      },
      {
        question: "Which of these reduces the land available for other animals and plants?",
        choices: [
          "Leaving field margins",
          "Quarrying",
          "Planting hedgerows",
          "Breeding programmes",
        ],
        accept: [
          "Quarrying",
        ],
        answer: "Humans take land away from wildlife by building, quarrying, farming and dumping waste. Field margins, hedgerows and breeding programmes all help biodiversity.",
      },
      {
        question: "Which gardening product can reduce the destruction of bogs?",
        choices: [
          "Peat-based compost",
          "Peat-free compost",
          "Bark mulch with peat",
          "Sphagnum moss liner",
        ],
        accept: [
          "Peat-free compost",
        ],
        answer: "Buying peat-free compost means less peat is dug up, so bogs keep their stored carbon and habitats. Peat-based compost is what drives the digging.",
      },
    ],
    misconceptions: [
      {
        wrong: "Biodiversity just means having lots of animals.",
        right:
          "It is the variety of all species — plants, fungi, bacteria and animals. Variety matters more than sheer numbers.",
      },
      {
        wrong: "Peat bogs matter because they are pretty.",
        right:
          "They store enormous quantities of carbon. Destroying them releases carbon dioxide, so it is a climate issue as much as a habitat one.",
      },
      {
        wrong: "Global warming will affect all species equally.",
        right:
          "Some species will move, some will adapt, and some will die out. Changing distribution and migration patterns are as important as temperature itself.",
      },
      {
        wrong: "Conservation is simply a matter of caring enough.",
        right:
          "It costs money and competes with real needs for food, housing and jobs. Exam answers that ignore that trade-off cannot reach the top band.",
      },
    ],
  },

  "biology/biology-exam-practice": {
    summary:
      "This topic is about technique rather than content: what the command words actually require, how to read a six-mark question, how to handle the required practicals, and the specific habits that cost marks in Biology papers. Everything here is worth revising in the last fortnight, when learning new content has stopped paying off.",
    keyFacts: [
      {
        heading: "Command words",
        points: [
          "STATE or GIVE — a short factual answer with no explanation needed.",
          "DESCRIBE — say what happens or what the data shows, without saying why.",
          "EXPLAIN — say WHY. If your answer contains no 'because', it probably is not an explanation.",
          "COMPARE — give both sides in the same sentence, using words like 'whereas' or 'but'.",
          "EVALUATE — give advantages and disadvantages and then reach a supported conclusion.",
          "CALCULATE — show working. Method marks are available even when the final number is wrong.",
        ],
      },
      {
        heading: "Six-mark questions",
        points: [
          "They are marked in bands for the quality of the whole answer, not by counting separate points.",
          "Plan for thirty seconds: jot three or four points before starting to write.",
          "Use scientific vocabulary precisely — denatured, active site, concentration gradient, trophic level.",
          "Link ideas with 'because', 'therefore' and 'which means that' rather than listing facts.",
          "If the question names a context, use it — a generic answer cannot reach the top band.",
        ],
      },
      {
        heading: "Required practicals",
        points: [
          "Each practical is examined in the paper that covers its topic. On AQA, Paper 1 has microscopy, osmosis, food tests, enzymes and photosynthesis (plus microbiology in Separate Biology); Paper 2 has reaction time and field sampling (plus plant responses and decay in Separate Biology).",
          "Learn each as: the variables, the method in order, the results expected, and the main sources of error.",
          "Combined Science has seven: microscopy, osmosis, food tests, enzymes and pH, photosynthesis, reaction time and field sampling. Separate Biology adds microbiology, plant responses and decay.",
          "Know the food tests: Benedict's for sugars (blue → brick red), iodine for starch (orange → blue-black), Biuret for protein (blue → purple), ethanol emulsion for lipids (cloudy white).",
          "Be ready to identify an anomaly, suggest an improvement, and say what you would control.",
        ],
      },
      {
        heading: "Habits that cost marks",
        points: [
          "Missing units, especially on rates and magnification. Magnification has NO unit; rates need one.",
          "Saying 'the enzyme died' rather than 'denatured', or 'respiration makes energy' rather than 'releases'.",
          "Describing a graph when the question said explain.",
          "Answering about the wrong organism — read whether it is plant or animal, muscle or yeast.",
          "Leaving a six-mark question half finished because time ran out. Watch the clock: roughly one mark a minute.",
          "Not reading the data provided, and answering from memory instead.",
        ],
      },
    ],
    flashcards: [
      { term: "Describe", definition: "Say what happens or what the data shows, without giving reasons." },
      { term: "Explain", definition: "Say why something happens. A good explanation usually contains the word 'because'." },
      { term: "Evaluate", definition: "Give advantages and disadvantages, then reach a supported conclusion." },
      { term: "Compare", definition: "Give both sides together, using linking words such as 'whereas'." },
      { term: "Calculate", definition: "Work out a numerical answer, showing every step so method marks can be awarded." },
      { term: "Benedict's test", definition: "Test for sugars: blue solution turns brick red when heated with a reducing sugar." },
      { term: "Iodine test", definition: "Test for starch: orange iodine solution turns blue-black." },
      { term: "Biuret test", definition: "Test for protein: blue solution turns purple." },
      { term: "Emulsion test", definition: "Test for lipids: ethanol and water produce a cloudy white emulsion." },
      { term: "Anomalous result", definition: "A result that does not fit the pattern, which should be identified and excluded from the mean." },
      { term: "Control variable", definition: "A variable kept constant so that the investigation is a fair test." },
      { term: "Required practical", definition: "An investigation named in the specification. Each one is examined in the paper that covers its topic." },
      { term: "Method mark", definition: "A mark for correct working, available even when the final answer is wrong." },
      { term: "Band marking", definition: "Marking a long answer by overall quality rather than by counting separate points." },
    ],
    examTips: [
      {
        tip: "Underline the command word before you write anything",
        detail:
          "Describe and explain are different questions, and answering the wrong one is the most common way to lose marks on a paper you actually knew.",
      },
      {
        tip: "One mark, roughly one minute",
        detail:
          "If you have spent four minutes on a two-mark question, move on and come back. Unfinished six-markers cost far more than an imperfect short answer.",
      },
      {
        tip: "Always attempt a calculation",
        detail:
          "Write the formula and substitute the numbers even if you cannot finish. Method marks are real marks, and a blank space scores nothing.",
      },
      {
        tip: "Use the context you are given",
        detail:
          "If the question is about a named plant, a named enzyme or a specific graph, refer to it. Generic answers cannot reach the top band.",
      },
      {
        tip: "Learn the four food tests as colour changes",
        detail:
          "Blue to brick red, orange to blue-black, blue to purple, cloudy white. Both the starting and finishing colour can be asked for.",
      },
      {
        tip: "Never leave a multiple choice blank",
        detail:
          "There is no penalty for a wrong answer, so an educated guess is strictly better than nothing. This is worth real marks over a whole paper.",
      },
    ],
    practice: [
      {
        question: "Which command word asks you to say WHY something happens?",
        accept: ["explain"],
        answer:
          "Explain. If your answer contains no 'because' or equivalent, it is probably a description rather than an explanation.",
      },
      {
        question: "Which command word asks for advantages, disadvantages and a conclusion?",
        accept: ["evaluate"],
        answer:
          "Evaluate. The conclusion is essential — an answer that lists both sides and stops has thrown away the final marks.",
      },
      {
        question: "Which command word asks you to say what the data shows, without reasons?",
        accept: ["describe"],
        answer:
          "Describe. Adding reasons wastes time you need elsewhere, but answering 'describe' when it said 'explain' loses marks outright.",
      },
      {
        question: "What colour does Benedict's solution turn when a reducing sugar is present?",
        accept: ["brick red", "red", "brick-red", "orange red"],
        answer:
          "Brick red, from blue, when heated. Both the starting and finishing colours can be asked for, so learn the change rather than one colour.",
      },
      {
        question: "What colour does iodine solution turn in the presence of starch?",
        accept: ["blue-black", "blue black", "black", "blueblack"],
        answer:
          "Blue-black, from orange-brown. It is the quickest of the four food tests and the one most often used in photosynthesis practicals.",
      },
      {
        question: "What colour change shows protein in the Biuret test?",
        accept: ["purple", "blue to purple", "violet", "lilac"],
        answer:
          "Blue to purple. Remember the four tests as colour CHANGES rather than single colours, because questions ask for either end.",
      },
      {
        question: "What result shows lipids are present in the emulsion test?",
        accept: ["cloudy white", "milky", "white emulsion", "cloudy", "white"],
        answer:
          "A cloudy white emulsion, after mixing with ethanol and then water. It is the only one of the four tests that does not rely on a colour change.",
      },
      {
        question: "What is a mark awarded for correct working, even with a wrong final answer, called?",
        accept: ["method mark", "a method mark", "method marks", "working mark"],
        answer:
          "A method mark. It is why you should always write the formula and substitute the numbers, even if you cannot finish the arithmetic.",
      },
      {
        question: "Roughly how many minutes should you spend per mark?",
        accept: ["1", "one", "1 minute", "one minute"],
        answer:
          "About one minute per mark. If a two-mark question has taken four minutes, leave it and come back — unfinished six-markers cost far more.",
      },
      {
        question: "Should you leave a multiple choice question blank if unsure? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No. There is no penalty for a wrong answer, so a guess is strictly better than nothing. Over a whole paper this is worth real marks.",
      },
      {
        question: "When working out a mean, what should you do with an anomalous result?",
        accept: ["exclude it", "ignore it", "leave it out", "exclude", "discard it", "not include it", "remove it"],
        answer:
          "Exclude it from the mean — and SAY that you have excluded it. The statement carries a mark of its own.",
      },
      {
        question: "How is a six-mark question marked?",
        accept: ["in bands", "bands", "band marking", "levels", "by quality", "level of response"],
        answer:
          "In bands, by the overall quality of the answer, rather than by counting separate points. That is why linking ideas matters more than listing facts.",
      },
      {
        question: "Does magnification have a unit? Answer yes or no.",
        accept: ["no", "n"],
        answer:
          "No — it is a ratio, so write ×400. Rates, by contrast, always need a unit, such as bubbles per minute.",
      },
      {
        question: "What should you do in the first thirty seconds of a six-mark question?",
        accept: ["plan", "plan it", "jot points", "make notes", "write points", "planning", "note down points"],
        answer:
          "Plan — jot down three or four points before writing. It costs half a minute and stops you rambling or missing an obvious point.",
      },
      {
        question: "Explain why writing 'the enzyme died' loses marks. Write two or three sentences.",
        answer:
          "An enzyme is a protein molecule, not a living organism, so it cannot die. What actually happens at high temperature is that the bonds holding its shape break and the ACTIVE SITE changes shape permanently, so the substrate no longer fits. Examiners are looking for the word denatured and for the active site explanation, and neither is present in 'it died'. Mark this one yourself: credit yourself if you said enzymes are molecules AND explained denaturing through the active site.",
      },
      {
        question: "Describe how you would approach a six-mark question on osmosis in potato tissue.",
        answer:
          "First underline the command word and note the context — whether it is asking me to describe a method, explain results, or evaluate an investigation. Then spend about thirty seconds planning three or four points: for osmosis these would be the direction of water movement, the reason based on concentration, the effect on mass, and how percentage change is calculated. I would write in linked sentences using precise vocabulary — partially permeable membrane, dilute and concentrated solution, turgid and flaccid — rather than a list, and refer to any data given in the question. Finally I would check I had answered what was actually asked. Mark this one yourself: planning, precise vocabulary, linked reasoning and using the data are the four things worth credit.",
      },
      {
        question: "A question says 'Describe'. What does it want?",
        choices: [
          "What happens or what something is like, without reasons",
          "Reasons why something happens",
          "A judgement between two views",
          "Only a calculation",
        ],
        accept: [
          "What happens or what something is like, without reasons",
        ],
        answer: "Describe wants observation; explain wants reasons. Giving reasons for a describe question wastes time you need elsewhere.",
      },
      {
        question: "In an experiment, the INDEPENDENT variable is:",
        choices: [
          "The one you deliberately change",
          "The one you measure",
          "The one you keep the same",
          "Any variable you cannot control",
        ],
        accept: [
          "The one you deliberately change",
        ],
        answer: "Independent is changed, dependent is measured, control variables are kept the same so the test is fair.",
      },
      {
        question: "Why is a control used in a biological investigation?",
        choices: [
          "To show the result is caused by the variable being tested",
          "To make the experiment faster",
          "To increase the number of results",
          "To reduce the cost of equipment",
        ],
        accept: [
          "To show the result is caused by the variable being tested",
        ],
        answer: "Without a control you cannot rule out that something else produced the effect. It is the comparison that makes the conclusion valid.",
      },
      {
        question: "Repeating an experiment and taking a mean mainly improves:",
        choices: [
          "Reliability, by reducing the effect of random error",
          "Accuracy of the measuring instrument",
          "The independent variable",
          "The speed of the experiment",
        ],
        accept: [
          "Reliability, by reducing the effect of random error",
        ],
        answer: "Repeats reduce random error. A systematic error, such as a badly zeroed balance, is not fixed by repeating.",
      },
      {
        question: "Which of these is an anomalous result?",
        choices: [
          "A value that lies far outside the pattern of the others",
          "The largest value recorded",
          "Any value that is not a whole number",
          "The result closest to the mean",
        ],
        accept: [
          "A value that lies far outside the pattern of the others",
        ],
        answer: "Anomalies should be identified and normally excluded from a mean, but you should say you have done so and suggest why it happened.",
      },
      {
        question: "A Biology paper lasts 105 minutes and is worth 100 marks. Work out how many minutes to spend on a 6-mark question if time is shared in proportion to marks, to one decimal place.",
        accept: [
          "6.3",
        ],
        answer: "105 ÷ 100 = 1.05 minutes per mark. 1.05 × 6 = 6.3 minutes. The rough rule of a minute a mark leaves a few minutes at the end to check, which is why it is worth keeping.",
      },
      {
        question: "A student writes that 'the enzyme died at 70 °C'. Give the correct scientific term for what happened.",
        accept: [
          "denatured",
          "it denatured",
          "denaturation",
          "it was denatured",
        ],
        answer: "An enzyme is a molecule, not an organism, so it cannot die. Above the optimum its shape changes permanently and the active site no longer fits the substrate — it denatures.",
      },
      {
        question: "A question says 'Evaluate the use of stents in treating coronary heart disease'. Which answer structure does the command word require?",
        choices: [
          "Advantages, disadvantages and a supported conclusion",
          "A list of facts about stents",
          "A description of the procedure only",
          "Only the disadvantages",
          "A labelled diagram of the heart",
        ],
        accept: [
          "advantages, disadvantages and a supported conclusion",
        ],
        answer: "Evaluate means weigh both sides and then come down somewhere. An answer that gives only the good points, or gives both but never reaches a conclusion, cannot reach the top band.",
      },
      {
        question: "A food sample turns Benedict's solution brick red, and iodine solution stays orange-brown. State what the sample contains.",
        accept: [
          "a reducing sugar",
          "reducing sugar",
          "sugar",
          "glucose",
          "sugars",
        ],
        answer: "Brick red with Benedict's means a reducing sugar is present. Iodine staying orange-brown means there is no starch, so the sample contains sugar but not starch — the two tests together say more than either alone.",
      },
      {
        question: "Work out the magnification you should write beside a drawing that is 60 mm across of a cell measuring 0.03 mm across.",
        accept: [
          "2000",
          "x2000",
        ],
        answer: "60 ÷ 0.03 = 2000, written ×2000. Magnification is a ratio of two lengths, so it has no unit — adding mm or µm loses the mark.",
      },
      {
        question: "A student writes their answer to 'calculate the rate of reaction' as simply '12'. State what is missing.",
        accept: [
          "the units",
          "units",
          "the unit",
          "a unit",
          "the unit of rate",
        ],
        answer: "A rate always needs a unit — cm³ per minute, bubbles per minute, mm per second. Leaving it off costs a mark even when the number is correct, and it is one of the commonest avoidable errors in Biology papers.",
      },
      {
        question: "Five timings are recorded: 32, 34, 33, 61 and 35 seconds. Exclude the anomalous result and calculate the mean of the rest, to one decimal place.",
        accept: [
          "33.5",
        ],
        answer: "61 s is the anomaly. Mean of the remaining four = (32 + 34 + 33 + 35) ÷ 4 = 134 ÷ 4 = 33.5 s. Say in your answer that you excluded 61 s and why — the examiner is looking for that sentence.",
      },
      {
        question: "A reaction produces oxygen at 0.4 cm³ per second. Convert this rate into dm³ per hour.",
        accept: [
          "1.44",
        ],
        answer: "Per minute: 0.4 × 60 = 24 cm³. Per hour: 24 × 60 = 1440 cm³. There are 1000 cm³ in 1 dm³, so 1440 ÷ 1000 = 1.44 dm³ per hour. Convert one step at a time rather than trying to do it in one go.",
      },
      {
        question: "Asked to EXPLAIN why a potato cylinder gained mass in distilled water, a student writes 'water went into the potato'. Name the single word their answer needs before it can count as an explanation.",
        accept: [
          "because",
        ],
        answer: "The answer describes what happened but never says why. Adding 'because the water outside was more dilute than the cell contents, so water moved in by osmosis' turns a description into an explanation. If your answer contains no 'because', it is probably not explaining anything.",
      },
      {
        question: "A graph of oxygen volume against time rises in a straight line from 0 cm³ at 0 s to 36 cm³ at 120 s, then flattens. Calculate the rate of reaction during the straight section, in cm³ per minute.",
        accept: [
          "18",
        ],
        answer: "Gradient = 36 ÷ 120 = 0.3 cm³ per second. Multiply by 60 to convert: 0.3 × 60 = 18 cm³ per minute. The flat section afterwards means the reaction has finished, so it is not part of the rate.",
      },
      {
        question: "Five osmosis results give percentage mass changes of +4, +3, +4, −12 and +4. A student averages all five to get +0.6% and concludes the potato barely changed. Calculate the correct mean after excluding the anomaly, to one decimal place.",
        accept: [
          "3.8",
          "3.75",
        ],
        answer: "−12 is clearly anomalous — probably a cylinder that was not blotted, or was weighed wrongly. Mean of the rest = (4 + 3 + 4 + 4) ÷ 4 = 15 ÷ 4 = 3.8%. Leaving the anomaly in dragged the mean down by more than 3 percentage points and produced the wrong conclusion entirely.",
      },
      {
        question: "Using a graph of enzyme activity against temperature, explain the difference between what DESCRIBE and what EXPLAIN would require.",
        answer: "Describe means say what the data shows: the rate rises steadily to a peak at about 40 °C and then falls sharply to zero by about 60 °C, with figures quoted from the axes. Explain means say why: collisions between enzyme and substrate become more frequent and more energetic as temperature rises, and above the optimum the enzyme denatures so the active site no longer fits the substrate. Writing the description when the question said explain is one of the most common ways to score nothing on an otherwise correct answer. (Mark this one yourself.)",
      },
      {
        question: "Explain why you should set out your working in a calculation even when you are confident of the answer.",
        answer: "Marks in a calculation are awarded for method as well as for the final figure, so a correct conversion or a correctly substituted equation earns credit even if the arithmetic then goes wrong. With no working shown, a wrong answer scores zero because there is nothing for the examiner to give marks to. Written working also makes slips easier for you to spot when you check, and forces you to convert units before dividing rather than in your head. (Mark this one yourself.)",
      },
      {
        question: "Describe how you would spend the first thirty seconds of a six-mark question asking why the small intestine is adapted for absorbing digested food.",
        answer: "Do not start writing: jot three or four points in the margin first — villi and microvilli giving a huge surface area, a wall one cell thick for a short diffusion distance, a rich blood supply keeping the concentration gradient steep, and its great length giving time for absorption. Then decide the order, so each point links to the next with 'because' or 'which means that' rather than sitting as a list. Six-mark questions are marked in bands on the quality of the whole answer, so thirty seconds of planning is worth more than thirty seconds of extra writing. (Mark this one yourself.)",
      },
      {
        question: "Explain why writing 'respiration makes energy' loses a mark, and what should be written instead.",
        answer: "Energy cannot be created, so nothing 'makes' it — respiration transfers energy that was already stored in the chemical bonds of glucose. Examiners treat this as a scientific error rather than loose wording, because it contradicts conservation of energy, and the same applies to 'produces energy'. Write that respiration releases or transfers energy from glucose for the cell to use, and the mark is safe. (Mark this one yourself.)",
      },
      {
        question: "Which command word needs only a short fact, with no reason?",
        choices: [
          "Explain",
          "State",
          "Evaluate",
          "Compare",
        ],
        accept: [
          "State",
        ],
        answer: "State (or Give) — a short factual answer; explain needs a reason and evaluate needs a judgement.",
      },
      {
        question: "Which command word wants both sides in one sentence, using 'whereas'?",
        choices: [
          "Describe",
          "State",
          "Compare",
          "Calculate",
        ],
        accept: [
          "Compare",
        ],
        answer: "Compare — give both sides together, e.g. mitosis makes two cells whereas meiosis makes four.",
      },
      {
        question: "Which reagent is used to test for protein?",
        choices: [
          "Benedict's",
          "Iodine",
          "Biuret",
          "Ethanol",
        ],
        accept: [
          "Biuret",
        ],
        answer: "Biuret — it turns from blue to purple when protein is present.",
      },
      {
        question: "Which food test needs the sample heated in a water bath?",
        choices: [
          "Iodine",
          "Biuret",
          "Ethanol",
          "Benedict's",
        ],
        accept: [
          "Benedict's",
        ],
        answer: "Benedict's — heated with a reducing sugar it turns from blue to brick red.",
      },
      {
        question: "What is the variable you measure in an experiment called?",
        choices: [
          "Independent",
          "Dependent",
          "Control",
          "Categoric",
        ],
        accept: [
          "Dependent",
        ],
        answer: "Dependent — it is what you measure; the independent variable is the one you change.",
      },
      {
        question: "Which command word asks you to work out a numerical answer from data?",
        choices: [
          "Describe",
          "Suggest",
          "Evaluate",
          "Calculate",
        ],
        accept: [
          "Calculate",
        ],
        answer: "'Calculate' means use numbers to get an answer: show working and give units. 'Describe' asks what the data shows, in words.",
      },
      {
        question: "Which command word asks you to apply your knowledge to an unfamiliar situation?",
        choices: [
          "State",
          "Suggest",
          "Define",
          "Name",
        ],
        accept: [
          "Suggest",
        ],
        answer: "'Suggest' means use what you know on a new context, where more than one answer may be credited. 'State' and 'Name' just want a fact recalled.",
      },
      {
        question: "What colour is Benedict's solution before it is heated with a food sample?",
        choices: [
          "Blue",
          "Brick red",
          "Purple",
          "Orange-brown",
        ],
        accept: [
          "Blue",
        ],
        answer: "Benedict's starts blue and turns green, yellow or brick red with sugar. Purple is a positive Biuret result; orange-brown is iodine's normal colour.",
      },
      {
        question: "Which reagent is added first in the emulsion test for lipids?",
        choices: [
          "Iodine solution",
          "Ethanol",
          "Biuret reagent",
          "Benedict's solution",
        ],
        accept: [
          "Ethanol",
        ],
        answer: "Shake the food with ethanol, then add water; a white cloudy emulsion shows lipids. Biuret tests for protein and Benedict's for sugars.",
      },
      {
        question: "On a graph, the independent variable is usually plotted on which axis?",
        choices: [
          "The y-axis",
          "Either axis",
          "The x-axis",
          "Neither axis",
        ],
        accept: [
          "The x-axis",
        ],
        answer: "The variable you change goes on the x-axis (horizontal), and the one you measure, the dependent variable, goes on the y-axis.",
      },
      {
        question: "Which type of graph suits a categoric independent variable, like blood group?",
        choices: [
          "Line graph",
          "Scatter graph",
          "Bar chart",
          "Histogram",
        ],
        accept: [
          "Bar chart",
        ],
        answer: "Categories have no in-between values, so separate bars are used. Line and scatter graphs are for continuous data such as temperature or time.",
      },
      {
        question: "A balance reads 0.5 g with nothing on it. What type of error is this?",
        choices: [
          "Random error",
          "Systematic error",
          "Anomalous result",
          "Human error",
        ],
        accept: [
          "Systematic error",
        ],
        answer: "A zero error shifts every reading by the same amount, so it is systematic. Random errors scatter readings unpredictably either side of the true value.",
      },
      {
        question: "A potato cylinder's mass rises from 20 g to 25 g. What is the percentage change?",
        choices: [
          "+5%",
          "+20%",
          "+25%",
          "+125%",
        ],
        accept: [
          "+25%",
        ],
        answer: "Percentage change = change ÷ start × 100 = 5 ÷ 20 × 100 = +25%. +20% wrongly divides by the final mass of 25 g.",
      },
      {
        question: "Which command word asks you to give the meaning of a scientific term?",
        choices: [
          "Define",
          "Describe",
          "Evaluate",
          "Suggest",
        ],
        accept: [
          "Define",
        ],
        answer: "Define means state what a term means. Describe means say what happens, evaluate means weigh up both sides with a conclusion, and suggest means apply ideas to a new case.",
      },
      {
        question: "Which graph suits two continuous variables, such as temperature and rate?",
        choices: [
          "Bar chart",
          "Pie chart",
          "Line graph",
          "Pictogram",
        ],
        accept: [
          "Line graph",
        ],
        answer: "When both variables are continuous, plot the points and draw a line or curve of best fit. Bar charts are for a categoric variable, such as blood group.",
      },
    ],
    misconceptions: [
      {
        wrong: "Describe and explain mean roughly the same thing.",
        right:
          "Describe says WHAT; explain says WHY. Answering the wrong one is the commonest way to lose marks on content you actually knew.",
      },
      {
        wrong: "There is no point starting a calculation you cannot finish.",
        right:
          "Method marks are awarded for the formula and correct substitution. A blank space scores zero; a half-finished attempt often scores most of the marks.",
      },
      {
        wrong: "Six-mark questions are marked by counting six separate points.",
        right:
          "They are marked in bands on overall quality. Linked, well-argued reasoning beats a list of six disconnected facts.",
      },
      {
        wrong: "Writing more always scores more.",
        right:
          "Only if it answers the question. A focused paragraph using the context given beats a page of general knowledge every time.",
      },
    ],
  },
};
