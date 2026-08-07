import {
  LayoutDashboard,
  CheckSquare,
  GraduationCap,
  Calendar,
  BookOpen,
  MessageSquare,
  ClipboardList,
  User,
  Megaphone,
} from "lucide-react";

export const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "announcements", label: "Announcements", icon: Megaphone },
  { id: "attendance", label: "Attendance", icon: CheckSquare },
  { id: "grades", label: "Grading & Marks", icon: GraduationCap },
  { id: "schedule", label: "Class Schedule", icon: Calendar },
  { id: "materials", label: "Study Materials", icon: BookOpen },
  { id: "assignments", label: "Assignments", icon: ClipboardList },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "profile", label: "My Profile", icon: User },
];
