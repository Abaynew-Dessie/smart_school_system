export const initialNoticeboardData = [
  {
    id: "not-101",
    title: "Annual Sports Day Schedule & Registration",
    content: "The annual sports day will take place on October 15th. All students and teachers are requested to view the schedule and register for events by September 30th.",
    targetAudience: "All", // All, Teachers, Students, Parents
    author: "Admin Staff",
    date: "2026-08-01",
    isPinned: true,
    status: "Published" // Published, Draft
  },
  {
    id: "not-102",
    title: "Mid-Term Examination Schedule Released",
    content: "The midterm examination schedule for Grades 9 through 12 is now available on the portal. Please review the timeline and report any conflicts to the office.",
    targetAudience: "Students",
    author: "Academic Office",
    date: "2026-07-28",
    isPinned: false,
    status: "Published"
  },
  {
    id: "not-103",
    title: "Faculty Staff Meeting - Q1 Curriculum Review",
    content: "Mandatory faculty meeting this Thursday at 3:30 PM in the main auditorium to review Q1 academic progress.",
    targetAudience: "Teachers",
    author: "Principal",
    date: "2026-07-25",
    isPinned: false,
    status: "Published"
  }
];

export const audienceOptions = ["All", "Students", "Teachers", "Parents"];