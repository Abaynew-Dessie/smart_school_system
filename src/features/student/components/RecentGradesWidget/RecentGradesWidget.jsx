import React from 'react';
import { Link } from 'react-router-dom';
import styles from './RecentGradesWidget.module.css';

export const RecentGradesWidget = ({ grades }) => {
  if (!grades) return null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Recent Grades</h3>
        <Link to="/student/academic-records" className={styles.linkBtn}>View All</Link>
      </div>

      <div className={styles.list}>
        {grades.map((item) => (
          <div key={item.id} className={styles.row}>
            <div className={styles.infoGroup}>
              <h4 className={styles.subject}>{item.subject}</h4>
              <span className={styles.date}>{item.date}</span>
            </div>

            <div className={styles.scoreGroup}>
              <span className={styles.gradeBadge}>{item.grade}</span>
              <span className={styles.percentage}>{item.percentage}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};