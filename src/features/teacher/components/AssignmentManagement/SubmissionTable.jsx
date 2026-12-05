import React from "react";
import { Inbox } from "lucide-react";
import styles from "./AssignmentManagement.module.css";
import SubmissionTableRow from "./SubmissionTableRow";

export const SubmissionTable = ({
  submissions,
  hasSubmissions,
  onOpenGradeModal,
  onClearFilters,
}) => {
  return (
    <div className={styles.tableCard}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Student</th>
            <th>Roll No</th>
            <th>Submitted At</th>
            <th>Attached File</th>
            <th>Status</th>
            <th>Grade</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {submissions.map((sub) => (
            <SubmissionTableRow
              key={sub.id}
              submission={sub}
              onOpenGradeModal={onOpenGradeModal}
            />
          ))}

          {submissions.length === 0 && (
            <tr>
              <td colSpan={7} className={styles.emptyCell}>
                <div className={styles.emptyState}>
                  <Inbox size={28} />
                  <p>
                    {hasSubmissions
                      ? "No submissions match the current filter."
                      : "No student submissions received yet."}
                  </p>
                  {hasSubmissions && (
                    <button
                      className={styles.secondaryBtn}
                      onClick={onClearFilters}
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default SubmissionTable;
