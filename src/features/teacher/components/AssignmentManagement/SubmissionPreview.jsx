import React from "react";
import { CheckCircle, Clock, RotateCcw, Inbox } from "lucide-react";
import styles from "./AssignmentManagement.module.css";
import { getInitials } from "./submissionMeta.jsx";

const STATUS_META = {
  Graded: { icon: CheckCircle, avatar: styles.previewGraded },
  Pending: { icon: Clock, avatar: styles.previewPending },
  Returned: { icon: RotateCcw, avatar: styles.previewReturned },
};

export const SubmissionPreview = ({ submissions = [] }) => {
  const graded = submissions.filter((s) => s.status === "Graded").length;
  const pending = submissions.filter((s) => s.status === "Pending").length;
  const returned = submissions.filter((s) => s.status === "Returned").length;
  const pct = submissions.length
    ? Math.round((graded / submissions.length) * 100)
    : 0;

  return (
    <div className={styles.subPreview}>
      <div className={styles.subPreviewHeader}>
        <span className={styles.subPreviewLabel}>Submitted Work</span>
        <span className={styles.subPreviewCount}>{submissions.length}</span>
      </div>

      {submissions.length === 0 ? (
        <p className={styles.subPreviewEmpty}>
          <Inbox size={14} /> No submissions yet.
        </p>
      ) : (
        <>
          <div className={styles.subPreviewAvatars}>
            {submissions.map((s) => {
              const meta = STATUS_META[s.status] || STATUS_META.Pending;
              const Icon = meta.icon;
              return (
                <div
                  key={s.id}
                  className={styles.subAvatarWrap}
                  title={`${s.studentName} • ${s.status}`}
                >
                  <div className={`${styles.subAvatar} ${meta.avatar}`}>
                    {getInitials(s.studentName)}
                  </div>
                  <Icon size={11} className={styles.subAvatarStatus} />
                </div>
              );
            })}
          </div>

          <div className={styles.subPreviewBar}>
            <div
              className={styles.subPreviewFill}
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className={styles.subPreviewLegend}>
            <span className={styles.previewGraded}>
              <CheckCircle size={11} /> {graded} Graded
            </span>
            <span className={styles.previewPending}>
              <Clock size={11} /> {pending} Pending
            </span>
            <span className={styles.previewReturned}>
              <RotateCcw size={11} /> {returned} Returned
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default SubmissionPreview;
