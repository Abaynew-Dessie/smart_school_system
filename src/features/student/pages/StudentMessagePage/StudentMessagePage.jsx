import React, { useState } from 'react';

// Data
import { initialMessagesData } from '../../data/studentMessagesData';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Components
import { MessageSidebar } from '../../components/Messages/MessageSidebar/MessageSidebar';
import { MessageThread } from '../../components/Messages/MessageThread/MessageThread';

import styles from './StudentMessagePage.module.css';

export const StudentMessagesPage = () => {
  const [threads, setThreads] = useState(initialMessagesData);
  const [activeThreadId, setActiveThreadId] = useState(initialMessagesData[0].id);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle Thread Select & Mark as Read
  const handleSelectThread = (threadId) => {
    setActiveThreadId(threadId);
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, isUnread: false } : t))
    );
  };

  // Filter Logic
  const filteredThreads = threads.filter((t) => {
    const matchesCategory =
      activeCategory === 'All' || t.category === activeCategory;
    const matchesSearch =
      t.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const activeThread = threads.find((t) => t.id === activeThreadId);

  // Send Reply Logic
  const handleSendReply = (threadId, text) => {
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: "You",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: text
    };

    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              timestamp: "Just now",
              messages: [...t.messages, newMsg]
            }
          : t
      )
    );
  };

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.messagingWrapper}>
            <MessageSidebar
              threads={filteredThreads}
              activeThreadId={activeThreadId}
              onSelectThread={handleSelectThread}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            <MessageThread
              thread={activeThread}
              onSendReply={handleSendReply}
            />
          </div>
        </main>
      </div>
    </div>
  );
};