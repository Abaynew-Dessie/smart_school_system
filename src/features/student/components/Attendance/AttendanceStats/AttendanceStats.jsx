import React from 'react';
import { CalendarCheck, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import styles from './AttendanceStats.module.css';

export const AttendanceStats = ({ stats }) => {
  return (
    <div className={styles.statsGrid}>
      <div className={`${styles.card} ${styles.primaryCard}`}>
        <div className={styles.cardHeader}>
          <span>Overall Attendance</span>
          <CalendarCheck size={20} className={styles.iconPrimary} />
        </div>
        <div className={styles.cardValue}>{stats.overallPercentage}%</div>
        <span className={styles.cardSubtext}>Target: 90% or above</span>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span>Days Present</span>
          <CheckCircle2 size={20} className={styles.iconSuccess} />
        </div>
        <div className={styles.cardValue}>{stats.presentDays}</div>
        <span className={styles.cardSubtext}>This Month</span>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span>Days Absent</span>
          <XCircle size={20} className={styles.iconDanger} />
        </div>
        <div className={styles.cardValue}>{stats.absentDays}</div>
        <span className={styles.cardSubtext}>1 Unexcused</span>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span>Days Late</span>
          <Clock size={20} className={styles.iconWarning} />
        </div>
        <div className={styles.cardValue}>{stats.lateDays}</div>
        <span className={styles.cardSubtext}>0 Tardy records</span>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <span>Excused Leave</span>
          <AlertCircle size={20} className={styles.iconInfo} />
        </div>
        <div className={styles.cardValue}>{stats.excusedDays}</div>
        <span className={styles.cardSubtext}>Medical / Approved</span>
      </div>
    </div>
  );
};