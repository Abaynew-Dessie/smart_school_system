import React from 'react';
import { Search, AlertOctagon, Globe, BookOpen, Calendar } from 'lucide-react';
import styles from './AnnouncementFilter.module.css';

export const AnnouncementFilter = ({
  activeType,
  onTypeChange,
  searchQuery,
  onSearchChange,
  activePriority,
  onPriorityChange
}) => {
  const types = [
    { label: "All Notices", value: "All", icon: Globe },
    { label: "Emergency Notices", value: "Emergency Notice", icon: AlertOctagon },
    { label: "School-wide", value: "School-wide", icon: Globe },
    { label: "Class Announcements", value: "Class Announcement", icon: BookOpen },
    { label: "Exam Schedules", value: "Exam Schedule", icon: Calendar }
  ];

  return (
    <div className={styles.filterContainer}>
      <div className={styles.topRow}>
        <div className={styles.searchBox}>
          <Search size={14} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search by title, author, or keyword..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        <div className={styles.priorityFilter}>
          <span>Priority:</span>
          <select
            value={activePriority}
            onChange={(e) => onPriorityChange(e.target.value)}
            className={styles.dropdown}
          >
            <option value="All">All Priorities</option>
            <option value="Urgent">Urgent Only</option>
            <option value="High">High Priority</option>
            <option value="Normal">Normal</option>
          </select>
        </div>
      </div>

      <div className={styles.typeTabs}>
        {types.map((t) => {
          const IconComp = t.icon;
          const isActive = activeType === t.value;
          return (
            <button
              key={t.value}
              className={`${styles.tabBtn} ${isActive ? styles.activeTab : ''}`}
              onClick={() => onTypeChange(t.value)}
            >
              <IconComp size={13} />
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};