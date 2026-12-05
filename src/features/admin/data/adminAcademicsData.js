export const initialClassesData = [
  {
    id: "cls-101",
    gradeName: "Grade 9",
    sections: [
      { name: "Section A", headTeacher: "Mr. David Smith", totalStudents: 32 },
      { name: "Section B", headTeacher: "Ms. Jane Roe", totalStudents: 30 },
      { name: "Section C", headTeacher: "Mr. Alan Green", totalStudents: 30 }
    ],
    classTeacher: "Mr. David Smith",
    totalStudents: 92
  },
  {
    id: "cls-102",
    gradeName: "Grade 10",
    sections: [
      { name: "Section A", headTeacher: "Ms. Sarah Johnson", totalStudents: 33 },
      { name: "Section B", headTeacher: "Mr. Tom Hardy", totalStudents: 31 }
    ],
    classTeacher: "Ms. Sarah Johnson",
    totalStudents: 64
  },
  {
    id: "cls-103",
    gradeName: "Grade 11",
    sections: [
      { name: "Section A", headTeacher: "Ms. Emily Davis", totalStudents: 30 },
      { name: "Section B", headTeacher: "Mrs. Linda Brown", totalStudents: 29 },
      { name: "Section C", headTeacher: "Mr. Kevin Adams", totalStudents: 29 }
    ],
    classTeacher: "Ms. Emily Davis",
    totalStudents: 88
  },
  {
    id: "cls-104",
    gradeName: "Grade 12",
    sections: [
      { name: "Section A", headTeacher: "Mr. Robert Wilson", totalStudents: 36 },
      { name: "Section B", headTeacher: "Ms. Clara Evans", totalStudents: 35 }
    ],
    classTeacher: "Mr. Robert Wilson",
    totalStudents: 71
  }
];

export const initialSubjectsData = [
  {
    id: "sub-201",
    name: "Biology",
    grade: "Grade 9",
    category: "General",
    assignedTeachers: ["Mr. David Smith"]
  },
  {
    id: "sub-202",
    name: "Chemistry",
    grade: "Grade 10",
    category: "General",
    assignedTeachers: ["Ms. Sarah Johnson"]
  },
  {
    id: "sub-203",
    name: "History",
    grade: "Grade 11",
    category: "Social Science",
    assignedTeachers: ["Ms. Emily Davis"]
  },
  {
    id: "sub-204",
    name: "Geography",
    grade: "Grade 9",
    category: "General",
    assignedTeachers: ["Ms. Emily Davis"]
  },
  {
    id: "sub-205",
    name: "Physics",
    grade: "Grade 10",
    category: "General",
    assignedTeachers: ["Mr. David Smith"]
  },
  {
    id: "sub-206",
    name: "Economics",
    grade: "Grade 12",
    category: "Social Science",
    assignedTeachers: ["Ms. Sarah Johnson"]
  }
];

export const initialAcademicTerms = [
  {
    id: "term-2026-1",
    year: "2026 - 2027",
    termName: "First Semester",
    startDate: "2026-09-01",
    endDate: "2027-01-20",
    isCurrent: true,
    exams: [
      {
        id: "exam-2026-1-mid",
        examName: "Midterm Exam",
        startDate: "2026-10-19",
        endDate: "2026-10-23"
      },
      {
        id: "exam-2026-1-final",
        examName: "Final Term Exam",
        startDate: "2027-01-12",
        endDate: "2027-01-20"
      }
    ]
  },
  {
    id: "term-2026-2",
    year: "2026 - 2027",
    termName: "Second Semester",
    startDate: "2027-02-01",
    endDate: "2027-06-15",
    isCurrent: false,
    exams: [
      {
        id: "exam-2026-2-mid",
        examName: "Midterm Exam",
        startDate: "2027-03-22",
        endDate: "2027-03-26"
      },
      {
        id: "exam-2026-2-final",
        examName: "Final Term Exam",
        startDate: "2027-06-07",
        endDate: "2027-06-15"
      }
    ]
  }
];