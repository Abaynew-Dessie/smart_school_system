import React from "react";
import { Search } from "lucide-react";
import styles from "./AssignmentManagement.module.css";

export const SubmissionFilters = ({
  filterTabs,
  statusFilter,
  onFilterChange,
  query,
  onQueryChange,
}) => {
  return (
    <div className={styles.toolbarRow}>
      <div className={styles.filterTabs}>
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.filterTab} ${
              statusFilter === tab.id ? styles.filterTabActive : ""
            }`}
            onClick={() => onFilterChange(tab.id)}
          >
            {tab.label}
            <span className={styles.filterCount}>{tab.count}</span>
          </button>
        ))}
      </div>

      <div className={styles.searchBox}>
        <Search size={14} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search by name, roll no, or file..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className={styles.searchInput}
        />
      </div>
    </div>
  );
};

export default SubmissionFilters;
