import React from "react";
import styles from "./DashboardOverview.module.css";
import { weeklySchedule } from "../../data/teacherMockData";
import { DashboardWelcome } from "./DashboardWelcome";
import { DashboardStats } from "./DashboardStats";
import { DashboardTodayClasses } from "./DashboardTodayClasses";
import { DashboardAnnouncements } from "./DashboardAnnouncements";
import { getUTCWeekday, formatDateUTC } from "../../../../utils/dateTime";

export const DashboardOverview = ({ data }) => {
  const todayName = getUTCWeekday();
  const todayDate = formatDateUTC(new Date(), {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const todayClasses = weeklySchedule[todayName] || [];

  return (
    <div className={styles.dashboardContainer}>
      <DashboardWelcome name={data.profile.name} />

      {/* Stats Grid */}
      <DashboardStats stats={data.stats} />

      {/* Main Content Sections */}
      <div className={styles.sectionsGrid}>
        {/* Today's Schedule */}
        <DashboardTodayClasses
          classes={todayClasses}
          todayName={todayName}
          todayDate={todayDate}
        />

        {/* Announcements */}
        <DashboardAnnouncements items={data.recentAnnouncements} />
      </div>
    </div>
  );
};

export default DashboardOverview;
