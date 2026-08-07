import React from 'react';
import styles from './AttendanceChart.module.css';

export const AttendanceChart = ({ trendData, selectedMonth, onMonthChange }) => {
  return (
    <div className={styles.chartCard}>
      <div className={styles.chartHeader}>
        <div>
          <h3>Attendance Trend Overview</h3>
          <p>Track your weekly attendance percentage fluctuations</p>
        </div>
        <select
          value={selectedMonth}
          onChange={(e) => onMonthChange(e.target.value)}
          className={styles.selectDropdown}
        >
          <option value="This Month">This Month</option>
          <option value="Previous Month">Previous Month</option>
          <option value="This Term">This Term</option>
        </select>
      </div>

      <div className={styles.barGraphContainer}>
        {trendData.map((item, idx) => (
          <div key={idx} className={styles.barColumn}>
            <div className={styles.barTrack}>
              <div
                className={styles.barFill}
                style={{ height: `${item.percentage}%` }}
              >
                <span className={styles.barTooltip}>{item.percentage}%</span>
              </div>
            </div>
            <span className={styles.barLabel}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};