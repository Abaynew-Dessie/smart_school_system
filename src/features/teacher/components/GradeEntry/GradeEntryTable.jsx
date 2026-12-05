import { RotateCcw } from "lucide-react";
import styles from "./GradeEntry.module.css";
import { COMPONENTS } from "./GradeEntryData";
import { computeTotal, getLetterGrade, isComplete } from "./GradeEntryData";

export const GradeEntryTable = ({ grades, marksMax, onChange, onReset }) => {
  return (
    <>
      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Student Name</th>
              {COMPONENTS.map((c) => (
                <th key={c.key}>
                  {c.label}
                  <span className={styles.thMax}> /{marksMax[c.key]}</span>
                </th>
              ))}
              <th>Total %</th>
              <th>Letter</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((row) => {
              const total = computeTotal(row, marksMax);
              const complete = isComplete(row);
              return (
                <tr key={row.id}>
                  <td className={styles.studentName}>{row.name}</td>
                  {COMPONENTS.map((c) => (
                    <td key={c.key}>
                      <input
                        type="number"
                        min="0"
                        max={marksMax[c.key]}
                        value={row[c.key]}
                        onChange={(e) =>
                          onChange(row.id, c.key, e.target.value)
                        }
                        className={styles.numInput}
                      />
                    </td>
                  ))}
                  <td className={styles.gradeTotal}>
                    {complete ? `${total}%` : "-"}
                  </td>
                  <td>
                    <span className={styles.letterGrade}>
                      {complete ? getLetterGrade(total) : "-"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={styles.footerRow}>
        <span className={styles.footerText}>
          Total % = (sum of all scores ÷ sum of max marks) × 100 — scale fully
          flexible per component
        </span>
        <button className={styles.resetBtn} onClick={onReset}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </>
  );
};

export default GradeEntryTable;
