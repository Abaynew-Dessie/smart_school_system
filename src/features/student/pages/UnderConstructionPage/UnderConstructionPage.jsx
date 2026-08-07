import React from 'react';
import { Link } from 'react-router-dom';
import { Construction, ArrowLeft } from 'lucide-react';

import { studentDashboardData } from '../../data/studentDashboardData';

import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

import styles from './UnderConstructionPage.module.css';

export const UnderConstructionPage = ({ title }) => {
  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.titleSection}>
            <h2>{title}</h2>
            <p>Manage everything related to {title.toLowerCase()} in one place.</p>
          </div>

          <div className={styles.constructionCard}>
            <div className={styles.iconBox}>
              <Construction size={48} />
            </div>
            <h3>Under Construction</h3>
            <p>
              The <strong>{title}</strong> section is currently being built.
              Please check back soon for updates.
            </p>
            <Link to="/student" className={styles.backBtn}>
              <ArrowLeft size={16} /> Back to Dashboard
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
};
