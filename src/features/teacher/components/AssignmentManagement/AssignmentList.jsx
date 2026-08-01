import React from "react";
import { Plus, Edit3, Trash2, Clock, Paperclip, Eye, BookOpen } from "lucide-react";
import styles from "./AssignmentManagement.module.css";
import { formatDate } from "./submissionMeta.jsx";
import SubmissionPreview from "./SubmissionPreview";

export const AssignmentList = ({
  assignments,
  onOpenCreate,
  onOpenEdit,
  onDelete,
  onOpenReview,
}) => {
  return (
    <>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Assignment Management</h2>
          <p className={styles.subtitle}>
            Create tasks, set deadlines, upload materials, and grade student
            submissions
          </p>
        </div>
        <button className={styles.primaryBtn} onClick={onOpenCreate}>
          <Plus size={16} /> Create Assignment
        </button>
      </div>

      <div className={styles.assignmentGrid}>
        {assignments.map((asn) => (
          <div key={asn.id} className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.classBadge}>{asn.class}</span>
              <div className={styles.cardActions}>
                <button
                  className={styles.iconBtn}
                  title="Edit"
                  onClick={() => onOpenEdit(asn)}
                >
                  <Edit3 size={15} />
                </button>
                <button
                  className={`${styles.iconBtn} ${styles.deleteBtn}`}
                  title="Delete"
                  onClick={() => onDelete(asn.id)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            <h3 className={styles.asnTitle}>{asn.title}</h3>
            <p className={styles.asnDesc}>{asn.description}</p>

            {asn.assignmentFile && (
              <div className={styles.attachedFileTag}>
                <Paperclip size={13} /> {asn.assignmentFile}
              </div>
            )}

            {asn.resources && asn.resources.length > 0 && (
              <div className={styles.resourceList}>
                {asn.resources.map((name) => (
                  <div key={name} className={styles.resourceTag}>
                    <BookOpen size={12} /> {name}
                  </div>
                ))}
              </div>
            )}

            <SubmissionPreview submissions={asn.submissions} />

            <div className={styles.metaRow}>
              <div className={styles.deadlineInfo}>
                <Clock size={14} />
                <span>Due: {formatDate(asn.deadline)}</span>
              </div>

              <button
                className={styles.reviewBtn}
                onClick={() => onOpenReview(asn)}
              >
                <Eye size={14} /> Review (
                {asn.submissions ? asn.submissions.length : 0})
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default AssignmentList;
