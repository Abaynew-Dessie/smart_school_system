import {
  Bell,
  UserPlus,
  Users,
  Megaphone,
  BarChart3,
} from "lucide-react";
import { initialRegistrationData } from "../../data/adminRegistrationData";

const pendingRegistrationCount = initialRegistrationData.filter(
  (app) => app.status === "Pending"
).length;

export const initialAdminNotifications = [
  ...(pendingRegistrationCount > 0
    ? [
        {
          id: "reg-pending",
          title: `${pendingRegistrationCount} pending registration${pendingRegistrationCount > 1 ? "s" : ""}`,
          description: "New student applications awaiting review",
          time: "Just now",
          type: "registration",
          route: "/admin/registration",
          unread: true,
        },
      ]
    : []),
  {
    id: 1,
    title: "New registration submitted",
    description: "Chloe Rodriguez applied for Grade 10",
    time: "5 min ago",
    type: "registration",
    route: "/admin/registration",
    unread: true,
  },
  {
    id: 2,
    title: "Student account created",
    description: "12 new student accounts were imported",
    time: "2 hours ago",
    type: "student",
    route: "/admin/students",
    unread: true,
  },
  {
    id: 3,
    title: "Announcement approved",
    description: "Emergency drill notice was published",
    time: "1 day ago",
    type: "announcement",
    route: "/admin/noticeboard",
    unread: false,
  },
  {
    id: 4,
    title: "Monthly report ready",
    description: "Attendance analytics for July is available",
    time: "2 days ago",
    type: "report",
    route: "/admin/reports",
    unread: false,
  },
];

export const adminNotifIcon = (type) => {
  switch (type) {
    case "registration":
      return <UserPlus size={16} />;
    case "student":
      return <Users size={16} />;
    case "announcement":
      return <Megaphone size={16} />;
    case "report":
      return <BarChart3 size={16} />;
    default:
      return <Bell size={16} />;
  }
};
