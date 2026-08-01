import styles from "./TeacherSidebar.module.css";
import { menuItems } from "./TeacherSidebarData";

export const SidebarNav = ({ activeTab, onSelect }) => (
  <nav className={styles.navMenu}>
    {menuItems.map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.id;
      return (
        <button
          key={item.id}
          className={`${styles.navItem} ${isActive ? styles.active : ""}`}
          onClick={() => onSelect(item.id)}
        >
          <Icon size={18} />
          <span>{item.label}</span>
        </button>
      );
    })}
  </nav>
);

export default SidebarNav;
