import React from 'react';
import { Pin, Trash2, Calendar, Users, Globe, Lock, CheckCircle2, Hourglass } from 'lucide-react';
import styles from './NoticeCard.module.css';

export const NoticeCard = ({ notice, onTogglePin, onDelete, onApprove }) => {
  const isPrivate = notice.visibility === 'Private';
  const isPending = notice.status === 'Pending';
  const isApproved = notice.status === 'Approved' || notice.status === 'Published';

  return (
    <div className={`${styles.card} ${notice.isPinned ? styles.pinnedCard : ''}`}>
      <div className={styles.cardHeader}>
        <div className={styles.headerTitleGroup}>
          <div className={styles.tagsRow}>
            <span className={isPrivate ? styles.privateTag : styles.publicTag}>
              {isPrivate ? <Lock size={12} /> : <Globe size={12} />} {notice.visibility}
            </span>
            <span className={styles.audienceTag}><Users size={12} /> {notice.targetAudience}</span>
            {isPending && (
              <span className={styles.pendingTag}><Hourglass size={12} /> Pending</span>
            )}
            {isApproved && (
              <span className={styles.approvedTag}><CheckCircle2 size={12} /> Approved</span>
            )}
          </div>
          <h3 className={styles.title}>{notice.title}</h3>
        </div>

        <div className={styles.actions}>
          {isPending && onApprove && (
            <button
              className={`${styles.iconBtn} ${styles.approveBtn}`}
              title="Approve Announcement"
              onClick={() => onApprove(notice.id)}
            >
              <CheckCircle2 size={14} />
            </button>
          )}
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
        <span className={styles.author}>Published by: <strong>{notice.publishedBy || notice.author}</strong></span>
        <span className={styles.date}><Calendar size={12} /> {notice.date}</span>
      </div>
    </div>
  );
};
