export const initialAdminTeachersData = [
  {
    id: "tch-101",
    employeeId: "EMP-9001",
    name: "Mr. David Smith",
    email: "d.smith@school.edu",
    phone: "+1 (555) 321-7654",
    department: "Mathematics",
    assignedSubjects: ["Calculus I", "Algebra II"],
    assignedClasses: ["Grade 10 - Section A", "Grade 11 - Section B"],
    status: "Active",
    joinDate: "2021-08-15"
  },
  {
    id: "tch-102",
    employeeId: "EMP-9002",
    name: "Ms. Sarah Johnson",
    email: "s.johnson@school.edu",
    phone: "+1 (555) 654-9870",
    department: "Science",
    assignedSubjects: ["Chemistry 201", "General Science"],
    assignedClasses: ["Grade 11 - Section A", "Grade 12 - Section A"],
    status: "Active",
    joinDate: "2019-09-01"
  },
  {
    id: "tch-103",
    employeeId: "EMP-9003",
    name: "Ms. Emily Davis",
    email: "e.davis@school.edu",
    phone: "+1 (555) 432-1098",
    department: "English",
    assignedSubjects: ["English Literature", "Creative Writing"],
    assignedClasses: ["Grade 9 - Section C", "Grade 10 - Section B"],
    status: "Disabled",
    joinDate: "2022-01-10"
  }
];

export const departmentOptions = [
  "Mathematics",
  "Science",
  "English",
  "History & Social Studies",
  "Physical Education",
  "Computer Science"
];

export const availableSubjectsList = [
  "Calculus I", "Algebra II", "Geometry", 
  "Chemistry 201", "Physics 101", "Biology", 
  "English Literature", "Creative Writing", "World History"
];

export const availableClassesList = [
  "Grade 9 - Section A", "Grade 9 - Section B", "Grade 9 - Section C",
  "Grade 10 - Section A", "Grade 10 - Section B",
  "Grade 11 - Section A", "Grade 11 - Section B",
  "Grade 12 - Section A", "Grade 12 - Section B"
];