import React from "react";
import { User } from "lucide-react";
import styles from "./TeacherProfile.module.css";

export const AboutMeCard = ({ bio }) => (
  <div className={styles.card}>
    <div className={styles.cardHeader}>
      <User size={16} className={styles.cardIcon} />
      <h3 className={styles.cardTitle}>About Me</h3>
    </div>
    <p className={styles.bioText}>{bio}</p>
  </div>
);

export default AboutMeCard;
