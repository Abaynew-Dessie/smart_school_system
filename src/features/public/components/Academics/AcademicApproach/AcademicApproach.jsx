import React from 'react';
import { BookOpen, UserCheck, Sparkles, Trophy } from 'lucide-react';
import styles from './AcademicApproach.module.css';

export const AcademicApproach = ({ data }) => {
  if (!data) return null;

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen size={24} />;
      case 'UserCheck': return <UserCheck size={24} />;
      case 'Sparkles': return <Sparkles size={24} />;
      case 'Trophy': return <Trophy size={24} />;
      default: return <BookOpen size={24} />;
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2>{data.title}</h2>
        <p>{data.description}</p>
      </div>

      <div className={styles.grid}>
        {data.cards.map((card) => (
          <div key={card.id} className={styles.card}>
            <div className={styles.iconBox}>{getIcon(card.icon)}</div>
            <h3>{card.title}</h3>
            <p className={styles.desc}>{card.desc}</p>
            <div className={styles.more}>
              <p>{card.more}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
