import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { audienceOptions } from '../../../data/adminNoticeboardData';
import styles from './CreateNoticeModal.module.css';

export const CreateNoticeModal = ({ onClose, onPublish }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    targetAudience: audienceOptions[0],
    isPinned: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    onPublish({
      ...formData,
      id: `not-${Date.now()}`,
      author: 'Administrator',
      date: new Date().toISOString().split('T')[0],
      status: 'Published'
    });
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3><Send size={16} /> Publish Announcement</h3>
          <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Announcement Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Campus Holiday Notice"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className={styles.field}>
            <label>Target Audience *</label>
            <select
              value={formData.targetAudience}
              onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
            >
              {audienceOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label>Notice Content *</label>
            <textarea
              required
              rows={5}
              placeholder="Write announcement details..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            />
          </div>

          <div className={styles.checkboxField}>
            <input
              type="checkbox"
              id="pinNotice"
              checked={formData.isPinned}
              onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
            />
            <label htmlFor="pinNotice">Pin this notice to top of board</label>
          </div>

          <div className={styles.modalFooter}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn}>Publish Notice</button>
          </div>
        </form>
      </div>
    </div>
  );
};