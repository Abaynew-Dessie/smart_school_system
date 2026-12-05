import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import styles from './WhyChooseUs.module.css';

export const WhyChooseUs = ({ data }) => {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.whyGrid}>
        <div className={styles.whyContent}>
          <h2>{data.title}</h2>
          <div className={styles.pointsGrid}>
            {data.points.map((point) => (
              <div key={point.id} className={styles.pointItem}>
                <CheckCircle2 size={18} className={styles.checkIcon} />
                <span>{point.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.buildingImageWrapper}>
          <img src={data.image} alt="Smart High School Building" />
        </div>
      </div>
    </section>
  );
};