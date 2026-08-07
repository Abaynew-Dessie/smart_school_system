import React from 'react';

// Central Mock Data
import { studentDashboardData } from '../../data/studentDashboardData';
import { initialTimetableData } from '../../data/studentTimetableData';
import { initialAttendanceData } from '../../data/studentAttendanceData';
import { initialAssignmentsData } from '../../data/studentAssignmentsData';
import { initialGradesData } from '../../data/studentGradesData';
import { initialAnnouncementsData } from '../../data/studentAnnouncementsData';

// Modular Sub-Components
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';
import { StatCards } from '../../components/StatCards/StatCards';
import { AttendanceOverview } from '../../components/AttendanceOverview/AttendanceOverview';
import { TimetableWidget } from '../../components/TimetableWidget/TimetableWidget';
import { UpcomingAssignments } from '../../components/UpcomingAssignments/UpcomingAssignments';
import { RecentGradesWidget } from '../../components/RecentGradesWidget/RecentGradesWidget';
import { AnnouncementsWidget } from '../../components/AnnouncementsWidget/AnnouncementsWidget';
import { QuickLinksWidget } from '../../components/QuickLinksWidget/QuickLinksWidget';

import styles from './StudentDashboard.module.css';
import { getUTCFullDate, getUTCWeekday } from '../../../../utils/dateTime';

const subjectIconMap = {
  Mathematics: 'Math',
  Chemistry: 'Chemistry',
  English: 'English',
  History: 'History',
  Physics: 'Physics',
  'Computer Science': 'CompSci',
  'Library & Self Study': 'Library'
};

export const StudentDashboard = () => {
  const { student, sidebarNav, statCards, quickLinks } = studentDashboardData;

  const todayDay = getUTCWeekday();

  const timetable = initialTimetableData.weeklySchedule[todayDay]
    ? initialTimetableData.weeklySchedule[todayDay].map((slot, idx) => ({
        id: `t-${idx + 1}`,
        period: slot.period,
        time:
          initialTimetableData.timeSlots.find((ts) => ts.period === slot.period)?.time || slot.period,
        subject: slot.subject,
        teacher: slot.teacher,
        room: slot.room,
        icon: subjectIconMap[slot.subject] || 'Default'
      }))
    : [];

  const attendanceChart = {
    percentage: `${initialAttendanceData.stats.overallPercentage}%`,
    label: 'Overall Attendance',
    trend: initialAttendanceData.trendData,
    counts: [
      { label: 'Present', val: initialAttendanceData.stats.presentDays, color: 'green' },
      { label: 'Absent', val: initialAttendanceData.stats.absentDays, color: 'red' },
      { label: 'Late', val: initialAttendanceData.stats.lateDays, color: 'yellow' }
    ]
  };

  const upcomingAssignments = initialAssignmentsData
    .filter((a) => a.status !== 'Graded')
    .map((a) => ({
      id: a.id,
      title: a.title,
      subject: a.subject,
      dueDate: a.dueDateFormatted,
      priority: a.priority
    }));

  const recentGrades = initialGradesData.courses.map((c) => ({
    id: c.id,
    subject: c.name,
    date: c.term,
    grade: `${c.percentage}%`,
    percentage: "Out of 100%"
  }));

  const announcements = initialAnnouncementsData.map((a) => ({
    id: a.id,
    title: a.title,
    desc: a.shortSummary,
    date: a.date
  }));

  return (
    <div className={styles.dashboardContainer}>
      <StudentSidebar student={student} navItems={sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={student} />

        <main className={styles.pageContent}>
          {/* Header Greeting */}
          <div className={styles.headerTitle}>
            <div>
              <h2>Good Morning, {student.name.split(' ')[0]}!</h2>
              <p>Here's what's happening with your academic journey today.</p>
            </div>
            <div className={styles.dateBadge}>📅 {getUTCFullDate()}</div>
          </div>

          {/* Stat Cards */}
          <StatCards stats={statCards} />

          {/* Main Grid Row 1 */}
          <div className={styles.gridThreeCol}>
            <AttendanceOverview data={attendanceChart} />
            <TimetableWidget timetable={timetable} />
            <UpcomingAssignments assignments={upcomingAssignments} />
          </div>

          {/* Main Grid Row 2 */}
          <div className={styles.gridThreeCol}>
            <RecentGradesWidget grades={recentGrades} />
            <AnnouncementsWidget announcements={announcements} />
            <QuickLinksWidget links={quickLinks} />
          </div>
        </main>
      </div>
    </div>
  );
};