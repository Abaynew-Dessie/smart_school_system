import { Save } from "lucide-react";
import styles from "./AttendanceTracker.module.css";

export const AttendanceFooter = ({ students, selectedClass, onSave }) => {
  return (
    <div className={styles.footerBar}>
      <span className={styles.footerText}>
        Showing {students.length} students for {selectedClass}
      </span>
      <button className={styles.saveBtn} onClick={onSave}>
        <Save size={16} />
        <span>Save Attendance</span>
      </button>
    </div>
  );
};

export default AttendanceFooter;
