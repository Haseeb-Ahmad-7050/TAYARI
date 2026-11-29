export const STATS = [
  { label: 'Attempted', value: '1,240' },
  { label: 'Accuracy', value: '64%', valueTone: 'primary' },
  { label: 'Completed sessions', value: '38' },
];

export const MASTERY = [
  { chapter: 'Ch. 1', pct: 82 },
  { chapter: 'Ch. 2', pct: 68 },
  { chapter: 'Ch. 3', pct: 55 },
  { chapter: 'Ch. 4', pct: 40 },
  { chapter: 'Ch. 5', pct: 27 },
];

export const SUBJECT_OVERVIEW = [
  { id: 'biology', label: 'Biology', pct: 72 },
  { id: 'chemistry', label: 'Chemistry', pct: 68 },
  { id: 'physics', label: 'Physics', pct: 46 },
  { id: 'english', label: 'English', pct: 78 },
  { id: 'logical', label: 'Logical', pct: 61 },
];

export const WEAKEST_SUBJECT = {
  id: 'physics',
  name: 'Physics',
  accuracy: 46,
  summary: 'Physics • 46% accuracy',
};

export const SUBJECT_DETAILS = {
  biology: {
    name: 'Biology',
    stats: [
      { label: 'Attempted', value: '420' },
      { label: 'Accuracy', value: '72%', valueTone: 'primary' },
      { label: 'Completed sessions', value: '12' },
    ],
    chapters: [
      { label: 'Ch. 1', pct: 84 },
      { label: 'Ch. 2', pct: 76 },
      { label: 'Ch. 3', pct: 68 },
      { label: 'Ch. 4', pct: 58 },
      { label: 'Ch. 5', pct: 38 },
    ],
    topics: [
      { label: 'Cell Biology', pct: 82 },
      { label: 'Biomolecules', pct: 74 },
      { label: 'Enzymes', pct: 69 },
      { label: 'Bioenergetics', pct: 54 },
      { label: 'Cell Processes', pct: 35 },
    ],
    weakestChapter: 'Chapter 5 • Cell Processes (38%)',
    weakestTopic: 'Cellular Respiration & Cell Processes (35%)',
  },
  chemistry: {
    name: 'Chemistry',
    stats: [
      { label: 'Attempted', value: '310' },
      { label: 'Accuracy', value: '68%', valueTone: 'primary' },
      { label: 'Completed sessions', value: '9' },
    ],
    chapters: [
      { label: 'Ch. 1', pct: 80 },
      { label: 'Ch. 2', pct: 74 },
      { label: 'Ch. 3', pct: 66 },
      { label: 'Ch. 4', pct: 52 },
      { label: 'Ch. 5', pct: 42 },
    ],
    topics: [
      { label: 'Atomic Structure', pct: 81 },
      { label: 'Chemical Bonding', pct: 73 },
      { label: 'Stoichiometry', pct: 65 },
      { label: 'Thermochemistry', pct: 50 },
      { label: 'Electrochemistry', pct: 41 },
    ],
    weakestChapter: 'Chapter 5 • Electrochemistry (42%)',
    weakestTopic: 'Electrode Potentials & Cells (41%)',
  },
  physics: {
    name: 'Physics',
    stats: [
      { label: 'Attempted', value: '240' },
      { label: 'Accuracy', value: '46%', valueTone: 'warning' },
      { label: 'Completed sessions', value: '7' },
    ],
    chapters: [
      { label: 'Ch. 1', pct: 62 },
      { label: 'Ch. 2', pct: 54 },
      { label: 'Ch. 3', pct: 48 },
      { label: 'Ch. 4', pct: 39 },
      { label: 'Ch. 5', pct: 27 },
    ],
    topics: [
      { label: 'Vectors', pct: 64 },
      { label: 'Forces & Motion', pct: 52 },
      { label: 'Work & Energy', pct: 46 },
      { label: 'Waves', pct: 38 },
      { label: 'Electrostatics', pct: 26 },
    ],
    weakestChapter: 'Chapter 5 • Electrostatics (27%)',
    weakestTopic: "Gauss's Law & Electric Potential (26%)",
  },
  english: {
    name: 'English',
    stats: [
      { label: 'Attempted', value: '150' },
      { label: 'Accuracy', value: '78%', valueTone: 'success' },
      { label: 'Completed sessions', value: '6' },
    ],
    chapters: [
      { label: 'Grammar', pct: 86 },
      { label: 'Vocab', pct: 80 },
      { label: 'Usage', pct: 76 },
      { label: 'Syntax', pct: 72 },
      { label: 'Idioms', pct: 58 },
    ],
    topics: [
      { label: 'Tenses', pct: 88 },
      { label: 'Synonyms', pct: 79 },
      { label: 'Prepositions', pct: 74 },
      { label: 'Comprehension', pct: 70 },
      { label: 'Sentence Correction', pct: 56 },
    ],
    weakestChapter: 'Idioms & Phrases (58%)',
    weakestTopic: 'Sentence Correction & Parallelism (56%)',
  },
  logical: {
    name: 'Logical Reasoning',
    stats: [
      { label: 'Attempted', value: '120' },
      { label: 'Accuracy', value: '61%', valueTone: 'primary' },
      { label: 'Completed sessions', value: '4' },
    ],
    chapters: [
      { label: 'Set 1', pct: 78 },
      { label: 'Set 2', pct: 68 },
      { label: 'Set 3', pct: 59 },
      { label: 'Set 4', pct: 51 },
      { label: 'Set 5', pct: 44 },
    ],
    topics: [
      { label: 'Syllogisms', pct: 76 },
      { label: 'Number Series', pct: 69 },
      { label: 'Blood Relations', pct: 60 },
      { label: 'Coding-Decoding', pct: 52 },
      { label: 'Critical Reasoning', pct: 43 },
    ],
    weakestChapter: 'Set 5 • Analytical Puzzles (44%)',
    weakestTopic: 'Critical Reasoning & Assumptions (43%)',
  },
};
