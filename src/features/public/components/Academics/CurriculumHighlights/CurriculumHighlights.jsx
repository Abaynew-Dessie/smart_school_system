
import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import styles from './CurriculumHighlights.module.css';

export const CurriculumHighlights = ({ data }) => {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <h2>{data.title}</h2>
      <div className={styles.highlightsGrid}>
        {data.points.map((point, index) => (
          <div key={index} className={styles.item}>
            <CheckCircle2 size={18} className={styles.icon} />
            <span>{point}</span>
          </div>
        ))}
      </div>
    </section>
  );
};