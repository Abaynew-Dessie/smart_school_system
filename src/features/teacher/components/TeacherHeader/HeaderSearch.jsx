import { useRef, useState } from "react";
import { Search, X } from "lucide-react";
import styles from "./TeacherHeader.module.css";
import { searchIndex } from "./TeacherHeaderSearchData";
import { HeaderSearchDropdown } from "./HeaderSearchDropdown";

export const HeaderSearch = ({ open, onOpen, onClose, onSelectTab, onShowToast }) => {
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef(null);

  const results = query.trim()
    ? searchIndex.filter((item) => {
        const q = query.trim().toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      })
    : [];

  const handleSearchKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((prev) => (prev + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      selectResult(results[highlighted]);
    } else if (e.key === "Escape") {
      onClose();
      setQuery("");
    }
  };

  const selectResult = (item) => {
    setQuery("");
    onClose();
    onSelectTab(item.tab);
    onShowToast(`Navigated to ${item.tab.replace(/^\w/, (c) => c.toUpperCase())}`);
  };

  return (
    <div className={styles.searchBar}>
      <Search size={18} className={styles.searchIcon} />
      <input
        ref={inputRef}
        type="text"
        placeholder="Search students, classes, assignments..."
        className={styles.searchInput}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlighted(0);
          onOpen();
        }}
        onKeyDown={handleSearchKeyDown}
        onFocus={onOpen}
      />
      {query && (
        <button
          className={styles.clearSearch}
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
        >
          <X size={14} />
        </button>
      )}
      {open && query.trim() && (
        <HeaderSearchDropdown
          query={query}
          results={results}
          highlighted={highlighted}
          onHighlight={setHighlighted}
          onSelect={selectResult}
        />
      )}
    </div>
  );
};

export default HeaderSearch;
