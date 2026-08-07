import { ChevronRight } from "lucide-react";
import styles from "./TeacherHeader.module.css";

export const HeaderMessagesPanel = ({
  conversations,
  unreadMessageCount,
  onOpenChat,
  onClose,
  onSelectTab,
}) => {
  return (
    <div className={styles.dropdownPanel}>
      <div className={styles.dropdownHeader}>
        <h4>Messages</h4>
        {unreadMessageCount > 0 ? (
          <span className={styles.dropdownCount}>
            {unreadMessageCount} Unread
          </span>
        ) : (
          <span className={styles.dropdownClear}>All caught up</span>
        )}
      </div>

      <div className={styles.dropdownList}>
        {conversations.map((thread) => {
          const last = thread.messages[thread.messages.length - 1];
          return (
            <button
              key={thread.id}
              className={styles.msgItem}
              onClick={() => onOpenChat(thread.id)}
            >
              <img
                src={thread.avatar}
                alt={thread.senderName}
                className={styles.msgAvatar}
              />
              <div className={styles.msgText}>
                <div className={styles.msgTopRow}>
                  <h5 className={thread.isUnread ? styles.unreadTitle : ""}>
                    {thread.isUnread && <span className={styles.msgDot} />}
                    {thread.senderName}
                  </h5>
                  <span className={styles.dropdownTime}>{thread.timestamp}</span>
                </div>
                <span className={styles.msgSender}>{last?.sender}</span>
                <p>{last?.text}</p>
              </div>
            </button>
          );
        })}
      </div>

      <button
        className={styles.dropdownFooter}
        onClick={() => {
          onClose();
          onSelectTab("messages");
        }}
      >
        View All Messages <ChevronRight size={16} />
      </button>
    </div>
  );
};

export default HeaderMessagesPanel;
