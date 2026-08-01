export const initialConversations = [
  {
    id: 1,
    name: "Sarah Johnson (Parent)",
    lastMsg: "Thank you for updating Alice’s test score!",
    time: "10:42 AM",
    messages: [
      {
        id: 1,
        sender: "Sarah Johnson (Parent)",
        text: "Hello Dr. Chen, I had a quick question regarding Alice’s science test score.",
        time: "10:30 AM",
      },
      {
        id: 2,
        sender: "You",
        text: "Hello Sarah! Sure, feel free to ask.",
        time: "10:35 AM",
      },
      {
        id: 3,
        sender: "Sarah Johnson (Parent)",
        text: "Thank you for updating Alice’s test score! She was so relieved when she saw the corrected grade.",
        time: "10:42 AM",
      },
    ],
  },
  {
    id: 2,
    name: "Principal Office",
    lastMsg: "Please confirm attendance for Friday’s seminar.",
    time: "Yesterday",
    messages: [
      {
        id: 1,
        sender: "Principal Office",
        text: "Good morning Dr. Chen, the admin office is finalizing records for Friday’s guest seminar.",
        time: "Yesterday, 02:00 PM",
      },
      {
        id: 2,
        sender: "You",
        text: "Good morning! I can confirm our Grade 10 class will be attending.",
        time: "Yesterday, 02:15 PM",
      },
      {
        id: 3,
        sender: "Principal Office",
        text: "Please confirm attendance for Friday’s seminar and share the final student count by tomorrow.",
        time: "Yesterday, 03:00 PM",
      },
    ],
  },
  {
    id: 3,
    name: "Ethan Hunt (Student)",
    lastMsg: "Can I get extra time for the lab report submission?",
    time: "Jul 28",
    messages: [
      {
        id: 1,
        sender: "Ethan Hunt (Student)",
        text: "Hi Dr. Chen, I had to miss the last lab session due to a doctor’s appointment.",
        time: "Jul 28, 04:20 PM",
      },
      {
        id: 2,
        sender: "You",
        text: "Hi Ethan, sorry to hear that. Hope you’re feeling better!",
        time: "Jul 28, 04:35 PM",
      },
      {
        id: 3,
        sender: "Ethan Hunt (Student)",
        text: "Thanks! Can I get extra time for the lab report submission? I’d like to complete it properly.",
        time: "Jul 28, 05:00 PM",
      },
    ],
  },
];
