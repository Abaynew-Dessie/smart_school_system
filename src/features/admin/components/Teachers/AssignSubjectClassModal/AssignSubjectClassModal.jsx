import React, { useState } from 'react';
import { X, BookOpen, Layers, Check } from 'lucide-react';
import { availableSubjectsList, availableClassesList } from '../../../data/adminTeachersData';
import styles from './AssignSubjectClassModal.module.css';

export const AssignSubjectClassModal = ({ teacher, onClose, onSave }) => {
  const [selectedSubjects, setSelectedSubjects] = useState(teacher?.assignedSubjects || []);
  const [selectedClasses, setSelectedClasses] = useState(teacher?.assignedClasses || []);

  const toggleSubject = (sub) => {
    setSelectedSubjects((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
  };

  const toggleClass = (cls) => {
    setSelectedClasses((prev) =>
      prev.includes(cls) ? prev.filter((c) => c !== cls) : [...prev, cls]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: teacher.id,
      assignedSubjects: selectedSubjects,
      assignedClasses: selectedClasses
    });
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>Assign Subjects & Classes: {teacher?.name}</h3>
          <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.section}>
            <h4 className={styles.sectionTitle}><BookOpen size={16} /> Assign Subjects</h4>
            <div className={styles.chipGrid}>
              {availableSubjectsList.map((sub) => {
                const active = selectedSubjects.includes(sub);
                return (
                  <button
                    type="button"
                    key={sub}
                    className={`${styles.chip} ${active ? styles.activeChip : ''}`}
                    onClick={() => toggleSubject(sub)}
                  >
                    {active && <Check size={12} />} {sub}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.sectionTitle}><Layers size={16} /> Assign Classes</h4>
            <div className={styles.chipGrid}>
              {availableClassesList.map((cls) => {
                const active = selectedClasses.includes(cls);
                return (
                  <button
                    type="button"
                    key={cls}
                    className={`${styles.chip} ${active ? styles.activeGreenChip : ''}`}
                    onClick={() => toggleClass(cls)}
                  >
                    {active && <Check size={12} />} {cls}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.modalFooter}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn}>Save Allocation</button>
          </div>
        </form>
      </div>
    </div>
  );
};