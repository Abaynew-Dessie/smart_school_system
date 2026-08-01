import React from 'react';
import { Clock, MapPin, User, BookOpen } from 'lucide-react';
import styles from './DailyView.module.css';

export const DailyView = ({ day, timeSlots, schedule }) => {
  const daySchedule = schedule[day] || [];

  return (
    <div className={styles.dailyCard}>
      <div className={styles.cardHeader}>
        <h3>{day}'s Class Timetable</h3>
        <span className={styles.classCount}>{daySchedule.length} Periods Scheduled</span>
      </div>

      <div className={styles.timelineList}>
        {daySchedule.map((slot, index) => {
          const timeMeta = timeSlots.find((t) => t.period === slot.period);

          return (
            <div key={index} className={`${styles.timelineItem} ${styles[slot.color]}`}>
              <div className={styles.timeCol}>
                <span className={styles.periodLabel}>{slot.period}</span>
                <span className={styles.timeValue}>
                  <Clock size={12} /> {timeMeta ? timeMeta.time : ''}
                </span>
              </div>

              <div className={styles.contentCol}>
                <div className={styles.subjectRow}>
                  <h4 className={styles.subjectName}>{slot.subject}</h4>
                  <span className={styles.codeBadge}>{slot.code}</span>
                </div>

                <div className={styles.metaRow}>
                  <div className={styles.metaItem}>
                    <User size={13} />
                    <span>Teacher: <strong>{slot.teacher}</strong></span>
                  </div>
                  <div className={styles.metaItem}>
                    <MapPin size={13} />
                    <span>Location: <strong>{slot.room}</strong></span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};