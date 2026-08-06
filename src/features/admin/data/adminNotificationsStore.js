import { useSyncExternalStore } from 'react';
import { initialAdminNotifications, buildPendingRegistrationNotification } from '../components/AdminHeader/AdminNotificationsData';

const STORAGE_KEY = 'admin-notifications';

let notifications = loadNotifications();
let lastPendingCount = 0;
const listeners = new Set();

function loadNotifications() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return initialAdminNotifications;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : initialAdminNotifications;
  } catch (e) {
    return initialAdminNotifications;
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

export const notificationsStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return notifications;
  },
  setNotifications(updater) {
    notifications = typeof updater === 'function' ? updater(notifications) : updater;
    persist(notifications);
  },
  markRead(id) {
    notifications = notifications.map((n) => (n.id === id ? { ...n, unread: false } : n));
    persist(notifications);
  },
  markAllRead() {
    notifications = notifications.map((n) => ({ ...n, unread: false }));
    persist(notifications);
  },
  upsertPending(pendingCount) {
    const pending = buildPendingRegistrationNotification(pendingCount);
    const withoutPending = notifications.filter((n) => n.id !== 'reg-pending');
    if (!pending) {
      notifications = withoutPending;
    } else {
      const previousPending = notifications.find((n) => n.id === 'reg-pending');
      const unread = pendingCount > lastPendingCount
        ? true
        : previousPending ? previousPending.unread : true;
      notifications = [{ ...pending, unread }, ...withoutPending];
    }
    lastPendingCount = pendingCount;
    persist(notifications);
  }
};

export const useAdminNotifications = () =>
  useSyncExternalStore(notificationsStore.subscribe, notificationsStore.getSnapshot);
