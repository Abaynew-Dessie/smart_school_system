import {
  Bell,
  MessageSquare,
  CheckSquare,
  BookOpen,
  GraduationCap,
} from "lucide-react";

export const initialNotifications = [
  {
    id: 1,
    title: "New message from Ethan Hunt",
    description: "Can I get extra time for the lab report submission?",
    time: "5 min ago",
    type: "message",
    tab: "messages",
    unread: true,
  },
  {
    id: 2,
    title: "Attendance reminder",
    description: "Please confirm attendance for Friday’s seminar.",
    time: "2 hours ago",
    type: "attendance",
    tab: "attendance",
    unread: true,
  },
  {
    id: 3,
    title: "New material uploaded",
    description: "Organic Chemistry Lab Worksheet #2 was published.",
    time: "1 day ago",
    type: "material",
    tab: "materials",
    unread: false,
  },
  {
    id: 4,
    title: "Grade submission deadline",
    description: "Submit Q3 Science grades by Friday.",
    time: "2 days ago",
    type: "grade",
    tab: "grades",
    unread: false,
  },
];

export const notifIcon = (type) => {
  switch (type) {
    case "message":
      return <MessageSquare size={16} />;
    case "attendance":
      return <CheckSquare size={16} />;
    case "material":
      return <BookOpen size={16} />;
    case "grade":
      return <GraduationCap size={16} />;
    default:
      return <Bell size={16} />;
  }
};
