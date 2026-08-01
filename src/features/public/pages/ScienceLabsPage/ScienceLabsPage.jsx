import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft, Atom, FlaskConical, Microscope, ShieldCheck, Check } from 'lucide-react';
import { academicsData } from '../../data/academicsData';
import styles from './ScienceLabsPage.module.css';

const featureIcons = [Atom, FlaskConical, Microscope, ShieldCheck];

export const ScienceLabsPage = () => {
  const { scienceLabs } = academicsData;

  return (
    <div className={styles.page}>
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={14} />
            <Link to="/academics" style={{ color: 'inherit', textDecoration: 'none' }}>Academics</Link>
            <ChevronRight size={14} />
            <span>Science Labs</span>
          </nav>
          <h1 className={styles.pageTitle}>{scienceLabs.hero.title}</h1>
          <p className={styles.pageSubtitle}>{scienceLabs.hero.subtitle}</p>
        </div>
      </section>

      <div className={styles.mainContainer}>
        <Link to="/academics" className={styles.backLink}>
          <ArrowLeft size={14} /> Back to Academics
        </Link>

        <div className={styles.heroImage}>
          <img src={scienceLabs.image} alt="Science Labs" />
        </div>

        <section className={styles.overview}>
          <h2>{scienceLabs.overview.title}</h2>
          <p>{scienceLabs.overview.description}</p>
        </section>

        <section className={styles.statsRow}>
          {scienceLabs.stats.map((stat, idx) => (
            <div key={idx} className={styles.statCard}>
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </section>

        <section className={styles.featuresSection}>
          <h2 className={styles.sectionTitle}>Our Laboratory Facilities</h2>
          <div className={styles.featuresGrid}>
            {scienceLabs.features.map((feature, idx) => {
              const Icon = featureIcons[idx] || FlaskConical;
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
            {scienceLabs.highlights.map((item, idx) => (
              <li key={idx}>
                <Check size={16} className={styles.checkIcon} />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.ctaBanner}>
          <div>
            <h3>{scienceLabs.cta.title}</h3>
            <p>{scienceLabs.cta.description}</p>
          </div>
          <Link to="/contact" className={styles.ctaBtn}>{scienceLabs.cta.buttonText}</Link>
        </section>
      </div>
    </div>
  );
};

export default ScienceLabsPage;
