import React from "react";
import { FileText, Paperclip, BookOpen } from "lucide-react";
import styles from "./AssignmentManagement.module.css";

export const AssignmentDetails = ({ assignment }) => {
  const resources = assignment.resources || [];

  return (
    <div className={styles.detailsCard}>
      <div className={styles.detailsHeader}>
        <FileText size={16} className={styles.detailsIcon} />
        <span className={styles.detailsTitle}>Assignment Brief</span>
      </div>

      {assignment.description && (
        <p className={styles.detailsDesc}>{assignment.description}</p>
      )}

      <div className={styles.detailsFiles}>
        {assignment.assignmentFile && (
          <span className={styles.detailsFile}>
            <Paperclip size={13} /> {assignment.assignmentFile}
          </span>
        )}

        {resources.map((name) => (
          <span key={name} className={styles.detailsFile}>
            <BookOpen size={13} /> {name}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AssignmentDetails;
