import React from 'react';
import { MapPin, User } from 'lucide-react';
import styles from './WeeklyView.module.css';

export const WeeklyView = ({ days, timeSlots, schedule }) => {
  return (
    <div className={styles.gridCard}>
      <div className={styles.tableWrapper}>
        <table className={styles.gridTable}>
          <thead>
            <tr>
              <th className={styles.timeHeader}>Time / Period</th>
              {days.map((day) => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {timeSlots.map((slot) => (
              <tr key={slot.period}>
                <td className={styles.timeCell}>
                  <span className={styles.pLabel}>{slot.period}</span>
                  <span className={styles.pTime}>{slot.time}</span>
                </td>

                {days.map((day) => {
                  const daySlots = schedule[day] || [];
                  const classItem = daySlots.find((c) => c.period === slot.period);

                  return (
                    <td key={day} className={styles.slotCell}>
                      {classItem ? (
                        <div className={`${styles.classBlock} ${styles[classItem.color]}`}>
                          <strong className={styles.sTitle}>{classItem.subject}</strong>
                          <span className={styles.sCode}>{classItem.code}</span>
                          
                          <div className={styles.sDetail}>
                            <User size={10} /> <span>{classItem.teacher}</span>
                          </div>
                          <div className={styles.sDetail}>
                            <MapPin size={10} /> <span>{classItem.room}</span>
                          </div>
                        </div>
                      ) : (
                        <div className={styles.freeSlot}>Free Period</div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};