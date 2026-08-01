import React, { useMemo, useState } from "react";
import styles from "./AssignmentManagement.module.css";
import SubmissionStats from "./SubmissionStats";
import SubmissionFilters from "./SubmissionFilters";
import SubmissionTable from "./SubmissionTable";
import AssignmentDetails from "./AssignmentDetails";
import { formatDate } from "./submissionMeta.jsx";

export const SubmissionReview = ({ assignment, onOpenGradeModal, onBack }) => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");

  const submissions = assignment.submissions || [];

  const stats = useMemo(
    () => ({
      total: submissions.length,
      graded: submissions.filter((s) => s.status === "Graded").length,
      pending: submissions.filter((s) => s.status === "Pending").length,
      returned: submissions.filter((s) => s.status === "Returned").length,
    }),
    [submissions],
  );

  const avgGrade = useMemo(() => {
    const graded = submissions.filter((s) => typeof s.grade === "number");
    return graded.length
      ? Math.round(
          graded.reduce((sum, s) => sum + s.grade, 0) / graded.length,
        )
      : null;
  }, [submissions]);

  const gradedPct = stats.total ? Math.round((stats.graded / stats.total) * 100) : 0;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return submissions.filter((s) => {
      const matchesStatus =
        statusFilter === "all" || s.status.toLowerCase() === statusFilter;
      const matchesQuery =
        !q ||
        s.studentName.toLowerCase().includes(q) ||
        String(s.rollNo).includes(q) ||
        (s.file && s.file.toLowerCase().includes(q));
      return matchesStatus && matchesQuery;
    });
  }, [submissions, statusFilter, query]);

  const filterTabs = [
    { id: "all", label: "All", count: stats.total },
    { id: "pending", label: "Pending", count: stats.pending },
    { id: "graded", label: "Graded", count: stats.graded },
    { id: "returned", label: "Returned", count: stats.returned },
  ];

  const clearFilters = () => { setStatusFilter("all"); setQuery(""); };
  return (
    <div className={styles.reviewContainer}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>{assignment.title}</h2>
          <p className={styles.subtitle}>
            {assignment.class} • Due {formatDate(assignment.deadline)}
          </p>
        </div>
        <button className={styles.secondaryBtn} onClick={onBack}>
          ← Back to Assignments
        </button>
      </div>

      <AssignmentDetails assignment={assignment} />

      <SubmissionStats stats={stats} gradedPct={gradedPct} avgGrade={avgGrade} />

      <SubmissionFilters
        filterTabs={filterTabs}
        statusFilter={statusFilter}
        onFilterChange={setStatusFilter}
        query={query}
        onQueryChange={setQuery}
      />

      <SubmissionTable
        submissions={filtered}
        hasSubmissions={submissions.length > 0}
        onOpenGradeModal={onOpenGradeModal}
        onClearFilters={clearFilters}
      />
    </div>
  );
};

export default SubmissionReview;
