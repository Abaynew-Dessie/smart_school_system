export const initialAnnouncementsData = [
  {
    id: "ann-1",
    title: "🚨 URGENT: Severe Weather Warning & Early Dismissal",
    type: "Emergency Notice", // Emergency Notice, School-wide, Class Announcement, Exam Schedule
    priority: "Urgent", // Urgent, High, Normal
    date: "May 24, 2024",
    time: "07:30 AM",
    author: "Principal's Office",
    shortSummary: "Due to predicted severe weather conditions, all classes will conclude early today at 1:00 PM.",
    content: "Please be advised that due to extreme weather warnings issued by the local weather department, school will close early today at 1:00 PM. All afternoon sports practices and extracurricular clubs are cancelled. School buses will pick up students at 1:15 PM.",
    isPinned: true,
    attachments: [
      { name: "Dismissal_Schedule.pdf", size: "1.2 MB" }
    ]
  },
  {
    id: "ann-2",
    title: "Spring Semester Final Examination Schedule Published",
    type: "Exam Schedule",
    priority: "High",
    date: "May 22, 2024",
    time: "10:00 AM",
    author: "Academic Examination Board",
    shortSummary: "Official timetable for final exams starting June 10, 2024. Please review hall allocations.",
    content: "The official Final Examination Timetable for Spring 2024 is now available. Examinations will run from June 10 to June 21, 2024. Please ensure you bring your official Student ID card to all exam rooms. Cell phones and smartwatches are strictly prohibited inside examination halls.",
    isPinned: false,
    attachments: [
      { name: "Spring_2024_Exam_Timetable.pdf", size: "3.4 MB" },
      { name: "Exam_Hall_Rules.pdf", size: "540 KB" }
    ]
  },
  {
    id: "ann-3",
    title: "Grade 10 Calculus Project Submission Deadline",
    type: "Class Announcement",
    priority: "Normal",
    date: "May 20, 2024",
    time: "02:15 PM",
    author: "Mr. David Smith (Math Dept)",
    shortSummary: "Reminder that Chapter 4 Calculus group projects are due next Monday by 5:00 PM on the student portal.",
    content: "Hi Grade 10 Math students, this is a quick reminder that your Chapter 4 Calculus Group Project reports must be uploaded to the portal by next Monday, May 27 at 5:00 PM. No extension will be granted without prior medical notes.",
    isPinned: false,
    attachments: []
  },
  {
    id: "ann-4",
    title: "Annual Sports Day Registration Open",
    type: "School-wide",
    priority: "Normal",
    date: "May 18, 2024",
    time: "11:30 AM",
    author: "Athletic Department",
    shortSummary: "Sign up for track and field events for the upcoming Annual Inter-House Sports Meet.",
    content: "Registration is now open for the Annual Inter-House Sports Day taking place on June 5, 2024. Track and field events include 100m, 400m, relay, long jump, and shot put. Visit the PE office or sign up via your house captain.",
    isPinned: false,
    attachments: [
      { name: "Sports_Event_List.pdf", size: "890 KB" }
    ]
  }
];