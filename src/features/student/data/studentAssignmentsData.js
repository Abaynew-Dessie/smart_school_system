export const initialAssignmentsData = [
  {
    id: "assign-1",
    title: "Math Problem Set: Calculus Integration",
    subject: "Mathematics",
    teacher: "Mr. David Smith",
    dueDate: "2026-08-05T23:59:00", // Future date relative to July 2026
    dueDateFormatted: "Aug 5, 2026",
    priority: "High",
    status: "Pending",
    totalPoints: 100,
    obtainedPoints: null,
    description: "Complete exercises 1 to 15 on Chapter 4. Ensure all steps for integration by parts are clearly shown.",
    attachedFile: {
      name: "Calculus_Sheet_Ch4.pdf",
      size: "1.2 MB",
      downloadUrl: "#"
    },
    submission: null
  },
  {
    id: "assign-2",
    title: "Chemistry Lab Report: Titration Analysis",
    subject: "Chemistry",
    teacher: "Ms. Sarah Johnson",
    dueDate: "2026-08-02T23:59:00", // Future date
    dueDateFormatted: "Aug 2, 2026",
    priority: "Medium",
    status: "Submitted",
    totalPoints: 50,
    obtainedPoints: null,
    description: "Write down the observations, experimental procedure, and calculations for the Acid-Base Titration performed on Tuesday.",
    attachedFile: {
      name: "Lab_Manual_Exp3.pdf",
      size: "850 KB",
      downloadUrl: "#"
    },
    submission: {
      submittedOn: "Jul 30, 2026",
      fileName: "JohnDoe_Chem_LabReport_v1.pdf",
      fileSize: "2.1 MB",
      notes: "Included raw titration data tables in Appendix A."
    }
  },
  {
    id: "assign-3",
    title: "English Essay: Analysis of 'To Kill a Mockingbird'",
    subject: "English",
    teacher: "Ms. Emily Davis",
    dueDate: "2026-07-25T23:59:00", // Past date (deadline expired)
    dueDateFormatted: "Jul 25, 2026",
    priority: "High",
    status: "Submitted",
    totalPoints: 100,
    obtainedPoints: null,
    description: "1200-word essay evaluating the thematic representation of moral growth in Harper Lee's novel.",
    attachedFile: null,
    submission: {
      submittedOn: "Jul 24, 2026",
      fileName: "JohnDoe_English_Essay.docx",
      fileSize: "450 KB",
      notes: ""
    }
  },
  {
    id: "assign-4",
    title: "History Timeline: World War II Major Events",
    subject: "History",
    teacher: "Mr. Michael Brown",
    dueDate: "2026-07-20T23:59:00",
    dueDateFormatted: "Jul 20, 2026",
    priority: "Medium",
    status: "Graded",
    totalPoints: 100,
    obtainedPoints: 94,
    gradeLetter: "A",
    feedback: "Excellent work on the chronological depth and visual references! Great job analyzing the turning points.",
    description: "Construct a chronological chart highlighting key political and military turning points from 1939 to 1945.",
    attachedFile: {
      name: "WW2_Timeline_Guide.pdf",
      size: "3.4 MB",
      downloadUrl: "#"
    },
    submission: {
      submittedOn: "Jul 19, 2026",
      fileName: "WW2_Timeline_Project.pdf",
      fileSize: "5.0 MB",
      notes: "Used original maps from historical archives."
    }
  }
];