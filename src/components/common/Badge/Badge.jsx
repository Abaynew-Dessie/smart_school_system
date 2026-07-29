import React from 'react';
import styles from './Badge.module.css';

export const Badge = ({ children, status = 'neutral', icon: Icon, className = '' }) => {
  const classes = [styles.badge, styles[status] || styles.neutral, className]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      {Icon && <Icon size={12} aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
};