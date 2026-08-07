import React, { useState } from 'react';

// Central Data
import { initialAssignmentsData } from '../../data/studentAssignmentsData';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout Component Framework
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Page Sub-Components
import { AssignmentFilters } from '../../components/Assignments/AssignmentFilters/AssignmentFilters';
import { AssignmentCard } from '../../components/Assignments/AssignmentCard/AssignmentCard';
import { SubmitAssignmentModal } from '../../components/Assignments/SubmitAssignmentModal/SubmitAssignmentModal';
import { formatDateUTC } from '../../../../utils/dateTime';

import styles from './StudentAssignmentPage.module.css';

export const StudentAssignmentsPage = () => {
  const [assignments, setAssignments] = useState(initialAssignmentsData);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Modal State
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [isResubmissionMode, setIsResubmissionMode] = useState(false);

  const filteredAssignments = assignments.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === 'All' || item.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const handleOpenModal = (assignment, isResubmit = false) => {
    setSelectedAssignment(assignment);
    setIsResubmissionMode(isResubmit);
  };

  const handleSubmissionSuccess = (assignmentId, fileName, notes) => {
    const today = formatDateUTC(new Date(), {
      month: "short", day: "numeric", year: "numeric"
    });

    setAssignments((prev) =>
      prev.map((item) =>
        item.id === assignmentId
          ? {
              ...item,
              status: "Submitted",
              submission: {
                submittedOn: today,
                fileName: fileName,
                notes: notes
              }
            }
          : item
      )
    );
    setSelectedAssignment(null);
  };

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Assignments & Homework</h2>
            <p>View assignments, download resources, submit work, and check teacher feedback.</p>
          </div>

          <AssignmentFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />

          <div className={styles.listGrid}>
            {filteredAssignments.length > 0 ? (
              filteredAssignments.map((assignment) => (
                <AssignmentCard
                  key={assignment.id}
                  assignment={assignment}
                  onSubmitClick={handleOpenModal}
                />
              ))
            ) : (
              <div className={styles.emptyState}>
                <p>No assignments found matching your search or active filter.</p>
              </div>
            )}
          </div>

          {selectedAssignment && (
            <SubmitAssignmentModal
              assignment={selectedAssignment}
              isResubmission={isResubmissionMode}
              onClose={() => setSelectedAssignment(null)}
              onSubmitSuccess={handleSubmissionSuccess}
            />
          )}
        </main>
      </div>
    </div>
  );
};