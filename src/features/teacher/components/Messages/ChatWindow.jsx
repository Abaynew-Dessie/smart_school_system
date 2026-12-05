import { Send } from "lucide-react";
import styles from "./Messages.module.css";

export const ChatWindow = ({
  activeChat,
  inputMessage,
  onInputChange,
  onSend,
}) => {
  return (
    <div className={styles.chatWindow}>
      <div className={styles.windowHeader}>
        <h3 className={styles.activeUserName}>{activeChat.name}</h3>
      </div>

      <div className={styles.messagesArea}>
        {activeChat.messages.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.msgBubble} ${msg.sender === "You" ? styles.myMsg : styles.theirMsg}`}
          >
            <p className={styles.msgText}>{msg.text}</p>
            <span className={styles.msgTime}>{msg.time}</span>
          </div>
        ))}
      </div>

      <form onSubmit={onSend} className={styles.inputBar}>
        <input
          type="text"
          placeholder="Type your message..."
          value={inputMessage}
          onChange={(e) => onInputChange(e.target.value)}
          className={styles.msgInput}
        />
        <button type="submit" className={styles.sendBtn}>
          <Send size={16} />
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
