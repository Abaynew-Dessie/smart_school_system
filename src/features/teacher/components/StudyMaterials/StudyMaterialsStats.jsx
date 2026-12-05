import { BookOpen, FolderOpen, HardDrive } from "lucide-react";
import styles from "./StudyMaterials.module.css";

export const StudyMaterialsStats = ({ totalMaterials, classCount, totalSize }) => {
  return (
    <div className={styles.statsRow}>
      <div className={styles.statCard}>
        <div className={`${styles.statIcon} ${styles.iconBlue}`}>
          <BookOpen size={18} />
        </div>
        <div className={styles.statInfo}>
          <span className={styles.statValue}>{totalMaterials}</span>
          <span className={styles.statLabel}>Total Materials</span>
        </div>
      </div>
      <div className={styles.statCard}>
        <div className={`${styles.statIcon} ${styles.iconGreen}`}>
          <FolderOpen size={18} />
        </div>
        <div className={styles.statInfo}>
          <span className={styles.statValue}>{classCount}</span>
          <span className={styles.statLabel}>Classes Covered</span>
        </div>
      </div>
      <div className={styles.statCard}>
        <div className={`${styles.statIcon} ${styles.iconPurple}`}>
          <HardDrive size={18} />
        </div>
        <div className={styles.statInfo}>
          <span className={styles.statValue}>{totalSize}</span>
          <span className={styles.statLabel}>Total Storage</span>
        </div>
      </div>
    </div>
  );
};

export default StudyMaterialsStats;
