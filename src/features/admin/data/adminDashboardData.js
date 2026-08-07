import { initialRegistrationData } from './adminRegistrationData';

const pendingRegistrationCount = initialRegistrationData.filter(
  (app) => app.status === 'Pending'
).length;

export const adminDashboardData = {
  adminInfo: {
    name: "Dr. Robert Vance",
    role: "System Administrator",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    email: "r.vance@highschool.edu"
  },
  sidebarNav: [
    { label: "Dashboard", path: "/admin/dashboard", icon: "LayoutDashboard" },
    { label: "Students", path: "/admin/students", icon: "Users" },
    { label: "Teachers", path: "/admin/teachers", icon: "UserCheck" },
    { label: "Registrations", path: "/admin/registration", icon: "ClipboardList", badge: String(pendingRegistrationCount) },
    { label: "Academic Setup", path: "/admin/academics", icon: "BookOpen" },
    { label: "Announcements", path: "/admin/noticeboard", icon: "Megaphone" },
    { label: "Messages", path: "/admin/messages", icon: "MessageSquare", badge: "0" },
    { label: "Reports & Analytics", path: "/admin/reports", icon: "BarChart3" },
    { label: "System Settings", path: "/admin/settings", icon: "Settings" }
  ],
  kpiStats: [
    { title: "Total Students", count: "1,248", change: "+4.2%", trend: "up", subtitle: "Active enrolled students" },
    { title: "Total Teachers", count: "86", change: "+2", trend: "up", subtitle: "Full-time & part-time faculty" },
    { title: "Pending Registrations", count: String(pendingRegistrationCount), change: "Requires Action", trend: "warning", subtitle: "Awaiting approval" },
    { title: "Avg. Attendance Rate", count: "94.8%", change: "+0.6%", trend: "up", subtitle: "Current term average" }
  ],
  attendanceSummary: {
    overallPresent: "94.8%",
    presentToday: 1183,
    absentToday: 42,
    lateToday: 23,
    weeklyBreakdown: [
      { day: "Mon", present: 95 },
      { day: "Tue", present: 96 },
      { day: "Wed", present: 94 },
      { day: "Thu", present: 93 },
      { day: "Fri", present: 96 }
    ]
  },
  recentActivities: [
    {
      id: "act-1",
      user: "Registrar's Office",
      action: "Approved new student registration for 'Marcus Vance'",
      timestamp: "10 minutes ago",
      type: "registration"
    },
    {
      id: "act-2",
      user: "Dr. Robert Vance",
      action: "Published emergency announcement: 'Severe Weather Early Dismissal'",
      timestamp: "1 hour ago",
      type: "announcement"
    },
    {
      id: "act-3",
      user: "Mr. David Smith",
      action: "Updated midterm calculus grades for Class 10-A",
      timestamp: "3 hours ago",
      type: "academic"
    },
    {
      id: "act-4",
      user: "System Administrator",
      action: "Assigned Ms. Sarah Johnson to Grade 11 Chemistry",
      timestamp: "Yesterday at 4:30 PM",
      type: "teacher"
    }
  ]
};