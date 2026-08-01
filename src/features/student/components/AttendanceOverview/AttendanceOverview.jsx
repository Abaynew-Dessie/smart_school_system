import React from 'react';
import styles from './AttendanceOverview.module.css';

export const AttendanceOverview = ({ data }) => {
  if (!data) return null;

  const trend = data.trend || [
    { label: 'Apr 29', percentage: 80 },
    { label: 'Apr 6', percentage: 60 },
    { label: 'May 13', percentage: 75 },
    { label: 'May 20', percentage: 90 },
    { label: 'May 24', percentage: 95 }
  ];

  const points = trend.map((p, i) => {
    const step = trend.length > 1 ? 360 / (trend.length - 1) : 0;
    return {
      x: 20 + i * step,
      y: 110 - (p.percentage / 100) * 90
    };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L 380 110 L 20 110 Z`;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Attendance Overview</h3>
        <select className={styles.select}>
          <option>This Month</option>
          <option>This Semester</option>
          <option>Full Year</option>
        </select>
      </div>

      <div className={styles.mainStat}>
        <h2>{data.percentage}</h2>
        <span>{data.label}</span>
      </div>

      {/* SVG Chart Line Representation */}
      <div className={styles.chartWrapper}>
        <svg viewBox="0 0 400 120" className={styles.chartSvg}>
          {/* Grid lines */}
          <line x1="0" y1="20" x2="400" y2="20" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="0" y1="50" x2="400" y2="50" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="0" y1="80" x2="400" y2="80" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="0" y1="110" x2="400" y2="110" stroke="#f1f5f9" strokeWidth="1" />

          {/* Area Fill Gradient */}
          <defs>
            <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          <path d={areaPath} fill="url(#attendanceGradient)" />

          {/* Line Path */}
          <path
            d={linePath}
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Data Points */}
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="4" fill="#2563eb" />
          ))}
        </svg>

        <div className={styles.xLabels}>
          {trend.map((p, i) => (
            <span key={i}>{p.label}</span>
          ))}
        </div>
      </div>

      {/* Summary Footer Cards */}
      <div className={styles.summaryGrid}>
        {data.counts.map((item, index) => (
          <div key={index} className={styles.summaryCard}>
            <span className={styles.cardLabel}>{item.label}</span>
            <h4 className={`${styles.cardValue} ${styles[item.color]}`}>{item.val}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};