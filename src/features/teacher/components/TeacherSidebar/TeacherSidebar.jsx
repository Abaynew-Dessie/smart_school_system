import styles from "./TeacherSidebar.module.css";
import { SidebarBrand } from "./SidebarBrand";
import { SidebarNav } from "./SidebarNav";
import { SidebarLogout } from "./SidebarLogout";

export const TeacherSidebar = ({ activeTab, setActiveTab }) => (
  <aside className={styles.sidebar}>
    <SidebarBrand />
    <SidebarNav activeTab={activeTab} onSelect={setActiveTab} />
    <SidebarLogout />
  </aside>
);

export default TeacherSidebar;
