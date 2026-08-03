import React, { useState } from 'react';

// Data
import { initialRegistrationData } from '../../data/adminRegistrationData';
import { adminDashboardData } from '../../data/adminDashboardData';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Components
import { RegistrationTable } from '../../components/Registration/RegistrationTable/RegistrationTable';
import { ApplicationDetailDrawer } from '../../components/Registration/ApplicationDetailDrawer/ApplicationDetailDrawer';

import { Search, CheckCircle2, XCircle } from 'lucide-react';
import styles from './AdminRegistrationPage.module.css';

export const AdminRegistrationPage = () => {
  const [applications, setApplications] = useState(initialRegistrationData);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [paymentFilter, setPaymentFilter] = useState('All');
  const [selectedIds, setSelectedIds] = useState([]);
  const [viewingApp, setViewingApp] = useState(null);

  // Filter Logic
  const filteredApps = applications.filter((app) => {
    const matchesSearch =
      app.applicantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || app.status === statusFilter;
    const matchesPayment = paymentFilter === 'All' || app.paymentStatus === paymentFilter;

    return matchesSearch && matchesStatus && matchesPayment;
  });

  // Table Selection Handlers
  const handleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(filteredApps.map((a) => a.id));
    } else {
      setSelectedIds([]);
    }
  };

  // Actions
  const handleApproveSingle = (id) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Approved' } : a))
    );
    if (viewingApp?.id === id) {
      setViewingApp((prev) => prev ? { ...prev, status: 'Approved' } : null);
    }
  };

  const handleRejectSingle = (id) => {
    setApplications((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: 'Rejected' } : a))
    );
    if (viewingApp?.id === id) {
      setViewingApp((prev) => prev ? { ...prev, status: 'Rejected' } : null);
    }
  };

  const handleBulkApprove = () => {
    setApplications((prev) =>
      prev.map((a) => (selectedIds.includes(a.id) ? { ...a, status: 'Approved' } : a))
    );
    setSelectedIds([]);
  };

  const handleBulkReject = () => {
    setApplications((prev) =>
      prev.map((a) => (selectedIds.includes(a.id) ? { ...a, status: 'Rejected' } : a))
    );
    setSelectedIds([]);
  };

  const handleTogglePayment = (id) => {
    setApplications((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, paymentStatus: a.paymentStatus === 'Paid' ? 'Unpaid' : 'Paid' }
          : a
      )
    );
  };

  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/registration"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.headerRow}>
            <div>
              <h2>Admissions & Registration Queue</h2>
              <p>Review incoming student applications, batch approve, and verify registration fee payments.</p>
            </div>

            {selectedIds.length > 0 && (
              <div className={styles.bulkActions}>
                <button className={styles.bulkApproveBtn} onClick={handleBulkApprove}>
                  <CheckCircle2 size={15} /> Approve Selected ({selectedIds.length})
                </button>
                <button className={styles.bulkRejectBtn} onClick={handleBulkReject}>
                  <XCircle size={15} /> Reject Selected ({selectedIds.length})
                </button>
              </div>
            )}
          </div>

          {/* Filters Bar */}
          <div className={styles.filtersBar}>
            <div className={styles.searchBox}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search applicant name, app ID, or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className={styles.dropdownsGroup}>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="All">All Application Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>

              <select value={paymentFilter} onChange={(e) => setPaymentFilter(e.target.value)}>
                <option value="All">All Payment Statuses</option>
                <option value="Paid">Paid</option>
                <option value="Unpaid">Unpaid</option>
              </select>
            </div>
          </div>

          {/* Registration Table */}
          <RegistrationTable
            applications={filteredApps}
            selectedIds={selectedIds}
            onSelectRow={handleSelectRow}
            onSelectAll={handleSelectAll}
            onView={(app) => setViewingApp(app)}
            onApproveSingle={handleApproveSingle}
            onRejectSingle={handleRejectSingle}
            onTogglePayment={handleTogglePayment}
          />

          {/* Detail Drawer */}
          <ApplicationDetailDrawer
            application={viewingApp}
            onClose={() => setViewingApp(null)}
            onApprove={handleApproveSingle}
            onReject={handleRejectSingle}
            onTogglePayment={handleTogglePayment}
          />
        </main>
      </div>
    </div>
  );
};