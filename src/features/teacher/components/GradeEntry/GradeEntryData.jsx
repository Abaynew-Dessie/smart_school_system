export const COMPONENTS = [
  { key: "midterm", label: "Midterm" },
  { key: "assignment", label: "Assignment" },
  { key: "quiz", label: "Quiz" },
  { key: "final", label: "Final Exam" },
];

export const DEFAULT_MAX = { midterm: 30, assignment: 20, quiz: 10, final: 50 };

const zeroScores = (name, id) => ({
  id,
  name,
  midterm: 0,
  assignment: 0,
  quiz: 0,
  final: 0,
});

const roster = (names) => names.map((name, i) => zeroScores(name, i + 1));

export const classGradeData = {
  "Grade 10 - Physics": roster([
    "Alice Johnson",
    "Ethan Hunt",
    "Sophia Martinez",
    "Liam Wilson",
    "Olivia Brown",
    "Noah Davis",
  ]),
  "Grade 11 - Chemistry": roster([
    "Emma Wilson",
    "James Anderson",
    "Mia Taylor",
    "William Moore",
    "Ava Jackson",
  ]),
  "Grade 12 - Advanced Physics": roster([
    "Benjamin Clark",
    "Charlotte Lewis",
    "Daniel Walker",
    "Amelia Hall",
    "Henry Young",
    "Isabella King",
    "Mason Scott",
  ]),
};

export const getLetterGrade = (total) => {
  if (total >= 90) return "A+";
  if (total >= 85) return "A";
  if (total >= 80) return "A-";
  if (total >= 75) return "B+";
  if (total >= 70) return "B";
  if (total >= 65) return "B-";
  if (total >= 60) return "C+";
  if (total >= 50) return "C";
  if (total >= 40) return "D";
  return "F";
};

export const round1 = (n) => Math.round(n * 10) / 10;

export const computeTotal = (row, marksMax) => {
  const sumScore = COMPONENTS.reduce(
    (sum, c) => sum + (parseFloat(row[c.key]) || 0),
    0,
  );
  const sumMax = COMPONENTS.reduce((sum, c) => sum + (marksMax[c.key] || 0), 0);
  return sumMax > 0 ? round1((sumScore / sumMax) * 100) : 0;
};

export const isComplete = (row) =>
  COMPONENTS.every((c) => row[c.key] !== "" && !isNaN(parseFloat(row[c.key])));
