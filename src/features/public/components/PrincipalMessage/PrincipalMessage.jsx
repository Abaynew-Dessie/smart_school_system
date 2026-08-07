import React from 'react';
import { Link } from 'react-router-dom';
import { landingData } from '../../data/landingData';
import styles from './PrincipalMessage.module.css';

export const PrincipalMessage = () => {
  const { principal } = landingData;
  return (
    <div className={styles.card}>
      <img
        src={principal.image}
        alt="Principal"
        className={styles.image}
      />
      <div className={styles.content}>
        <span className={styles.badge}>{principal.badge}</span>
        <h3 className={styles.title}>{principal.title}</h3>
        <p className={styles.text}>
          {principal.text}
        </p>
        <div className={styles.footer}>
          <div>
            <div className={styles.name}>{principal.name}</div>
            <div className={styles.role}>{principal.role}</div>
          </div>
          <Link to="/about" className={styles.moreBtn}>
            {principal.moreBtnText} →
          </Link>
        </div>
      </div>
    </div>
  );
};
