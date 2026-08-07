import React, { useState } from 'react';
import { X, Upload, FileText } from 'lucide-react';
import styles from './SubmitAssignmentModal.module.css';

export const SubmitAssignmentModal = ({ assignment, isResubmission, onClose, onSubmitSuccess }) => {
  const [file, setFile] = useState(null);
  const [notes, setNotes] = useState(assignment.submission?.notes || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSubmitSuccess(assignment.id, file.name, notes);
    }, 1000);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h3>{isResubmission ? 'Resubmit Assignment' : 'Submit Assignment'}</h3>
          <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <div className={styles.assignmentSummary}>
          <h4>{assignment.title}</h4>
          <span>{assignment.subject} • Due: {assignment.displayDueDate}</span>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.fileDropArea}>
            <Upload size={28} className={styles.uploadIcon} />
            {file ? (
              <div className={styles.selectedFile}>
                <FileText size={16} />
                <span>{file.name}</span>
              </div>
            ) : (
              <>
                <p>Drag & drop your file here, or <strong>browse</strong></p>
                <span className={styles.supportedFormats}>Supports PDF, DOCX, ZIP (Max 25MB)</span>
              </>
            )}
            <input type="file" required onChange={handleFileChange} className={styles.fileInput} />
          </div>

          <div className={styles.field}>
            <label>Notes for Teacher (Optional)</label>
            <textarea
              rows="3"
              placeholder="Add any comments regarding your submission..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" disabled={!file || isSubmitting} className={styles.submitBtn}>
              {isSubmitting
                ? 'Uploading...'
                : isResubmission
                ? 'Confirm Resubmission'
                : 'Confirm Submission'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};