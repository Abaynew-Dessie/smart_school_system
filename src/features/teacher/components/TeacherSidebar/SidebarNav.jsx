import styles from "./TeacherSidebar.module.css";
import { menuItems } from "./TeacherSidebarData";
import { useTeacherThreads } from "../../data/teacherMessageStore";
import { useRoleAnnouncements } from "../../../admin/data/noticesStore";
import { useSidebar } from "../../../../context/SidebarContext";

export const SidebarNav = ({ activeTab, onSelect }) => {
  const threads = useTeacherThreads();
  const { unreadCount: unreadAnnouncementCount } =
    useRoleAnnouncements("teacher");
  const { collapsed } = useSidebar();
  const unreadMessageCount = threads.filter((t) => t.isUnread).length;

  const getBadge = (id) => {
    if (id === "messages") return unreadMessageCount;
    if (id === "announcements") return unreadAnnouncementCount;
    return 0;
  };

  return (
    <nav className={styles.navMenu}>
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        const badge = getBadge(item.id);
        return (
          <button
            key={item.id}
            title={collapsed ? item.label : undefined}
            className={`${styles.navItem} ${isActive ? styles.active : ""}`}
            onClick={() => onSelect(item.id)}
          >
            <span className={styles.navIcon}>
              <Icon size={18} />
              {collapsed && badge > 0 && <span className={styles.badge}>{badge}</span>}
            </span>
            <span className={styles.label}>{item.label}</span>
            {!collapsed && badge > 0 && <span className={styles.badge}>{badge}</span>}
          </button>
        );
      })}
    </nav>
  );
};

export default SidebarNav;
