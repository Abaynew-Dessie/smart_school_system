import React from "react";
import styles from "./TeacherProfile.module.css";

export const ProfileDetailRow = ({ label, value, Icon }) => (
  <div className={styles.infoRow}>
    <div className={styles.infoIcon}>
      <Icon size={15} />
    </div>
    <div className={styles.infoValueWrap}>
      <span className={styles.infoLabel}>{label}</span>
      <span className={styles.infoValue}>{value || "—"}</span>
    </div>
  </div>
);

export default ProfileDetailRow;
