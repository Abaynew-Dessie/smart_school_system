import React, { useState } from "react";
import { X, FileText, RotateCcw, CheckCircle, Hash, Clock, Download } from "lucide-react";
import styles from "./AssignmentManagement.module.css";
import { formatDate, downloadFile } from "./submissionMeta.jsx";

export const GradeModal = ({ submission, onSaveGrade, onClose }) => {
  const [gradeInput, setGradeInput] = useState(
    submission.grade !== null ? submission.grade : "",
  );
  const [feedbackInput, setFeedbackInput] = useState(submission.feedback || "");

  const handleGradeChange = (e) => {
    const value = e.target.value;
    if (value === "") {
      setGradeInput("");
      return;
    }
    const num = Number(value);
    if (Number.isNaN(num)) return;
    setGradeInput(Math.min(20, Math.max(0, num)));
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h3>Review Submission: {submission.studentName}</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.submissionMetaRow}>
            <span className={styles.submissionMetaItem}>
              <Hash size={13} /> Roll No: {submission.rollNo}
            </span>
            <span className={styles.submissionMetaItem}>
              <Clock size={13} /> {formatDate(submission.submittedAt)}
            </span>
          </div>

          <div className={styles.submissionFileBox}>
            <FileText size={18} />
            <span>
              Submitted File: <strong>{submission.file}</strong>
            </span>
            <button
              className={styles.fileDownloadBtn}
              title="Download file"
              onClick={() =>
                downloadFile(submission.file, submission.fileUrl)
              }
            >
              <Download size={14} />
            </button>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Grade Score (0 - 20)</label>
            <input
              type="number"
              min="0"
              max="20"
              placeholder="e.g. 18"
              value={gradeInput}
              onChange={handleGradeChange}
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Teacher Feedback</label>
            <textarea
              rows={3}
              placeholder="Enter comments or corrections..."
              value={feedbackInput}
              onChange={(e) => setFeedbackInput(e.target.value)}
              className={styles.textarea}
            />
          </div>
        </div>

        <div className={styles.modalFooter}>
          <button
            className={styles.returnBtn}
            onClick={() => onSaveGrade(gradeInput, feedbackInput, "Returned")}
          >
            <RotateCcw size={15} /> Return Work for Correction
          </button>

          <button
            className={styles.saveGradeBtn}
            onClick={() => onSaveGrade(gradeInput, feedbackInput, "Graded")}
          >
            <CheckCircle size={15} /> Grade & Finalize
          </button>
        </div>
      </div>
    </div>
  );
};

export default GradeModal;
