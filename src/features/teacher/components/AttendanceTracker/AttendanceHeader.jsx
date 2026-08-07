import { PageHeader } from "../PageHeader/PageHeader";
import styles from "./AttendanceTracker.module.css";
import { classRosters } from "./AttendanceData";

export const AttendanceHeader = ({
  selectedDate,
  selectedClass,
  onDateChange,
  onClassChange,
}) => {
  return (
    <>
      <PageHeader
        title="Attendance Management"
        subtitle="Mark daily attendance for your active class"
      />
      <div className={styles.controlsBar}>
        <div className={styles.controlGroup}>
          <label htmlFor="attendance-date">Date</label>
          <input
            id="attendance-date"
            type="date"
            className={styles.dateInput}
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
          />
        </div>
        <div className={styles.controlGroup}>
          <label htmlFor="attendance-class">Class / Grade</label>
          <select
            id="attendance-class"
            className={styles.selectClass}
            value={selectedClass}
            onChange={onClassChange}
          >
            {Object.keys(classRosters).map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
};

export default AttendanceHeader;
