import React from 'react';

// Data
import { adminDashboardData } from '../../data/adminDashboardData';

// Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Widgets
import { StatCards } from '../../components/Dashboard/StatCards/StatCards';
import { AttendanceOverview } from '../../components/Dashboard/AttendanceOverview/AttendanceOverview';
import { ActivityTimeline } from '../../components/Dashboard/ActivityTimeline/ActivityTimeline';

import styles from './AdminDashboardPage.module.css';

export const AdminDashboardPage = () => {
  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/dashboard"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.welcomeBanner}>
            <div>
              <h2>Welcome, {adminDashboardData.adminInfo.name}</h2>
              <p>Here is an overview of school metrics, pending approvals, and system activities.</p>
            </div>
          </div>

          <StatCards stats={adminDashboardData.kpiStats} />

          <div className={styles.bottomSection}>
            <AttendanceOverview summary={adminDashboardData.attendanceSummary} />
            <ActivityTimeline activities={adminDashboardData.recentActivities} />
          </div>
        </main>
      </div>
    </div>
  );
};