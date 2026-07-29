import React from 'react';
import styles from './PrincipalMessage.module.css';

export const PrincipalMessage = () => {
  return (
    <div className={styles.card}>
      <img
        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300"
        alt="Principal"
        className={styles.image}
      />
      <div className={styles.content}>
        <span className={styles.badge}>About Our School</span>
        <h3 className={styles.title}>A Community of Learners and Leaders</h3>
        <p className={styles.text}>
          At Smart High School, we believe every student has the potential to achieve greatness through quality education and strong values.
        </p>
        <div className={styles.footer}>
          <div>
            <div className={styles.name}>Dr. Michael Anderson</div>
            <div className={styles.role}>Principal</div>
          </div>
          <button className={styles.moreBtn}>
            More About Us →
          </button>
        </div>
      </div>
    </div>
  );
};