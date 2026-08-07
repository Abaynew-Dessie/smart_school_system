import React from 'react';
import { Megaphone, Calendar, User } from 'lucide-react';
import { useNotices, isApprovedNotice } from '../../../admin/data/noticesStore';
import styles from './AnnouncementsSection.module.css';

export const AnnouncementsSection = () => {
  const publicNotices = useNotices()
    .filter((n) => n.visibility === 'Public' && isApprovedNotice(n))
    .sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0))
    .slice(0, 5);

  if (publicNotices.length === 0) return null;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}><Megaphone size={20} /> Announcements</h3>
      </div>
      <div className={styles.list}>
        {publicNotices.map((notice) => (
          <article key={notice.id} className={styles.item}>
            <div className={styles.itemHeader}>
              <h4 className={styles.itemTitle}>{notice.title}</h4>
              {notice.isPinned && <span className={styles.pinnedTag}>Pinned</span>}
            </div>
            <p className={styles.content}>{notice.content}</p>
            <div className={styles.meta}>
              <span><User size={12} /> {notice.publishedBy || notice.author}</span>
              <span><Calendar size={12} /> {notice.date}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
