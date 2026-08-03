import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import styles from './SubjectsTab.module.css';

export const SubjectsTab = ({ subjects, onAddSubject, onDeleteSubject }) => {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    department: 'Mathematics',
    credits: 3
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.code.trim()) return;

    onAddSubject({
      ...formData,
      id: `sub-${Date.now()}`,
      assignedTeachers: []
    });

    setFormData({ code: '', name: '', department: 'Mathematics', credits: 3 });
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.addCard}>
        <h3><Plus size={16} /> Add New Subject</h3>
        <div className={styles.formGrid}>
          <input
            type="text"
            placeholder="Subject Code (e.g. PHYS-101)"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Subject Title (e.g. Physics 101)"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Credits"
            value={formData.credits}
            onChange={(e) => setFormData({ ...formData, credits: Number(e.target.value) })}
            min="1"
            max="6"
            required
          />
          <button type="submit" className={styles.submitBtn}>Add Subject</button>
        </div>
      </form>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Code</th>
              <th>Subject Name</th>
              <th>Department</th>
              <th>Credits</th>
              <th className={styles.actionHeader}>Action</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((sub) => (
              <tr key={sub.id}>
                <td><span className={styles.codeBadge}>{sub.code}</span></td>
                <td><strong>{sub.name}</strong></td>
                <td>{sub.department}</td>
                <td>{sub.credits} Credits</td>
                <td className={styles.actionHeader}>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => onDeleteSubject(sub.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};