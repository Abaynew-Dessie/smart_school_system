import React from 'react';
import { TrendingUp, Calendar, FileText, BookOpen, Star } from 'lucide-react';
import styles from './StatCards.module.css';

export const StatCards = ({ stats }) => {
  const getStatIcon = (type) => {
    switch (type) {
      case 'gpa': return <TrendingUp size={20} className={styles.blueIcon} />;
      case 'attendance': return <Calendar size={20} className={styles.greenIcon} />;
      case 'assignments': return <FileText size={20} className={styles.orangeIcon} />;
      case 'exams': return <BookOpen size={20} className={styles.purpleIcon} />;
      case 'conduct': return <Star size={20} className={styles.emeraldIcon} />;
      default: return <TrendingUp size={20} />;
    }
  };

  return (
    <div className={styles.cardsGrid}>
      {stats?.map((stat) => (
        <div key={stat.id} className={styles.card}>
          <div className={styles.content}>
            <span className={styles.title}>{stat.title}</span>
            <h3 className={styles.value}>{stat.value}</h3>
            <span className={`${styles.subtitle} ${styles[stat.type]}`}>{stat.subtitle}</span>
          </div>
          <div className={`${styles.iconBox} ${styles[`bg_${stat.type}`]}`}>
            {getStatIcon(stat.type)}
          </div>
        </div>
      ))}
    </div>
  );
};