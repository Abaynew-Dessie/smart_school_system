import { Save, FileSpreadsheet, Search } from "lucide-react";
import { PageHeader } from "../PageHeader/PageHeader";
import styles from "./GradeEntry.module.css";

export const GradeEntryHeader = ({
  selectedClass,
  classNames,
  onClassChange,
  onSave,
  onExport,
  query,
  onQueryChange,
}) => {
  return (
    <>
      <PageHeader
        title="Grading & Assessment"
        subtitle="Set your own max marks per component, then enter scores for Midterm, Assignment, Quiz, and Final Exam"
      />
      <div className={styles.controlsBar}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search student by name..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </div>
        <select
          className={styles.selectClass}
          value={selectedClass}
          onChange={onClassChange}
        >
          {classNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <button className={styles.exportBtn} onClick={onExport}>
          <FileSpreadsheet size={16} /> Export CSV
        </button>
        <button className={styles.saveBtn} onClick={onSave}>
          <Save size={16} /> Save Marks
        </button>
      </div>
    </>
  );
};

export default GradeEntryHeader;
