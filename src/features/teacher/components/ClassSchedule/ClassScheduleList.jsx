import { CheckCircle2, Clock, MapPin } from "lucide-react";
import styles from "./ClassSchedule.module.css";

export const ClassScheduleList = ({ classes, completed, onToggleComplete }) => {
  return (
    <div className={styles.listView}>
      {classes.map((item) => (
        <div
          key={item.id}
          className={`${styles.listRow} ${completed[item.id] ? styles.completedCard : ""}`}
        >
          <div className={styles.listInfo}>
            <h3 className={styles.className}>{item.name}</h3>
            <span className={styles.listMeta}>
              <MapPin size={12} /> {item.room} • <Clock size={12} /> {item.time}
            </span>
          </div>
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
      ))}
    </div>
  );
};

export default ClassScheduleList;
