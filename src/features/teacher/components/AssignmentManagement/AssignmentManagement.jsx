import React from "react";
import AssignmentList from "./AssignmentList";
import AssignmentForm from "./AssignmentForm";
import SubmissionReview from "./SubmissionReview";
import GradeModal from "./GradeModal";
import useAssignmentManagement from "./useAssignmentManagement.jsx";
import styles from "./AssignmentManagement.module.css";

export const AssignmentManagement = ({ initialAssignments = [] }) => {
  const {
    assignments,
    activeTab,
    editingAssignment,
    selectedAssignment,
    gradingSubmission,
    openCreate,
    openEdit,
    deleteAssignment,
    saveAssignment,
    openReview,
    saveSubmissionGrade,
    backToList,
    setGradingSubmission,
  } = useAssignmentManagement(initialAssignments);

  return (
    <div className={styles.container}>
      {activeTab === "list" && (
        <AssignmentList
          assignments={assignments}
          onOpenCreate={openCreate}
          onOpenEdit={openEdit}
          onDelete={deleteAssignment}
          onOpenReview={openReview}
        />
      )}

      {activeTab === "create" && (
        <AssignmentForm
          editingId={editingAssignment?.id}
          initialData={editingAssignment}
          onSave={saveAssignment}
          onCancel={backToList}
        />
      )}

      {activeTab === "review" && selectedAssignment && (
        <SubmissionReview
          assignment={selectedAssignment}
          onOpenGradeModal={setGradingSubmission}
          onBack={backToList}
        />
      )}

      {gradingSubmission && (
        <GradeModal
          submission={gradingSubmission}
          onSaveGrade={saveSubmissionGrade}
          onClose={() => setGradingSubmission(null)}
        />
      )}
    </div>
  );
};

export default AssignmentManagement;
