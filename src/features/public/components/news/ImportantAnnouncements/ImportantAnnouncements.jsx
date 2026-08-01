import React from 'react';
import { Bell, Paperclip } from 'lucide-react';
import styles from './ImportantAnnouncements.module.css';

export const ImportantAnnouncements = ({ announcements = [] }) => {
  return (
    <div className={styles.announcementsGrid}>
      {announcements.map((ann) => (
        <div key={ann.id} className={styles.announcementCard}>
          <div className={styles.annIconBox}>
            <Bell size={18} />
          </div>
          <div className={styles.annDetails}>
            <span className={styles.annCategory}>{ann.category}</span>
            <h5>{ann.title}</h5>
            <div className={styles.annMeta}>
              <span>{ann.date}</span>
              <span className={`${styles.priorityTag} ${styles[ann.priority.toLowerCase()]}`}>
                {ann.priority}
              </span>
              <Paperclip size={14} className={styles.attachIcon} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};