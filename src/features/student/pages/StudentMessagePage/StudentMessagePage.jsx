import React, { useState } from 'react';

// Data
import { useStudentActivity, studentActivityStore } from '../../data/studentActivityStore';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Components
import { MessageSidebar } from '../../components/Messages/MessageSidebar/MessageSidebar';
import { MessageThread } from '../../components/Messages/MessageThread/MessageThread';

import styles from './StudentMessagePage.module.css';
import { formatTimeUTC } from '../../../../utils/dateTime';

export const StudentMessagesPage = () => {
  const { messages } = useStudentActivity();
  const [activeThreadId, setActiveThreadId] = useState(messages[0]?.id);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle Thread Select & Mark as Read
  const handleSelectThread = (threadId) => {
    setActiveThreadId(threadId);
    studentActivityStore.markMessageRead(threadId);
  };

  // Filter Logic
  const filteredThreads = messages.filter((t) => {
    const matchesCategory =
      activeCategory === 'All' || t.category === activeCategory;
    const matchesSearch =
      t.senderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.subject.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const activeThread = messages.find((t) => t.id === activeThreadId);

  // Send Reply Logic
  const handleSendReply = (threadId, text) => {
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: "You",
      time: formatTimeUTC(),
      text: text
    };

    studentActivityStore.sendReply(threadId, newMsg);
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