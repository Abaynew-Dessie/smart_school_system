import React from 'react';
import styles from './StatCard.module.css';

export const StatCard = ({
  label,
  value,
  icon: Icon,
  trend,
  trendDirection = 'positive',
  className = '',
}) => {
  return (
    <div className={`${styles.card} ${className}`}>
      <div>
        <p className={styles.label}>{label}</p>
        <h4 className={styles.value}>{value}</h4>
        {trend && (
          <span
            className={`${styles.trend} ${
              trendDirection === 'positive' ? styles.positive : styles.negative
            }`}
          >
            {trend}
          </span>
        )}
      </div>
      {Icon && (
        <div className={styles.iconBox}>
          <Icon size={24} aria-hidden="true" />
        </div>
      )}
    </div>
  );
};