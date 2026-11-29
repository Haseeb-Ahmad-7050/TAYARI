// Subject icons (inline SVG components)
export const SUBJECT_ICONS = {
  biology: (
    <g>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="M12 6v6l4 4" />
    </g>
  ),
  chemistry: (
    <g>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2v20M2 12h20" />
      <path d="M12 12l-4-4M12 12l4-4M12 12l-4 4M12 12l4 4" />
    </g>
  ),
  physics: (
    <g>
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </g>
  ),
  logical: (
    <g>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </g>
  ),
  english: (
    <g>
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </g>
  ),
  math: (
    <g>
      <path d="M4 7h6M7 4v6M14 17h6M4 17l6-6M14 7l6 0" />
    </g>
  ),
};

// Subject colors
export const SUBJECT_COLORS = {
  biology: "#268c59",
  chemistry: "#bf7d1a",
  physics: "#1f5994",
  logical: "#616e7d",
  english: "#6d4ea3",
  math: "#0d7490",
};

// Subject display names
export const SUBJECT_NAMES = {
  biology: "Biology",
  chemistry: "Chemistry",
  physics: "Physics",
  logical: "Logical Reasoning",
  english: "English",
  math: "Math",
};

// All subjects array for iteration
export const ALL_SUBJECTS = [
  { id: "biology", name: "Biology" },
  { id: "chemistry", name: "Chemistry" },
  { id: "physics", name: "Physics" },
  { id: "english", name: "English" },
  { id: "logical", name: "Logical Reasoning" },
];

// Stat icons for performance stats
export const STAT_ICONS = {
  accuracy: (
    <g>
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </g>
  ),
  attempted: (
    <g>
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </g>
  ),
  sessions: (
    <g>
      <path d="M12 8v4l3 3" />
      <circle cx="12" cy="12" r="10" />
    </g>
  ),
};