import { useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import styles from "./TeacherHeader.module.css";
import { initialNotifications, notifIcon } from "./TeacherHeaderNotificationsData";

export const HeaderNotifications = ({ open, onToggle, onClose, onSelectTab, onShowToast }) => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleNotificationClick = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    );
    const target = notifications.find((n) => n.id === id);
    onClose();
    if (target) onSelectTab(target.tab);
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    onShowToast("All notifications marked as read");
  };

  return (
    <div className={styles.notifWrap}>
      <button
        className={`${styles.iconBtn} ${open ? styles.activeIcon : ""}`}
        onClick={onToggle}
        aria-label="Notifications"
      >
        <Bell size={18} />
        {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
      </button>

      {open && (
        <div className={styles.notifDropdown}>
          <div className={styles.notifHeader}>
            <div>
              <h4 className={styles.notifTitle}>Notifications</h4>
              <span className={styles.notifCount}>
                {unreadCount > 0 ? `${unreadCount} unread` : "All caught up"}
              </span>
            </div>
            {unreadCount > 0 && (
              <button className={styles.markReadBtn} onClick={markAllRead}>
                <CheckCheck size={14} /> Mark all read
              </button>
            )}
          </div>
          <div className={styles.notifList}>
            {notifications.map((notif) => (
              <button
                key={notif.id}
                className={`${styles.notifItem} ${notif.unread ? styles.unreadItem : ""}`}
                onClick={() => handleNotificationClick(notif.id)}
              >
                <span
                  className={`${styles.notifIcon} ${styles[`notifIcon${notif.type[0].toUpperCase()}${notif.type.slice(1)}`]}`}
                >
                  {notifIcon(notif.type)}
                </span>
                <span className={styles.notifContent}>
                  <span className={styles.notifTitleText}>
                    {notif.title}
                    {notif.unread && <span className={styles.unreadDot} />}
                  </span>
                  <span className={styles.notifDesc}>{notif.description}</span>
                  <span className={styles.notifTime}>{notif.time}</span>
                </span>
              </button>
            ))}
          </div>
          <button
            className={styles.viewAllBtn}
            onClick={() => {
              onClose();
              onSelectTab("messages");
            }}
          >
            View all activity
          </button>
        </div>
      )}
    </div>
  );
};

export default HeaderNotifications;
