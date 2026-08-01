export const initialAttendanceData = {
  stats: {
    overallPercentage: 95,
    presentDays: 19,
    absentDays: 1,
    lateDays: 0,
    excusedDays: 1
  },
  trendData: [
    { label: 'Apr 29', percentage: 80 },
    { label: 'Apr 6', percentage: 60 },
    { label: 'May 13', percentage: 75 },
    { label: 'May 20', percentage: 90 },
    { label: 'May 24', percentage: 95 }
  ],
  logs: [
    {
      id: "att-1",
      date: "May 24, 2024",
      day: "Friday",
      status: "Present",
      subject: "Mathematics",
      period: "Period 1 (08:00 - 08:45 AM)",
      remarks: "On time"
    },
    {
      id: "att-2",
      date: "May 23, 2024",
      day: "Thursday",
      status: "Present",
      subject: "Chemistry",
      period: "Period 2 (08:50 - 09:35 AM)",
      remarks: "On time"
    },
    {
      id: "att-3",
      date: "May 22, 2024",
      day: "Wednesday",
      status: "Excused",
      subject: "All Classes",
      period: "Full Day",
      remarks: "Medical note submitted (Doctor Appointment)"
    },
    {
      id: "att-4",
      date: "May 21, 2024",
      day: "Tuesday",
      status: "Present",
      subject: "English",
      period: "Period 3 (09:50 - 10:35 AM)",
      remarks: "On time"
    },
    {
      id: "att-5",
      date: "May 20, 2024",
      day: "Monday",
      status: "Absent",
      subject: "Physics",
      period: "Period 5 (11:30 - 12:15 PM)",
      remarks: "Unexcused absence"
    }
  ]
};