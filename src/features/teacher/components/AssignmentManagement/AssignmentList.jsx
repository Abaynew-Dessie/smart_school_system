import React, { useState } from "react";
import { Plus, Search, Edit3, Trash2, Clock, Paperclip, Eye, BookOpen } from "lucide-react";
import styles from "./AssignmentManagement.module.css";
import { formatDate } from "./submissionMeta.jsx";
import { PageHeader } from "../PageHeader/PageHeader";
import SubmissionPreview from "./SubmissionPreview";

export const AssignmentList = ({
  assignments,
  onOpenCreate,
  onOpenEdit,
  onDelete,
  onOpenReview,
}) => {
  const [query, setQuery] = useState("");

  const filteredAssignments = assignments.filter((asn) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${asn.title} ${asn.description} ${asn.class}`
      .toLowerCase()
      .includes(q);
  });

  return (
    <>
      <PageHeader
        title="Assignment Management"
        subtitle="Create tasks, set deadlines, upload materials, and grade student submissions"
        actions={
          <button onClick={onOpenCreate}>
            <Plus size={16} /> Create Assignment
          </button>
        }
      />

      <div className={styles.toolbarRow}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search assignments by title, class, or description..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredAssignments.length === 0 ? (
        <div className={styles.emptyState}>
          <p>
            No assignments found for &quot;{query.trim()}&quot;
          </p>
        </div>
      ) : (
        <div className={styles.assignmentGrid}>
          {filteredAssignments.map((asn) => (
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
      )}
    </>
  );
};

export default AssignmentList;
