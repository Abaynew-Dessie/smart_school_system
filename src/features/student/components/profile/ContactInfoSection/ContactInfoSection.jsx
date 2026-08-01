import React, { useState } from 'react';
import { Mail, Phone, MapPin, Edit3, Check, X } from 'lucide-react';
import styles from './ContactInfoSection.module.css';

export const ContactInfoSection = ({ contact, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...contact });
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setIsEditing(false);
    setSuccessMsg('Contact details updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleCancel = () => {
    setFormData({ ...contact });
    setIsEditing(false);
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <h3>Contact Information</h3>
          <p>Update your primary email, phone number, and physical address.</p>
        </div>
        {!isEditing && (
          <button className={styles.editBtn} onClick={() => setIsEditing(true)}>
            <Edit3 size={14} /> Update Contact
          </button>
        )}
      </div>

      {successMsg && <div className={styles.alertSuccess}>{successMsg}</div>}

      {isEditing ? (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label><Mail size={14} /> Email Address</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label><Phone size={14} /> Phone Number</label>
            <input
              type="text"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label><MapPin size={14} /> Home Address</label>
            <input
              type="text"
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className={styles.btnRow}>
            <button type="button" className={styles.cancelBtn} onClick={handleCancel}>
              <X size={14} /> Cancel
            </button>
            <button type="submit" className={styles.saveBtn}>
              <Check size={14} /> Save Changes
            </button>
          </div>
        </form>
      ) : (
        <div className={styles.viewList}>
          <div className={styles.row}>
            <span className={styles.label}><Mail size={14} /> Email:</span>
            <strong className={styles.val}>{contact.email}</strong>
          </div>
          <div className={styles.row}>
            <span className={styles.label}><Phone size={14} /> Phone:</span>
            <strong className={styles.val}>{contact.phone}</strong>
          </div>
          <div className={styles.row}>
            <span className={styles.label}><MapPin size={14} /> Address:</span>
            <strong className={styles.val}>{contact.address}</strong>
          </div>
        </div>
      )}
    </div>
  );
};