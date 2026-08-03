import React, { useState, useEffect } from 'react';
import { X, UserPlus, Save } from 'lucide-react';
import { departmentOptions } from '../../../data/adminTeachersData';
import styles from './TeacherFormModal.module.css';

export const TeacherFormModal = ({ teacher, onClose, onSave }) => {
  const isEditing = Boolean(teacher);

  const [formData, setFormData] = useState({
    employeeId: '',
    name: '',
    email: '',
    phone: '',
    department: departmentOptions[0],
    status: 'Active'
  });

  useEffect(() => {
    if (teacher) {
      setFormData(teacher);
    }
  }, [teacher]);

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
            {isEditing ? 'Edit Teacher Record' : 'Register New Faculty Member'}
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
                placeholder="e.g. Dr. Alex Morgan"
              />
            </div>

            <div className={styles.field}>
              <label>Employee ID *</label>
              <input
                type="text"
                name="employeeId"
                required
                value={formData.employeeId}
                onChange={handleChange}
                placeholder="e.g. EMP-9004"
              />
            </div>
          </div>

          <div className={styles.gridRow}>
            <div className={styles.field}>
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="a.morgan@school.edu"
              />
            </div>

            <div className={styles.field}>
              <label>Contact Phone *</label>
              <input
                type="text"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div className={styles.field}>
            <label>Department *</label>
            <select name="department" value={formData.department} onChange={handleChange}>
              {departmentOptions.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div className={styles.modalFooter}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn}>
              {isEditing ? 'Update Profile' : 'Add Teacher'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};