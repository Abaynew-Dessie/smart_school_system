import React from 'react';
import { Calendar, Clock, LayoutGrid, List } from 'lucide-react';
import styles from './TimetableHeader.module.css';

export const TimetableHeader = ({
  viewMode,
  onViewChange,
  selectedDay,
  onDayChange,
  days
}) => {
  return (
    <div className={styles.headerContainer}>
      <div className={styles.leftControls}>
        <div className={styles.toggleGroup}>
          <button
            className={`${styles.toggleBtn} ${viewMode === 'daily' ? styles.active : ''}`}
            onClick={() => onViewChange('daily')}
          >
            <List size={14} /> Daily View
          </button>
          <button
            className={`${styles.toggleBtn} ${viewMode === 'weekly' ? styles.active : ''}`}
            onClick={() => onViewChange('weekly')}
          >
            <LayoutGrid size={14} /> Weekly Schedule
          </button>
        </div>

        {viewMode === 'daily' && (
          <div className={styles.daySelector}>
            <Calendar size={14} className={styles.icon} />
            <select
              value={selectedDay}
              onChange={(e) => onDayChange(e.target.value)}
              className={styles.dropdown}
            >
              {days.map((day) => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className={styles.currentTermBadge}>
        <Clock size={14} />
        <span>Spring 2024 Semester</span>
      </div>
    </div>
  );
};