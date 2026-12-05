import React from 'react';
import { BookOpen, TrendingUp } from 'lucide-react';
import styles from './SubjectOverview.module.css';

export const SubjectOverview = ({ subjects, selectedSubjectId, onSelectSubject }) => {
  return (
    <div className={styles.container}>
      <h3 className={styles.sectionTitle}>
        <BookOpen size={18} /> Enrolled Subjects
      </h3>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Code</th>
            <th>Subject</th>
            <th>Teacher</th>
            <th>Credits</th>
            <th>Term</th>
            <th>Attendance</th>
            <th>Progress</th>
            <th>Final Grade</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((subj) => {
            const isSelected = subj.id === selectedSubjectId;

            return (
              <tr
                key={subj.id}
                className={`${styles.row} ${isSelected ? styles.selectedRow : ''}`}
                onClick={() => onSelectSubject(subj.id)}
              >
                <td><span className={styles.codeBadge}>{subj.code}</span></td>
                <td><strong>{subj.name}</strong></td>
                <td>{subj.teacher}</td>
                <td>{subj.credits}</td>
                <td>{subj.term}</td>
                <td>{subj.attendance}</td>
                <td>
                  <span className={styles.progressTag}>
                    <TrendingUp size={12} /> {subj.progressStatus}
                  </span>
                </td>
                <td>
                  <span className={styles.gradeBadge}>
                    {subj.finalGrade} ({subj.overallPercentage}%)
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
