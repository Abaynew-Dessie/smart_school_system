import { useEffect, useRef } from "react";
import { Search, X, ChevronDown, Menu } from "lucide-react";
import styles from "./Header.module.css";

export const Header = ({
  containerRef,
  search,
  actions = [],
  rightExtra,
  profile,
  menuToggle,
}) => {
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleShortcut);
    return () => document.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <header className={styles.header} ref={containerRef}>
      {menuToggle && (
        <button
          type="button"
          className={styles.menuToggle}
          onClick={menuToggle.onToggle}
          aria-label="Toggle navigation menu"
          aria-expanded={menuToggle.open}
          title="Menu"
        >
          {menuToggle.open ? <X size={20} /> : <Menu size={20} />}
        </button>
      )}

      {search && (
        <div className={styles.searchWrap}>
          <div className={styles.searchBar}>
            <Search size={16} className={styles.searchIcon} />
            <input
              ref={searchInputRef}
              type="text"
              placeholder={search.placeholder}
              value={search.value}
              onChange={search.onChange}
              onFocus={search.onFocus}
              onKeyDown={search.onKeyDown}
            />
            {search.value ? (
              <button
                type="button"
                className={styles.clearSearch}
                onClick={() => {
                  search.onClear?.();
                  searchInputRef.current?.focus();
                }}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>

          {search.showDropdown && search.dropdown && (
            <div className={styles.searchDropdown}>{search.dropdown}</div>
          )}
        </div>
      )}

      <div className={styles.rightActions}>
        {actions.map((action) => (
          <div key={action.key} className={styles.actionWrap}>
            <button
              type="button"
              className={`${styles.iconBtn}${action.open ? ` ${styles.activeIcon}` : ""}`}
              onClick={action.onToggle}
              title={action.label}
              aria-label={action.label}
            >
              {action.icon}
              {action.count > 0 && <span className={styles.badge}>{action.count}</span>}
            </button>
            {action.open && action.panel}
          </div>
        ))}

        {rightExtra}

        {profile && (
          <div className={styles.actionWrap}>
            <button
              type="button"
              className={styles.profile}
              onClick={profile.onClick}
              title={profile.name}
            >
              <img src={profile.avatar} alt={profile.name} />
              <div className={styles.profileText}>
                <span className={styles.name}>{profile.name}</span>
                <span className={styles.role}>{profile.role}</span>
              </div>
              {profile.hasDropdown && (
                <ChevronDown
                  size={16}
                  className={`${styles.chevron}${profile.open ? ` ${styles.chevronOpen}` : ""}`}
                />
              )}
            </button>
            {profile.hasDropdown && profile.open && profile.dropdown}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
