import styles from "./AttendanceTracker.module.css";
import { classRosters } from "./AttendanceData";

export const AttendanceHeader = ({
  selectedDate,
  selectedClass,
  onDateChange,
  onClassChange,
}) => {
  return (
    <div className={styles.topBar}>
      <div>
        <h2 className={styles.title}>Attendance Management</h2>
        <p className={styles.subtitle}>
          Mark daily attendance for your active class
        </p>
      </div>

      <div className={styles.actions}>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
          className={styles.dateInput}
        />
        <select
          value={selectedClass}
          onChange={onClassChange}
          className={styles.selectClass}
        >
          {Object.keys(classRosters).map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default AttendanceHeader;
