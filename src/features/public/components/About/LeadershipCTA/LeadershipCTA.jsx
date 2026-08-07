import React from 'react';
import styles from './LeadershipCTA.module.css';

export const LeadershipCTA = ({ data }) => {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.leadershipBox}>
        <h2>{data.title}</h2>
        <p>{data.description}</p>
        <button className={styles.meetTeamBtn}>{data.ctaLabel}</button>
      </div>
    </section>
  );
};