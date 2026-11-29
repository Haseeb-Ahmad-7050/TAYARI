export const EXAM_TYPES = ['MDCAT', 'ECAT', 'USAT', 'NTS/NAT'];

export const PROVINCES = ['Punjab', 'Sindh', 'Khyber Pakhtunkhwa', 'Balochistan'];

export const BOOKS_BY_EXAM = {
  MDCAT: ['Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'],
  ECAT: ['Math', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'],
  USAT: ['Math', 'Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'],
  'NTS/NAT': ['Math', 'Biology', 'Chemistry', 'Physics', 'English', 'Logical Reasoning'],
};

export const TOPICS_BY_BOOK = {
  Biology: [
    'All topics',
    'Cell Biology',
    'Biomolecules',
    'Enzymes',
    'Bioenergetics',
    'Variety of Life',
    'Reproduction',
    'Support and Movement',
  ],
  Chemistry: [
    'All topics',
    'Atomic Structure',
    'Chemical Bonding',
    'Stoichiometry',
    'Thermochemistry',
    'Organic Chemistry',
    'Electrochemistry',
  ],
  Physics: [
    'All topics',
    'Vectors',
    'Forces and Motion',
    'Work and Energy',
    'Rotational Dynamics',
    'Waves',
    'Electrostatics',
    'Current Electricity',
  ],
  Math: [
    'All topics',
    'Number Systems',
    'Sets and Functions',
    'Matrices and Determinants',
    'Quadratic Equations',
    'Trigonometry',
    'Calculus',
    'Vectors',
  ],
  English: ['All topics', 'Grammar', 'Vocabulary', 'Comprehension', 'Sentence Correction', 'Synonyms & Antonyms'],
  'Logical Reasoning': [
    'All topics',
    'Verbal Reasoning',
    'Non-verbal Reasoning',
    'Analytical Reasoning',
    'Number Series',
    'Pattern Recognition',
  ],
};

export const CHAPTERS = ['All chapters', 'Ch. 1', 'Ch. 2', 'Ch. 3', 'Ch. 4', 'Ch. 5', 'Ch. 6', 'Ch. 7', 'Ch. 8'];

export const QUESTION_COUNTS = [10, 15, 20, 25, 30];
export const DIFFICULTIES = ['Easy', 'Medium', 'Hard', 'Mixed'];

export const initialSettings = {
  examType: 'MDCAT',
  province: 'Punjab',
  book: 'Biology',
  chapter: 'All chapters',
  topic: 'All topics',
  questionCount: 15,
  difficulty: 'Mixed',
};
