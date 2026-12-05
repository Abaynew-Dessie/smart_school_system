import React, { useEffect, useState } from 'react';

// Data
import { adminDashboardData } from '../../data/adminDashboardData';
import { useRegistrations } from '../../data/registrationsStore';

// Services
import { getAttendanceSummary } from '../../../../services/attendanceService';
import { getRecentActivities } from '../../../../services/noticeboardService';

// Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Widgets
import { StatCards } from '../../components/Dashboard/StatCards/StatCards';
import { AttendanceOverview } from '../../components/Dashboard/AttendanceOverview/AttendanceOverview';
import { ActivityTimeline } from '../../components/Dashboard/ActivityTimeline/ActivityTimeline';

import styles from './AdminDashboardPage.module.css';

export const AdminDashboardPage = () => {
  const [attendanceSummary, setAttendanceSummary] = useState(adminDashboardData.attendanceSummary);
  const [recentActivities, setRecentActivities] = useState(adminDashboardData.recentActivities);
  const registrations = useRegistrations();

  const pendingRegistrations = registrations.filter(
    (app) => app.status === 'Pending'
  ).length;

  const kpiStats = adminDashboardData.kpiStats.map((stat) =>
    stat.title === 'Pending Registrations'
      ? { ...stat, count: String(pendingRegistrations) }
      : stat
  );

  useEffect(() => {
    let mounted = true;
    getAttendanceSummary().then((summary) => {
      if (mounted) setAttendanceSummary(summary);
    });
    getRecentActivities().then((activities) => {
      if (mounted) setRecentActivities(activities);
    });
    return () => {
      mounted = false;
    };
  }, []);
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

          <StatCards stats={kpiStats} />

          <div className={styles.bottomSection}>
            <AttendanceOverview summary={attendanceSummary} />
            <ActivityTimeline activities={recentActivities} />
          </div>
        </main>
      </div>
    </div>
  );
};