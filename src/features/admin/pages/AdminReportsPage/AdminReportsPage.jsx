import React, { useState } from 'react';

// Data
import { reportCategories, initialExportHistory } from '../../data/adminReportsData';
import { adminDashboardData } from '../../data/adminDashboardData';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Components
import { ReportGeneratorCard } from '../../components/Reports/ReportGeneratorCard/ReportGeneratorCard';
import { ExportHistoryTable } from '../../components/Reports/ExportHistoryTable/ExportHistoryTable';

import styles from './AdminReportsPage.module.css';

export const AdminReportsPage = () => {
  const [history, setHistory] = useState(initialExportHistory);

  const handleGenerate = (reportData) => {
    const newEntry = {
      id: `exp-${Date.now()}`,
      ...reportData,
      generatedBy: "System Admin",
      date: new Date().toISOString().split('T')[0],
      status: "Ready"
    };
    setHistory((prev) => [newEntry, ...prev]);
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
          <ExportHistoryTable history={history} />
        </main>
      </div>
    </div>
  );
};