import React, { useState } from 'react';

// Data
import { initialGradesData } from '../../data/studentGradesData';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Components
import { GradeSummary } from '../../components/Grades/GradeSummary/GradeSummary';
import { GradeTable } from '../../components/Grades/GradeTable/GradeTable';

import styles from './StudentGradesPage.module.css';

export const StudentGradesPage = () => {
  const [gradesData] = useState(initialGradesData);

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Grades & Academic Performance</h2>
            <p>Track your academic transcript, term grades, and subject-level breakdowns.</p>
          </div>

          <GradeSummary summary={gradesData.summary} />

          <GradeTable courses={gradesData.courses} terms={gradesData.terms} />
        </main>
      </div>
    </div>
  );
};