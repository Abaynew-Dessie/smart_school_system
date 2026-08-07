import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import styles from "./TeacherSidebar.module.css";
import { useSidebar } from "../../../../context/SidebarContext";

export const SidebarLogout = () => {
  const navigate = useNavigate();
  const { collapsed } = useSidebar();
  return (
    <div className={styles.bottomNav}>
      <button
        className={`${styles.navItem} ${styles.logout}`}
        title={collapsed ? "Log Out" : undefined}
        onClick={() => navigate("/login")}
      >
        <span className={styles.navIcon}>
          <LogOut size={18} />
        </span>
        <span className={styles.label}>Log Out</span>
      </button>
    </div>
  );
};

export default SidebarLogout;
