import { useSyncExternalStore } from 'react';
import { initialRegistrationData } from './adminRegistrationData';

const STORAGE_KEY = 'admin-registrations';

let registrations = loadRegistrations();
const listeners = new Set();

function loadRegistrations() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return initialRegistrationData;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : initialRegistrationData;
  } catch (e) {
    return initialRegistrationData;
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

export const registrationsStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return registrations;
  },
  setApplications(updater) {
    registrations = typeof updater === 'function' ? updater(registrations) : updater;
    persist(registrations);
  }
};

export const useRegistrations = () =>
  useSyncExternalStore(registrationsStore.subscribe, registrationsStore.getSnapshot);

export const getPendingRegistrationCount = () =>
  registrations.filter((app) => app.status === 'Pending').length;
