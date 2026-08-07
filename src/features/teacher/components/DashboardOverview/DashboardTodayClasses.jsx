import { Calendar, Clock, MapPin } from "lucide-react";
import styles from "./DashboardOverview.module.css";
import { getUTCMinutes } from "../../../../utils/dateTime";

const getClassStatus = (time) => {
  const end = time.split(" - ")[1];
  const [timePart, period] = end.split(" ");
  let [h, m] = timePart.split(":").map(Number);
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  const nowMinutes = getUTCMinutes();
  return nowMinutes >= h * 60 + m ? "Completed" : "Upcoming";
};

export const DashboardTodayClasses = ({ classes, todayName, todayDate }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardHeaderTitle}>
          <Calendar size={18} className={styles.headerIcon} />
          <h3>Today's Classes</h3>
        </div>
        <span className={styles.cardHeaderDate}>{todayDate}</span>
      </div>
      {classes.length === 0 ? (
        <p className={styles.noClasses}>
          No classes scheduled for {todayName}. Enjoy your day off!
        </p>
      ) : (
        <div className={styles.classList}>
          {classes.map((cls) => {
            const status = getClassStatus(cls.time);
            return (
              <div key={cls.id} className={styles.classRow}>
                <div className={styles.classInfo}>
                  <span className={styles.className}>{cls.name}</span>
                  <span className={styles.classRoom}>
                    <MapPin size={11} /> {cls.room} <Clock size={11} /> {cls.time}
                  </span>
                </div>
                <span
                  className={`${styles.statusBadge} ${status === "Completed" ? styles.statusDone : styles.statusUpcoming}`}
                >
                  {status}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DashboardTodayClasses;
