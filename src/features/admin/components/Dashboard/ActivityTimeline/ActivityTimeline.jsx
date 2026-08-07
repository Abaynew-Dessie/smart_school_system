import React from 'react';
import { UserCheck, Megaphone, BookOpen, Shield, Clock } from 'lucide-react';
import styles from './ActivityTimeline.module.css';

export const ActivityTimeline = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'registration': return <UserCheck size={14} className={styles.iconGreen} />;
      case 'announcement': return <Megaphone size={14} className={styles.iconAmber} />;
      case 'academic': return <BookOpen size={14} className={styles.iconBlue} />;
      default: return <Shield size={14} className={styles.iconPurple} />;
    }
  };

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Recent System Activities</h3>
      <div className={styles.timeline}>
        {activities.map((act) => (
          <div key={act.id} className={styles.item}>
            <div className={styles.iconDot}>
              {getActivityIcon(act.type)}
            </div>
            <div className={styles.content}>
              <span className={styles.user}>{act.user}</span>
              <p className={styles.actionText}>{act.action}</p>
              <span className={styles.time}><Clock size={10} /> {act.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};