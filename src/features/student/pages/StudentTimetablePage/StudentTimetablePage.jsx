import React, { useState } from 'react';

// Data
import { initialTimetableData } from '../../data/studentTimetableData';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Components
import { TimetableHeader } from '../../components/Timetable/TimetableHeader/TimetableHeader';
import { DailyView } from '../../components/Timetable/DailyView/DailyView';
import { WeeklyView } from '../../components/Timetable/WeeklyView/WeeklyView';

import styles from './StudentTimetablePage.module.css';

export const StudentTimetablePage = () => {
  const [timetable] = useState(initialTimetableData);
  const [viewMode, setViewMode] = useState('daily'); // 'daily' or 'weekly'
  const [selectedDay, setSelectedDay] = useState('Monday');

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Class Timetable & Schedule</h2>
            <p>View your daily and weekly class schedules, classroom locations, and teacher details.</p>
          </div>

          <TimetableHeader
            viewMode={viewMode}
            onViewChange={setViewMode}
            selectedDay={selectedDay}
            onDayChange={setSelectedDay}
            days={timetable.days}
          />

          {viewMode === 'daily' ? (
            <DailyView
              day={selectedDay}
              timeSlots={timetable.timeSlots}
              schedule={timetable.weeklySchedule}
            />
          ) : (
            <WeeklyView
              days={timetable.days}
              timeSlots={timetable.timeSlots}
              schedule={timetable.weeklySchedule}
            />
          )}
        </main>
      </div>
    </div>
  );
};