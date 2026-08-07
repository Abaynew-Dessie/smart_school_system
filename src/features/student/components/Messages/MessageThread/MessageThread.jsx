import React, { useState } from 'react';
import { Send, Lock } from 'lucide-react';
import styles from './MessageThread.module.css';

export const MessageThread = ({ thread, onSendReply }) => {
  const [replyText, setReplyText] = useState('');

  if (!thread) {
    return (
      <div className={styles.emptyThread}>
        <p>Select a message thread from the left to read.</p>
      </div>
    );
  }

  const handleSend = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onSendReply(thread.id, replyText);
    setReplyText('');
  };

  return (
    <div className={styles.threadContainer}>
      {/* Thread Header */}
      <div className={styles.threadHeader}>
        <div className={styles.headerSender}>
          <img src={thread.avatar} alt={thread.senderName} className={styles.headerAvatar} />
          <div>
            <h4>{thread.senderName}</h4>
            <span className={styles.senderRole}>{thread.senderRole} • {thread.date}</span>
          </div>
        </div>

        <span className={`${styles.categoryBadge} ${styles[thread.category.replace(/\s+/g, '')]}`}>
          {thread.category}
        </span>
      </div>

      {/* Subject Line */}
      <div className={styles.subjectBanner}>
        <span>Subject: <strong>{thread.subject}</strong></span>
      </div>

      {/* Message History */}
      <div className={styles.messageList}>
        {thread.messages.map((msg) => {
          const isMe = msg.sender === 'You';
          return (
            <div
              key={msg.id}
              className={`${styles.messageBubbleWrapper} ${isMe ? styles.myMessage : styles.theirMessage}`}
            >
              <div className={styles.bubble}>
                <div className={styles.bubbleHeader}>
                  <span className={styles.bubbleSender}>{msg.sender}</span>
                  <span className={styles.bubbleTime}>{msg.time}</span>
                </div>
                <p className={styles.bubbleText}>{msg.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Conditional Reply Area (Requirement: Reply when allowed) */}
      <div className={styles.replyArea}>
        {thread.replyAllowed ? (
          <form onSubmit={handleSend} className={styles.replyForm}>
            <input
              type="text"
              placeholder="Write your reply..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              className={styles.replyInput}
            />
            <button type="submit" disabled={!replyText.trim()} className={styles.sendBtn}>
              <Send size={14} /> Send
            </button>
          </form>
        ) : (
          <div className={styles.disabledReplyBanner}>
            <Lock size={14} />
            <span>{thread.disabledReplyReason || "Replies are disabled for this notice type."}</span>
          </div>
        )}
      </div>
    </div>
  );
};