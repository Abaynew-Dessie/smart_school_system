import React from 'react';
import { Pin, Calendar, User, Paperclip, ChevronRight, AlertOctagon, Globe, BookOpen, Check, MailOpen } from 'lucide-react';
import styles from './AnnouncementCard.module.css';

export const AnnouncementCard = ({ announcement, onClick, onMarkRead }) => {
  const getTypeBadgeStyle = (type) => {
    switch (type) {
      case 'Emergency Notice': return styles.badgeEmergency;
      case 'Exam Schedule': return styles.badgeExam;
      case 'Class Announcement': return styles.badgeClass;
      default: return styles.badgeSchool;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Emergency Notice': return <AlertOctagon size={12} />;
      case 'Class Announcement': return <BookOpen size={12} />;
      case 'Exam Schedule': return <Calendar size={12} />;
      default: return <Globe size={12} />;
    }
  };

  return (
    <div
      className={`${styles.card} ${announcement.isPinned ? styles.pinnedCard : ''} ${announcement.type === 'Emergency Notice' ? styles.emergencyCard : ''} ${announcement.read ? styles.readCard : ''}`}
      onClick={onClick}
    >
      <div className={styles.cardHeader}>
        <div className={styles.badgesGroup}>
          <span className={`${styles.badge} ${getTypeBadgeStyle(announcement.type)}`}>
            {getTypeIcon(announcement.type)} {announcement.type}
          </span>

          {announcement.priority === 'Urgent' && (
            <span className={styles.urgentBadge}>Urgent</span>
          )}
        </div>

        <div className={styles.headerRight}>
          {!announcement.read && (
            <span className={styles.newBadge}>
              <MailOpen size={11} /> New
            </span>
          )}
          {announcement.isPinned && (
            <span className={styles.pinnedLabel}>
              <Pin size={12} /> Pinned
            </span>
          )}
        </div>
      </div>

      <h3 className={styles.title}>{announcement.title}</h3>
      <p className={styles.summary}>{announcement.shortSummary}</p>

      <div className={styles.cardFooter}>
        <div className={styles.metaLeft}>
          <span className={styles.metaItem}><User size={12} /> {announcement.author}</span>
          <span className={styles.metaItem}><Calendar size={12} /> {announcement.date} • {announcement.time}</span>
          {announcement.attachments.length > 0 && (
            <span className={styles.attachmentMeta}>
              <Paperclip size={12} /> {announcement.attachments.length} File(s)
            </span>
          )}
        </div>

        <div className={styles.footerActions}>
          {!announcement.read && (
            <button
              className={styles.markReadBtn}
              onClick={(e) => {
                e.stopPropagation();
                onMarkRead?.(announcement);
              }}
            >
              <Check size={13} /> Mark as read
            </button>
          )}
          <button className={styles.readMoreBtn}>
            Read Details <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};