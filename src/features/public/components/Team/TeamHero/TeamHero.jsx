import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Code2 } from 'lucide-react';
import styles from './TeamHero.module.css';

export const TeamHero = ({ data }) => {
  return (
    <section className={styles.hero}>
      <div className={styles.gridPattern} />
      <div className={styles.blobOne} />
      <div className={styles.blobTwo} />

      <div className={styles.container}>
        <nav className={styles.breadcrumb}>
          <Link to="/landing" className={styles.backLink}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
        </nav>

        <div className={styles.heroBadge}>
          <Code2 size={14} />
          <span>{data.badge}</span>
        </div>

        <h1 className={styles.title}>{data.title}</h1>
        <p className={styles.subtitle}>{data.subtitle}</p>
      </div>
    </section>
  );
};

export default TeamHero;
