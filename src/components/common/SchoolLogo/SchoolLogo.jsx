import React from 'react';
import styles from './SchoolLogo.module.css';

export const SchoolLogo = ({ size = 24, className = '', alt = 'Smart High School' }) => (
  <img
    src="/School-icon.png"
    alt={alt}
    width={size}
    height={size}
    className={`${styles.logo} ${className}`}
    draggable={false}
  />
);
