export const mockTeacherData = {
  profile: {
    name: "Dr. Robert Chen",
    role: "Senior Science Teacher",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    department: "Physics & Chemistry",
    email: "robert.chen@smarthigh.edu",
    notificationsCount: 3,
  },
  stats: [
    { id: 1, label: "Total Students", value: "128", change: "+4 this term", color: "#2563eb" },
    { id: 2, label: "Classes Today", value: "4", change: "2 completed", color: "#059669" },
    { id: 3, label: "Pending Grades", value: "18", change: "Due Friday", color: "#d97706" },
    { id: 4, label: "Avg Attendance", value: "94.2%", change: "+1.5% overall", color: "#7c3aed" },
  ],
  todaySchedule: [
    { id: "c1", name: "Grade 10 - Physics", room: "Lab 201", time: "08:30 AM - 09:30 AM", status: "Completed" },
    { id: "c2", name: "Grade 11 - Chemistry", room: "Room 104", time: "10:00 AM - 11:00 AM", status: "Completed" },
    { id: "c3", name: "Grade 10 - Science Lab", room: "Lab 201", time: "01:00 PM - 02:00 PM", status: "Upcoming" },
    { id: "c4", name: "Grade 12 - Physics Advanced", room: "Room 302", time: "02:30 PM - 03:30 PM", status: "Upcoming" },
  ],
  recentAnnouncements: [
    { id: 1, title: "Mid-Term Exam Schedule Released", date: "Today, 09:00 AM", tag: "Exam" },
    { id: 2, title: "Faculty Meeting in Conference Room A", date: "Yesterday", tag: "Meeting" },
    { id: 3, title: "Submit Q3 Science Grades by Friday", date: "2 days ago", tag: "Grading" },
  ],
  studentsAttendance: [
    { id: "s1", rollNo: "101", name: "Alice Johnson", status: "Present", grade: "A" },
    { id: "s2", rollNo: "102", name: "Ethan Hunt", status: "Absent", grade: "B+" },
    { id: "s3", rollNo: "103", name: "Sophia Martinez", status: "Present", grade: "A-" },
    { id: "s4", rollNo: "104", name: "Liam Wilson", status: "Late", grade: "C+" },
  ],
  assignments: [
    {
      id: "asn-1",
      title: "Thermodynamics Lab Report",
      class: "Grade 10 - Physics",
      deadline: "2026-08-10T23:59",
      description: "Submit a detailed analysis of heat energy transfer observed in experiment #3.",
      assignmentFile: "Thermodynamics_Assignment.pdf",
      resources: ["Lab_Template.pdf", "Heat_Transfer_Notes.pptx"],
      totalSubmissions: 24,
      gradedCount: 18,
      submissions: [
        {
          id: "sub-101",
          studentName: "Alice Johnson",
          rollNo: "101",
          submittedAt: "2026-08-05 14:30",
          file: "Alice_Thermodynamics.pdf",
          grade: 19,
          feedback: "Excellent analysis on heat loss calculations!",
          status: "Graded" // 'Graded' | 'Pending' | 'Returned'
        },
        {
          id: "sub-102",
          studentName: "Ethan Hunt",
          rollNo: "102",
          submittedAt: "2026-08-06 09:15",
          file: "Ethan_LabReport.pdf",
          grade: null,
          feedback: "",
          status: "Pending"
        },
        {
          id: "sub-103",
          studentName: "Sophia Martinez",
          rollNo: "103",
          submittedAt: "2026-08-06 11:00",
          file: "Sophia_Lab3.pdf",
          grade: null,
          feedback: "Graph missing on section 2. Please re-upload.",
          status: "Returned"
        }
      ]
    },
    {
      id: "asn-2",
      title: "Organic Chemistry Nomenclature Quiz Prep",
      class: "Grade 11 - Chemistry",
      deadline: "2026-08-15T18:00",
      description: "Complete all practice problems on page 142-145.",
      assignmentFile: "Quiz_Prep_Worksheet.pdf",
      resources: ["Nomenclature_Guide.pdf"],
      totalSubmissions: 30,
      gradedCount: 30,
      submissions: []
    }
  ]
};

export const weeklySchedule = {
  Monday: [
    { id: "mon1", name: "Grade 10 - Physics", room: "Lab 201", time: "08:30 AM - 09:30 AM" },
    { id: "mon2", name: "Grade 11 - Chemistry", room: "Room 104", time: "10:00 AM - 11:00 AM" },
    { id: "mon3", name: "Grade 10 - Science Lab", room: "Lab 201", time: "01:00 PM - 02:00 PM" },
    { id: "mon4", name: "Grade 12 - Physics Advanced", room: "Room 302", time: "02:30 PM - 03:30 PM" },
  ],
  Tuesday: [
    { id: "tue1", name: "Grade 11 - Chemistry Lab", room: "Lab 204", time: "08:30 AM - 09:30 AM" },
    { id: "tue2", name: "Grade 12 - Physics Advanced", room: "Room 302", time: "10:00 AM - 11:00 AM" },
    { id: "tue3", name: "Grade 10 - Physics", room: "Lab 201", time: "01:00 PM - 02:00 PM" },
  ],
  Wednesday: [
    { id: "wed1", name: "Grade 10 - Physics", room: "Lab 201", time: "08:30 AM - 09:30 AM" },
    { id: "wed2", name: "Grade 10 - Science Lab", room: "Lab 201", time: "10:00 AM - 11:00 AM" },
    { id: "wed3", name: "Grade 11 - Chemistry", room: "Room 104", time: "01:00 PM - 02:00 PM" },
    { id: "wed4", name: "Grade 12 - Physics Advanced", room: "Room 302", time: "02:30 PM - 03:30 PM" },
  ],
  Thursday: [
    { id: "thu1", name: "Grade 11 - Chemistry Lab", room: "Lab 204", time: "08:30 AM - 09:30 AM" },
    { id: "thu2", name: "Grade 10 - Physics", room: "Lab 201", time: "10:00 AM - 11:00 AM" },
    { id: "thu3", name: "Grade 12 - Physics Advanced", room: "Room 302", time: "01:00 PM - 02:00 PM" },
  ],
  Friday: [
    { id: "fri1", name: "Grade 10 - Science Lab", room: "Lab 201", time: "08:30 AM - 09:30 AM" },
    { id: "fri2", name: "Grade 11 - Chemistry", room: "Room 104", time: "10:00 AM - 11:00 AM" },
    { id: "fri3", name: "Grade 12 - Physics Advanced", room: "Room 302", time: "01:00 PM - 02:00 PM" },
    { id: "fri4", name: "Faculty Meeting", room: "Conference Room A", time: "03:00 PM - 04:00 PM" },
  ],
};

