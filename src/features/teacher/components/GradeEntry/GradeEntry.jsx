import React, { useState } from "react";
import styles from "./GradeEntry.module.css";
import { classGradeData, DEFAULT_MAX } from "./GradeEntryData";
import { round1 } from "./GradeEntryData";
import { validateGrades, exportGradesCsv } from "./GradeEntryActions";
import { GradeEntryHeader } from "./GradeEntryHeader";
import { GradeEntryConfig } from "./GradeEntryConfig";
import { GradeEntryTable } from "./GradeEntryTable";

export const GradeEntry = () => {
  const [selectedClass, setSelectedClass] = useState("Grade 10 - Physics");
  const [marksMax, setMarksMax] = useState(DEFAULT_MAX);
  const [grades, setGrades] = useState(classGradeData["Grade 10 - Physics"]);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState(null);
  const [error, setError] = useState("");

  const filteredGrades = grades.filter((row) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return row.name.toLowerCase().includes(q);
  });

  const handleClassChange = (e) => {
    const className = e.target.value;
    setSelectedClass(className);
    setGrades(classGradeData[className].map((g) => ({ ...g })));
    setMessage(null);
    setError("");
  };

  const handleMaxChange = (key, val) => {
    const num = parseFloat(val);
    const max = isNaN(num) || num < 1 ? 1 : round1(num);
    setMarksMax((prev) => ({ ...prev, [key]: max }));
    setGrades((prev) =>
      prev.map((row) =>
        parseFloat(row[key]) > max ? { ...row, [key]: max } : row,
      ),
    );
  };

  const handleChange = (id, field, val) => {
    const num = parseFloat(val);
    let clamped = val;
    if (!isNaN(num)) {
      if (num < 0) clamped = 0;
      if (num > marksMax[field]) clamped = marksMax[field];
    }
    setGrades((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: clamped } : item)),
    );
  };

  const handleSave = () => {
    const err = validateGrades(grades, marksMax);
    if (err) {
      setError(err);
      setMessage(null);
      return;
    }
    localStorage.setItem(
      "grade_records",
      JSON.stringify({ class: selectedClass, marksMax, grades }),
    );
    setError("");
    setMessage(`Marks saved successfully for ${selectedClass}.`);
    setTimeout(() => setMessage(null), 4000);
  };

  const handleSubmit = () => {
    const err = validateGrades(grades, marksMax);
    if (err) {
      setError(err);
      setMessage(null);
      return;
    }
    localStorage.setItem(
      "grade_records",
      JSON.stringify({ class: selectedClass, marksMax, grades }),
    );
    setError("");
    setMessage(`Grades submitted successfully for ${selectedClass}.`);
    setTimeout(() => setMessage(null), 4000);
  };

  const handleExport = () => exportGradesCsv(selectedClass, grades, marksMax);

  return (
    <div className={styles.container}>
      <GradeEntryHeader
        selectedClass={selectedClass}
        classNames={Object.keys(classGradeData)}
        onClassChange={handleClassChange}
        onSave={handleSave}
        onExport={handleExport}
        query={query}
        onQueryChange={setQuery}
      />
      {message && <div className={styles.alertSuccess}>{message}</div>}
      {error && <div className={styles.alertError}>{error}</div>}
      <GradeEntryConfig marksMax={marksMax} onMaxChange={handleMaxChange} />
      <GradeEntryTable
        grades={filteredGrades}
        marksMax={marksMax}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default GradeEntry;
