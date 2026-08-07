import styles from "./TeacherSidebar.module.css";
import { SidebarBrand } from "./SidebarBrand";
import { SidebarNav } from "./SidebarNav";
import { SidebarLogout } from "./SidebarLogout";
import { useSidebar } from "../../../../context/SidebarContext";
import { X } from "lucide-react";

export const TeacherSidebar = ({ activeTab, setActiveTab }) => {
  const { collapsed, mobileOpen, closeMobile } = useSidebar();
  return (
    <>
      <div
        className={`${styles.backdrop} ${mobileOpen ? styles.backdropVisible : ""}`}
        onClick={closeMobile}
        aria-hidden="true"
      />
      <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""} ${mobileOpen ? styles.mobileOpen : ""}`}>
        <button
          className={styles.mobileCloseBtn}
          onClick={closeMobile}
          aria-label="Close menu"
          title="Close menu"
        >
          <X size={20} />
        </button>
        <SidebarBrand />
        <SidebarNav activeTab={activeTab} onSelect={setActiveTab} />
        <SidebarLogout />
      </aside>
    </>
  );
};

export default TeacherSidebar;
