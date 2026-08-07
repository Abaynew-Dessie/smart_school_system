export const initialMessagesData = [
  {
    id: "msg-1",
    senderName: "Disciplinary Office",
    senderRole: "Administration",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    category: "Warning", // Warning, Academic Notice, Teacher Message, Administrative Message
    subject: "Notice: Uniform Code Reminder",
    timestamp: "10:30 AM",
    date: "May 24, 2024",
    isUnread: true,
    replyAllowed: false, // Requirement: Reply when allowed
    disabledReplyReason: "System warning notifications do not accept direct replies.",
    messages: [
      {
        id: "m1-1",
        sender: "Disciplinary Office",
        time: "10:30 AM",
        text: "This is a formal reminder regarding the official school dress code. Please ensure full uniform compliance starting Monday morning."
      }
    ]
  },
  {
    id: "msg-2",
    senderName: "Mr. David Smith",
    senderRole: "Mathematics Teacher",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    category: "Teacher Message",
    subject: "Calculus Homework Clarification",
    timestamp: "Yesterday",
    date: "May 23, 2024",
    isUnread: false,
    replyAllowed: true,
    disabledReplyReason: "",
    messages: [
      {
        id: "m2-1",
        sender: "Mr. David Smith",
        time: "02:15 PM",
        text: "Hi John, regarding your question on Question 12 of Chapter 4, remember to apply integration by parts twice."
      },
      {
        id: "m2-2",
        sender: "You",
        time: "03:40 PM",
        text: "Thank you Mr. Smith! That solved the equation."
      },
      {
        id: "m2-3",
        sender: "Mr. David Smith",
        time: "04:00 PM",
        text: "Great job! Keep up the good work."
      }
    ]
  },
  {
    id: "msg-3",
    senderName: "Academic Registrar",
    senderRole: "Academic Office",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
    category: "Academic Notice",
    subject: "Midterm Grade Posting Complete",
    timestamp: "May 20",
    date: "May 20, 2024",
    isUnread: false,
    replyAllowed: false,
    disabledReplyReason: "Administrative notices are broadcast-only.",
    messages: [
      {
        id: "m3-1",
        sender: "Academic Registrar",
        time: "09:00 AM",
        text: "Midterm grades for Spring 2024 have been finalized. Please check your Grades tab for your updated transcript."
      }
    ]
  },
  {
    id: "msg-4",
    senderName: "School Finance Office",
    senderRole: "Administration",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    category: "Administrative Message",
    subject: "Term 2 Lab Fee Receipt Confirmation",
    timestamp: "May 18",
    date: "May 18, 2024",
    isUnread: false,
    replyAllowed: true,
    disabledReplyReason: "",
    messages: [
      {
        id: "m4-1",
        sender: "School Finance Office",
        time: "11:20 AM",
        text: "We have received your payment for the Science Lab materials fee. Official digital receipt #88219 is logged."
      }
    ]
  }
];