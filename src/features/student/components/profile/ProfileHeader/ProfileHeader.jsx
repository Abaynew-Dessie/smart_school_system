import React from 'react';
import { GraduationCap, Award, ShieldCheck } from 'lucide-react';
import styles from './ProfileHeader.module.css';

export const ProfileHeader = ({ profile, academic }) => {
  return (
    <div className={styles.headerCard}>
      <div className={styles.banner} />
      <div className={styles.body}>
        <div className={styles.avatarWrapper}>
          <img src={profile.avatar} alt={profile.fullName} className={styles.avatar} />
        </div>

        <div className={styles.info}>
          <div className={styles.nameRow}>
            <h2>{profile.fullName}</h2>
            <span className={styles.badge}><ShieldCheck size={14} /> {academic.academicStatus}</span>
          </div>
          <p className={styles.subText}>
            <GraduationCap size={15} /> {profile.grade} • ID: <strong>{profile.studentId}</strong>
          </p>
        </div>

        <div className={styles.gpaBox}>
          <Award size={20} className={styles.awardIcon} />
          <div>
            <span className={styles.gpaVal}>{academic.currentAverage}</span>
            <span className={styles.gpaLabel}>Overall Average</span>
          </div>
        </div>
      </div>
    </div>
  );
};