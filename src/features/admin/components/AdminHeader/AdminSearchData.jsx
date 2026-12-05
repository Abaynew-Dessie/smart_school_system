import { Search, Users, UserCheck, ClipboardList, Megaphone } from "lucide-react";

export const adminSearchIndex = [
  { category: "Student", title: "Alice Johnson", subtitle: "Roll No 101", route: "/admin/students" },
  { category: "Student", title: "Ethan Hunt", subtitle: "Roll No 102", route: "/admin/students" },
  { category: "Student", title: "Sophia Martinez", subtitle: "Roll No 103", route: "/admin/students" },
  { category: "Student", title: "Liam Wilson", subtitle: "Roll No 104", route: "/admin/students" },
  { category: "Student", title: "Olivia Brown", subtitle: "Roll No 105", route: "/admin/students" },
  { category: "Student", title: "Noah Davis", subtitle: "Roll No 106", route: "/admin/students" },
  { category: "Teacher", title: "Dr. Robert Chen", subtitle: "Science Department", route: "/admin/teachers" },
  { category: "Teacher", title: "Ms. Sarah Johnson", subtitle: "Mathematics Department", route: "/admin/teachers" },
  { category: "Teacher", title: "Mr. David Smith", subtitle: "English Department", route: "/admin/teachers" },
  { category: "Registration", title: "Ava Thompson", subtitle: "APPL-2026-001", route: "/admin/registration" },
  { category: "Registration", title: "Marcus Vance", subtitle: "APPL-2026-002", route: "/admin/registration" },
  { category: "Page", title: "Dashboard", subtitle: "School metrics overview", route: "/admin/dashboard" },
  { category: "Page", title: "Students", subtitle: "Student directory & management", route: "/admin/students" },
  { category: "Page", title: "Teachers", subtitle: "Faculty directory & management", route: "/admin/teachers" },
  { category: "Page", title: "Registrations", subtitle: "Admissions & registration queue", route: "/admin/registration" },
  { category: "Page", title: "Academic Setup", subtitle: "Terms, classes & subjects", route: "/admin/academics" },
  { category: "Page", title: "Noticeboard", subtitle: "Announcements & notices", route: "/admin/noticeboard" },
  { category: "Page", title: "Reports & Analytics", subtitle: "Generate and export reports", route: "/admin/reports" },
  { category: "Page", title: "System Settings", subtitle: "School profile & permissions", route: "/admin/settings" },
];

export const adminCategoryIcon = (category) => {
  switch (category) {
    case "Student":
      return <Users size={16} />;
    case "Teacher":
      return <UserCheck size={16} />;
    case "Registration":
      return <ClipboardList size={16} />;
    case "Page":
      return <Megaphone size={16} />;
    default:
      return <Search size={16} />;
  }
};
