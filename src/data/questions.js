import { ALL_QUESTIONS } from "./pastPaperQuestions.js";

export const SAMPLE_QUESTIONS = [
  {
    id: 1,
    question: "Which of the following is the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi Apparatus"],
    correctAnswer: 1,
    explanation: "Mitochondria are known as the powerhouse of the cell because they generate most of the cell's supply of adenosine triphosphate (ATP), used as a source of chemical energy.",
    optionExplanations: [
      { option: "Nucleus", isCorrect: false, explanation: "The nucleus contains genetic material (DNA) and controls cell activities, but does not produce ATP." },
      { option: "Mitochondria", isCorrect: true, explanation: "Mitochondria generate most of the cell's ATP through cellular respiration, earning them the name \"powerhouse of the cell\"." },
      { option: "Ribosome", isCorrect: false, explanation: "Ribosomes are responsible for protein synthesis, not energy production." },
      { option: "Golgi Apparatus", isCorrect: false, explanation: "The Golgi apparatus modifies, sorts, and packages proteins and lipids; it does not produce ATP." }
    ],
    citation: {
      source: "Campbell Biology, 12th Edition",
      chapter: "Chapter 6: A Tour of the Cell",
      page: "pp. 105-107",
      url: "https://example.com/campbell-biology-ch6"
    },
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "What is the primary function of ribosomes in a cell?",
    options: ["Energy production", "Protein synthesis", "Lipid synthesis", "DNA replication"],
    correctAnswer: 1,
    explanation: "Ribosomes are the cellular structures responsible for protein synthesis. They read messenger RNA (mRNA) and assemble amino acids into polypeptide chains.",
    optionExplanations: [
      { option: "Energy production", isCorrect: false, explanation: "Energy production (ATP synthesis) occurs in mitochondria, not ribosomes." },
      { option: "Protein synthesis", isCorrect: true, explanation: "Ribosomes read mRNA and assemble amino acids into proteins — this is their primary and defining function." },
      { option: "Lipid synthesis", isCorrect: false, explanation: "Lipid synthesis occurs primarily in the smooth endoplasmic reticulum, not in ribosomes." },
      { option: "DNA replication", isCorrect: false, explanation: "DNA replication takes place in the nucleus during the S phase of the cell cycle, not at ribosomes." }
    ],
    citation: {
      source: "Molecular Cell Biology, 8th Edition",
      chapter: "Chapter 17: Protein Synthesis",
      page: "pp. 689-692",
      url: "https://example.com/mol-cell-bio-ch17"
    },
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "Which organelle contains the genetic material of a eukaryotic cell?",
    options: ["Mitochondria", "Nucleus", "Endoplasmic Reticulum", "Lysosome"],
    correctAnswer: 1,
    explanation: "The nucleus is a membrane-bound organelle that contains the cell's genetic material (DNA) organized into chromosomes.",
    optionExplanations: [
      { option: "Mitochondria", isCorrect: false, explanation: "Mitochondria have their own small circular DNA, but the vast majority of a eukaryotic cell's genetic material is in the nucleus." },
      { option: "Nucleus", isCorrect: true, explanation: "The nucleus is the membrane-bound organelle that houses the cell's chromosomes and the majority of its DNA." },
      { option: "Endoplasmic Reticulum", isCorrect: false, explanation: "The ER is involved in protein and lipid synthesis and transport; it does not contain genetic material." },
      { option: "Lysosome", isCorrect: false, explanation: "Lysosomes contain hydrolytic enzymes for breaking down waste; they have no genetic material." }
    ],
    citation: {
      source: "Campbell Biology, 12th Edition",
      chapter: "Chapter 6: A Tour of the Cell",
      page: "pp. 98-101",
      url: "https://example.com/campbell-biology-ch6"
    },
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "What is the role of the Golgi apparatus in a cell?",
    options: ["Protein synthesis", "ATP production", "Modification and packaging of proteins", "Waste breakdown"],
    correctAnswer: 2,
    explanation: "The Golgi apparatus modifies, sorts, and packages proteins and lipids for secretion or delivery to other organelles.",
    optionExplanations: [
      { option: "Protein synthesis", isCorrect: false, explanation: "Protein synthesis occurs at ribosomes (free or ER-bound), not in the Golgi apparatus." },
      { option: "ATP production", isCorrect: false, explanation: "ATP production occurs in mitochondria through cellular respiration." },
      { option: "Modification and packaging of proteins", isCorrect: true, explanation: "The Golgi receives proteins from the ER, modifies them (e.g., glycosylation), sorts them, and packages them into vesicles for transport." },
      { option: "Waste breakdown", isCorrect: false, explanation: "Waste breakdown is the function of lysosomes, which contain hydrolytic enzymes." }
    ],
    citation: {
      source: "Molecular Biology of the Cell, 6th Edition",
      chapter: "Chapter 13: Intracellular Membrane Traffic",
      page: "pp. 723-728",
      url: "https://example.com/mbofc-ch13"
    },
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "Which of the following is NOT a function of the cell membrane?",
    options: ["Selective permeability", "Cell signaling", "ATP synthesis", "Cell adhesion"],
    correctAnswer: 2,
    explanation: "ATP synthesis occurs primarily in mitochondria (and chloroplasts in plants), not at the cell membrane. The cell membrane handles selective permeability, signaling, and adhesion.",
    optionExplanations: [
      { option: "Selective permeability", isCorrect: false, explanation: "This IS a function of the cell membrane — it controls what enters and exits the cell." },
      { option: "Cell signaling", isCorrect: false, explanation: "This IS a function — membrane receptors receive signals from outside the cell." },
      { option: "ATP synthesis", isCorrect: true, explanation: "ATP synthesis occurs in mitochondria (oxidative phosphorylation) and chloroplasts (photosynthesis), not at the plasma membrane." },
      { option: "Cell adhesion", isCorrect: false, explanation: "This IS a function — membrane proteins like integrins and cadherins mediate cell-cell and cell-matrix adhesion." }
    ],
    citation: {
      source: "Campbell Biology, 12th Edition",
      chapter: "Chapter 7: Membrane Structure and Function",
      page: "pp. 125-128",
      url: "https://example.com/campbell-biology-ch7"
    },
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "Medium"
  }
];

export const QUESTIONS_PER_SESSION = 5;

const EXTRA_PRACTICE_QUESTIONS = [
  {
    id: 1001,
    question: "Which enzyme unwinds the DNA double helix during replication?",
    options: ["DNA polymerase", "Helicase", "Ligase", "Primase"],
    correctAnswer: 1,
    explanation: "DNA helicase breaks hydrogen bonds between base pairs to separate the two DNA strands.",
    subject: "Biology",
    topic: "Cell Biology",
    difficulty: "Hard",
  },
  {
    id: 1002,
    question: "What is the hybridization of carbon in methane (CH4)?",
    options: ["sp", "sp2", "sp3", "dsp2"],
    correctAnswer: 2,
    explanation: "Carbon in CH4 forms four equivalent sigma bonds in a tetrahedral geometry using sp3 hybrid orbitals.",
    subject: "Chemistry",
    topic: "Chemical Bonding",
    difficulty: "Easy",
  },
  {
    id: 1003,
    question: "What is the SI unit of electrical resistance?",
    options: ["Volt", "Ampere", "Ohm", "Watt"],
    correctAnswer: 2,
    explanation: "Electrical resistance is measured in Ohms (Ω), defined as volts per ampere.",
    subject: "Physics",
    topic: "Current Electricity",
    difficulty: "Easy",
  },
  {
    id: 1004,
    question: "If f(x) = 3x² - 4x + 5, what is f'(2)?",
    options: ["4", "8", "12", "16"],
    correctAnswer: 1,
    explanation: "f'(x) = 6x - 4, so f'(2) = 6(2) - 4 = 8.",
    subject: "Math",
    topic: "Calculus",
    difficulty: "Medium",
  },
  {
    id: 1005,
    question: "What is the determinant of the 2x2 matrix [[3, 2], [1, 4]]?",
    options: ["10", "14", "5", "8"],
    correctAnswer: 0,
    explanation: "det = (3 × 4) - (2 × 1) = 12 - 2 = 10.",
    subject: "Math",
    topic: "Matrices and Determinants",
    difficulty: "Easy",
  },
  {
    id: 1006,
    question: "Solve for x: 2x² - 5x + 2 = 0",
    options: ["x = 2 or x = 1/2", "x = -2 or x = 1/2", "x = 2 or x = -1/2", "x = 1 or x = 2"],
    correctAnswer: 0,
    explanation: "Factoring gives (2x - 1)(x - 2) = 0, so x = 1/2 or x = 2.",
    subject: "Math",
    topic: "Quadratic Equations",
    difficulty: "Medium",
  },
  {
    id: 1007,
    question: "What is the value of sin²(θ) + cos²(θ) for any angle θ?",
    options: ["0", "1", "2", "-1"],
    correctAnswer: 1,
    explanation: "By the Pythagorean trigonometric identity, sin²(θ) + cos²(θ) = 1.",
    subject: "Math",
    topic: "Trigonometry",
    difficulty: "Easy",
  },
  {
    id: 1008,
    question: "If |A| = 0 for a square matrix A, then A is called:",
    options: ["Identity matrix", "Singular matrix", "Diagonal matrix", "Symmetric matrix"],
    correctAnswer: 1,
    explanation: "A square matrix whose determinant is zero has no inverse and is called singular.",
    subject: "Math",
    topic: "Matrices and Determinants",
    difficulty: "Hard",
  },
  {
    id: 1009,
    question: "Choose the sentence that is grammatically correct:",
    options: [
      "Neither of the students were present.",
      "Neither of the students was present.",
      "Neither of the student were present.",
      "Neither of the students are present.",
    ],
    correctAnswer: 1,
    explanation: "'Neither' is singular and takes the singular verb 'was'.",
    subject: "English",
    topic: "Grammar",
    difficulty: "Easy",
  },
  {
    id: 1010,
    question: "Choose the word closest in meaning to 'EPHEMERAL':",
    options: ["Permanent", "Short-lived", "Ancient", "Harmful"],
    correctAnswer: 1,
    explanation: "'Ephemeral' means lasting for a very short time.",
    subject: "English",
    topic: "Synonyms & Antonyms",
    difficulty: "Medium",
  },
  {
    id: 1011,
    question: "Choose the correct antonym for 'MITIGATE':",
    options: ["Alleviate", "Aggravate", "Soothe", "Lessen"],
    correctAnswer: 1,
    explanation: "Mitigate means to make less severe; aggravate means to make worse.",
    subject: "English",
    topic: "Synonyms & Antonyms",
    difficulty: "Hard",
  },
  {
    id: 1012,
    question: "Identify the correct passive voice of: 'The committee approved the proposal.'",
    options: [
      "The proposal is approved by the committee.",
      "The proposal was approved by the committee.",
      "The proposal has been approved by the committee.",
      "The proposal were approved by the committee.",
    ],
    correctAnswer: 1,
    explanation: "Simple past active ('approved') converts to simple past passive ('was approved').",
    subject: "English",
    topic: "Sentence Correction",
    difficulty: "Easy",
  },
];

const SUBJECT_NAME_MAP = {
  biology: "Biology",
  chemistry: "Chemistry",
  physics: "Physics",
  logical: "Logical Reasoning",
};

const DIFFICULTIES_CYCLE = ["Easy", "Medium", "Hard"];

const NORMALIZED_PAST_PAPER_POOL = ALL_QUESTIONS.map((q, idx) => ({
  ...q,
  id: 2000 + q.id,
  subject: SUBJECT_NAME_MAP[q.subject?.toLowerCase()] || q.subject || "General",
  topic: q.topic || q.chapter || "General",
  difficulty: q.difficulty || DIFFICULTIES_CYCLE[idx % DIFFICULTIES_CYCLE.length],
}));

export const FULL_QUESTION_POOL = [
  ...SAMPLE_QUESTIONS,
  ...EXTRA_PRACTICE_QUESTIONS,
  ...NORMALIZED_PAST_PAPER_POOL,
];

/**
 * Filter questions for a practice session, gracefully relaxing filters
 * if a narrow combination returns zero questions.
 */
export function getFilteredQuestions({ subject, difficulty, topic, count } = {}) {
  const limit = Number(count) || QUESTIONS_PER_SESSION;
  let pool = [...FULL_QUESTION_POOL];

  if (subject && subject !== "All") {
    const subjLower = subject.toLowerCase();
    const bySubject = pool.filter((q) => q.subject.toLowerCase() === subjLower);
    if (bySubject.length > 0) pool = bySubject;
  }

  if (topic && topic !== "All topics") {
    const topicLower = topic.toLowerCase();
    const byTopic = pool.filter((q) => (q.topic || "").toLowerCase() === topicLower);
    if (byTopic.length > 0) pool = byTopic;
  }

  if (difficulty && difficulty !== "Mixed") {
    const diffLower = difficulty.toLowerCase();
    const byDiff = pool.filter((q) => (q.difficulty || "Medium").toLowerCase() === diffLower);
    if (byDiff.length > 0) pool = byDiff;
  }

  return pool.slice(0, limit);
}
