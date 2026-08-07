import React, { useState } from "react";
import styles from "./Messages.module.css";
import { PageHeader } from "../PageHeader/PageHeader";
import { MessageSidebar } from "../../../student/components/Messages/MessageSidebar/MessageSidebar";
import { MessageThread } from "../../../student/components/Messages/MessageThread/MessageThread";
import { useTeacherThreads, teacherMessageStore } from "../../data/teacherMessageStore";
import { formatTimeUTC } from "../../../../utils/dateTime";

export const Messages = () => {
  const threads = useTeacherThreads();
  const [activeThreadId, setActiveThreadId] = useState(() => {
    const pending = teacherMessageStore.getPendingThreadId();
    if (pending) {
      teacherMessageStore.clearPendingThread();
      return pending;
    }
    return threads[0]?.id;
  });
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSelectThread = (threadId) => {
    setActiveThreadId(threadId);
    teacherMessageStore.markThreadRead(threadId);
  };

  const filteredThreads = threads.filter((t) => {
    const matchesCategory =
      activeCategory === "All" || t.category === activeCategory;
    const matchesSearch =
      t.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const activeThread = threads.find((t) => t.id === activeThreadId);

  const handleSendReply = (threadId, text) => {
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: "You",
      time: formatTimeUTC(),
      text: text,
    };

    teacherMessageStore.sendReply(threadId, newMsg);
  };

  return (
    <div className={styles.page}>
      <PageHeader
        title="Messages"
        subtitle="Communicate with students, parents, and staff"
      />
      <div className={styles.container}>
        <MessageSidebar
          threads={filteredThreads}
          activeThreadId={activeThreadId}
          onSelectThread={handleSelectThread}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <MessageThread thread={activeThread} onSendReply={handleSendReply} />
      </div>
    </div>
  );
};

export default Messages;
