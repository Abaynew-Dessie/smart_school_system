import React from 'react';
import { Search, Filter } from 'lucide-react';
import styles from './AssignmentFilters.module.css';

export const AssignmentFilters = ({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange
}) => {
  const tabs = ["All", "Pending", "Submitted", "Graded"];

  return (
    <div className={styles.container}>
      <div className={styles.searchBox}>
        <Search size={16} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search by title or subject..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className={styles.filterTabs}>
        <Filter size={14} className={styles.filterIcon} />
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`${styles.tabBtn} ${activeFilter === tab ? styles.active : ''}`}
            onClick={() => onFilterChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};