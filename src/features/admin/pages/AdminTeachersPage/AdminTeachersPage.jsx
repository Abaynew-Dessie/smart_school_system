import React, { useState } from 'react';

// Hooks
import { usePersistentState } from '../../../../hooks/usePersistentState';

// Data
import { initialAdminTeachersData, departmentOptions } from '../../data/adminTeachersData';
import { adminDashboardData } from '../../data/adminDashboardData';
import { getUTCDateString } from '../../../../utils/dateTime';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Components
import { TeacherTable } from '../../components/Teachers/TeacherTable/TeacherTable';
import { TeacherFormModal } from '../../components/Teachers/TeacherFormModal/TeacherFormModal';
import { AssignSubjectClassModal } from '../../components/Teachers/AssignSubjectClassModal/AssignSubjectClassModal';

import { Search, UserPlus } from 'lucide-react';
import styles from './AdminTeachersPage.module.css';

export const AdminTeachersPage = () => {
  const [teachers, setTeachers] = usePersistentState('admin-teachers', initialAdminTeachersData);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  // Modals
  const [formModalTeacher, setFormModalTeacher] = useState(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [assignModalTeacher, setAssignModalTeacher] = useState(null);

  // Filter Logic
  const filteredTeachers = teachers.filter((tch) => {
    const matchesSearch =
      tch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tch.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tch.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept = departmentFilter === 'All' || tch.department === departmentFilter;

    return matchesSearch && matchesDept;
  });

  // Actions
  const handleToggleStatus = (id) => {
    setTeachers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: t.status === 'Active' ? 'Disabled' : 'Active' } : t
      )
    );
  };

  const handleSaveTeacher = (formData) => {
    if (formModalTeacher) {
      setTeachers((prev) =>
        prev.map((t) => (t.id === formData.id ? { ...t, ...formData } : t))
      );
    } else {
      const newTch = {
        ...formData,
        id: `tch-${Date.now()}`,
        assignedSubjects: [],
        assignedClasses: [],
        status: 'Active',
        joinDate: getUTCDateString()
      };
      setTeachers((prev) => [newTch, ...prev]);
    }
    setIsFormModalOpen(false);
    setFormModalTeacher(null);
  };

  const handleSaveAssignments = (allocation) => {
    setTeachers((prev) =>
      prev.map((t) =>
        t.id === allocation.id
          ? {
              ...t,
              assignedSubjects: allocation.assignedSubjects,
              assignedClasses: allocation.assignedClasses
            }
          : t
      )
    );
    setAssignModalTeacher(null);
  };

  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/teachers"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.headerRow}>
            <div>
              <h2>Teacher Directory & Faculty Management</h2>
              <p>Add teachers, edit faculty details, assign subjects & classes, and toggle status.</p>
            </div>

            <button
              className={styles.addBtn}
              onClick={() => {
                setFormModalTeacher(null);
                setIsFormModalOpen(true);
              }}
            >
              <UserPlus size={15} /> Add Faculty Member
            </button>
          </div>

          {/* Filters Bar */}
          <div className={styles.filtersBar}>
            <div className={styles.searchBox}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search teacher name, employee ID, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="All">All Departments</option>
              {departmentOptions.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {/* Teacher Table */}
          <TeacherTable
            teachers={filteredTeachers}
            onEdit={(tch) => {
              setFormModalTeacher(tch);
              setIsFormModalOpen(true);
            }}
            onToggleStatus={handleToggleStatus}
            onAssign={(tch) => setAssignModalTeacher(tch)}
          />

          {/* Form Modal */}
          {isFormModalOpen && (
            <TeacherFormModal
              teacher={formModalTeacher}
              onClose={() => {
                setIsFormModalOpen(false);
                setFormModalTeacher(null);
              }}
              onSave={handleSaveTeacher}
            />
          )}

          {/* Allocation Modal */}
          {assignModalTeacher && (
            <AssignSubjectClassModal
              teacher={assignModalTeacher}
              onClose={() => setAssignModalTeacher(null)}
              onSave={handleSaveAssignments}
            />
          )}
        </main>
      </div>
    </div>
  );
};