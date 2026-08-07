import React from 'react';

// Hooks
import { usePersistentState } from '../../../../hooks/usePersistentState';

// Data
import { reportCategories, initialExportHistory } from '../../data/adminReportsData';
import { adminDashboardData } from '../../data/adminDashboardData';
import { getUTCDateString } from '../../../../utils/dateTime';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Components
import { ReportGeneratorCard } from '../../components/Reports/ReportGeneratorCard/ReportGeneratorCard';
import { ExportHistoryTable } from '../../components/Reports/ExportHistoryTable/ExportHistoryTable';
import { downloadReport } from '../../components/Reports/reportExport';

import styles from './AdminReportsPage.module.css';

export const AdminReportsPage = () => {
  const [history, setHistory] = usePersistentState('admin-report-history', initialExportHistory);

  const handleGenerate = (reportData) => {
    const newEntry = {
      id: `exp-${Date.now()}`,
      ...reportData,
      generatedBy: "System Admin",
      date: getUTCDateString(),
      status: "Ready"
    };
    setHistory((prev) => [newEntry, ...prev]);
  };

  const handleDownload = (item) => downloadReport(item);

  const handleRemoveReport = (id) => {
    setHistory((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/reports"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.headerRow}>
            <h2>System Reports & Data Exports</h2>
            <p>Generate, filter, and export administrative records for students, attendance, grades, registrations, and faculty.</p>
          </div>

          {/* Cards Grid */}
          <div className={styles.grid}>
            {reportCategories.map((cat) => (
              <ReportGeneratorCard
                key={cat.id}
                category={cat}
                onGenerate={handleGenerate}
              />
            ))}
          </div>

          {/* Export History Section */}
          <ExportHistoryTable
            history={history}
            onDownload={handleDownload}
            onRemove={handleRemoveReport}
          />
        </main>
      </div>
    </div>
  );
};