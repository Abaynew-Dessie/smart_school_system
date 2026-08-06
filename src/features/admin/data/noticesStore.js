import { useSyncExternalStore } from 'react';
import { initialNoticeboardData } from './adminNoticeboardData';

const STORAGE_KEY = 'admin-notices';

let notices = loadNotices();
const listeners = new Set();

function loadNotices() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return initialNoticeboardData;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : initialNoticeboardData;
  } catch (e) {
    return initialNoticeboardData;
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

export const noticesStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return notices;
  },
  setNotices(updater) {
    notices = typeof updater === 'function' ? updater(notices) : updater;
    persist(notices);
  }
};

export const useNotices = () =>
  useSyncExternalStore(noticesStore.subscribe, noticesStore.getSnapshot);

export const getPublicNotices = () =>
  notices.filter((n) => n.visibility === 'Public');
