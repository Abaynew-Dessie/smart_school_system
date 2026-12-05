import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { landingData } from '../../data/landingData';
import styles from './HeroSection.module.css';

export const HeroSection = () => {
  const { hero } = landingData;
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <span className={styles.subTitle}>{hero.subtitle}</span>
        <h2 className={styles.title}>{hero.title}</h2>
        <p className={styles.description}>
          {hero.description}
        </p>
        <div className={styles.actions}>
          <button className={styles.discoverBtn}>
            {hero.discoverBtnText} <ArrowRight size={16} />
          </button>
          <button className={styles.videoBtn}>
            <Play size={16} /> {hero.videoBtnText}
          </button>
        </div>
      </div>
    </section>
  );
};
