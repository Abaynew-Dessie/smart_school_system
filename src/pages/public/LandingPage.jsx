import React from 'react';
import { TopBar } from '../../features/public/components/TopBar/TopBar';
import { Navbar } from '../../features/public/components/NavBar/NavBar';
import { HeroSection } from '../../features/public/components/HeroSection/HeroSection';
import { StatBanner } from '../../features/public/components/StatBanner/StatBanner';
import { AnnouncementsSection } from '../../features/public/components/AnnouncementsSection/AnnouncementsSection';
import { FeatureGrid } from '../../features/public/components/FeatureGrid/FeatureGrid';
import { PrincipalMessage } from '../../features/public/components/PrincipalMessage/PrincipalMessage';
import { EventsAndNews } from '../../features/public/components/EventsAndNews/EventsAndNews';
import { Footer } from '../../features/public/components/Footer/Footer';
import styles from './LandingPage.module.css';

export const LandingPage = () => {
  return (
    <div className={styles.pageWrapper}>
      <TopBar />
      <Navbar />
      <HeroSection />
      <main className={styles.mainContent}>
        <StatBanner />
        <AnnouncementsSection />
        <FeatureGrid />
        <div className={styles.bottomSectionGrid}>
          <PrincipalMessage />
          <EventsAndNews />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;