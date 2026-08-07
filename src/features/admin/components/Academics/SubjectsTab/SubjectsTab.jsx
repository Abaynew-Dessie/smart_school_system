import React, { useState } from 'react';
import { Plus, Trash2, Filter } from 'lucide-react';
import styles from './SubjectsTab.module.css';

const CATEGORIES = ['Natural Science', 'Social Science'];
const GENERAL_CATEGORY = 'General';
const DEFAULT_GRADES = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

const isGeneralGrade = (grade) => {
  const num = parseInt(String(grade || '').replace(/\D/g, ''), 10);
  return num === 9 || num === 10;
};

export const SubjectsTab = ({ subjects, classes, onAddSubject, onDeleteSubject }) => {
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    category: GENERAL_CATEGORY
  });
  const [gradeFilter, setGradeFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const gradeOptions = [
    ...new Set([
      ...DEFAULT_GRADES,
      ...classes.map((c) => c.gradeName),
      ...subjects.map((s) => s.grade).filter(Boolean)
    ])
  ];

  const handleGradeChange = (grade) => {
    setFormData((prev) => ({
      ...prev,
      grade,
      category: isGeneralGrade(grade) ? GENERAL_CATEGORY : CATEGORIES[0]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.grade) return;

    onAddSubject({
      ...formData,
      name: formData.name.trim(),
      id: `sub-${Date.now()}`,
      assignedTeachers: []
    });

    setFormData({ name: '', grade: '', category: GENERAL_CATEGORY });
  };

  const filteredSubjects = subjects.filter((sub) => {
    const matchesGrade = gradeFilter === 'All' || sub.grade === gradeFilter;
    const matchesCategory = categoryFilter === 'All' || sub.category === categoryFilter;
    return matchesGrade && matchesCategory;
  });

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.addCard}>
        <h3><Plus size={16} /> Add New Subject</h3>
        <div className={styles.formGrid}>
          <input
            type="text"
            placeholder="Subject Title (e.g. Physics)"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          <select
            value={formData.grade}
            onChange={(e) => handleGradeChange(e.target.value)}
            required
          >
            <option value="">Select Grade</option>
            {gradeOptions.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            disabled={isGeneralGrade(formData.grade)}
          >
            {isGeneralGrade(formData.grade) ? (
              <option value={GENERAL_CATEGORY}>{GENERAL_CATEGORY}</option>
            ) : (
              CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))
            )}
          </select>
          <button type="submit" className={styles.submitBtn}>Add Subject</button>
        </div>
      </form>

      <div className={styles.filterBar}>
        <Filter size={15} />
        <span className={styles.filterLabel}>Filters</span>
        <select
          value={gradeFilter}
          onChange={(e) => setGradeFilter(e.target.value)}
        >
          <option value="All">All Grades</option>
          {gradeOptions.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Subject Name</th>
              <th>Grade</th>
              <th>Category</th>
              <th className={styles.actionHeader}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredSubjects.map((sub) => (
              <tr key={sub.id}>
                <td><strong>{sub.name}</strong></td>
                <td>{sub.grade || '—'}</td>
                <td>
                  <span
                    className={
                      sub.category === 'Natural Science'
                        ? styles.naturalBadge
                        : sub.category === 'Social Science'
                          ? styles.socialBadge
                          : styles.generalBadge
                    }
                  >
                    {sub.category || '—'}
                  </span>
                </td>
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
            {filteredSubjects.length === 0 && (
              <tr>
                <td colSpan="4" className={styles.emptyCell}>No subjects match the selected filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
