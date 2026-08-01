import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft, Cpu, Code2, Wrench, ShieldCheck, Check } from 'lucide-react';
import { academicsData } from '../../data/academicsData';
import styles from './ComputerLabsPage.module.css';

const featureIcons = [Cpu, Code2, Wrench, ShieldCheck];

export const ComputerLabsPage = () => {
  const { computerLabs } = academicsData;

  return (
    <div className={styles.page}>
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={14} />
            <Link to="/academics" style={{ color: 'inherit', textDecoration: 'none' }}>Academics</Link>
            <ChevronRight size={14} />
            <span>Computer Labs</span>
          </nav>
          <h1 className={styles.pageTitle}>{computerLabs.hero.title}</h1>
          <p className={styles.pageSubtitle}>{computerLabs.hero.subtitle}</p>
        </div>
      </section>

      <div className={styles.mainContainer}>
        <Link to="/academics" className={styles.backLink}>
          <ArrowLeft size={14} /> Back to Academics
        </Link>

        <div className={styles.heroImage}>
          <img src={computerLabs.image} alt="Computer Labs" />
        </div>

        <section className={styles.overview}>
          <h2>{computerLabs.overview.title}</h2>
          <p>{computerLabs.overview.description}</p>
        </section>

        <section className={styles.statsRow}>
          {computerLabs.stats.map((stat, idx) => (
            <div key={idx} className={styles.statCard}>
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </section>

        <section className={styles.featuresSection}>
          <h2 className={styles.sectionTitle}>Our Computer Lab Facilities</h2>
          <div className={styles.featuresGrid}>
            {computerLabs.features.map((feature, idx) => {
              const Icon = featureIcons[idx] || Cpu;
              return (
                <div key={idx} className={styles.featureCard}>
                  <div className={styles.featureIcon}>
                    <Icon size={22} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className={styles.highlightsSection}>
          <h2 className={styles.sectionTitle}>Key Highlights</h2>
          <ul className={styles.highlightsList}>
            {computerLabs.highlights.map((item, idx) => (
              <li key={idx}>
                <Check size={16} className={styles.checkIcon} />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.ctaBanner}>
          <div>
            <h3>{computerLabs.cta.title}</h3>
            <p>{computerLabs.cta.description}</p>
          </div>
          <Link to="/contact" className={styles.ctaBtn}>{computerLabs.cta.buttonText}</Link>
        </section>
      </div>
    </div>
  );
};

export default ComputerLabsPage;
