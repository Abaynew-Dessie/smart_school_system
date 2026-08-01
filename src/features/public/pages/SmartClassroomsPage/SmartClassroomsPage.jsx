import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft, Monitor, Tablet, Wifi, Users, Check } from 'lucide-react';
import { academicsData } from '../../data/academicsData';
import styles from './SmartClassroomsPage.module.css';

const featureIcons = [Monitor, Tablet, Wifi, Users];

export const SmartClassroomsPage = () => {
  const { smartClassrooms } = academicsData;

  return (
    <div className={styles.page}>
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={14} />
            <Link to="/academics" style={{ color: 'inherit', textDecoration: 'none' }}>Academics</Link>
            <ChevronRight size={14} />
            <span>Smart Classrooms</span>
          </nav>
          <h1 className={styles.pageTitle}>{smartClassrooms.hero.title}</h1>
          <p className={styles.pageSubtitle}>{smartClassrooms.hero.subtitle}</p>
        </div>
      </section>

      <div className={styles.mainContainer}>
        <Link to="/academics" className={styles.backLink}>
          <ArrowLeft size={14} /> Back to Academics
        </Link>

        <div className={styles.heroImage}>
          <img src={smartClassrooms.image} alt="Smart Classrooms" />
        </div>

        <section className={styles.overview}>
          <h2>{smartClassrooms.overview.title}</h2>
          <p>{smartClassrooms.overview.description}</p>
        </section>

        <section className={styles.statsRow}>
          {smartClassrooms.stats.map((stat, idx) => (
            <div key={idx} className={styles.statCard}>
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </section>

        <section className={styles.featuresSection}>
          <h2 className={styles.sectionTitle}>What's Inside Our Smart Classrooms</h2>
          <div className={styles.featuresGrid}>
            {smartClassrooms.features.map((feature, idx) => {
              const Icon = featureIcons[idx] || Monitor;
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
            {smartClassrooms.highlights.map((item, idx) => (
              <li key={idx}>
                <Check size={16} className={styles.checkIcon} />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.ctaBanner}>
          <div>
            <h3>{smartClassrooms.cta.title}</h3>
            <p>{smartClassrooms.cta.description}</p>
          </div>
          <Link to="/contact" className={styles.ctaBtn}>{smartClassrooms.cta.buttonText}</Link>
        </section>
      </div>
    </div>
  );
};

export default SmartClassroomsPage;
