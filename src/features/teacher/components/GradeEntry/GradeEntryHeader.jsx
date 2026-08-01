import { Save, FileSpreadsheet } from "lucide-react";
import styles from "./GradeEntry.module.css";

export const GradeEntryHeader = ({
  selectedClass,
  classNames,
  onClassChange,
  onSave,
  onExport,
}) => {
  return (
    <div className={styles.headerRow}>
      <div>
        <h2 className={styles.title}>Grading & Assessment</h2>
        <p className={styles.subtitle}>
          Set your own max marks per component, then enter scores for
          Midterm, Assignment, Quiz, and Final Exam
        </p>
      </div>
      <div className={styles.actionBtns}>
        <select
          value={selectedClass}
          onChange={onClassChange}
          className={styles.selectClass}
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
    </div>
  );
};

export default GradeEntryHeader;
