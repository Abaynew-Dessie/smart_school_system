import { Check, Clock, Users, X } from "lucide-react";
import styles from "./AttendanceTracker.module.css";

export const AttendanceTable = ({ students, onStatusChange }) => {
  return (
    <div className={styles.tableCard}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Student Name</th>
            <th>Current Status</th>
            <th className={styles.alignCenter}>Mark Status</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan={4} className={styles.emptyCell}>
                <Users size={16} /> No students found for this class.
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student.id}>
                <td className={styles.rollNo}>{student.rollNo}</td>
                <td className={styles.studentName}>{student.name}</td>
                <td>
                  <span
                    className={`${styles.statusBadge} ${styles[student.status.toLowerCase()]}`}
                  >
                    {student.status}
                  </span>
                </td>
                <td>
                  <div className={styles.btnGroup}>
                    <button
                      className={`${styles.statusBtn} ${styles.presentBtn} ${student.status === "Present" ? styles.activePresent : ""}`}
                      onClick={() => onStatusChange(student.id, "Present")}
                    >
                      <Check size={14} /> Present
                    </button>
                    <button
                      className={`${styles.statusBtn} ${styles.lateBtn} ${student.status === "Late" ? styles.activeLate : ""}`}
                      onClick={() => onStatusChange(student.id, "Late")}
                    >
                      <Clock size={14} /> Late
                    </button>
                    <button
                      className={`${styles.statusBtn} ${styles.absentBtn} ${student.status === "Absent" ? styles.activeAbsent : ""}`}
                      onClick={() => onStatusChange(student.id, "Absent")}
                    >
                      <X size={14} /> Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceTable;
