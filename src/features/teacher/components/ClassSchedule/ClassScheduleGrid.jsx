import { CheckCircle2, Clock, MapPin } from "lucide-react";
import styles from "./ClassSchedule.module.css";

export const ClassScheduleGrid = ({ classes, completed, onToggleComplete }) => {
  return (
    <div className={styles.scheduleGrid}>
      {classes.map((item) => (
        <div
          key={item.id}
          className={`${styles.card} ${completed[item.id] ? styles.completedCard : ""}`}
        >
          <div className={styles.cardHeader}>
            <h3 className={styles.className}>{item.name}</h3>
            <span className={styles.roomBadge}>
              <MapPin size={12} /> {item.room}
            </span>
          </div>
          <div className={styles.timeRow}>
            <Clock size={14} className={styles.clockIcon} />
            <span>{item.time}</span>
          </div>
          <div className={styles.cardFooter}>
            {completed[item.id] ? (
              <span className={styles.completedBadge}>
                <CheckCircle2 size={14} /> Completed
              </span>
            ) : (
              <span className={styles.upcomingBadge}>Upcoming</span>
            )}
            <button
              className={styles.completeBtn}
              onClick={() => onToggleComplete(item.id)}
            >
              {completed[item.id] ? "Mark Upcoming" : "Mark Completed"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClassScheduleGrid;
