import React, { useState } from 'react';
import { X, Send, Globe, Lock } from 'lucide-react';
import { visibilityOptions, targetAudienceOptions } from '../../../data/adminNoticeboardData';
import { getUTCDateString, formatTimeUTC } from '../../../../../utils/dateTime';
import styles from './CreateNoticeModal.module.css';

export const CreateNoticeModal = ({ onClose, onPublish, defaultPublisher = '' }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    visibility: 'Public',
    targetAudience: 'Everyone',
    publishedBy: defaultPublisher,
    isPinned: false
  });

  const handleVisibilityChange = (visibility) => {
    setFormData((prev) => ({
      ...prev,
      visibility,
      targetAudience: visibility === 'Private' ? 'Students' : 'Everyone'
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    onPublish({
      ...formData,
      id: `not-${Date.now()}`,
      publishedBy: formData.publishedBy.trim() || 'Administrator',
      date: getUTCDateString(),
      time: formatTimeUTC(),
      status: 'Pending',
      readBy: []
    });
  };

  const isPrivate = formData.visibility === 'Private';

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3><Send size={16} /> Create Announcement</h3>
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
            <label>Published By *</label>
            <input
              type="text"
              required
              placeholder="e.g. Dr. Robert Vance"
              value={formData.publishedBy}
              onChange={(e) => setFormData({ ...formData, publishedBy: e.target.value })}
            />
          </div>

          <div className={styles.field}>
            <label>Visibility *</label>
            <select
              value={formData.visibility}
              onChange={(e) => handleVisibilityChange(e.target.value)}
            >
              {visibilityOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            {isPrivate ? (
              <span className={styles.visibilityHint}><Lock size={12} /> Visible only to the selected audience.</span>
            ) : (
              <span className={styles.visibilityHint}><Globe size={12} /> Visible to everyone on the public landing page.</span>
            )}
          </div>

          {isPrivate && (
            <div className={styles.field}>
              <label>Target Audience *</label>
              <select
                value={formData.targetAudience}
                onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
              >
                {targetAudienceOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          )}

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

          <div className={styles.approvalHint}>
            <Lock size={12} /> This announcement will reach students and teachers only after you approve it.
          </div>

          <div className={styles.modalFooter}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={styles.saveBtn}>Submit for Approval</button>
          </div>
        </form>
      </div>
    </div>
  );
};
