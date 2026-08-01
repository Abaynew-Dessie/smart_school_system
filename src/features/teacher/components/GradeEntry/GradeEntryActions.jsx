import {
  COMPONENTS,
  computeTotal,
  getLetterGrade,
  isComplete,
} from "./GradeEntryData";

export const validateGrades = (grades, marksMax) => {
  for (const row of grades) {
    for (const c of COMPONENTS) {
      const val = parseFloat(row[c.key]);
      const max = marksMax[c.key];
      if (row[c.key] !== "" && (isNaN(val) || val < 0 || val > max)) {
        return `${row.name}: ${c.label} must be between 0 and ${max}.`;
      }
    }
  }
  return "";
};

export const exportGradesCsv = (selectedClass, grades, marksMax) => {
  const header = [
    "Student Name",
    ...COMPONENTS.map((c) => `${c.label} (out of ${marksMax[c.key]})`),
    "Total %",
    "Letter Grade",
  ].join(",");
  const rows = grades.map((row) => {
    const total = computeTotal(row, marksMax);
    const scores = COMPONENTS.map((c) => parseFloat(row[c.key]) || 0).join(",");
    return `${row.name},${scores},${total}%,${
      isComplete(row) ? getLetterGrade(total) : "-"
    }`;
  });

  const csv = [header, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${selectedClass.replace(/\s+/g, "_")}_grades.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
