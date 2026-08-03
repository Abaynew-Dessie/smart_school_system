import React from 'react';
import styles from './SchoolProfileTab.module.css';

export const SchoolProfileTab = ({ profile, onChange }) => {
  return (
    <div className={styles.formGrid}>
      <div className={styles.field}>
        <label>Institution Name</label>
        <input
          type="text"
          value={profile.schoolName}
          onChange={(e) => onChange('schoolName', e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label>School Code</label>
        <input
          type="text"
          value={profile.schoolCode}
          onChange={(e) => onChange('schoolCode', e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label>Official Contact Email</label>
        <input
          type="email"
          value={profile.email}
          onChange={(e) => onChange('email', e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label>Contact Phone</label>
        <input
          type="text"
          value={profile.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          required
        />
      </div>
      <div className={styles.field}>
        <label>Principal / Head Administrator</label>
        <input
          type="text"
          value={profile.principalName}
          onChange={(e) => onChange('principalName', e.target.value)}
          required
        />
      </div>
      <div className={styles.fieldFull}>
        <label>Institution Campus Address</label>
        <input
          type="text"
          value={profile.address}
          onChange={(e) => onChange('address', e.target.value)}
          required
        />
      </div>
    </div>
  );
};