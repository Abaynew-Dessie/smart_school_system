import React from 'react';
import styles from './SkeletonLoader.module.css';

export const SkeletonLoader = ({ count = 3, height = 24 }) => {
  return (
    <div>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={styles.skeleton} style={{ height: `${height}px` }} />
      ))}
    </div>
  );
};