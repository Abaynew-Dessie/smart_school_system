import { CheckCheck, ChevronRight } from "lucide-react";
import styles from "./TeacherHeader.module.css";
import { noticesStore } from "../../../admin/data/noticesStore";

export const HeaderNotificationsPanel = ({
  announcements,
  unreadCount,
  onClose,
  onSelectTab,
  onShowToast,
}) => {
  const handleNotificationClick = (id) => {
    noticesStore.markAnnouncementRead(id, "teacher");
    onClose();
    onSelectTab("announcements");
  };

  const markAllRead = () => {
    noticesStore.markAllAnnouncementsRead("teacher");
    onShowToast("All announcements marked as read");
  };

  return (
    <div className={styles.dropdownPanel}>
      <div className={styles.dropdownHeader}>
        <h4>Notifications</h4>
        {unreadCount > 0 ? (
          <button className={styles.dropdownMarkAll} onClick={markAllRead}>
            <CheckCheck size={13} /> Mark all read
          </button>
        ) : (
          <span className={styles.dropdownClear}>All caught up</span>
        )}
      </div>

      <div className={styles.dropdownList}>
        {announcements.map((item) => (
          <button
            key={item.id}
            className={styles.notificationItem}
            onClick={() => handleNotificationClick(item.id)}
          >
            {!item.read && <span className={styles.notificationDot} />}
            <div className={styles.notificationText}>
              <h5>{item.title}</h5>
              <p>{item.shortSummary}</p>
              <span className={styles.dropdownTime}>
                {item.date} • {item.time}
              </span>
            </div>
          </button>
        ))}
      </div>

      <button
        className={styles.dropdownFooter}
        onClick={() => {
          onClose();
          onSelectTab("announcements");
        }}
      >
        View All Announcements <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default HeaderNotificationsPanel;
