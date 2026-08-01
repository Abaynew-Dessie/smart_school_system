import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { academicsData } from '../../data/academicsData';

import { AcademicApproach } from '../../components/Academics/AcademicApproach/AcademicApproach';
import { AcademicPrograms } from '../../components/Academics/AcademicPrograms/AcademicPrograms';
import { CurriculumHighlights } from '../../components/Academics/CurriculumHighlights/CurriculumHighlights';
import { AcademicFacilities } from '../../components/Academics/AcademicFacilities/AcademicFacilities';

import styles from './AcademicsPage.module.css';

export const AcademicsPage = () => {
  return (
    <div className={styles.academicsPage}>
      {/* Hero Banner */}
      <section className={styles.heroBanner}>
        <div className={styles.bannerContainer}>
          <nav className={styles.breadcrumb}>
            <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link> <ChevronRight size={14} /> <span>Academics</span>
          </nav>
          <h1 className={styles.pageTitle}>{academicsData.hero.title}</h1>
          <p className={styles.pageSubtitle}>{academicsData.hero.subtitle}</p>
        </div>
      </section>

      {/* Main Assembly */}
      <div className={styles.mainContainer}>
        <AcademicApproach data={academicsData.approach} />
        <AcademicPrograms data={academicsData.programs} />
        <CurriculumHighlights data={academicsData.highlights} />
        <AcademicFacilities data={academicsData.facilities} />

        {/* CTA Banner */}
        <section className={styles.ctaBanner}>
          <div>
            <h3>{academicsData.cta.title}</h3>
            <p>{academicsData.cta.description}</p>
          </div>
          <button className={styles.ctaBtn}>{academicsData.cta.buttonText}</button>
        </section>
      </div>
    </div>
  );
};