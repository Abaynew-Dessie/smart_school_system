import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import styles from "./TeacherSidebar.module.css";

export const SidebarLogout = () => {
  const navigate = useNavigate();
  return (
    <div className={styles.bottomNav}>
      <button
        className={`${styles.navItem} ${styles.logout}`}
        onClick={() => navigate("/login")}
      >
        <LogOut size={18} />
        <span>Log Out</span>
      </button>
    </div>
  );
};

export default SidebarLogout;
