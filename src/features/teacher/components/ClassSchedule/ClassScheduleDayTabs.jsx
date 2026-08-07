import styles from "./ClassSchedule.module.css";

export const ClassScheduleDayTabs = ({ days, selectedDay, onDayChange }) => {
  return (
    <div className={styles.dayTabs}>
      {days.map((day) => (
        <button
          key={day}
          className={`${styles.dayTab} ${selectedDay === day ? styles.activeDay : ""}`}
          onClick={() => onDayChange(day)}
        >
          {day}
        </button>
      ))}
    </div>
  );
};

export default ClassScheduleDayTabs;
