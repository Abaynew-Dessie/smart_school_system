export const initialSchoolProfile = {
  schoolName: "St. Jude Academy & High School",
  schoolCode: "SJA-2026",
  email: "admin@stjude.edu",
  phone: "+1 (555) 019-2831",
  address: "100 Education Way, Springfield, IL",
  principalName: "Dr. Eleanor Vance"
};

export const initialAcademicRules = {
  activeAcademicYear: "2026 - 2027",
  activeSemester: "Fall Semester",
  gradingScale: "Letter Grade (A, B, C, D, F)",
  passingGradePercentage: 60,
  attendanceWarningThreshold: 85 // %
};

export const initialPermissions = [
  { role: "Teachers", viewGrades: true, editGrades: true, manageAttendance: true, postNotices: false },
  { role: "Students", viewGrades: true, editGrades: false, manageAttendance: false, postNotices: false },
  { role: "Parents", viewGrades: true, editGrades: false, manageAttendance: false, postNotices: false }
];