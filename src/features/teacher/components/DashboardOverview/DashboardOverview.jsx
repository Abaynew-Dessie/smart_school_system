import React from "react";
import styles from "./DashboardOverview.module.css";
import { weeklySchedule } from "../../data/teacherMockData";
import { DashboardWelcome } from "./DashboardWelcome";
import { DashboardStats } from "./DashboardStats";
import { DashboardTodayClasses } from "./DashboardTodayClasses";
import { DashboardAnnouncements } from "./DashboardAnnouncements";

export const DashboardOverview = ({ data }) => {
  const todayName = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });
  const todayDate = new Date().toLocaleDateString("en-US", {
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
