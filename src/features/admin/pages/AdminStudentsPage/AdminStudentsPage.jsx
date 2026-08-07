import React, { useState } from 'react';

// Hooks
import { usePersistentState } from '../../../../hooks/usePersistentState';

// Data
import { initialAdminStudentsData, gradeOptions } from '../../data/adminStudentsData';
import { adminDashboardData } from '../../data/adminDashboardData';
import { getUTCDateString } from '../../../../utils/dateTime';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Components
import { StudentTable } from '../../components/Students/StudentTable/StudentTable';
import { StudentFormModal } from '../../components/Students/StudentFormModal/StudentFormModal';
import { PromoteTransferModal } from '../../components/Students/StudentActionModals/PromoteTransferModal';

import { Search, UserPlus, Award } from 'lucide-react';
import styles from './AdminStudentsPage.module.css';

export const AdminStudentsPage = () => {
  const [students, setStudents] = usePersistentState('admin-students', initialAdminStudentsData);
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [feeFilter, setFeeFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);

  // Modals
  const [formModalStudent, setFormModalStudent] = useState(null); // null = add, object = edit
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [actionModalMode, setActionModalMode] = useState(null); // 'promote'

  // Filter Logic
  const filteredStudents = students.filter((std) => {
    const matchesSearch =
      std.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      std.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      std.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesGrade = gradeFilter === 'All' || std.grade === gradeFilter;
    const matchesStatus = statusFilter === 'All' || std.status === statusFilter;
    const matchesFee =
      feeFilter === 'All' ||
      (feeFilter === 'Paid' && std.monthlyFeeStatus === 'Paid') ||
      (feeFilter === 'Unpaid' && std.monthlyFeeStatus !== 'Paid');

    return matchesSearch && matchesGrade && matchesStatus && matchesFee;
  });

  // Table Selection Handlers
  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(filteredStudents.map((s) => s.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Student Actions
  const handleToggleStatus = (id) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, status: s.status === 'Active' ? 'Disabled' : 'Active' } : s
      )
    );
  };

  const handleSaveStudent = (formData) => {
    if (formModalStudent) {
      // Edit
      setStudents((prev) =>
        prev.map((s) => (s.id === formData.id ? formData : s))
      );
    } else {
      // Create
      const newStd = {
        ...formData,
        id: `std-${Date.now()}`,
        status: 'Active',
        monthlyFeeStatus: 'Pending',
        enrollmentDate: getUTCDateString()
      };
      setStudents((prev) => [newStd, ...prev]);
    }
    setIsFormModalOpen(false);
    setFormModalStudent(null);
  };

  const handleConfirmAction = (data) => {
    if (actionModalMode === 'promote') {
      // Bulk Promote
      setStudents((prev) =>
        prev.map((s) =>
          selectedIds.includes(s.id)
            ? { ...s, grade: data.targetGrade, section: data.targetSection }
            : s
        )
      );
      setSelectedIds([]);
    }
    setActionModalMode(null);
  };

  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/students"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.headerRow}>
            <div>
              <h2>Student Directory & Management</h2>
              <p>Create, edit, assign classes, bulk promote, and manage student accounts.</p>
            </div>

            <div className={styles.headerBtns}>
              {selectedIds.length > 0 && (
                <button
                  className={styles.promoteBtn}
                  onClick={() => setActionModalMode('promote')}
                >
                  <Award size={15} /> Promote ({selectedIds.length})
                </button>
              )}

              <button
                className={styles.addBtn}
                onClick={() => {
                  setFormModalStudent(null);
                  setIsFormModalOpen(true);
                }}
              >
                <UserPlus size={15} /> Add Student
              </button>
            </div>
          </div>

          {/* Filters Bar */}
          <div className={styles.filtersBar}>
            <div className={styles.searchBox}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search name, roll number, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className={styles.dropdownsGroup}>
              <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
                <option value="All">All Grade Levels</option>
                {gradeOptions.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>

              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Disabled">Disabled</option>
              </select>

              <select value={feeFilter} onChange={(e) => setFeeFilter(e.target.value)}>
                <option value="All">All Fee Statuses</option>
                <option value="Paid">Paid</option>
                <option value="Unpaid">Unpaid</option>
              </select>
            </div>
          </div>

          {/* Student Table */}
          <StudentTable
            students={filteredStudents}
            selectedIds={selectedIds}
            onSelectRow={handleSelectRow}
            onSelectAll={handleSelectAll}
            onEdit={(std) => {
              setFormModalStudent(std);
              setIsFormModalOpen(true);
            }}
            onToggleStatus={handleToggleStatus}
          />

          {/* Form Modal */}
          {isFormModalOpen && (
            <StudentFormModal
              student={formModalStudent}
              onClose={() => {
                setIsFormModalOpen(false);
                setFormModalStudent(null);
              }}
              onSave={handleSaveStudent}
            />
          )}

          {/* Action Modal (Promote) */}
          {actionModalMode && (
            <PromoteTransferModal
              mode={actionModalMode}
              count={selectedIds.length}
              onClose={() => setActionModalMode(null)}
              onConfirm={handleConfirmAction}
            />
          )}
        </main>
      </div>
    </div>
  );
};