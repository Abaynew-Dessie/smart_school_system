export const initialTimetableData = {
  days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  timeSlots: [
    { period: "Period 1", time: "08:00 AM - 08:45 AM" },
    { period: "Period 2", time: "08:50 AM - 09:35 AM" },
    { period: "Period 3", time: "09:50 AM - 10:35 AM" },
    { period: "Period 4", time: "10:40 AM - 11:25 AM" },
    { period: "Period 5", time: "11:30 AM - 12:15 PM" }
  ],
  weeklySchedule: {
    Monday: [
      { period: "Period 1", subject: "Mathematics", code: "MATH-101", teacher: "Mr. David Smith", room: "Room 101", color: "blue" },
      { period: "Period 2", subject: "Chemistry", code: "CHEM-201", teacher: "Ms. Sarah Johnson", room: "Lab 2", color: "green" },
      { period: "Period 3", subject: "English", code: "ENG-102", teacher: "Ms. Emily Davis", room: "Room 203", color: "amber" },
      { period: "Period 4", subject: "History", code: "HIST-105", teacher: "Mr. Michael Brown", room: "Room 105", color: "purple" },
      { period: "Period 5", subject: "Physics", code: "PHYS-301", teacher: "Mr. James Wilson", room: "Lab 1", color: "rose" }
    ],
    Tuesday: [
      { period: "Period 1", subject: "English", code: "ENG-102", teacher: "Ms. Emily Davis", room: "Room 203", color: "amber" },
      { period: "Period 2", subject: "Mathematics", code: "MATH-101", teacher: "Mr. David Smith", room: "Room 101", color: "blue" },
      { period: "Period 3", subject: "Biology", code: "BIO-101", teacher: "Dr. Alice Green", room: "Lab 3", color: "emerald" },
      { period: "Period 4", subject: "Physical Education", code: "PE-100", teacher: "Coach Mark", room: "Gymnasium", color: "orange" },
      { period: "Period 5", subject: "History", code: "HIST-105", teacher: "Mr. Michael Brown", room: "Room 105", color: "purple" }
    ],
    Wednesday: [
      { period: "Period 1", subject: "Chemistry", code: "CHEM-201", teacher: "Ms. Sarah Johnson", room: "Lab 2", color: "green" },
      { period: "Period 2", subject: "Physics", code: "PHYS-301", teacher: "Mr. James Wilson", room: "Lab 1", color: "rose" },
      { period: "Period 3", subject: "Mathematics", code: "MATH-101", teacher: "Mr. David Smith", room: "Room 101", color: "blue" },
      { period: "Period 4", subject: "Computer Science", code: "CS-110", teacher: "Mr. Robert Taylor", room: "Comp Lab A", color: "indigo" },
      { period: "Period 5", subject: "English", code: "ENG-102", teacher: "Ms. Emily Davis", room: "Room 203", color: "amber" }
    ],
    Thursday: [
      { period: "Period 1", subject: "Physics", code: "PHYS-301", teacher: "Mr. James Wilson", room: "Lab 1", color: "rose" },
      { period: "Period 2", subject: "History", code: "HIST-105", teacher: "Mr. Michael Brown", room: "Room 105", color: "purple" },
      { period: "Period 3", subject: "Chemistry", code: "CHEM-201", teacher: "Ms. Sarah Johnson", room: "Lab 2", color: "green" },
      { period: "Period 4", subject: "Mathematics", code: "MATH-101", teacher: "Mr. David Smith", room: "Room 101", color: "blue" },
      { period: "Period 5", subject: "Art & Design", code: "ART-101", teacher: "Ms. Clara Bennett", room: "Art Studio", color: "pink" }
    ],
    Friday: [
      { period: "Period 1", subject: "Mathematics", code: "MATH-101", teacher: "Mr. David Smith", room: "Room 101", color: "blue" },
      { period: "Period 2", subject: "English", code: "ENG-102", teacher: "Ms. Emily Davis", room: "Room 203", color: "amber" },
      { period: "Period 3", subject: "Computer Science", code: "CS-110", teacher: "Mr. Robert Taylor", room: "Comp Lab A", color: "indigo" },
      { period: "Period 4", subject: "Chemistry", code: "CHEM-201", teacher: "Ms. Sarah Johnson", room: "Lab 2", color: "green" },
      { period: "Period 5", subject: "Library & Self Study", code: "LIB-001", teacher: "Mrs. Karen Miller", room: "Main Library", color: "cyan" }
    ]
  }
};