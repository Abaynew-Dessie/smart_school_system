import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./TeacherSidebar.module.css";
import { useSidebar } from "../../../../context/SidebarContext";
import { SchoolLogo } from "../../../../components/common/SchoolLogo/SchoolLogo";

export const SidebarBrand = () => {
  const { collapsed, toggle } = useSidebar();
  return (
    <div className={styles.brand}>
      <div className={styles.logoBox}>
        <SchoolLogo size={22} />
      </div>
      <div className={styles.brandText}>
        <h2 className={styles.brandName}>Smart High school</h2>
        <span className={styles.brandTag}>Teacher Portal</span>
      </div>
      <button
        className={styles.collapseBtn}
        onClick={toggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </button>
    </div>
  );
};

export default SidebarBrand;
