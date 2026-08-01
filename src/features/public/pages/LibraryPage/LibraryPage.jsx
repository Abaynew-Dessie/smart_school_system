import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft, BookOpen, Monitor, BookMarked, UserRound, Check, Clock } from 'lucide-react';
import { academicsData } from '../../data/academicsData';
import styles from './LibraryPage.module.css';

const featureIcons = [BookOpen, Monitor, BookMarked, UserRound];

export const LibraryPage = () => {
  const { library } = academicsData;

  return (
    <div className={styles.page}>
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
            <ChevronRight size={14} />
            <Link to="/academics" style={{ color: 'inherit', textDecoration: 'none' }}>Academics</Link>
            <ChevronRight size={14} />
            <span>Library</span>
          </nav>
          <h1 className={styles.pageTitle}>{library.hero.title}</h1>
          <p className={styles.pageSubtitle}>{library.hero.subtitle}</p>
        </div>
      </section>

      <div className={styles.mainContainer}>
        <Link to="/academics" className={styles.backLink}>
          <ArrowLeft size={14} /> Back to Academics
        </Link>

        <div className={styles.heroImage}>
          <img src={library.image} alt="Library" />
        </div>

        <section className={styles.overview}>
          <h2>{library.overview.title}</h2>
          <p>{library.overview.description}</p>
        </section>

        <section className={styles.statsRow}>
          {library.stats.map((stat, idx) => (
            <div key={idx} className={styles.statCard}>
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </section>

        <section className={styles.featuresSection}>
          <h2 className={styles.sectionTitle}>What the Library Offers</h2>
          <div className={styles.featuresGrid}>
            {library.features.map((feature, idx) => {
              const Icon = featureIcons[idx] || BookOpen;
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
            {library.highlights.map((item, idx) => (
              <li key={idx}>
                <Check size={16} className={styles.checkIcon} />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.hoursSection}>
          <div className={styles.hoursHeader}>
            <Clock size={22} />
            <h2>{library.workingHours.title}</h2>
          </div>
          <ul className={styles.hoursList}>
            {library.workingHours.days.map((item, idx) => (
              <li key={idx}>
                <span className={styles.hoursDay}>{item.day}</span>
                <span className={styles.hoursTime}>{item.hours}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.ctaBanner}>
          <div>
            <h3>{library.cta.title}</h3>
            <p>{library.cta.description}</p>
          </div>
          <Link to="/contact" className={styles.ctaBtn}>{library.cta.buttonText}</Link>
        </section>
      </div>
    </div>
  );
};

export default LibraryPage;
