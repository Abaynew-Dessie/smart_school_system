import React from 'react';
import styles from './AcademicRulesTab.module.css';

export const AcademicRulesTab = ({ rules, onChange }) => {
  return (
    <div className={styles.formGrid}>
      <div className={styles.field}>
        <label>Current Academic Year</label>
        <input
          type="text"
          value={rules.activeAcademicYear}
          onChange={(e) => onChange('activeAcademicYear', e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label>Active Term / Semester</label>
        <input
          type="text"
          value={rules.activeSemester}
          onChange={(e) => onChange('activeSemester', e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label>Global Grading System</label>
        <select
          value={rules.gradingScale}
          onChange={(e) => onChange('gradingScale', e.target.value)}
        >
          <option value="Letter Grade (A, B, C, D, F)">Letter Grade (A, B, C, D, F)</option>
          <option value="Percentage (0-100%)">Percentage (0-100%)</option>
          <option value="GPA (4.0 Scale)">GPA (4.0 Scale)</option>
        </select>
      </div>
      <div className={styles.field}>
        <label>Minimum Passing Grade (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          value={rules.passingGradePercentage}
          onChange={(e) => onChange('passingGradePercentage', Number(e.target.value))}
          required
        />
      </div>
      <div className={styles.fieldFull}>
        <label>Attendance Warning Threshold (%)</label>
        <input
          type="number"
          min="0"
          max="100"
          value={rules.attendanceWarningThreshold}
          onChange={(e) => onChange('attendanceWarningThreshold', Number(e.target.value))}
          required
        />
        <span className={styles.hint}>
          Students falling below this attendance percentage will be flagged for chronic absenteeism.
        </span>
      </div>
    </div>
  );
};