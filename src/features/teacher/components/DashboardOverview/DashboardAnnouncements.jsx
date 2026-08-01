import { BellRing } from "lucide-react";
import styles from "./DashboardOverview.module.css";

export const DashboardAnnouncements = ({ items }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardHeaderTitle}>
          <BellRing size={18} className={styles.headerIcon} />
          <h3>School Announcements</h3>
        </div>
      </div>
      <div className={styles.announcementList}>
        {items.map((item) => (
          <div key={item.id} className={styles.announcementItem}>
            <div className={styles.announcementTop}>
              <span className={styles.announcementTag}>{item.tag}</span>
              <span className={styles.announcementDate}>{item.date}</span>
            </div>
            <h4 className={styles.announcementTitle}>{item.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardAnnouncements;
