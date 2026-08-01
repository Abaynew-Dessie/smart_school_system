import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

// Central Mock Data
import { aboutData } from '../../data/aboutData';

// Modular Components
import { WhoWeAre } from '../../components/About/WhoWeAre/WhoWeAre';
import { MissionVision } from '../../components/About/MissionVision/MissionVision';
import { WhyChooseUs } from '../../components/About/WhyChooseUs/WhyChooseUs';
import { LeadershipCTA } from '../../components/About/LeadershipCTA/LeadershipCTA';

import styles from './AboutPage.module.css';

export const AboutPage = () => {
  return (
    <div className={styles.aboutPage}>
      {/* Hero Banner Header */}
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link> <ChevronRight size={14} /> <span>About Us</span>
          </nav>
          <h1 className={styles.pageTitle}>{aboutData.hero.title}</h1>
          <p className={styles.pageSubtitle}>{aboutData.hero.subtitle}</p>
        </div>
      </section>

      {/* Main Content Assembly */}
      <div className={styles.mainContainer}>
        <WhoWeAre data={aboutData.whoWeAre} stats={aboutData.stats} />
        <MissionVision data={aboutData.missionVision} />
        <WhyChooseUs data={aboutData.whyChooseUs} />
        <LeadershipCTA data={aboutData.leadership} />
      </div>
    </div>
  );
};