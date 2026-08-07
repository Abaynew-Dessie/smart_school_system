import React from 'react';
import { CheckCircle2, XCircle, Clock } from 'lucide-react';
import styles from './AttendanceOverview.module.css';

export const AttendanceOverview = ({ summary }) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.title}>School-Wide Attendance Statistics</h3>
          <p className={styles.subtitle}>Daily presence tracking and weekly trend</p>
        </div>
        <span className={styles.overallRate}>{summary.overallPresent} Avg Rate</span>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <CheckCircle2 size={18} className={styles.greenText} />
          <div>
            <span className={styles.statCount}>{summary.presentToday}</span>
            <span className={styles.statLabel}>Present Today</span>
          </div>
        </div>

        <div className={styles.statBox}>
          <XCircle size={18} className={styles.redText} />
          <div>
            <span className={styles.statCount}>{summary.absentToday}</span>
            <span className={styles.statLabel}>Absent Today</span>
          </div>
        </div>

        <div className={styles.statBox}>
          <Clock size={18} className={styles.amberText} />
          <div>
            <span className={styles.statCount}>{summary.lateToday}</span>
            <span className={styles.statLabel}>Late Arrivals</span>
          </div>
        </div>
      </div>

      <div className={styles.chartContainer}>
        <h4 className={styles.chartTitle}>Weekly Attendance Trend (%)</h4>
        <div className={styles.bars}>
          {summary.weeklyBreakdown.map((item) => (
            <div key={item.day} className={styles.barCol}>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{ height: `${item.present}%` }} />
              </div>
              <span className={styles.barLabel}>{item.day}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};