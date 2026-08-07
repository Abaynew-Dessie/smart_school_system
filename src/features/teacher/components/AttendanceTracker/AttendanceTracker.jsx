import React, { useState } from "react";
import styles from "./AttendanceTracker.module.css";
import { classRosters, originalRosters } from "./AttendanceData";
import { saveAttendance } from "../../../../services/attendanceService";
import { AttendanceHeader } from "./AttendanceHeader";
import { AttendanceSummary } from "./AttendanceSummary";
import { AttendanceTable } from "./AttendanceTable";
import { AttendanceFooter } from "./AttendanceFooter";
import { getUTCDateString } from "../../../../utils/dateTime";

export const AttendanceTracker = ({ students: initialStudents }) => {
  const today = getUTCDateString();
  const [selectedClass, setSelectedClass] = useState("Grade 10 - Physics");
  const [selectedDate, setSelectedDate] = useState(today);
  const [students, setStudents] = useState(
    initialStudents || classRosters["Grade 10 - Physics"],
  );
  const [savedInfo, setSavedInfo] = useState(null);
  const [error, setError] = useState("");
  const handleClassChange = (e) => {
    const className = e.target.value;
    setSelectedClass(className);
    setStudents(classRosters[className].map((s) => ({ ...s })));
    setSavedInfo(null);
    setError("");
  };
  const handleStatusChange = (id, newStatus) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, status: newStatus } : student,
      ),
    );
  };
  const handleMarkAllPresent = () => {
    setStudents((prev) =>
      prev.map((student) => ({ ...student, status: "Present" })),
    );
  };
  const handleReset = () => {
    setStudents(originalRosters[selectedClass].map((s) => ({ ...s })));
    setSavedInfo(null);
    setError("");
  };
  const handleSave = async () => {
    if (!selectedDate) {
      setError("Please select a date before saving attendance.");
      return;
    }
    const presentCount = students.filter((s) => s.status === "Present").length;
    const lateCount = students.filter((s) => s.status === "Late").length;
    const absentCount = students.filter((s) => s.status === "Absent").length;
    const payload = {
      date: selectedDate,
      class: selectedClass,
      records: students,
      summary: { presentCount, lateCount, absentCount },
    };
    await saveAttendance(payload);

    setError("");
    setSavedInfo({
      message: `Attendance saved for ${selectedClass} on ${selectedDate}`,
    });
    setTimeout(() => setSavedInfo(null), 4000);
  };
  return (
    <div className={styles.container}>
      <AttendanceHeader
        selectedDate={selectedDate}
        selectedClass={selectedClass}
        onDateChange={setSelectedDate}
        onClassChange={handleClassChange}
      />
      {error && <div className={styles.alertError}>{error}</div>}
      {savedInfo && (
        <div className={styles.alertSuccess}>{savedInfo.message}</div>
      )}
      <AttendanceSummary
        students={students}
        onMarkAllPresent={handleMarkAllPresent}
        onReset={handleReset}
      />
      <AttendanceTable
        students={students}
        onStatusChange={handleStatusChange}
      />
      <AttendanceFooter
        students={students}
        selectedClass={selectedClass}
        onSave={handleSave}
      />
    </div>
  );
};

export default AttendanceTracker;
