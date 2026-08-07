import { useSyncExternalStore } from 'react';
import { initialMessagesData } from './studentMessagesData';
import { initialAnnouncementsData } from './studentAnnouncementsData';

let messages = initialMessagesData.map((m) => ({ ...m }));
let announcements = initialAnnouncementsData.map((a) => ({ ...a, read: false }));

const listeners = new Set();

const getUnreadMessageCount = () => messages.filter((m) => m.isUnread).length;
const getUnreadAnnouncementCount = () => announcements.filter((a) => !a.read).length;

function buildSnapshot() {
  return {
    messages,
    announcements,
    unreadMessageCount: getUnreadMessageCount(),
    unreadAnnouncementCount: getUnreadAnnouncementCount(),
  };
}

let snapshot = buildSnapshot();

function emit() {
  snapshot = buildSnapshot();
  for (const listener of listeners) listener();
}

export const studentActivityStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return snapshot;
  },
  markMessageRead(id) {
    messages = messages.map((m) => (m.id === id ? { ...m, isUnread: false } : m));
    emit();
  },
  markAllMessagesRead() {
    messages = messages.map((m) => (m.isUnread ? { ...m, isUnread: false } : m));
    emit();
  },
  markAnnouncementRead(id) {
    announcements = announcements.map((a) => (a.id === id ? { ...a, read: true } : a));
    emit();
  },
  markAllAnnouncementsRead() {
    announcements = announcements.map((a) => (a.read ? a : { ...a, read: true }));
    emit();
  },
  sendReply(id, message) {
    messages = messages.map((m) =>
      m.id === id ? { ...m, messages: [...m.messages, message] } : m
    );
    emit();
  },
};

export const useStudentActivity = () =>
  useSyncExternalStore(studentActivityStore.subscribe, studentActivityStore.getSnapshot);
