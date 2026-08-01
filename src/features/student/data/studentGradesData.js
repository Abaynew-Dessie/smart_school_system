export const initialGradesData = {
  summary: {
    gpa: "3.75",
    gpaGrade: "A",
    totalCredits: 24,
    classRank: "5th of 120",
    standing: "Honor Roll"
  },
  terms: ["Spring 2024", "Fall 2023"],
  courses: [
    {
      id: "course-1",
      code: "MATH-101",
      name: "Mathematics (Calculus)",
      teacher: "Mr. David Smith",
      credits: 4,
      percentage: 92,
      letterGrade: "A",
      status: "Passed",
      term: "Spring 2024",
      assessments: [
        { name: "Homework & Assignments", weight: "20%", score: "95%" },
        { name: "Midterm Exam", weight: "30%", score: "88%" },
        { name: "Quizzes", weight: "10%", score: "92%" },
        { name: "Final Examination", weight: "40%", score: "93%" }
      ]
    },
    {
      id: "course-2",
      code: "CHEM-201",
      name: "Chemistry",
      teacher: "Ms. Sarah Johnson",
      credits: 4,
      percentage: 87,
      letterGrade: "B+",
      status: "Passed",
      term: "Spring 2024",
      assessments: [
        { name: "Lab Reports", weight: "25%", score: "90%" },
        { name: "Midterm Exam", weight: "35%", score: "84%" },
        { name: "Final Examination", weight: "40%", score: "88%" }
      ]
    },
    {
      id: "course-3",
      code: "ENG-102",
      name: "English Literature",
      teacher: "Ms. Emily Davis",
      credits: 3,
      percentage: 90,
      letterGrade: "A-",
      status: "Passed",
      term: "Spring 2024",
      assessments: [
        { name: "Essays & Projects", weight: "40%", score: "92%" },
        { name: "Class Participation", weight: "10%", score: "100%" },
        { name: "Final Paper", weight: "50%", score: "86%" }
      ]
    },
    {
      id: "course-4",
      code: "PHYS-301",
      name: "Physics",
      teacher: "Mr. James Wilson",
      credits: 4,
      percentage: 85,
      letterGrade: "B",
      status: "Passed",
      term: "Spring 2024",
      assessments: [
        { name: "Lab Practical", weight: "30%", score: "82%" },
        { name: "Theory Exams", weight: "70%", score: "86%" }
      ]
    }
  ]
};