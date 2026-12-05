import React, { useState } from "react";
import styles from "./Messages.module.css";
import { initialConversations } from "./MessagesData";
import { ConversationList } from "./ConversationList";
import { ChatWindow } from "./ChatWindow";

export const Messages = () => {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeChat, setActiveChat] = useState(conversations[0]);
  const [inputMessage, setInputMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: "You",
      text: inputMessage,
      time: "Just now",
    };

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeChat.id
          ? {
              ...conv,
              lastMsg: inputMessage,
              time: "Just now",
              messages: [...conv.messages, newMsg],
            }
          : conv
      )
    );
    setActiveChat((prev) => ({
      ...prev,
      lastMsg: inputMessage,
      time: "Just now",
      messages: [...prev.messages, newMsg],
    }));
    setInputMessage("");
  };

  return (
    <div className={styles.container}>
      <ConversationList
        conversations={conversations}
        activeChat={activeChat}
        onSelectChat={setActiveChat}
      />
      <ChatWindow
        activeChat={activeChat}
        inputMessage={inputMessage}
        onInputChange={setInputMessage}
        onSend={handleSend}
      />
    </div>
  );
};

export default Messages;
