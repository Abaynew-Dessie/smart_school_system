import { LayoutGrid, List } from "lucide-react";
import styles from "./ClassSchedule.module.css";

export const ClassScheduleHeader = ({
  completedCount,
  total,
  view,
  onViewChange,
}) => {
  return (
    <div className={styles.header}>
      <div>
        <h2 className={styles.title}>Class Schedule</h2>
        <p className={styles.subtitle}>
          Your active timetable for the current semester
        </p>
      </div>
      <div className={styles.headerActions}>
        <span className={styles.progressText}>
          {completedCount}/{total} completed
        </span>
        <div className={styles.viewToggle}>
          <button
            className={`${styles.viewBtn} ${view === "grid" ? styles.activeView : ""}`}
            onClick={() => onViewChange("grid")}
            title="Grid view"
          >
            <LayoutGrid size={16} />
          </button>
          <button
            className={`${styles.viewBtn} ${view === "list" ? styles.activeView : ""}`}
            onClick={() => onViewChange("list")}
            title="List view"
          >
            <List size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClassScheduleHeader;
