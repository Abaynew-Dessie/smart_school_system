import { useSyncExternalStore } from 'react';
import { formatDateTimeUTC } from '../../../utils/dateTime';

const STORAGE_KEY = 'admin-messages';

const initialMessages = [];

let messages = loadMessages();
const listeners = new Set();

function loadMessages() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return initialMessages;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : initialMessages;
  } catch (e) {
    return initialMessages;
  }
}

function emit() {
  for (const listener of listeners) listener();
}

function persist(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (e) {
    // ignore storage write errors
  }
  emit();
}

export const messagesStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return messages;
  },
  setMessages(updater) {
    messages = typeof updater === 'function' ? updater(messages) : updater;
    persist(messages);
  },
  addMessage(data) {
    const newMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      status: 'Unread',
      date: formatDateTimeUTC(),
      ...data,
    };
    messagesStore.setMessages((prev) => [newMessage, ...prev]);
  },
  markRead(id) {
    messages = messages.map((m) => (m.id === id ? { ...m, status: 'Read' } : m));
    persist(messages);
  }
};

export const useMessages = () =>
  useSyncExternalStore(messagesStore.subscribe, messagesStore.getSnapshot);

export const getUnreadMessageCount = () =>
  messages.filter((m) => m.status === 'Unread').length;
