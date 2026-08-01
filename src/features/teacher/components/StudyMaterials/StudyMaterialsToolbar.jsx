import { Search } from "lucide-react";
import styles from "./StudyMaterials.module.css";
import { classOptions } from "./StudyMaterialsData";

export const StudyMaterialsToolbar = ({
  search,
  onSearchChange,
  classFilter,
  onFilterChange,
}) => {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchBox}>
        <Search size={16} className={styles.searchIcon} />
        <input
          type="text"
          placeholder="Search materials..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <select
        value={classFilter}
        onChange={(e) => onFilterChange(e.target.value)}
        className={styles.filterSelect}
      >
        {classOptions.map((cls) => (
          <option key={cls} value={cls}>
            {cls}
          </option>
        ))}
      </select>
    </div>
  );
};

export default StudyMaterialsToolbar;
