import React from 'react';
import styles from './MissionVision.module.css';

export const MissionVision = ({ data }) => {
  if (!data) return null;

  return (
    <section className={styles.section}>
      <div className={styles.missionGrid}>
        <div className={styles.imageWrapper}>
          <img src={data.image} alt="Students in science lab" />
        </div>
        <div className={styles.missionContent}>
          <div className={styles.missionBox}>
            <h3>{data.missionTitle}</h3>
            <p>{data.missionText}</p>
          </div>
          <div className={styles.missionBox}>
            <h3>{data.visionTitle}</h3>
            <p>{data.visionText}</p>
          </div>
        </div>
      </div>
    </section>
  );
};