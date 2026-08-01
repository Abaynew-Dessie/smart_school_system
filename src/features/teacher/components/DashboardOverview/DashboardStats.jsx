import { Users, Clock, FileCheck, Award } from "lucide-react";
import styles from "./DashboardOverview.module.css";

const getIcon = (id) => {
  switch (id) {
    case 1:
      return <Users size={20} />;
    case 2:
      return <Clock size={20} />;
    case 3:
      return <FileCheck size={20} />;
    case 4:
      return <Award size={20} />;
    default:
      return <Users size={20} />;
  }
};

export const DashboardStats = ({ stats }) => {
  return (
    <div className={styles.statsGrid}>
      {stats.map((stat) => (
        <div key={stat.id} className={styles.statCard}>
          <div className={styles.statHeader}>
            <span className={styles.statLabel}>{stat.label}</span>
            <div
              className={styles.statIcon}
              style={{
                color: stat.color,
                backgroundColor: `${stat.color}15`,
              }}
            >
              {getIcon(stat.id)}
            </div>
          </div>
          <div className={styles.statValue}>{stat.value}</div>
          <span className={styles.statChange}>{stat.change}</span>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
