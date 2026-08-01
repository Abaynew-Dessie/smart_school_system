import React from "react";
import {
  Users,
  CheckCircle,
  Clock,
  RotateCcw,
  Trophy,
} from "lucide-react";
import styles from "./AssignmentManagement.module.css";

export const SubmissionStats = ({ stats, gradedPct, avgGrade }) => {
  const statCards = [
    { label: "Total Submissions", value: stats.total, icon: Users, tone: styles.statBlue },
    { label: "Graded", value: stats.graded, icon: CheckCircle, tone: styles.statGreen },
    { label: "Pending Review", value: stats.pending, icon: Clock, tone: styles.statAmber },
    { label: "Returned", value: stats.returned, icon: RotateCcw, tone: styles.statRed },
  ];

  return (
    <>
      <div className={styles.statGrid}>
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className={styles.statCard}>
              <div className={`${styles.statCardIcon} ${card.tone}`}>
                <Icon size={18} />
              </div>
              <div className={styles.statCardInfo}>
                <span className={styles.statCardValue}>{card.value}</span>
                <span className={styles.statCardLabel}>{card.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.progressCard}>
        <div className={styles.progressHeader}>
          <div className={styles.progressLabelGroup}>
            <Trophy size={16} className={styles.progressTrophy} />
            <span className={styles.progressLabel}>Grading Progress</span>
          </div>
          <div className={styles.progressRight}>
            {avgGrade !== null && (
              <span className={styles.avgGrade}>
                Class Avg: <strong>{avgGrade}/20</strong>
              </span>
            )}
            <span className={styles.progressPct}>{gradedPct}%</span>
          </div>
        </div>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressFill}
            style={{ width: `${gradedPct}%` }}
          />
        </div>
        <p className={styles.progressHint}>
          {stats.graded} of {stats.total} submissions graded
          {stats.pending > 0
            ? ` • ${stats.pending} awaiting review`
            : " • all caught up"}
        </p>
      </div>
    </>
  );
};

export default SubmissionStats;
