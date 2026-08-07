import React from 'react';
import { Download, Upload, RefreshCw, Calendar, FileText, Award, CheckCircle2, Clock } from 'lucide-react';
import styles from './AssignmentCard.module.css';
import { parseUTCDate } from '../../../../../utils/dateTime';

export const AssignmentCard = ({ assignment, onSubmitClick }) => {
  const isPending = assignment.status === "Pending";
  const isSubmitted = assignment.status === "Submitted";
  const isGraded = assignment.status === "Graded";

  // Check if current UTC date is before deadline
  const isBeforeDeadline = new Date() < parseUTCDate(assignment.dueDate);

  return (
    <div className={styles.card}>
      {/* Top Header Row */}
      <div className={styles.cardHeader}>
        <div>
          <span className={styles.subjectBadge}>{assignment.subject}</span>
          <h3 className={styles.title}>{assignment.title}</h3>
          <span className={styles.teacher}>Teacher: {assignment.teacher}</span>
        </div>

        <div className={styles.statusGroup}>
          <span className={`${styles.statusBadge} ${styles[assignment.status.toLowerCase()]}`}>
            {isPending && <Clock size={12} />}
            {isSubmitted && <CheckCircle2 size={12} />}
            {isGraded && <Award size={12} />}
            {assignment.status}
          </span>
          <span className={`${styles.priorityBadge} ${styles[assignment.priority.toLowerCase()]}`}>
            {assignment.priority} Priority
          </span>
        </div>
      </div>

      {/* Description */}
      <p className={styles.description}>{assignment.description}</p>

      {/* Download Teacher File Attachment */}
      {assignment.attachedFile && (
        <div className={styles.attachmentBox}>
          <div className={styles.fileInfo}>
            <FileText size={16} className={styles.fileIcon} />
            <div>
              <span className={styles.fileName}>{assignment.attachedFile.name}</span>
              <span className={styles.fileSize}>({assignment.attachedFile.size})</span>
            </div>
          </div>
          <a
            href={assignment.attachedFile.downloadUrl}
            download={assignment.attachedFile.name}
            className={styles.downloadBtn}
          >
            <Download size={14} /> Download File
          </a>
        </div>
      )}

      {/* Submission Info Box (If Submitted/Graded) */}
      {assignment.submission && (
        <div className={styles.submissionBox}>
          <div className={styles.submissionMeta}>
            <span>Submitted File: <strong>{assignment.submission.fileName}</strong></span>
            <span>Date: {assignment.submission.submittedOn}</span>
          </div>
          {assignment.submission.notes && (
            <p className={styles.notesText}>Note: "{assignment.submission.notes}"</p>
          )}
        </div>
      )}

      {/* View Grade & Teacher Feedback (If Graded) */}
      {isGraded && (
        <div className={styles.gradeBox}>
          <Award size={20} className={styles.gradeIcon} />
          <div className={styles.gradeDetails}>
            <div className={styles.gradeHeader}>
              <span className={styles.scoreText}>
                Grade: <strong>{assignment.obtainedPoints}</strong> / {assignment.totalPoints}
              </span>
              <span className={styles.gradeBadge}>{assignment.gradeLetter}</span>
            </div>
            {assignment.feedback && (
              <p className={styles.feedbackText}>"{assignment.feedback}"</p>
            )}
          </div>
        </div>
      )}

      {/* Card Footer Actions */}
      <div className={styles.cardFooter}>
        <div className={styles.dateInfo}>
          <Calendar size={14} />
          <span>Due Date: <strong>{assignment.dueDateFormatted}</strong></span>
        </div>

        <div className={styles.actionGroup}>
          {/* First Submission */}
          {isPending && (
            <button className={styles.submitBtn} onClick={() => onSubmitClick(assignment, false)}>
              <Upload size={14} /> Submit Assignment
            </button>
          )}

          {/* Resubmit Option (Allowed only if submitted and deadline hasn't passed) */}
          {isSubmitted && isBeforeDeadline && (
            <button className={styles.resubmitBtn} onClick={() => onSubmitClick(assignment, true)}>
              <RefreshCw size={14} /> Resubmit Work
            </button>
          )}
        </div>
      </div>
    </div>
  );
};