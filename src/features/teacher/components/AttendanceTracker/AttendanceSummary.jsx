import { Check, RotateCcw } from "lucide-react";
import styles from "./AttendanceTracker.module.css";

export const AttendanceSummary = ({ students, onMarkAllPresent, onReset }) => {
  const presentCount = students.filter((s) => s.status === "Present").length;
  const lateCount = students.filter((s) => s.status === "Late").length;
  const absentCount = students.filter((s) => s.status === "Absent").length;
  const total = students.length;

  return (
    <>
      <div className={styles.summaryRow}>
        <div className={`${styles.summaryCard} ${styles.presentCard}`}>
          <span className={styles.summaryLabel}>Present</span>
          <span className={styles.summaryValue}>
            {presentCount}/{total}
          </span>
        </div>
        <div className={`${styles.summaryCard} ${styles.lateCard}`}>
          <span className={styles.summaryLabel}>Late</span>
          <span className={styles.summaryValue}>{lateCount}</span>
        </div>
        <div className={`${styles.summaryCard} ${styles.absentCard}`}>
          <span className={styles.summaryLabel}>Absent</span>
          <span className={styles.summaryValue}>{absentCount}</span>
        </div>
        <div className={`${styles.summaryCard} ${styles.pctCard}`}>
          <span className={styles.summaryLabel}>Attendance %</span>
          <span className={styles.summaryValue}>
            {total > 0
              ? `${Math.round(((presentCount + lateCount) / total) * 100)}%`
              : "-"}
          </span>
        </div>
      </div>

      <div className={styles.quickActions}>
        <button className={styles.markAllBtn} onClick={onMarkAllPresent}>
          <Check size={14} /> Mark All Present
        </button>
        <button className={styles.resetBtn} onClick={onReset}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </>
  );
};

export default AttendanceSummary;
