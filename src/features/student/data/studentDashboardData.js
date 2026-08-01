export const studentDashboardData = {
  student: {
    name: "John Doe",
    role: "Student",
    grade: "Grade 10 - A",
    studentId: "STU-001",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    date: "Friday, May 24, 2024"
  },
  sidebarNav: [
    { id: "nav-1", label: "Dashboard", icon: "LayoutDashboard", path: "/student", active: true },
    { id: "nav-2", label: "Attendance", icon: "CalendarCheck", path: "/student/attendance" },
    { id: "nav-3", label: "Assignments", icon: "FileText", path: "/student/assignments" },
    { id: "nav-4", label: "Academic Records", icon: "ScrollText", path: "/student/academic-records" },
    { id: "nav-5", label: "Grades", icon: "GraduationCap", path: "/student/grades" },
    { id: "nav-6", label: "Timetable", icon: "Calendar", path: "/student/timetable" },
    { id: "nav-7", label: "Messages", icon: "Mail", badge: 3, path: "/student/messages" },
    { id: "nav-8", label: "Announcements", icon: "Bell", badge: 5, path: "/student/announcements" },
    { id: "nav-9", label: "Library", icon: "BookOpen", path: "/student/library" },
    { id: "nav-10", label: "Clubs & Activities", icon: "Users", path: "/student/clubs" },
    { id: "nav-11", label: "Settings", icon: "Settings", path: "/student/settings" }
  ],
  statCards: [
    { id: "s-1", title: "Overall GPA", value: "3.75", subtitle: "Grade: A", type: "gpa", icon: "TrendingUp" },
    { id: "s-2", title: "Attendance", value: "95%", subtitle: "This Month", type: "attendance", icon: "Calendar" },
    { id: "s-3", title: "Assignments", value: "5", subtitle: "Pending", type: "assignments", icon: "FileText" },
    { id: "s-4", title: "Upcoming Exams", value: "2", subtitle: "This Week", type: "exams", icon: "BookOpen" },
    { id: "s-5", title: "Conduct", value: "Excellent", subtitle: "Keep it up!", type: "conduct", icon: "Star" }
  ],
  timetable: [
    { id: "t-1", period: "Period 1", time: "8:00 AM - 8:45 AM", subject: "Mathematics", teacher: "Mr. David Smith", room: "Room 101", icon: "Math" },
    { id: "t-2", period: "Period 2", time: "8:50 AM - 9:35 AM", subject: "Chemistry", teacher: "Ms. Sarah Johnson", room: "Lab 2", icon: "Chemistry" },
    { id: "t-3", period: "Period 3", time: "9:50 AM - 10:35 AM", subject: "English", teacher: "Ms. Emily Davis", room: "Room 203", icon: "English" },
    { id: "t-4", period: "Period 4", time: "10:40 AM - 11:25 AM", subject: "History", teacher: "Mr. Michael Brown", room: "Room 105", icon: "History" },
    { id: "t-5", period: "Period 5", time: "11:30 AM - 12:15 PM", subject: "Physics", teacher: "Mr. James Wilson", room: "Lab 1", icon: "Physics" }
  ],
  quickLinks: [
    { id: "ql-1", label: "Library", icon: "Book" },
    { id: "ql-2", label: "Study Materials", icon: "Graduation" },
    { id: "ql-3", label: "Fee Payment", icon: "Card" },
    { id: "ql-4", label: "Exam Schedule", icon: "Calendar" },
    { id: "ql-5", label: "Transport", icon: "Bus" },
    { id: "ql-6", label: "Help Desk", icon: "Headphones" }
  ]
};