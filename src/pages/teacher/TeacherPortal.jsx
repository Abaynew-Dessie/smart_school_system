import React, { useState } from "react";
import styles from "./TeacherPortal.module.css";

// Feature Components
import TeacherSidebar from "../../features/teacher/components/TeacherSidebar/TeacherSidebar";
import TeacherHeader from "../../features/teacher/components/TeacherHeader/TeacherHeader";
import DashboardOverview from "../../features/teacher/components/DashboardOverview/DashboardOverview";
import TeacherAnnouncements from "../../features/teacher/components/TeacherAnnouncements/TeacherAnnouncements";
import AttendanceTracker from "../../features/teacher/components/AttendanceTracker/AttendanceTracker";
import GradeEntry from "../../features/teacher/components/GradeEntry/GradeEntry";
import ClassSchedule from "../../features/teacher/components/ClassSchedule/ClassSchedule";
import StudyMaterials from "../../features/teacher/components/StudyMaterials/StudyMaterials";
import Messages from "../../features/teacher/components/Messages/Messages";
import AssignmentManagement from "../../features/teacher/components/AssignmentManagement/AssignmentManagement";
import TeacherProfile from "../../features/teacher/components/TeacherProfile/TeacherProfile";

// Central Mock Data
import { mockTeacherData } from "../../features/teacher/data/teacherMockData";

export const TeacherPortal = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [profile, setProfile] = useState(mockTeacherData.profile);

  return (
    <div className={styles.portalLayout}>
      <TeacherSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className={styles.mainContent}>
        <TeacherHeader
          profile={profile}
          setActiveTab={setActiveTab}
          activeTab={activeTab}
        />

        <main className={styles.viewBody}>
          {activeTab === "dashboard" && (
            <DashboardOverview data={mockTeacherData} />
          )}
          {activeTab === "announcements" && <TeacherAnnouncements />}
          {activeTab === "attendance" && (
            <AttendanceTracker students={mockTeacherData.studentsAttendance} />
          )}
          {activeTab === "grades" && <GradeEntry />}
          {activeTab === "schedule" && (
            <ClassSchedule schedule={mockTeacherData.todaySchedule} />
          )}
          {activeTab === "materials" && <StudyMaterials />}
          {activeTab === "messages" && <Messages />}
          {activeTab === "assignments" && (
            <AssignmentManagement
              initialAssignments={mockTeacherData.assignments}
            />
          )}
          {activeTab === "profile" && (
            <TeacherProfile profile={profile} onSave={setProfile} />
          )}
        </main>
      </div>
    </div>
  );
};

export default TeacherPortal;
