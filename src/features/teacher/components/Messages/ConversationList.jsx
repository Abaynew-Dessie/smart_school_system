import { User } from "lucide-react";
import styles from "./Messages.module.css";

export const ConversationList = ({ conversations, activeChat, onSelectChat }) => {
  return (
    <div className={styles.chatSidebar}>
      <div className={styles.sidebarHeader}>
        <h3 className={styles.sidebarTitle}>Conversations</h3>
      </div>
      <div className={styles.chatList}>
        {conversations.map((item) => (
          <div
            key={item.id}
            className={`${styles.chatItem} ${activeChat.id === item.id ? styles.activeItem : ""}`}
            onClick={() => onSelectChat(item)}
          >
            <div className={styles.userAvatar}>
              <User size={18} />
            </div>
            <div className={styles.chatMeta}>
              <div className={styles.chatTopRow}>
                <span className={styles.userName}>{item.name}</span>
                <span className={styles.chatTime}>{item.time}</span>
              </div>
              <p className={styles.lastMsg}>{item.lastMsg}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversationList;
