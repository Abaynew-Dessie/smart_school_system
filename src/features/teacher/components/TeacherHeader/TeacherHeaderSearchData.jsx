import { Search, Users, Calendar, FileText } from "lucide-react";
import { classRosters } from "../AttendanceTracker/AttendanceData";

const studentAvatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=100",
  "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&q=80&w=100",
];

// Roster of students the teacher actually teaches (from their class rosters).
export const teacherStudentRoster = Object.entries(classRosters).flatMap(
  ([className, students], classIndex) =>
    students.map((student, index) => ({
      ...student,
      className,
      avatar: studentAvatars[(classIndex + index) % studentAvatars.length],
    })),
);

const staticIndex = [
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

const studentIndex = teacherStudentRoster.map((student) => ({
  category: "Student",
  title: student.name,
  subtitle: `${student.className} • Roll ${student.rollNo}`,
  tab: "messages",
  student,
}));

export const searchIndex = [...staticIndex, ...studentIndex];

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
