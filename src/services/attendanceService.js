import { apiClient } from '../config/axios';
import { classRosters } from '../features/teacher/components/AttendanceTracker/AttendanceData';

const DEFAULT_WEEKLY_BREAKDOWN = [
  { day: "Mon", present: 95 },
  { day: "Tue", present: 96 },
  { day: "Wed", present: 94 },
  { day: "Thu", present: 93 },
  { day: "Fri", present: 96 }
];

const computeFromRosters = () => {
  let present = 0;
  let absent = 0;
  let late = 0;
  Object.values(classRosters).forEach((students) => {
    students.forEach((student) => {
      if (student.status === "Present") present += 1;
      else if (student.status === "Absent") absent += 1;
      else late += 1;
    });
  });
  return { presentToday: present, absentToday: absent, lateToday: late };
};

const buildSummary = ({ presentToday, absentToday, lateToday }) => {
  const total = presentToday + absentToday + lateToday;
  const overallPresent = total
    ? `${((presentToday / total) * 100).toFixed(1)}%`
    : "0%";
  return {
    overallPresent,
    presentToday,
    absentToday,
    lateToday,
    weeklyBreakdown: DEFAULT_WEEKLY_BREAKDOWN,
  };
};

const getLocalSummary = () => {
  const saved = localStorage.getItem("attendance_records");
  if (saved) {
    try {
      const payload = JSON.parse(saved);
      return buildSummary({
        presentToday: payload.summary.presentCount,
        absentToday: payload.summary.absentCount,
        lateToday: payload.summary.lateCount,
      });
    } catch {
      return buildSummary(computeFromRosters());
    }
  }
  return buildSummary(computeFromRosters());
};

export const saveAttendance = async (payload) => {
  try {
    return await apiClient.post("/attendance", payload);
  } catch {
    localStorage.setItem("attendance_records", JSON.stringify(payload));
    return payload;
  }
};

export const getAttendanceSummary = async () => {
  try {
    return await apiClient.get("/attendance/summary");
  } catch {
    return getLocalSummary();
  }
};
