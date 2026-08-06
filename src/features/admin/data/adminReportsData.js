export const reportCategories = [
  {
    id: "student-reports",
    title: "Student Reports",
    description: "Generate demographic profiles, enrollment statuses, and student contact logs.",
    options: [
      "All Enrolled Students",
      "By Grade/Class Roster",
      "Newly Registered Students",
      "Inactive / Withdrawn Students"
    ]
  },
  {
    id: "attendance-reports",
    title: "Attendance Reports",
    description: "Compile daily, monthly, or term-wide student and teacher attendance records.",
    options: [
      "Overall Monthly Student Attendance",
      "Chronic Absenteeism List",
      "Faculty Daily Log",
      "Class-wise Attendance Summary"
    ]
  },
  {
    id: "grade-reports",
    title: "Grade & Academic Reports",
    description: "Export grade and section results, subject performance metrics, and report cards.",
    options: [
      "Grade and Section Results Report",
      "Subject Failure Analysis",
      "Report Card Digest",
      "Term Assessment Summary"
    ]
  },
  {
    id: "registration-reports",
    title: "Registration & Financial Reports",
    description: "View registration payment logs, pending application queues, and admission stats.",
    options: [
      "Paid vs Unpaid Fees Log",
      "Applications Queue Summary",
      "Approved Admission Roster"
    ]
  },
  {
    id: "teacher-reports",
    title: "Teacher & Faculty Reports",
    description: "Audit teacher subject assignments, department distribution, and class workloads.",
    options: [
      "Faculty Workload Matrix",
      "Department Staffing Overview",
      "Teacher Attendance Log"
    ]
  }
];

export const initialExportHistory = [
  {
    id: "exp-801",
    reportName: "Grade 10 - Midterm Performance Report",
    category: "Grade Reports",
    generatedBy: "Principal Administrator",
    date: "2026-08-01",
    format: "PDF",
    status: "Ready"
  },
  {
    id: "exp-802",
    reportName: "July 2026 Registration Fee Collection Summary",
    category: "Registration Reports",
    generatedBy: "Bursar / Admin",
    date: "2026-07-31",
    format: "CSV",
    status: "Ready"
  }
];