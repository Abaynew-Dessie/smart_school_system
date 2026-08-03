import React from 'react';
import { Pin, Trash2, Calendar, Users } from 'lucide-react';
import styles from './NoticeCard.module.css';

export const NoticeCard = ({ notice, onTogglePin, onDelete }) => {
  return (
    <div className={`${styles.card} ${notice.isPinned ? styles.pinnedCard : ''}`}>
      <div className={styles.cardHeader}>
        <div className={styles.headerTitleGroup}>
          <span className={styles.audienceTag}><Users size={12} /> {notice.targetAudience}</span>
          <h3 className={styles.title}>{notice.title}</h3>
        </div>

        <div className={styles.actions}>
          <button
            className={`${styles.iconBtn} ${notice.isPinned ? styles.pinnedBtn : ''}`}
            title={notice.isPinned ? "Unpin Notice" : "Pin Notice"}
            onClick={() => onTogglePin(notice.id)}
          >
            <Pin size={14} />
          </button>
          <button
            className={`${styles.iconBtn} ${styles.deleteBtn}`}
            title="Delete Announcement"
            onClick={() => onDelete(notice.id)}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <p className={styles.content}>{notice.content}</p>

      <div className={styles.cardFooter}>
        <span className={styles.author}>Posted by: <strong>{notice.author}</strong></span>
        <span className={styles.date}><Calendar size={12} /> {notice.date}</span>
      </div>
    </div>
  );
};