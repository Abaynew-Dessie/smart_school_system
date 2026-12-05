import React, { useState, useEffect } from 'react';
import { X, UserPlus, Save } from 'lucide-react';
import { gradeOptions, sectionOptions } from '../../../data/adminStudentsData';
import styles from './StudentFormModal.module.css';

export const StudentFormModal = ({ student, onClose, onSave }) => {
  const isEditing = Boolean(student);

  const [formData, setFormData] = useState({
    rollNumber: '',
    name: '',
    gender: 'Male',
    grade: gradeOptions[0],
    section: sectionOptions[0],
    email: '',
    guardianName: '',
    guardianPhone: '',
    status: 'Active'
  });

  useEffect(() => {
    if (student) {
      setFormData(student);
    }
  }, [student]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>
            {isEditing ? <Save size={18} /> : <UserPlus size={18} />}
            {isEditing ? 'Edit Student Details' : 'Register New Student'}
          </h3>
          <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.gridRow}>
            <div className={styles.field}>
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. John Doe"
              />
            </div>

            <div className={styles.field}>
              <label>Roll Number *</label>
              <input
                type="text"
                name="rollNumber"
                required
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="e.g. 2024-1005"
              />
            </div>
          </div>

          <div className={styles.gridRow}>
            <div className={styles.field}>
              <label>Grade Level *</label>
              <select name="grade" value={formData.grade} onChange={handleChange}>
                {gradeOptions.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div className={styles.field}>
              <label>Section *</label>
              <select name="section" value={formData.section} onChange={handleChange}>
                {sectionOptions.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className={styles.gridRow}>
            <div className={styles.field}>
              <label>Student Email *</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="student@school.edu"
              />
            </div>

            <div className={styles.field}>
              <label>Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className={styles.gridRow}>
            <div className={styles.field}>
              <label>Guardian / Parent Name *</label>
              <input
                type="text"
                name="guardianName"
                required
                value={formData.guardianName}
                onChange={handleChange}
                placeholder="e.g. Robert Doe"
              />
            </div>

            <div className={styles.field}>
              <label>Guardian Phone *</label>
              <input
                type="text"
                name="guardianPhone"
                required
                value={formData.guardianPhone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div className={styles.modalFooter}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn}>
              {isEditing ? 'Update Student' : 'Create Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};