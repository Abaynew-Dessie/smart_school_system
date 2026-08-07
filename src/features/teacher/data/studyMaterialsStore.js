import { useSyncExternalStore } from 'react';
import { initialMaterials } from '../components/StudyMaterials/StudyMaterialsData';

const STORAGE_KEY = 'study-materials';

function sanitize(items) {
  return items.map(({ file, ...rest }) => rest);
}

function loadMaterials() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return initialMaterials;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : initialMaterials;
  } catch (e) {
    return initialMaterials;
  }
}

let materials = loadMaterials();
const listeners = new Set();

function emit() {
  for (const listener of listeners) listener();
}

function persist(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitize(next)));
  } catch (e) {
    // ignore storage write errors
  }
  emit();
}

export const studyMaterialsStore = {
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot() {
    return materials;
  },
  addMaterial(item) {
    materials = [item, ...materials];
    persist(materials);
  },
  deleteMaterial(id) {
    materials = materials.filter((m) => m.id !== id);
    persist(materials);
  }
};

export const useStudyMaterials = () =>
  useSyncExternalStore(studyMaterialsStore.subscribe, studyMaterialsStore.getSnapshot);
