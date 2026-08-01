import React from 'react';
import { Search, AlertTriangle, BookOpen, MessageSquare, ShieldAlert } from 'lucide-react';
import styles from './MessageSidebar.module.css';

export const MessageSidebar = ({
  threads,
  activeThreadId,
  onSelectThread,
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange
}) => {
  const categories = ["All", "Teacher Message", "Warning", "Academic Notice", "Administrative Message"];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Warning':
        return <AlertTriangle size={12} className={styles.iconWarning} />;
      case 'Academic Notice':
        return <BookOpen size={12} className={styles.iconAcademic} />;
      case 'Teacher Message':
        return <MessageSquare size={12} className={styles.iconTeacher} />;
      case 'Administrative Message':
        return <ShieldAlert size={12} className={styles.iconAdmin} />;
      default:
        return null;
    }
  };

  return (
    <div className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h3>Inbox</h3>
        <div className={styles.searchBox}>
          <Search size={14} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className={styles.categoryPills}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.pill} ${activeCategory === cat ? styles.activePill : ''}`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat === 'All' ? 'All' : cat.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.threadList}>
        {threads.length > 0 ? (
          threads.map((thread) => {
            const isSelected = thread.id === activeThreadId;

            return (
              <div
                key={thread.id}
                className={`${styles.threadItem} ${isSelected ? styles.selected : ''} ${thread.isUnread ? styles.unread : ''}`}
                onClick={() => onSelectThread(thread.id)}
              >
                <img src={thread.avatar} alt={thread.senderName} className={styles.avatar} />

                <div className={styles.threadInfo}>
                  <div className={styles.topRow}>
                    <span className={styles.senderName}>{thread.senderName}</span>
                    <span className={styles.timestamp}>{thread.timestamp}</span>
                  </div>

                  <span className={styles.subject}>{thread.subject}</span>

                  <div className={styles.bottomRow}>
                    <span className={`${styles.categoryTag} ${styles[thread.category.replace(/\s+/g, '')]}`}>
                      {getCategoryIcon(thread.category)}
                      {thread.category}
                    </span>
                    {thread.isUnread && <span className={styles.unreadDot} />}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className={styles.emptySearch}>No messages found.</div>
        )}
      </div>
    </div>
  );
};