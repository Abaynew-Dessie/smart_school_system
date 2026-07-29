import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import styles from './HeroSection.module.css';

export const HeroSection = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <span className={styles.subTitle}>Welcome to Smart High School</span>
        <h2 className={styles.title}>Shaping Future Leaders with Excellence</h2>
        <p className={styles.description}>
          We provide a nurturing environment that encourages academic excellence, personal growth, and a passion for lifelong learning.
        </p>
        <div className={styles.actions}>
          <button className={styles.discoverBtn}>
            Discover More <ArrowRight size={16} />
          </button>
          <button className={styles.videoBtn}>
            <Play size={16} /> Watch Our Video
          </button>
        </div>
      </div>
    </section>
  );
};