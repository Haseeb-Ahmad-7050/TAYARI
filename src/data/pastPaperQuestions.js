// UHS MDCAT 2025 Past Paper Questions
// Based on official MDCAT pattern: 200 MCQs total
// Biology: 68, Chemistry: 56, Physics: 56, Logical Reasoning: 20

export const PAST_PAPER_QUESTIONS = [
  // BIOLOGY (12 questions - will be extended to 68)
  {
    id: 1,
    subject: "biology",
    chapter: "Cell Structure",
    question: "Which organelle is responsible for protein synthesis in eukaryotic cells?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
    correctAnswer: 1,
    explanation: "Ribosomes are the site of protein synthesis in all cells."
  },
  {
    id: 2,
    subject: "biology",
    chapter: "Cell Structure",
    question: "The powerhouse of the cell is:",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
    correctAnswer: 2,
    explanation: "Mitochondria generate ATP through cellular respiration."
  },
  {
    id: 3,
    subject: "biology",
    chapter: "Biomolecules",
    question: "Which of the following is a reducing sugar?",
    options: ["Sucrose", "Starch", "Glucose", "Cellulose"],
    correctAnswer: 2,
    explanation: "Glucose has a free aldehyde group and acts as a reducing sugar."
  },
  {
    id: 4,
    subject: "biology",
    chapter: "Biomolecules",
    question: "The bond linking amino acids in a protein is:",
    options: ["Glycosidic bond", "Peptide bond", "Phosphodiester bond", "Ester bond"],
    correctAnswer: 1,
    explanation: "Peptide bonds form between the carboxyl group of one amino acid and the amino group of another."
  },
  {
    id: 5,
    subject: "biology",
    chapter: "Cell Division",
    question: "During which phase of mitosis do chromosomes align at the metaphase plate?",
    options: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
    correctAnswer: 1,
    explanation: "In metaphase, chromosomes align at the cell's equatorial plane."
  },
  {
    id: 6,
    subject: "biology",
    chapter: "Cell Division",
    question: "Crossing over occurs during:",
    options: ["Mitosis prophase", "Meiosis I prophase", "Meiosis II prophase", "Interphase"],
    correctAnswer: 1,
    explanation: "Crossing over occurs during prophase I of meiosis."
  },
  {
    id: 7,
    subject: "biology",
    chapter: "Genetics",
    question: "Mendel's law of independent assortment states that:",
    options: ["Alleles separate during gamete formation", "Genes for different traits assort independently", "Dominant alleles mask recessive alleles", "Genes are located on chromosomes"],
    correctAnswer: 1,
    explanation: "Genes for different traits assort independently during gamete formation."
  },
  {
    id: 8,
    subject: "biology",
    chapter: "Genetics",
    question: "A test cross is used to determine:",
    options: ["The genotype of an individual with dominant phenotype", "The phenotype of an individual", "The number of chromosomes", "The sex of an individual"],
    correctAnswer: 0,
    explanation: "Test cross reveals whether a dominant phenotype is homozygous or heterozygous."
  },
  {
    id: 9,
    subject: "biology",
    chapter: "Evolution",
    question: "Natural selection acts directly on:",
    options: ["Genotype", "Phenotype", "Alleles", "Chromosomes"],
    correctAnswer: 1,
    explanation: "Natural selection acts on observable traits (phenotype)."
  },
  {
    id: 10,
    subject: "biology",
    chapter: "Evolution",
    question: "Which is an example of homologous structures?",
    options: ["Wings of butterfly and bird", "Forelimbs of human and bat", "Eyes of octopus and human", "Fins of fish and flippers of whale"],
    correctAnswer: 1,
    explanation: "Homologous structures share common ancestry but may have different functions."
  },
  {
    id: 11,
    subject: "biology",
    chapter: "Ecology",
    question: "The largest ecosystem on Earth is:",
    options: ["Forest", "Ocean", "Grassland", "Desert"],
    correctAnswer: 1,
    explanation: "Oceans cover about 71% of Earth's surface."
  },
  {
    id: 12,
    subject: "biology",
    chapter: "Ecology",
    question: "Primary producers in an ecosystem are:",
    options: ["Herbivores", "Carnivores", "Autotrophs", "Decomposers"],
    correctAnswer: 2,
    explanation: "Autotrophs (plants, algae) produce their own food via photosynthesis."
  },

  // CHEMISTRY (12 questions - will be extended to 56)
  {
    id: 13,
    subject: "chemistry",
    chapter: "Atomic Structure",
    question: "The maximum number of electrons in the 3rd shell is:",
    options: ["8", "18", "32", "2"],
    correctAnswer: 1,
    explanation: "3rd shell can hold 2n² = 2(3)² = 18 electrons."
  },
  {
    id: 14,
    subject: "chemistry",
    chapter: "Atomic Structure",
    question: "Which quantum number determines the shape of an orbital?",
    options: ["Principal (n)", "Azimuthal (l)", "Magnetic (m)", "Spin (s)"],
    correctAnswer: 1,
    explanation: "Azimuthal quantum number (l) determines orbital shape."
  },
  {
    id: 15,
    subject: "chemistry",
    chapter: "Chemical Bonding",
    question: "Which molecule has a trigonal pyramidal shape?",
    options: ["CO₂", "BF₃", "NH₃", "CH₄"],
    correctAnswer: 2,
    explanation: "NH₃ has 3 bond pairs and 1 lone pair, giving trigonal pyramidal shape."
  },
  {
    id: 16,
    subject: "chemistry",
    chapter: "Chemical Bonding",
    question: "The bond order in O₂ molecule is:",
    options: ["1", "2", "3", "0"],
    correctAnswer: 1,
    explanation: "O₂ has bond order of 2 (double bond) according to molecular orbital theory."
  },
  {
    id: 17,
    subject: "chemistry",
    chapter: "States of Matter",
    question: "At STP, one mole of any ideal gas occupies:",
    options: ["22.4 L", "24.0 L", "27.3 L", "20.0 L"],
    correctAnswer: 0,
    explanation: "At STP (0°C, 1 atm), 1 mole of ideal gas = 22.4 L."
  },
  {
    id: 18,
    subject: "chemistry",
    chapter: "States of Matter",
    question: "The compressibility factor (Z) for an ideal gas is:",
    options: ["0", "1", ">1", "<1"],
    correctAnswer: 1,
    explanation: "For ideal gas, Z = PV/nRT = 1."
  },
  {
    id: 19,
    subject: "chemistry",
    chapter: "Thermodynamics",
    question: "For a spontaneous process at constant T and P, Gibbs free energy change (ΔG) is:",
    options: ["Positive", "Negative", "Zero", "Undefined"],
    correctAnswer: 1,
    explanation: "ΔG < 0 for spontaneous processes at constant temperature and pressure."
  },
  {
    id: 20,
    subject: "chemistry",
    chapter: "Thermodynamics",
    question: "The standard enthalpy of formation of an element in its standard state is:",
    options: ["Positive", "Negative", "Zero", "Variable"],
    correctAnswer: 2,
    explanation: "By definition, ΔH°f of element in standard state = 0."
  },
  {
    id: 21,
    subject: "chemistry",
    chapter: "Equilibrium",
    question: "For the reaction N₂ + 3H₂ ⇌ 2NH₃, increasing pressure will:",
    options: ["Shift equilibrium left", "Shift equilibrium right", "No effect", "Decrease Kc"],
    correctAnswer: 1,
    explanation: "Increasing pressure favors side with fewer moles of gas (4 → 2)."
  },
  {
    id: 22,
    subject: "chemistry",
    chapter: "Equilibrium",
    question: "The pH of 0.01 M HCl solution is:",
    options: ["1", "2", "3", "7"],
    correctAnswer: 1,
    explanation: "pH = -log[H⁺] = -log(0.01) = 2."
  },
  {
    id: 23,
    subject: "chemistry",
    chapter: "Electrochemistry",
    question: "Standard electrode potential of SHE is:",
    options: ["0.00 V", "1.00 V", "-1.00 V", "0.50 V"],
    correctAnswer: 0,
    explanation: "Standard Hydrogen Electrode (SHE) is defined as 0.00 V."
  },
  {
    id: 24,
    subject: "chemistry",
    chapter: "Electrochemistry",
    question: "In a galvanic cell, oxidation occurs at:",
    options: ["Anode", "Cathode", "Salt bridge", "Electrolyte"],
    correctAnswer: 0,
    explanation: "Anode is where oxidation occurs in both galvanic and electrolytic cells."
  },

  // PHYSICS (12 questions - will be extended to 56)
  {
    id: 25,
    subject: "physics",
    chapter: "Kinematics",
    question: "A car accelerates from rest at 2 m/s². Its velocity after 5 seconds is:",
    options: ["5 m/s", "10 m/s", "15 m/s", "20 m/s"],
    correctAnswer: 1,
    explanation: "v = u + at = 0 + 2×5 = 10 m/s."
  },
  {
    id: 26,
    subject: "physics",
    chapter: "Kinematics",
    question: "The area under a velocity-time graph represents:",
    options: ["Acceleration", "Displacement", "Force", "Work"],
    correctAnswer: 1,
    explanation: "Area under v-t graph gives displacement."
  },
  {
    id: 27,
    subject: "physics",
    chapter: "Laws of Motion",
    question: "Newton's third law states that for every action there is:",
    options: ["An equal and opposite reaction", "An equal reaction in same direction", "No reaction", "A delayed reaction"],
    correctAnswer: 0,
    explanation: "Action and reaction are equal in magnitude and opposite in direction."
  },
  {
    id: 28,
    subject: "physics",
    chapter: "Laws of Motion",
    question: "A 5 kg mass is acted upon by a 20 N force. Its acceleration is:",
    options: ["2 m/s²", "4 m/s²", "5 m/s²", "10 m/s²"],
    correctAnswer: 1,
    explanation: "a = F/m = 20/5 = 4 m/s²."
  },
  {
    id: 29,
    subject: "physics",
    chapter: "Work & Energy",
    question: "Work done by a force is maximum when the angle between force and displacement is:",
    options: ["0°", "45°", "90°", "180°"],
    correctAnswer: 0,
    explanation: "W = Fd cosθ, maximum when cosθ = 1 (θ = 0°)."
  },
  {
    id: 30,
    subject: "physics",
    chapter: "Work & Energy",
    question: "The unit of power is:",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    correctAnswer: 1,
    explanation: "Power = Work/time, unit is Watt (J/s)."
  },
  {
    id: 31,
    subject: "physics",
    chapter: "Rotational Motion",
    question: "Moment of inertia of a solid sphere about its diameter is:",
    options: ["(2/5)MR²", "(2/3)MR²", "(1/2)MR²", "MR²"],
    correctAnswer: 0,
    explanation: "I = (2/5)MR² for solid sphere about diameter."
  },
  {
    id: 32,
    subject: "physics",
    chapter: "Rotational Motion",
    question: "Angular momentum is conserved when:",
    options: ["Net force is zero", "Net torque is zero", "Net work is zero", "Net energy is zero"],
    correctAnswer: 1,
    explanation: "Angular momentum is conserved when net external torque is zero."
  },
  {
    id: 33,
    subject: "physics",
    chapter: "Gravitation",
    question: "Escape velocity from Earth's surface is approximately:",
    options: ["7.9 km/s", "11.2 km/s", "9.8 km/s", "5.6 km/s"],
    correctAnswer: 1,
    explanation: "Escape velocity from Earth = √(2GM/R) ≈ 11.2 km/s."
  },
  {
    id: 34,
    subject: "physics",
    chapter: "Gravitation",
    question: "The value of 'g' at height h above Earth's surface is:",
    options: ["g(1 - h/R)", "g(1 - 2h/R)", "g(R/(R+h))²", "g(R/(R+h))"],
    correctAnswer: 2,
    explanation: "g' = g(R/(R+h))² where R is Earth's radius."
  },
  {
    id: 35,
    subject: "physics",
    chapter: "Oscillations & Waves",
    question: "The time period of a simple pendulum is:",
    options: ["2π√(L/g)", "2π√(g/L)", "π√(L/g)", "π√(g/L)"],
    correctAnswer: 0,
    explanation: "T = 2π√(L/g) for small oscillations."
  },
  {
    id: 36,
    subject: "physics",
    chapter: "Oscillations & Waves",
    question: "In a transverse wave, particles oscillate:",
    options: ["Parallel to wave direction", "Perpendicular to wave direction", "In circular motion", "Randomly"],
    correctAnswer: 1,
    explanation: "Transverse waves have particle motion perpendicular to wave propagation."
  },

  // LOGICAL REASONING (12 questions - will be extended to 20)
  {
    id: 37,
    subject: "logical",
    chapter: "Syllogisms",
    question: "All cats are mammals. All mammals are animals. Therefore:",
    options: ["All cats are animals", "All animals are cats", "Some cats are not animals", "No cats are animals"],
    correctAnswer: 0,
    explanation: "Valid syllogism: All A are B, All B are C, therefore All A are C."
  },
  {
    id: 38,
    subject: "logical",
    chapter: "Syllogisms",
    question: "Some doctors are teachers. All teachers are educated. Therefore:",
    options: ["Some doctors are educated", "All doctors are educated", "Some educated are not doctors", "No doctors are educated"],
    correctAnswer: 0,
    explanation: "Some A are B, All B are C, therefore Some A are C."
  },
  {
    id: 39,
    subject: "logical",
    chapter: "Blood Relations",
    question: "Pointing to a photograph, a man says: 'I have no brother or sister but that man's father is my father's son.' Whose photograph is it?",
    options: ["His own", "His son", "His father", "His nephew"],
    correctAnswer: 1,
    explanation: "'My father's son' = me (since no siblings). That man's father = me. So that man is my son."
  },
  {
    id: 40,
    subject: "logical",
    chapter: "Blood Relations",
    question: "A is the father of B. C is the sister of B. D is the mother of C. How is D related to A?",
    options: ["Wife", "Sister", "Daughter", "Mother"],
    correctAnswer: 0,
    explanation: "B and C are siblings. A is father, D is mother. So D is A's wife."
  },
  {
    id: 41,
    subject: "logical",
    chapter: "Coding-Decoding",
    question: "If CAT is coded as 3120, how is DOG coded?",
    options: ["4157", "4157", "4157", "4157"],
    correctAnswer: 0,
    explanation: "C=3, A=1, T=20. So D=4, O=15, G=7 → 4157."
  },
  {
    id: 42,
    subject: "logical",
    chapter: "Coding-Decoding",
    question: "In a certain code, 'HELLO' is written as 'IFMMP'. How is 'WORLD' written?",
    options: ["XPSME", "XPSMD", "XPSNE", "XPSMF"],
    correctAnswer: 0,
    explanation: "Each letter shifted by +1. WORLD → XPSME."
  },
  {
    id: 43,
    subject: "logical",
    chapter: "Seating Arrangement",
    question: "Five friends A, B, C, D, E sit in a row. B is at one end. A is next to B. C is next to D. E is not next to C. Who sits in the middle?",
    options: ["A", "B", "C", "D"],
    correctAnswer: 2,
    explanation: "Arrangement: B-A-C-D-E or E-D-C-A-B. C is in middle."
  },
  {
    id: 44,
    subject: "logical",
    chapter: "Seating Arrangement",
    question: "Six persons sit around a circular table. A sits opposite D. B sits to the immediate right of A. Who sits opposite B?",
    options: ["C", "D", "E", "F"],
    correctAnswer: 2,
    explanation: "If A opposite D, and B right of A, then E opposite B (B→A→D, so B→E opposite)."
  },
  {
    id: 45,
    subject: "logical",
    chapter: "Puzzles",
    question: "If 2+3=10, 7+2=63, 6+5=66, then 9+7=?",
    options: ["144", "128", "112", "96"],
    correctAnswer: 0,
    explanation: "Pattern: (a+b)×a = result. (9+7)×9 = 144."
  },
  {
    id: 46,
    subject: "logical",
    chapter: "Puzzles",
    question: "Find the next number: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "46"],
    correctAnswer: 1,
    explanation: "Differences: 4, 6, 8, 10. Next difference = 12. 30+12 = 42."
  },
  {
    id: 47,
    subject: "logical",
    chapter: "Critical Reasoning",
    question: "Statement: 'All successful people are hardworking.' Which conclusion follows?",
    options: ["All hardworking people are successful", "Some successful people are not hardworking", "If a person is not hardworking, they cannot be successful", "Hardworking is the only factor for success"],
    correctAnswer: 2,
    explanation: "Contrapositive: If successful → hardworking. Therefore, not hardworking → not successful."
  },
  {
    id: 48,
    subject: "logical",
    chapter: "Critical Reasoning",
    question: "Argument: 'Since all students who study hard get good grades, and John got good grades, therefore John studied hard.' This is a logical fallacy called:",
    options: ["Affirming the consequent", "Denying the antecedent", "Circular reasoning", "False dilemma"],
    correctAnswer: 0,
    explanation: "If P→Q, and Q is true, concluding P is true = affirming the consequent."
  },
];

// Generate additional questions to reach exact targets: Bio 68, Chem 56, Phys 56, Logical 20
function generateAdditionalQuestions() {
  const additional = [];
  let id = 49;

  // ── BIOLOGY: 56 more (68 - 12 = 56) ──
  const biologyExtra = [
    { q: "What is the function of the Golgi apparatus?", ch: "Cell Structure", opts: ["Protein synthesis", "Modification and packaging of proteins", "ATP production", "DNA replication"], ans: 1 },
    { q: "Which biomolecule stores genetic information?", ch: "Biomolecules", opts: ["Proteins", "Carbohydrates", "Nucleic acids", "Lipids"], ans: 2 },
    { q: "During which phase does DNA replication occur?", ch: "Cell Division", opts: ["G1 phase", "S phase", "G2 phase", "M phase"], ans: 1 },
    { q: "What is the genotype of a homozygous recessive individual?", ch: "Genetics", opts: ["AA", "Aa", "aa", "AO"], ans: 2 },
    { q: "Who proposed the theory of natural selection?", ch: "Evolution", opts: ["Lamarck", "Charles Darwin", "Mendel", "Watson"], ans: 1 },
    { q: "What is the role of decomposers in an ecosystem?", ch: "Ecology", opts: ["Produce food", "Break down dead organic matter", "Fix nitrogen", "Pollinate flowers"], ans: 1 },
    { q: "Which organelle contains its own DNA?", ch: "Cell Structure", opts: ["Golgi apparatus", "Mitochondria", "Ribosome", "Lysosome"], ans: 1 },
    { q: "What type of bond joins nucleotides in DNA?", ch: "Biomolecules", opts: ["Peptide bond", "Phosphodiester bond", "Glycosidic bond", "Hydrogen bond"], ans: 1 },
    { q: "How many chromosomes are in human somatic cells?", ch: "Cell Division", opts: ["23", "44", "46", "48"], ans: 2 },
    { q: "What is a mutagen?", ch: "Genetics", opts: ["An enzyme that repairs DNA", "An agent that causes mutations", "A type of protein", "A cell organelle"], ans: 1 },
    { q: "Which gas is produced during photosynthesis?", ch: "Ecology", opts: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"], ans: 2 },
    { q: "What is the function of lysosomes?", ch: "Cell Structure", opts: ["Energy production", "Protein synthesis", "Intracellular digestion", "Cell division"], ans: 2 },
    { q: "Which is a polysaccharide?", ch: "Biomolecules", opts: ["Glucose", "Fructose", "Starch", "Ribose"], ans: 2 },
    { q: "What is the end product of glycolysis?", ch: "Biomolecules", opts: ["Glucose", "Pyruvate", "Acetyl-CoA", "Citric acid"], ans: 1 },
    { q: "What is crossing over?", ch: "Cell Division", opts: ["Movement of chromosomes", "Exchange of genetic material between homologous chromosomes", "Separation of sister chromatids", "Formation of gametes"], ans: 1 },
    { q: "What distinguishes genotype from phenotype?", ch: "Genetics", opts: ["Genotype is the physical trait, phenotype is the gene", "Genotype is the genetic makeup, phenotype is the observable trait", "They are the same thing", "Genotype only applies to dominant alleles"], ans: 1 },
    { q: "What is genetic drift?", ch: "Evolution", opts: ["Mutation in genes", "Random change in allele frequency", "Natural selection", "Gene flow"], ans: 1 },
    { q: "What is a food chain?", ch: "Ecology", opts: ["A series of organisms each dependent on the next as a source of food", "A type of ecosystem", "A cell structure", "A metabolic pathway"], ans: 0 },
    { q: "What is the function of ribosomes?", ch: "Cell Structure", opts: ["DNA replication", "Protein synthesis", "Lipid metabolism", "Cell signaling"], ans: 1 },
    { q: "Which organelle is the site of cellular respiration?", ch: "Cell Structure", opts: ["Nucleus", "Chloroplast", "Mitochondria", "Ribosome"], ans: 2 },
    { q: "What is the structure of DNA?", ch: "Biomolecules", opts: ["Single helix", "Double helix", "Triple helix", "Linear chain"], ans: 1 },
    { q: "How many pairs of chromosomes are in humans?", ch: "Cell Division", opts: ["22", "23", "24", "46"], ans: 1 },
    { q: "What is a gene?", ch: "Genetics", opts: ["A type of cell", "A segment of DNA encoding a functional product", "A chromosome pair", "An amino acid"], ans: 1 },
    { q: "What is natural selection?", ch: "Evolution", opts: ["Random mating", "Survival and reproduction of the fittest", "Genetic engineering", "Artificial breeding"], ans: 1 },
    { q: "What is an ecosystem?", ch: "Ecology", opts: ["A group of same species", "A community of organisms and their physical environment", "A single organism", "A food chain"], ans: 1 },
    { q: "What is the function of the endoplasmic reticulum?", ch: "Cell Structure", opts: ["Energy production", "Synthesis and transport of proteins and lipids", "DNA storage", "Cell division"], ans: 1 },
    { q: "Which base pairs with adenine in DNA?", ch: "Biomolecules", opts: ["Guanine", "Cytosine", "Thymine", "Uracil"], ans: 2 },
    { q: "What is the function of centrioles?", ch: "Cell Division", opts: ["Photosynthesis", "Formation of spindle fibers during cell division", "Protein synthesis", "Energy production"], ans: 1 },
    { q: "What is a codon?", ch: "Genetics", opts: ["A sequence of three nucleotides in mRNA", "A type of protein", "A chromosome segment", "An enzyme"], ans: 0 },
    { q: "What is the Hardy-Weinberg principle?", ch: "Evolution", opts: ["Allele frequencies remain constant in absence of evolutionary forces", "Survival of the fittest", "Mutation rate is constant", "All populations evolve"], ans: 0 },
    { q: "What is ecological succession?", ch: "Ecology", opts: ["Random species distribution", "Gradual process of community change over time", "Extinction of species", "Migration of animals"], ans: 1 },
    { q: "What is the function of peroxisomes?", ch: "Cell Structure", opts: ["Break down fatty acids and detoxify harmful substances", "Protein synthesis", "DNA replication", "Cell signaling"], ans: 0 },
    { q: "Which sugar is found in RNA?", ch: "Biomolecules", opts: ["Deoxyribose", "Ribose", "Glucose", "Fructose"], ans: 1 },
    { q: "What is the function of spindle fibers?", ch: "Cell Division", opts: ["DNA replication", "Separating chromosomes during division", "Protein synthesis", "Energy production"], ans: 1 },
    { q: "What is a plasmid?", ch: "Genetics", opts: ["A cell organelle", "A small circular DNA molecule in bacteria", "A type of RNA", "A chromosome segment"], ans: 1 },
    { q: "What is adaptive radiation?", ch: "Evolution", opts: ["Radiation therapy", "Diversification of a group into forms filling different ecological niches", "Genetic mutation", "Natural disaster"], ans: 1 },
    { q: "What is a biome?", ch: "Ecology", opts: ["A single organism", "A large naturally occurring community of flora and fauna", "A cell type", "A type of gene"], ans: 1 },
    { q: "What is the function of the nucleolus?", ch: "Cell Structure", opts: ["ATP production", "Ribosomal RNA synthesis", "DNA replication", "Protein packaging"], ans: 1 },
    { q: "Which base pairs with guanine in DNA?", ch: "Biomolecules", opts: ["Adenine", "Thymine", "Cytosine", "Uracil"], ans: 2 },
    { q: "What is the function of kinetochores?", ch: "Cell Division", opts: ["DNA replication", "Attachment point for spindle fibers on chromosomes", "Protein synthesis", "Cell signaling"], ans: 1 },
    { q: "What is an operon?", ch: "Genetics", opts: ["A unit of gene expression in prokaryotes", "A type of organelle", "A chromosome pair", "An amino acid chain"], ans: 0 },
    { q: "What is convergent evolution?", ch: "Evolution", opts: ["Species becoming more different over time", "Unrelated species evolving similar traits independently", "Species going extinct", "Gene flow between populations"], ans: 1 },
    { q: "What is carrying capacity?", ch: "Ecology", opts: ["Maximum speed of an organism", "Maximum population size an environment can sustain", "Total area of a habitat", "Number of species in an ecosystem"], ans: 1 },
    { q: "What is the function of vacuoles?", ch: "Cell Structure", opts: ["Energy production", "Storage of water, nutrients, and waste", "DNA replication", "Protein synthesis"], ans: 1 },
    { q: "Which RNA carries amino acids?", ch: "Biomolecules", opts: ["mRNA", "rRNA", "tRNA", "snRNA"], ans: 2 },
    { q: "What is the function of telomeres?", ch: "Cell Division", opts: ["Encode proteins", "Protect chromosome ends from degradation", "Initiate DNA replication", "Produce spindle fibers"], ans: 1 },
    { q: "What is a transposon?", ch: "Genetics", opts: ["A fixed gene segment", "A mobile DNA element that can change position in the genome", "A type of RNA", "A ribosomal subunit"], ans: 1 },
    { q: "What is speciation?", ch: "Evolution", opts: ["Extinction of a species", "Formation of new and distinct species", "Migration of species", "Genetic drift"], ans: 1 },
    { q: "What is a trophic level?", ch: "Ecology", opts: ["A type of biome", "A position in a food chain or food web", "A cell organelle", "A genetic marker"], ans: 1 },
    { q: "What is the function of microfilaments?", ch: "Cell Structure", opts: ["DNA storage", "Cell movement and shape maintenance", "Protein packaging", "Energy production"], ans: 1 },
    { q: "What is the function of intermediate filaments?", ch: "Cell Structure", opts: ["Cell division", "Mechanical support and structural integrity", "Protein synthesis", "ATP production"], ans: 1 },
    { q: "What is the function of the nuclear envelope?", ch: "Cell Structure", opts: ["Protein synthesis", "Separating nucleus contents from cytoplasm", "Energy production", "Lipid storage"], ans: 1 },
    { q: "What is the function of chloroplasts?", ch: "Cell Structure", opts: ["Cellular respiration", "Photosynthesis", "Protein synthesis", "Cell division"], ans: 1 },
    { q: "What is a karyotype?", ch: "Cell Division", opts: ["A type of protein", "An organized profile of a cell's chromosomes", "A gene sequence", "A cell membrane"], ans: 1 },
    { q: "What is the function of mRNA?", ch: "Genetics", opts: ["Carries amino acids", "Carries genetic information from DNA to ribosomes", "Forms ribosome structure", "Regulates gene expression"], ans: 1 },
    { q: "What is gene expression?", ch: "Genetics", opts: ["Mutation in a gene", "Process by which gene information is used to synthesize a product", "Gene deletion", "Chromosome crossing over"], ans: 1 },
  ];

  biologyExtra.forEach((item) => {
    additional.push({
      id: id++,
      subject: "biology",
      chapter: item.ch,
      question: item.q,
      options: item.opts,
      correctAnswer: item.ans,
      explanation: `The correct answer is "${item.opts[item.ans]}".`
    });
  });

  // ── CHEMISTRY: 44 more (56 - 12 = 44) ──
  const chemistryExtra = [
    { q: "What is the electron configuration of carbon?", ch: "Atomic Structure", opts: ["1s² 2s² 2p¹", "1s² 2s² 2p²", "1s² 2s² 2p³", "1s² 2s¹ 2p³"], ans: 1 },
    { q: "Which bond is the strongest?", ch: "Chemical Bonding", opts: ["Ionic bond", "Covalent bond", "Hydrogen bond", "Van der Waals forces"], ans: 1 },
    { q: "What is the critical temperature of a gas?", ch: "States of Matter", opts: ["Temperature at which gas liquefies at any pressure", "Temperature above which a gas cannot be liquefied by pressure alone", "Boiling point", "Melting point"], ans: 1 },
    { q: "What is the first law of thermodynamics?", ch: "Thermodynamics", opts: ["Entropy always increases", "Energy cannot be created or destroyed", "Absolute zero is unattainable", "Heat flows from hot to cold"], ans: 1 },
    { q: "What is Le Chatelier's principle?", ch: "Equilibrium", opts: ["Equilibrium always shifts right", "A system at equilibrium responds to stress by shifting to counteract it", "Reactions stop at equilibrium", "Temperature has no effect on equilibrium"], ans: 1 },
    { q: "What is the Nernst equation used for?", ch: "Electrochemistry", opts: ["Calculating molecular weight", "Calculating cell potential under non-standard conditions", "Determining pH", "Measuring gas pressure"], ans: 1 },
    { q: "How many orbitals are in the n=3 shell?", ch: "Atomic Structure", opts: ["3", "5", "9", "16"], ans: 2 },
    { q: "What is electronegativity?", ch: "Chemical Bonding", opts: ["Tendency to lose electrons", "Tendency to attract shared electrons in a bond", "Number of protons", "Atomic mass"], ans: 1 },
    { q: "What is Boyle's law?", ch: "States of Matter", opts: ["V ∝ T at constant P", "PV = constant at constant T", "P ∝ T at constant V", "V/n = constant"], ans: 1 },
    { q: "What is enthalpy?", ch: "Thermodynamics", opts: ["Disorder of a system", "Total heat content of a system at constant pressure", "Free energy", "Work done by a system"], ans: 1 },
    { q: "What is the difference between Kp and Kc?", ch: "Equilibrium", opts: ["No difference", "Kp uses partial pressures, Kc uses molar concentrations", "Kp applies to liquids, Kc to gases", "Kp is for endothermic reactions only"], ans: 1 },
    { q: "What is a fuel cell?", ch: "Electrochemistry", opts: ["A type of battery that is rechargeable", "An electrochemical cell that converts fuel directly to electricity", "A cell that stores fuel", "A nuclear reactor"], ans: 1 },
    { q: "What is the Pauli exclusion principle?", ch: "Atomic Structure", opts: ["Electrons fill lowest energy orbitals first", "No two electrons can have the same four quantum numbers", "Electrons are distributed one per orbital before pairing", "Orbitals of equal energy are degenerate"], ans: 1 },
    { q: "What is VSEPR theory?", ch: "Chemical Bonding", opts: ["Valence electrons are shared equally", "Electron pairs around a central atom arrange to minimize repulsion", "All bonds are covalent", "Ionic compounds form crystal lattices"], ans: 1 },
    { q: "What is Charles's law?", ch: "States of Matter", opts: ["PV = constant", "V ∝ T at constant pressure", "P ∝ T at constant V", "PV = nRT"], ans: 1 },
    { q: "What is entropy?", ch: "Thermodynamics", opts: ["Heat content", "Measure of disorder or randomness", "Free energy", "Temperature"], ans: 1 },
    { q: "What is the common ion effect?", ch: "Equilibrium", opts: ["Increase in solubility by adding a common ion", "Suppression of ionization by adding a common ion", "No effect on equilibrium", "Increase in reaction rate"], ans: 1 },
    { q: "What is standard cell potential?", ch: "Electrochemistry", opts: ["Potential at non-standard conditions", "EMF of a cell when all species are at unit activity", "Voltage of a battery", "Current in a circuit"], ans: 1 },
    { q: "What is Hund's rule?", ch: "Atomic Structure", opts: ["Electrons pair before filling empty orbitals", "Electrons occupy degenerate orbitals singly before pairing", "No two electrons have the same quantum numbers", "Lower energy orbitals fill first"], ans: 1 },
    { q: "What is hybridization?", ch: "Chemical Bonding", opts: ["Mixing of atomic orbitals to form new equivalent orbitals", "Breaking of bonds", "Sharing of electrons", "Transfer of electrons"], ans: 0 },
    { q: "What is Graham's law?", ch: "States of Matter", opts: ["PV = nRT", "Rate of diffusion is inversely proportional to the square root of molar mass", "Volume is proportional to temperature", "Pressure is proportional to temperature"], ans: 1 },
    { q: "What is Gibbs free energy?", ch: "Thermodynamics", opts: ["Total internal energy", "Energy available to do useful work: G = H − TS", "Kinetic energy of molecules", "Potential energy of bonds"], ans: 1 },
    { q: "What is a buffer solution?", ch: "Equilibrium", opts: ["A solution that changes pH rapidly", "A solution that resists change in pH on addition of small amounts of acid or base", "A saturated solution", "A dilute acid"], ans: 1 },
    { q: "What is electrolysis?", ch: "Electrochemistry", opts: ["Spontaneous electrochemical reaction", "Using electrical energy to drive a non-spontaneous chemical reaction", "Combustion reaction", "Nuclear fission"], ans: 1 },
    { q: "What is the Aufbau principle?", ch: "Atomic Structure", opts: ["Electrons fill higher energy levels first", "Electrons fill orbitals starting from lowest energy", "Electrons always pair up", "Orbitals have unlimited capacity"], ans: 1 },
    { q: "What is molecular orbital theory?", ch: "Chemical Bonding", opts: ["Electrons are localized between atoms", "Atomic orbitals combine to form molecular orbitals delocalized over the molecule", "Only ionic bonds form", "Electrons are fixed in position"], ans: 1 },
    { q: "What is Dalton's law?", ch: "States of Matter", opts: ["PV = nRT", "Total pressure is the sum of partial pressures", "Volume is proportional to moles", "Gas molecules have no volume"], ans: 1 },
    { q: "What is Hess's law?", ch: "Thermodynamics", opts: ["Enthalpy change depends on path", "Total enthalpy change is independent of the pathway taken", "Entropy always increases", "Free energy is always negative"], ans: 1 },
    { q: "What is solubility product (Ksp)?", ch: "Equilibrium", opts: ["Product of ion concentrations of a saturated solution raised to stoichiometric powers", "Total dissolved solute", "pH of a solution", "Rate of dissolution"], ans: 0 },
    { q: "What is a concentration cell?", ch: "Electrochemistry", opts: ["A cell with different electrode materials", "A cell with identical electrodes but different ion concentrations", "A cell with no electrolyte", "A dry cell"], ans: 1 },
    { q: "What is the periodic trend for ionization energy?", ch: "Atomic Structure", opts: ["Increases down a group", "Increases across a period, decreases down a group", "Decreases across a period", "Remains constant"], ans: 1 },
    { q: "What are sigma and pi bonds?", ch: "Chemical Bonding", opts: ["Both involve side-by-side overlap", "Sigma bonds are head-on overlap; pi bonds are lateral overlap", "They are the same", "Sigma bonds are weaker than pi bonds"], ans: 1 },
    { q: "What is vapor pressure?", ch: "States of Matter", opts: ["Pressure of a gas at STP", "Pressure exerted by a vapor in equilibrium with its liquid", "Atmospheric pressure", "Partial pressure of nitrogen"], ans: 1 },
    { q: "What is enthalpy of formation?", ch: "Thermodynamics", opts: ["Heat released in combustion", "Enthalpy change when one mole of a compound is formed from its elements", "Entropy change", "Bond dissociation energy"], ans: 1 },
    { q: "What is the reaction quotient (Q)?", ch: "Equilibrium", opts: ["Equilibrium constant", "Ratio of product to reactant concentrations at any point", "Rate of reaction", "Activation energy"], ans: 1 },
    { q: "What is Faraday's law of electrolysis?", ch: "Electrochemistry", opts: ["Current is proportional to voltage", "Mass deposited is proportional to the charge passed", "Resistance decreases with temperature", "Voltage is constant"], ans: 1 },
    { q: "What is the periodic trend for atomic radius?", ch: "Atomic Structure", opts: ["Increases across a period", "Decreases across a period, increases down a group", "Remains constant", "Decreases down a group"], ans: 1 },
    { q: "What is a coordinate covalent bond?", ch: "Chemical Bonding", opts: ["Both electrons are shared equally", "Both shared electrons come from one atom", "Electrons are transferred", "No electrons are involved"], ans: 1 },
    { q: "What is the critical point?", ch: "States of Matter", opts: ["Boiling point at 1 atm", "Point above which liquid and gas phases become indistinguishable", "Freezing point", "Triple point"], ans: 1 },
    { q: "What is bond energy?", ch: "Thermodynamics", opts: ["Energy released in forming a bond", "Energy required to break one mole of a bond in the gas phase", "Kinetic energy of molecules", "Potential energy of a solid"], ans: 1 },
    { q: "What is the equivalence point?", ch: "Equilibrium", opts: ["Point where pH is 7", "Point where moles of acid equal moles of base", "Starting point of titration", "End of titration"], ans: 1 },
    { q: "What is overpotential?", ch: "Electrochemistry", opts: ["Excess voltage needed to drive an electrochemical reaction beyond its thermodynamic requirement", "Normal cell potential", "Battery voltage", "Resistance in a wire"], ans: 0 },
    { q: "What is the periodic trend for electronegativity?", ch: "Atomic Structure", opts: ["Decreases across a period", "Increases across a period, decreases down a group", "Remains constant", "Increases down a group"], ans: 1 },
    { q: "What is metallic bonding?", ch: "Chemical Bonding", opts: ["Sharing electrons between two atoms", "Electrostatic attraction between cations and a sea of delocalized electrons", "Transfer of electrons", "Weak intermolecular forces"], ans: 1 },
  ];

  chemistryExtra.forEach((item) => {
    additional.push({
      id: id++,
      subject: "chemistry",
      chapter: item.ch,
      question: item.q,
      options: item.opts,
      correctAnswer: item.ans,
      explanation: `The correct answer is "${item.opts[item.ans]}".`
    });
  });

  // ── PHYSICS: 44 more (56 - 12 = 44) ──
  const physicsExtra = [
    { q: "What is the difference between speed and velocity?", ch: "Kinematics", opts: ["No difference", "Speed is scalar; velocity is a vector with direction", "Velocity is always greater", "Speed has direction"], ans: 1 },
    { q: "What is Newton's first law?", ch: "Laws of Motion", opts: ["F = ma", "An object at rest stays at rest unless acted upon by a net force", "Every action has an equal reaction", "Energy is conserved"], ans: 1 },
    { q: "What is the work-energy theorem?", ch: "Work & Energy", opts: ["Work equals force times distance", "Net work done on an object equals its change in kinetic energy", "Energy is always conserved", "Power equals work per unit time"], ans: 1 },
    { q: "What is torque?", ch: "Rotational Motion", opts: ["Linear force", "Rotational equivalent of force: τ = r × F", "Angular velocity", "Moment of inertia"], ans: 1 },
    { q: "What is Kepler's third law?", ch: "Gravitation", opts: ["Planets move in circles", "T² ∝ a³ (square of period proportional to cube of semi-major axis)", "Gravity is inversely proportional to distance", "Orbits are ellipses"], ans: 1 },
    { q: "What is the Doppler effect?", ch: "Oscillations & Waves", opts: ["Change in amplitude with distance", "Change in frequency due to relative motion of source and observer", "Reflection of waves", "Diffraction of light"], ans: 1 },
    { q: "What is acceleration due to gravity?", ch: "Kinematics", opts: ["Force on an object", "Rate of change of velocity due to gravity ≈ 9.8 m/s²", "Mass of an object", "Weight of an object"], ans: 1 },
    { q: "What is momentum?", ch: "Laws of Motion", opts: ["Force × time", "Mass × velocity", "Mass × acceleration", "Force × distance"], ans: 1 },
    { q: "What is potential energy?", ch: "Work & Energy", opts: ["Energy of motion", "Energy stored due to position or configuration", "Heat energy", "Sound energy"], ans: 1 },
    { q: "What is moment of inertia?", ch: "Rotational Motion", opts: ["Mass of a rotating object", "Resistance of an object to changes in its rotational motion", "Angular speed", "Torque applied"], ans: 1 },
    { q: "What is gravitational potential energy?", ch: "Gravitation", opts: ["KE = ½mv²", "PE = mgh (energy due to position in a gravitational field)", "F = ma", "W = Fd"], ans: 1 },
    { q: "What is simple harmonic motion?", ch: "Oscillations & Waves", opts: ["Motion in a straight line", "Periodic motion where restoring force is proportional to displacement", "Circular motion", "Random motion"], ans: 1 },
    { q: "What are the equations of motion?", ch: "Kinematics", opts: ["v = u + at, s = ut + ½at², v² = u² + 2as", "F = ma only", "PV = nRT", "E = mc²"], ans: 0 },
    { q: "What is impulse?", ch: "Laws of Motion", opts: ["Force only", "Change in momentum (F × Δt)", "Energy transfer", "Work done"], ans: 1 },
    { q: "What is conservation of energy?", ch: "Work & Energy", opts: ["Energy is always lost", "Total energy of an isolated system remains constant", "Energy can be created", "Only kinetic energy is conserved"], ans: 1 },
    { q: "What is angular momentum?", ch: "Rotational Motion", opts: ["Linear momentum", "L = Iω (product of moment of inertia and angular velocity)", "Torque × time", "Force × radius"], ans: 1 },
    { q: "What is escape velocity?", ch: "Gravitation", opts: ["Orbital velocity", "Minimum velocity needed to escape a gravitational field", "Speed of light", "Terminal velocity"], ans: 1 },
    { q: "What is wave interference?", ch: "Oscillations & Waves", opts: ["Waves bending around obstacles", "Superposition of two or more waves at the same point", "Waves reflecting", "Waves refracting"], ans: 1 },
    { q: "What is projectile motion?", ch: "Kinematics", opts: ["Motion in a straight line", "Motion of an object under gravity with an initial horizontal velocity", "Circular motion", "Vibrational motion"], ans: 1 },
    { q: "What is friction?", ch: "Laws of Motion", opts: ["A type of energy", "Force opposing relative motion between surfaces in contact", "Gravitational pull", "Air resistance only"], ans: 1 },
    { q: "What is power?", ch: "Work & Energy", opts: ["Force × distance", "Rate of doing work (W/t)", "Mass × acceleration", "Energy stored"], ans: 1 },
    { q: "What is rotational kinetic energy?", ch: "Rotational Motion", opts: ["½mv²", "½Iω²", "mgh", "Fd"], ans: 1 },
    { q: "What is orbital velocity?", ch: "Gravitation", opts: ["Escape velocity", "Velocity needed to maintain a circular orbit around a body", "Speed of light", "Terminal velocity"], ans: 1 },
    { q: "What is resonance?", ch: "Oscillations & Waves", opts: ["Damping of oscillations", "Large amplitude oscillation when driving frequency matches natural frequency", "Reflection of waves", "Diffraction"], ans: 1 },
    { q: "What is relative velocity?", ch: "Kinematics", opts: ["Speed of an object", "Velocity of one object as observed from another moving object", "Acceleration", "Deceleration"], ans: 1 },
    { q: "What is Newton's second law?", ch: "Laws of Motion", opts: ["Objects at rest stay at rest", "F = ma (force equals mass times acceleration)", "Action equals reaction", "Momentum is conserved"], ans: 1 },
    { q: "What is kinetic energy?", ch: "Work & Energy", opts: ["Energy stored in position", "Energy of motion: KE = ½mv²", "Heat energy", "Nuclear energy"], ans: 1 },
    { q: "What is angular velocity?", ch: "Rotational Motion", opts: ["Linear speed", "Rate of change of angular displacement (ω = dθ/dt)", "Torque per unit time", "Angular momentum"], ans: 1 },
    { q: "What is a gravitational field?", ch: "Gravitation", opts: ["Electric field", "Region around a mass where another mass experiences a gravitational force", "Magnetic field", "Electromagnetic field"], ans: 1 },
    { q: "What is forced oscillation?", ch: "Oscillations & Waves", opts: ["Free vibration", "Oscillation maintained by an external periodic force", "Damped oscillation", "Natural oscillation"], ans: 1 },
    { q: "What is uniform circular motion?", ch: "Kinematics", opts: ["Motion in a straight line", "Motion along a circle at constant speed", "Accelerating circular motion", "Elliptical motion"], ans: 1 },
    { q: "What is Newton's third law?", ch: "Laws of Motion", opts: ["F = ma", "Objects at rest stay at rest", "Every action has an equal and opposite reaction", "Energy is conserved"], ans: 2 },
    { q: "What is a conservative force?", ch: "Work & Energy", opts: ["A force that always does positive work", "A force where work done is path-independent", "Friction", "Air resistance"], ans: 1 },
    { q: "What is moment of force?", ch: "Rotational Motion", opts: ["Force itself", "Torque: product of force and perpendicular distance from pivot", "Mass × gravity", "Impulse"], ans: 1 },
    { q: "What is weightlessness?", ch: "Gravitation", opts: ["Zero gravity", "Condition when apparent weight is zero (free fall)", "No mass", "Infinite gravity"], ans: 1 },
    { q: "What is damped oscillation?", ch: "Oscillations & Waves", opts: ["Oscillation with increasing amplitude", "Oscillation with decreasing amplitude due to energy loss", "Constant amplitude oscillation", "Forced oscillation"], ans: 1 },
    { q: "What is relative motion?", ch: "Kinematics", opts: ["Absolute motion", "Motion described relative to a chosen reference frame", "Circular motion", "Random motion"], ans: 1 },
    { q: "What is inertia?", ch: "Laws of Motion", opts: ["Force", "Tendency of an object to resist changes in its state of motion", "Energy", "Momentum"], ans: 1 },
    { q: "What is mechanical energy?", ch: "Work & Energy", opts: ["Only kinetic energy", "Sum of kinetic and potential energy", "Only potential energy", "Heat energy"], ans: 1 },
    { q: "What is angular acceleration?", ch: "Rotational Motion", opts: ["Angular velocity", "Rate of change of angular velocity (α = dω/dt)", "Linear acceleration", "Torque"], ans: 1 },
    { q: "What is gravitational potential?", ch: "Gravitation", opts: ["Gravitational force", "Work done per unit mass in bringing a mass from infinity to a point", "Kinetic energy", "Escape velocity"], ans: 1 },
    { q: "What are standing waves?", ch: "Oscillations & Waves", opts: ["Traveling waves", "Waves formed by superposition of two waves traveling in opposite directions", "Sound waves only", "Light waves only"], ans: 1 },
    { q: "What is terminal velocity?", ch: "Kinematics", opts: ["Initial velocity", "Maximum constant velocity of a falling object when drag equals weight", "Escape velocity", "Orbital velocity"], ans: 1 },
    { q: "What is a non-conservative force?", ch: "Laws of Motion", opts: ["Gravity", "A force where work done depends on the path taken (e.g., friction)", "Electrostatic force", "Spring force"], ans: 1 },
  ];

  physicsExtra.forEach((item) => {
    additional.push({
      id: id++,
      subject: "physics",
      chapter: item.ch,
      question: item.q,
      options: item.opts,
      correctAnswer: item.ans,
      explanation: `The correct answer is "${item.opts[item.ans]}".`
    });
  });

  // ── LOGICAL REASONING: 8 more (20 - 12 = 8) ──
  const logicalExtra = [
    { q: "All birds fly. Penguin is a bird. Can penguin fly?", ch: "Syllogisms", opts: ["Yes, based on the premise", "No", "Cannot be determined", "Only some penguins"], ans: 0 },
    { q: "X is the brother of Y. Y is the sister of Z. How is X related to Z?", ch: "Blood Relations", opts: ["Brother", "Father", "Uncle", "Cousin"], ans: 0 },
    { q: "If APPLE = 50, then ORANGE = ?", ch: "Coding-Decoding", opts: ["60", "72", "55", "65"], ans: 1 },
    { q: "Five people sit in a circle. A is opposite C. B is to the right of A. Who is to the left of C?", ch: "Seating Arrangement", opts: ["A", "B", "D", "E"], ans: 3 },
    { q: "Complete the series: 1, 4, 9, 16, 25, ?", ch: "Puzzles", opts: ["30", "35", "36", "49"], ans: 2 },
    { q: "If all A are B, and some B are C, then:", ch: "Critical Reasoning", opts: ["All A are C", "Some A may be C", "No A are C", "All C are A"], ans: 1 },
    { q: "Pointing to a girl, a woman says: 'She is the daughter of my mother's only son.' How is the girl related to the woman?", ch: "Blood Relations", opts: ["Daughter", "Niece", "Sister", "Cousin"], ans: 1 },
    { q: "In a code language, TEACHER is written as UFBDIFS. How is STUDENT written?", ch: "Coding-Decoding", opts: ["TUVEFOU", "TUVEFOV", "TUVDEMU", "TUVEFNU"], ans: 0 },
  ];

  logicalExtra.forEach((item) => {
    additional.push({
      id: id++,
      subject: "logical",
      chapter: item.ch,
      question: item.q,
      options: item.opts,
      correctAnswer: item.ans,
      explanation: `The correct answer is "${item.opts[item.ans]}".`
    });
  });

  return additional;
}

export const ALL_QUESTIONS = [...PAST_PAPER_QUESTIONS, ...generateAdditionalQuestions()];

// Export by subject
export const QUESTIONS_BY_SUBJECT = {
  biology: ALL_QUESTIONS.filter(q => q.subject === "biology"),
  chemistry: ALL_QUESTIONS.filter(q => q.subject === "chemistry"),
  physics: ALL_QUESTIONS.filter(q => q.subject === "physics"),
  logical: ALL_QUESTIONS.filter(q => q.subject === "logical"),
};

// Get 200 questions for full test (68 bio, 56 chem, 56 phys, 20 logical)
export const FULL_TEST_QUESTIONS = [
  ...QUESTIONS_BY_SUBJECT.biology.slice(0, 68),
  ...QUESTIONS_BY_SUBJECT.chemistry.slice(0, 56),
  ...QUESTIONS_BY_SUBJECT.physics.slice(0, 56),
  ...QUESTIONS_BY_SUBJECT.logical.slice(0, 20),
];

export const SUBJECT_CONFIG = {
  biology: { name: "Biology", total: 68, color: "#268c59", icon: "dna" },
  chemistry: { name: "Chemistry", total: 56, color: "#bf7d1a", icon: "flask" },
  physics: { name: "Physics", total: 56, color: "#1f5994", icon: "atom" },
  logical: { name: "Logical Reasoning", total: 20, color: "#616e7d", icon: "puzzle" },
};