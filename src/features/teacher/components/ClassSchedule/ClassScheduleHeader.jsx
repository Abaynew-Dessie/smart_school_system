import { LayoutGrid, List } from "lucide-react";
import { PageHeader } from "../PageHeader/PageHeader";
import styles from "./ClassSchedule.module.css";

export const ClassScheduleHeader = ({
  completedCount,
  total,
  view,
  onViewChange,
}) => {
  return (
    <PageHeader
      title="Class Schedule"
      subtitle="Your active timetable for the current semester"
      actions={
        <>
          <span>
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
        </>
      }
    />
  );
};

export default ClassScheduleHeader;
