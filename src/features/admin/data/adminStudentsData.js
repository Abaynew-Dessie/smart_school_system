export const initialAdminStudentsData = [
  {
    id: "std-101",
    rollNumber: "2024-1001",
    name: "Marcus Vance",
    gender: "Male",
    grade: "Grade 10",
    section: "Section A",
    email: "marcus.vance@school.edu",
    guardianName: "Robert Vance",
    guardianPhone: "+1 (555) 234-5678",
    status: "Active", // Active, Disabled, Transferred
    monthlyFeeStatus: "Paid", // Paid, Pending, Overdue
    enrollmentDate: "2024-01-15"
  },
  {
    id: "std-102",
    rollNumber: "2024-1002",
    name: "Sophia Chen",
    gender: "Female",
    grade: "Grade 10",
    section: "Section B",
    email: "sophia.chen@school.edu",
    guardianName: "David Chen",
    guardianPhone: "+1 (555) 876-5432",
    status: "Active",
    monthlyFeeStatus: "Pending",
    enrollmentDate: "2024-01-18"
  },
  {
    id: "std-103",
    rollNumber: "2024-1003",
    name: "Liam Johnson",
    gender: "Male",
    grade: "Grade 11",
    section: "Section A",
    email: "liam.johnson@school.edu",
    guardianName: "Sarah Johnson",
    guardianPhone: "+1 (555) 345-6789",
    status: "Disabled",
    monthlyFeeStatus: "Overdue",
    enrollmentDate: "2023-09-01"
  },
  {
    id: "std-104",
    rollNumber: "2024-1004",
    name: "Emma Davis",
    gender: "Female",
    grade: "Grade 12",
    section: "Section C",
    email: "emma.davis@school.edu",
    guardianName: "Michael Davis",
    guardianPhone: "+1 (555) 987-6543",
    status: "Transferred",
    monthlyFeeStatus: "Paid",
    enrollmentDate: "2022-09-01"
  }
];

export const gradeOptions = ["Grade 9", "Grade 10", "Grade 11", "Grade 12"];
export const sectionOptions = ["Section A", "Section B", "Section C", "Section D"];