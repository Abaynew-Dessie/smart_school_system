import { GraduationCap } from "lucide-react";
import styles from "./TeacherSidebar.module.css";

export const SidebarBrand = () => (
  <div className={styles.brand}>
    <div className={styles.logoBox}>
      <GraduationCap size={22} />
    </div>
    <div>
      <h2 className={styles.brandName}>Smart High school</h2>
      <span className={styles.brandTag}>Teacher Portal</span>
    </div>
  </div>
);

export default SidebarBrand;
