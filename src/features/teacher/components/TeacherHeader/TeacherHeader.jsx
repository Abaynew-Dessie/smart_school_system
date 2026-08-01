import { useEffect, useRef, useState } from "react";
import { Calendar } from "lucide-react";
import styles from "./TeacherHeader.module.css";
import { ComingSoon } from "../../../../components/feedback/ComingSoon/ComingSoon";
import { HeaderSearch } from "./HeaderSearch";
import { HeaderNotifications } from "./HeaderNotifications";
import { HeaderUserMenu } from "./HeaderUserMenu";
import { settingsConfig, helpConfig } from "./TeacherHeaderConfig";

export const TeacherHeader = ({ profile, setActiveTab }) => {
  const containerRef = useRef(null);
  const [openMenu, setOpenMenu] = useState(null);
  const [comingSoon, setComingSoon] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (text) => {
    setToast(text);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleMenu = (menu) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const closeMenu = () => setOpenMenu(null);

  return (
    <header className={styles.header} ref={containerRef}>
      <HeaderSearch
        open={openMenu === "search"}
        onOpen={() => setOpenMenu("search")}
        onClose={closeMenu}
        onSelectTab={setActiveTab}
        onShowToast={showToast}
      />

      <div className={styles.rightActions}>
        <div className={styles.termBadge}>
          <Calendar size={14} />
          <span>Spring Term 2026</span>
        </div>

        <HeaderNotifications
          open={openMenu === "notifications"}
          onToggle={() => toggleMenu("notifications")}
          onClose={closeMenu}
          onSelectTab={setActiveTab}
          onShowToast={showToast}
        />

        <HeaderUserMenu
          profile={profile}
          open={openMenu === "profile"}
          onToggle={() => toggleMenu("profile")}
          onClose={closeMenu}
          onSelectTab={setActiveTab}
          onOpenSettings={() => setComingSoon(settingsConfig)}
          onOpenHelp={() => setComingSoon(helpConfig)}
        />
      </div>

      {comingSoon && (
        <ComingSoon
          isOpen={Boolean(comingSoon)}
          onClose={() => setComingSoon(null)}
          {...comingSoon}
        />
      )}

      {toast && <div className={styles.toast}>{toast}</div>}
    </header>
  );
};

export default TeacherHeader;
