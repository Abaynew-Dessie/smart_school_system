import React from 'react';
import { Clock, MapPin, User, Users } from 'lucide-react';
import styles from './UpcomingEventsGrid.module.css';

export const UpcomingEventsGrid = ({ events = [] }) => {
  return (
    <div className={styles.eventsGrid}>
      {events.map((event) => (
        <div key={event.id} className={styles.eventCard}>
          <div className={styles.eventImageHeader}>
            <img src={event.image} alt={event.title} />
            <div className={styles.eventDateBadge}>
              <span className={styles.month}>{event.month}</span>
              <span className={styles.day}>{event.day}</span>
            </div>
          </div>
          <div className={styles.eventBody}>
            <h4>{event.title}</h4>
            <div className={styles.eventInfoLine}>
              <Clock size={14} /> <span>{event.time}</span>
            </div>
            <div className={styles.eventInfoLine}>
              <MapPin size={14} /> <span>{event.location}</span>
            </div>
            <div className={styles.eventInfoLine}>
              <User size={14} /> <span>{event.organizer}</span>
            </div>
            <div className={styles.eventInfoLine}>
              <Users size={14} /> <span>{event.participants} Participants</span>
            </div>

            <div className={styles.eventButtons}>
              <button className={styles.registerBtn}>Register</button>
              <button className={styles.calendarBtn}>Add to Calendar</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};