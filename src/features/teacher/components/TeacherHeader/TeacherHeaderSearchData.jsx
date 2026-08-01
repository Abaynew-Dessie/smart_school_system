import { Search, Users, Calendar, FileText } from "lucide-react";

export const searchIndex = [
  { category: "Student", title: "Alice Johnson", subtitle: "Roll No 101", tab: "attendance" },
  { category: "Student", title: "Ethan Hunt", subtitle: "Roll No 102", tab: "attendance" },
  { category: "Student", title: "Sophia Martinez", subtitle: "Roll No 103", tab: "attendance" },
  { category: "Student", title: "Liam Wilson", subtitle: "Roll No 104", tab: "attendance" },
  { category: "Student", title: "Olivia Brown", subtitle: "Roll No 105", tab: "attendance" },
  { category: "Student", title: "Noah Davis", subtitle: "Roll No 106", tab: "attendance" },
  { category: "Class", title: "Grade 10 - Physics", subtitle: "Lab 201", tab: "schedule" },
  { category: "Class", title: "Grade 11 - Chemistry", subtitle: "Room 104", tab: "schedule" },
  { category: "Class", title: "Grade 12 - Physics Advanced", subtitle: "Room 302", tab: "schedule" },
  { category: "Class", title: "Grade 10 - Science Lab", subtitle: "Lab 201", tab: "schedule" },
  {
    category: "Material",
    title: "Chapter 4: Thermodynamics Lecture Notes",
    subtitle: "PDF • 2.4 MB",
    tab: "materials",
  },
  {
    category: "Material",
    title: "Organic Chemistry Lab Worksheet #2",
    subtitle: "DOCX • 1.1 MB",
    tab: "materials",
  },
  {
    category: "Material",
    title: "Advanced Quantum Mechanics Intro Slide",
    subtitle: "PPTX • 5.8 MB",
    tab: "materials",
  },
  { category: "Page", title: "Attendance", subtitle: "Mark daily attendance", tab: "attendance" },
  { category: "Page", title: "Grading & Marks", subtitle: "Enter and manage grades", tab: "grades" },
  { category: "Page", title: "Class Schedule", subtitle: "View your timetable", tab: "schedule" },
  { category: "Page", title: "Study Materials", subtitle: "Upload and manage resources", tab: "materials" },
  { category: "Page", title: "Messages", subtitle: "Chat with students and parents", tab: "messages" },
];

export const categoryIcon = (category) => {
  switch (category) {
    case "Student":
      return <Users size={16} />;
    case "Class":
      return <Calendar size={16} />;
    case "Material":
      return <FileText size={16} />;
    default:
      return <Search size={16} />;
  }
};
