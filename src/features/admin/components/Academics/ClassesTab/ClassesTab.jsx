import React, { useState } from 'react';
import { Plus, Trash2, Layers } from 'lucide-react';
import styles from './ClassesTab.module.css';

export const ClassesTab = ({ classes, onAddClass, onDeleteClass }) => {
  const [gradeName, setGradeName] = useState('');
  const [sectionsInput, setSectionsInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!gradeName.trim()) return;

    const parsedSections = sectionsInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    onAddClass({
      id: `cls-${Date.now()}`,
      gradeName,
      sections: parsedSections.length > 0 ? parsedSections : ['Section A'],
      classTeacher: 'Unassigned',
      totalStudents: 0
    });

    setGradeName('');
    setSectionsInput('');
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.addCard}>
        <h3><Plus size={16} /> Create Class / Grade Level</h3>
        <div className={styles.formRow}>
          <input
            type="text"
            placeholder="Grade Name (e.g. Grade 12)"
            value={gradeName}
            onChange={(e) => setGradeName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Comma separated sections (e.g. Section A, Section B)"
            value={sectionsInput}
            onChange={(e) => setSectionsInput(e.target.value)}
          />
          <button type="submit" className={styles.submitBtn}>Add Class</button>
        </div>
      </form>

      <div className={styles.grid}>
        {classes.map((cls) => (
          <div key={cls.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <h4><Layers size={16} /> {cls.gradeName}</h4>
              <button
                className={styles.deleteBtn}
                title="Delete Class"
                onClick={() => onDeleteClass(cls.id)}
              >
                <Trash2 size={14} />
              </button>
            </div>
            <div className={styles.cardBody}>
              <p><strong>Enrolled Students:</strong> {cls.totalStudents}</p>
              <p><strong>Head Teacher:</strong> {cls.classTeacher}</p>
              <div className={styles.sectionsWrapper}>
                <span className={styles.secLabel}>Sections:</span>
                <div className={styles.chips}>
                  {cls.sections.map((sec, idx) => (
                    <span key={idx} className={styles.chip}>{sec}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};