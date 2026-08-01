import React from 'react';
import { User, Shield } from 'lucide-react';
import styles from './AcademicDetailsSection.module.css';

export const AcademicDetailsSection = ({ profile, academic, guardian }) => {
  return (
    <div className={styles.gridTwo}>
      {/* Personal Bio */}
      <div className={styles.card}>
        <div className={styles.header}>
          <User size={16} className={styles.icon} />
          <h3>Personal Profile</h3>
        </div>
        <div className={styles.list}>
          <div className={styles.row}><span>Gender:</span> <strong>{profile.gender}</strong></div>
          <div className={styles.row}><span>Date of Birth:</span> <strong>{profile.dateOfBirth}</strong></div>
          <div className={styles.row}><span>Blood Group:</span> <strong>{profile.bloodGroup}</strong></div>
          <div className={styles.row}><span>Joining Date:</span> <strong>{profile.joiningDate}</strong></div>
        </div>
      </div>

      {/* Guardian Details */}
      <div className={styles.card}>
        <div className={styles.header}>
          <Shield size={16} className={styles.icon} />
          <h3>Guardian & Academic Info</h3>
        </div>
        <div className={styles.list}>
          <div className={styles.row}><span>Father's Name:</span> <strong>{guardian.fatherName}</strong></div>
          <div className={styles.row}><span>Mother's Name:</span> <strong>{guardian.motherName}</strong></div>
          <div className={styles.row}><span>Emergency Contact:</span> <strong>{guardian.emergencyContact}</strong></div>
          <div className={styles.row}><span>Academic Advisor:</span> <strong>{academic.advisor}</strong></div>
        </div>
      </div>
    </div>
  );
};