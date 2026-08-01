import React, { useState } from 'react';

// Data
import { initialAttendanceData } from '../../data/studentAttendanceData';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Components
import { AttendanceStats } from '../../components/Attendance/AttendanceStats/AttendanceStats';
import { AttendanceChart } from '../../components/Attendance/AttendanceChart/AttendanceChart';
import { AttendanceTable } from '../../components/Attendance/AttendanceTable/AttendanceTable';

import styles from './StudentAttendancePage.module.css';

export const StudentAttendancePage = () => {
  const [attendance] = useState(initialAttendanceData);
  const [selectedMonth, setSelectedMonth] = useState('This Month');

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Attendance Record</h2>
            <p>Monitor your overall presence, absence trends, and detailed daily class logs.</p>
          </div>

          {/* Metric Cards */}
          <AttendanceStats stats={attendance.stats} />

          {/* Chart Trend */}
          <AttendanceChart
            trendData={attendance.trendData}
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />

          {/* Log Table */}
          <AttendanceTable logs={attendance.logs} />
        </main>
      </div>
    </div>
  );
};