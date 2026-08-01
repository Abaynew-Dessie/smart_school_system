import { useState } from "react";

const buildSaved = (a, formData) => ({
  ...a,
  title: formData.title,
  class: formData.selectedClass,
  deadline: formData.deadline,
  description: formData.description,
  assignmentFile: formData.assignmentFile,
  resources: formData.resources,
});

const buildNew = (formData) => ({
  id: `asn-${Date.now()}`,
  title: formData.title,
  class: formData.selectedClass,
  deadline: formData.deadline,
  description: formData.description,
  assignmentFile: formData.assignmentFile,
  resources: formData.resources,
  totalSubmissions: 0,
  gradedCount: 0,
  submissions: [],
});

export const useAssignmentManagement = (initialAssignments = []) => {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [activeTab, setActiveTab] = useState("list");
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [gradingSubmission, setGradingSubmission] = useState(null);

  const openCreate = () => { setEditingAssignment(null); setActiveTab("create"); };
  const openEdit = (asn) => { setEditingAssignment(asn); setActiveTab("create"); };
  const openReview = (asn) => { setSelectedAssignment(asn); setActiveTab("review"); };
  const backToList = () => setActiveTab("list");

  const deleteAssignment = (id) =>
    setAssignments((prev) => prev.filter((a) => a.id !== id));

  const saveAssignment = (formData) => {
    if (editingAssignment) {
      setAssignments((prev) =>
        prev.map((a) =>
          a.id === editingAssignment.id ? buildSaved(a, formData) : a,
        ),
      );
    } else {
      setAssignments((prev) => [buildNew(formData), ...prev]);
    }
    setActiveTab("list");
  };

  const saveSubmissionGrade = (grade, feedback, status) => {
    if (!selectedAssignment || !gradingSubmission) return;

    const updatedSubmissions = selectedAssignment.submissions.map((s) =>
      s.id === gradingSubmission.id
        ? {
            ...s,
            grade:
              grade !== ""
                ? Math.min(20, Math.max(0, Number(grade)))
                : null,
            feedback,
            status,
          }
        : s,
    );

    const gradedCount = updatedSubmissions.filter(
      (s) => s.status === "Graded",
    ).length;
    const updatedAssignment = {
      ...selectedAssignment,
      submissions: updatedSubmissions,
      gradedCount,
    };

    setSelectedAssignment(updatedAssignment);
    setAssignments((prev) =>
      prev.map((a) => (a.id === updatedAssignment.id ? updatedAssignment : a)),
    );
    setGradingSubmission(null);
  };

  return {
    assignments, activeTab, editingAssignment, selectedAssignment,
    gradingSubmission, openCreate, openEdit, deleteAssignment,
    saveAssignment, openReview, saveSubmissionGrade, backToList,
    setGradingSubmission,
  };
};

export default useAssignmentManagement;
