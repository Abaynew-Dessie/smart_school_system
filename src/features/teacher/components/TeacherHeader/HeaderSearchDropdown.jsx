import { Search } from "lucide-react";
import styles from "./TeacherHeader.module.css";
import { categoryIcon } from "./TeacherHeaderSearchData";

export const HeaderSearchDropdown = ({
  query,
  results,
  highlighted,
  onHighlight,
  onSelect,
}) => {
  if (results.length === 0) {
    return (
      <div className={styles.noResults}>
        <Search size={20} />
        <span>No results for "{query}"</span>
        <small>Try a different keyword or navigate from the menu.</small>
      </div>
    );
  }

  return (
    <>
      <div className={styles.dropdownLabel}>
        {results.length} result{results.length > 1 ? "s" : ""} found
      </div>
      {results.map((item, idx) => (
        <button
          key={`${item.category}-${item.title}`}
          className={`${styles.searchResult} ${idx === highlighted ? styles.highlighted : ""}`}
          onMouseEnter={() => onHighlight(idx)}
          onClick={() => onSelect(item)}
        >
          <span
            className={
              item.student ? styles.resultAvatarWrap : styles.resultIcon
            }
          >
            {item.student ? (
              <img src={item.student.avatar} alt={item.title} />
            ) : (
              categoryIcon(item.category)
            )}
          </span>
          <span className={styles.resultText}>
            <span className={styles.resultTitle}>{item.title}</span>
            <span className={styles.resultSubtitle}>{item.subtitle}</span>
          </span>
          <span className={styles.resultCategory}>{item.category}</span>
        </button>
      ))}
      <div className={styles.searchFooter}>
        <span>↑↓ to navigate</span>
        <span>↵ to select</span>
        <span>esc to close</span>
      </div>
    </>
  );
};

export default HeaderSearchDropdown;
