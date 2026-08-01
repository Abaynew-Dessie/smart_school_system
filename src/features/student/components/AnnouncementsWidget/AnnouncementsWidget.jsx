import React from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, Calendar, BookOpen } from 'lucide-react';
import styles from './AnnouncementsWidget.module.css';

export const AnnouncementsWidget = ({ announcements }) => {
  if (!announcements) return null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Announcements</h3>
        <Link to="/student/announcements" className={styles.linkBtn}>View All</Link>
      </div>

      <div className={styles.list}>
        {announcements.map((item, idx) => (
          <div key={item.id} className={styles.item}>
            <div className={styles.iconBox}>
              {idx === 0 ? <Megaphone size={16} /> : idx === 1 ? <Calendar size={16} /> : <BookOpen size={16} />}
            </div>
            <div className={styles.content}>
              <h4 className={styles.title}>{item.title}</h4>
              <p className={styles.desc}>{item.desc}</p>
              <span className={styles.date}>{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};