import React, { useState } from 'react';

// Data
import { initialAcademicRecordsData } from '../../data/studentAcademicRecordsData';
import { initialGradesData } from '../../data/studentGradesData';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Components
import { GradeSummary } from '../../components/Grades/GradeSummary/GradeSummary';
import { SubjectOverview } from '../../components/AcademicRecords/SubjectOverview/SubjectOverview';
import { AssessmentScores } from '../../components/AcademicRecords/AssessmentScores/AssessmentScores';
import { ReportCards } from '../../components/AcademicRecords/ReportCards/ReportCards';

import styles from './StudentAcademicRecordsPage.module.css';

export const StudentAcademicRecordsPage = () => {
  const [data] = useState(initialAcademicRecordsData);
  const [gradesData] = useState(initialGradesData);
  const [selectedSubjectId, setSelectedSubjectId] = useState(data.enrolledSubjects[0].id);

  const activeSubject = data.enrolledSubjects.find((s) => s.id === selectedSubjectId);

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Academic Records & Assessment Results</h2>
            <p>Review your overall performance, enrolled subjects, transcripts, and official report cards.</p>
          </div>

          <GradeSummary summary={gradesData.summary} />

          <SubjectOverview
            subjects={data.enrolledSubjects}
            selectedSubjectId={selectedSubjectId}
            onSelectSubject={setSelectedSubjectId}
          />

          <AssessmentScores subject={activeSubject} />

          <ReportCards reportCards={data.reportCards} studentName={studentDashboardData.student.name} />
        </main>
      </div>
    </div>
  );
};