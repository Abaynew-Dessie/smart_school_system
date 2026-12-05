export const initialAcademicRecordsData = {
  terms: ["Spring 2024", "Fall 2023"],
  enrolledSubjects: [
    {
      id: "subj-1",
      code: "MATH-101",
      name: "Mathematics (Calculus)",
      teacher: "Mr. David Smith",
      credits: 4,
      term: "Spring 2024",
      attendance: "96%",
      progressStatus: "On Track",
      finalGrade: "A",
      overallPercentage: 92,
      quizzes: [
        { title: "Quiz 1: Limits & Continuity", score: "18/20", percentage: "90%", date: "Feb 10, 2024" },
        { title: "Quiz 2: Derivatives", score: "19/20", percentage: "95%", date: "Mar 02, 2024" },
        { title: "Quiz 3: Integration", score: "20/20", percentage: "100%", date: "Apr 15, 2024" }
      ],
      assessments: [
        { title: "Assignment 1: Problem Set A", weight: "10%", earned: 48, maxScore: 50, score: "95%" },
        { title: "Assignment 2: Application Problems", weight: "10%", earned: 45, maxScore: 50, score: "90%" },
        { title: "Group Research Project", weight: "15%", earned: 46, maxScore: 50, score: "92%" }
      ],
      exams: [
        { title: "Midterm Examination", weight: "25%", earned: 44, maxScore: 50, score: "88%" },
        { title: "Final Examination", weight: "40%", earned: 47, maxScore: 50, score: "93%" }
      ]
    },
    {
      id: "subj-2",
      code: "CHEM-201",
      name: "Chemistry",
      teacher: "Ms. Sarah Johnson",
      credits: 4,
      term: "Spring 2024",
      attendance: "92%",
      progressStatus: "Good Standing",
      finalGrade: "B+",
      overallPercentage: 87,
      quizzes: [
        { title: "Quiz 1: Periodic Table & Bonding", score: "16/20", percentage: "80%", date: "Feb 12, 2024" },
        { title: "Quiz 2: Stoichiometry", score: "18/20", percentage: "90%", date: "Mar 10, 2024" }
      ],
      assessments: [
        { title: "Lab Report 1: Acid-Base Titration", weight: "15%", earned: 44, maxScore: 50, score: "88%" },
        { title: "Lab Report 2: Organic Reactions", weight: "15%", earned: 46, maxScore: 50, score: "92%" }
      ],
      exams: [
        { title: "Midterm Examination", weight: "30%", earned: 42, maxScore: 50, score: "84%" },
        { title: "Final Lab Practical & Written Exam", weight: "40%", earned: 44, maxScore: 50, score: "88%" }
      ]
    },
    {
      id: "subj-3",
      code: "ENG-102",
      name: "English Literature",
      teacher: "Ms. Emily Davis",
      credits: 3,
      term: "Spring 2024",
      attendance: "98%",
      progressStatus: "Excellent",
      finalGrade: "A-",
      overallPercentage: 90,
      quizzes: [
        { title: "Quiz 1: Shakespeare Analysis", score: "19/20", percentage: "95%", date: "Feb 18, 2024" },
        { title: "Quiz 2: Modern Poetry", score: "17/20", percentage: "85%", date: "Apr 05, 2024" }
      ],
      assessments: [
        { title: "Critical Essay: Hamlet", weight: "20%", earned: 46, maxScore: 50, score: "92%" },
        { title: "Oral Presentation", weight: "15%", earned: 48, maxScore: 50, score: "96%" }
      ],
      exams: [
        { title: "Midterm Essay Exam", weight: "25%", earned: 44, maxScore: 50, score: "88%" },
        { title: "Final Research Paper", weight: "40%", earned: 45, maxScore: 50, score: "90%" }
      ]
    },
    {
      id: "subj-4",
      code: "PHYS-202",
      name: "Physics (Mechanics & Waves)",
      teacher: "Dr. Robert Chen",
      credits: 4,
      term: "Spring 2024",
      attendance: "94%",
      progressStatus: "On Track",
      finalGrade: "B+",
      overallPercentage: 86,
      quizzes: [
        { title: "Quiz 1: Kinematics", score: "17/20", percentage: "85%", date: "Feb 14, 2024" },
        { title: "Quiz 2: Forces & Newton's Laws", score: "18/20", percentage: "90%", date: "Mar 12, 2024" }
      ],
      assessments: [
        { title: "Lab Report: Motion Experiments", weight: "15%", earned: 44, maxScore: 50, score: "88%" },
        { title: "Problem Set: Wave Dynamics", weight: "10%", earned: 43, maxScore: 50, score: "86%" }
      ],
      exams: [
        { title: "Midterm Examination", weight: "30%", earned: 42, maxScore: 50, score: "84%" },
        { title: "Final Examination", weight: "35%", earned: 44, maxScore: 50, score: "88%" }
      ]
    },
    {
      id: "subj-5",
      code: "CS-110",
      name: "Introduction to Computer Science",
      teacher: "Ms. Linda Nguyen",
      credits: 3,
      term: "Spring 2024",
      attendance: "97%",
      progressStatus: "Excellent",
      finalGrade: "A",
      overallPercentage: 93,
      quizzes: [
        { title: "Quiz 1: Programming Fundamentals", score: "19/20", percentage: "95%", date: "Feb 20, 2024" },
        { title: "Quiz 2: Data Structures", score: "18/20", percentage: "90%", date: "Apr 02, 2024" }
      ],
      assessments: [
        { title: "Coding Project: Mini Web App", weight: "20%", earned: 47, maxScore: 50, score: "94%" },
        { title: "Algorithm Assignment", weight: "10%", earned: 46, maxScore: 50, score: "92%" }
      ],
      exams: [
        { title: "Midterm Practical Exam", weight: "25%", earned: 47, maxScore: 50, score: "94%" },
        { title: "Final Project Defense", weight: "35%", earned: 46, maxScore: 50, score: "92%" }
      ]
    },
    {
      id: "subj-6",
      code: "HIST-101",
      name: "World History",
      teacher: "Mr. James Wilson",
      credits: 3,
      term: "Spring 2024",
      attendance: "95%",
      progressStatus: "Good Standing",
      finalGrade: "B",
      overallPercentage: 83,
      quizzes: [
        { title: "Quiz 1: Ancient Civilizations", score: "16/20", percentage: "80%", date: "Feb 22, 2024" },
        { title: "Quiz 2: Industrial Revolution", score: "17/20", percentage: "85%", date: "Apr 10, 2024" }
      ],
      assessments: [
        { title: "Research Essay: World Wars", weight: "20%", earned: 42, maxScore: 50, score: "84%" },
        { title: "Primary Source Analysis", weight: "10%", earned: 41, maxScore: 50, score: "82%" }
      ],
      exams: [
        { title: "Midterm Examination", weight: "30%", earned: 41, maxScore: 50, score: "82%" },
        { title: "Final Examination", weight: "40%", earned: 42, maxScore: 50, score: "84%" }
      ]
    }
  ],
  reportCards: [
    {
      id: "rc-1",
      term: "Spring 2024",
      issuedDate: "June 01, 2024",
      gpa: "3.75",
      conduct: "Excellent",
      status: "Published",
      fileName: "Spring_2024_Official_Report_Card.pdf"
    },
    {
      id: "rc-2",
      term: "Fall 2023",
      issuedDate: "December 20, 2023",
      gpa: "3.80",
      conduct: "Excellent",
      status: "Published",
      fileName: "Fall_2023_Official_Report_Card.pdf"
    }
  ]
};