import React from 'react';
import { Award, BookOpen, Trophy, Star } from 'lucide-react';
import styles from './GradeSummary.module.css';

export const GradeSummary = ({ summary }) => {
  return (
    <div className={styles.grid}>
      <div className={`${styles.card} ${styles.primaryCard}`}>
        <div className={styles.cardHeader}>
          <span>Cumulative GPA</span>
          <Award size={20} className={styles.iconPrimary} />
        </div>
        <div className={styles.cardValue}>
          {summary.gpa} <span className={styles.subBadge}>Grade {summary.gpaGrade}</span>
        </div>
        <span className={styles.cardSubtext}>Scale: 4.0 Max</span>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span>Total Credits Earned</span>
          <BookOpen size={20} className={styles.iconSuccess} />
        </div>
        <div className={styles.cardValue}>{summary.totalCredits}</div>
        <span className={styles.cardSubtext}>Completed Units</span>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span>Class Rank</span>
          <Trophy size={20} className={styles.iconWarning} />
        </div>
        <div className={styles.cardValue}>{summary.classRank}</div>
        <span className={styles.cardSubtext}>Top 5% Cohort</span>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span>Academic Standing</span>
          <Star size={20} className={styles.iconInfo} />
        </div>
        <div className={styles.cardValueText}>{summary.standing}</div>
        <span className={styles.cardSubtext}>Good Standing</span>
      </div>
    </div>
  );
};