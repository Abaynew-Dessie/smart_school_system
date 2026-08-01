import React from "react";
import { Paperclip, Edit3, Download } from "lucide-react";
import styles from "./AssignmentManagement.module.css";
import {
  STATUS_META,
  getInitials,
  formatDate,
  getGradeTone,
  downloadFile,
} from "./submissionMeta.jsx";

export const SubmissionTableRow = ({ submission, onOpenGradeModal }) => {
  const meta = STATUS_META[submission.status] || STATUS_META.Pending;
  const StatusIcon = meta.icon;
  const isGraded = typeof submission.grade === "number";
  const tone = getGradeTone(submission.grade);
  const gradeTone = tone
    ? styles[`grade${tone.charAt(0).toUpperCase()}${tone.slice(1)}`]
    : "";

  return (
    <tr>
      <td>
        <div className={styles.studentCell}>
          <div className={styles.avatar}>
            {getInitials(submission.studentName)}
          </div>
          <span className={styles.studentName}>{submission.studentName}</span>
        </div>
      </td>
      <td className={styles.rollCell}>{submission.rollNo}</td>
      <td>{formatDate(submission.submittedAt)}</td>
      <td>
        <button
          className={styles.fileLink}
          title={`Download ${submission.file}`}
          onClick={() => downloadFile(submission.file, submission.fileUrl)}
        >
          <Paperclip size={13} /> {submission.file}
          <Download size={12} />
        </button>
      </td>
      <td>
        <span
          className={`${styles.statusBadge} ${
            styles[submission.status.toLowerCase()]
          }`}
        >
          <StatusIcon size={11} /> {meta.label}
        </span>
      </td>
      <td>
        {isGraded ? (
          <span className={`${styles.gradeChip} ${gradeTone}`}>
            {submission.grade}/20
          </span>
        ) : (
          <span className={styles.gradeDash}>—</span>
        )}
      </td>
      <td>
        <button
          className={styles.gradeActionBtn}
          onClick={() => onOpenGradeModal(submission)}
        >
          <Edit3 size={13} /> Review / Grade
        </button>
      </td>
    </tr>
  );
};

export default SubmissionTableRow;
