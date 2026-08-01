import React from 'react';
import styles from './AcademicPrograms.module.css';

export const AcademicPrograms = ({ data }) => {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2>{data.title}</h2>
        <p>{data.subtitle}</p>
      </div>

      <div className={styles.grid}>
        {data.items.map((item) => (
          <div key={item.id} className={styles.programCard}>
            <img src={item.image} alt={item.title} />
            <div className={styles.cardContent}>
              <h4>{item.title}</h4>
              <span>{item.grade}</span>
              <div className={styles.more}>
                <p>{item.more}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
