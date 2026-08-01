import React, { useState } from 'react';

// Data
import { initialStudentProfileData } from '../../data/studentProfileData';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Page Sub-Components
import { ProfileHeader } from '../../components/Profile/ProfileHeader/ProfileHeader';
import { ContactInfoSection } from '../../components/Profile/ContactInfoSection/ContactInfoSection';
import { AcademicDetailsSection } from '../../components/Profile/AcademicDetailsSection/AcademicDetailsSection';
import { ChangePasswordSection } from '../../components/profile/ChangePasswordSection/ChangePasswordSection';
import { LogoutSection } from '../../components/profile/LogoutSection/LogoutSection';

import styles from './StudentProfilePage.module.css';

export const StudentProfilePage = () => {
  const [profileData, setProfileData] = useState(initialStudentProfileData);

  const handleUpdateContact = (newContact) => {
    setProfileData((prev) => ({
      ...prev,
      contact: newContact
    }));
  };

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          {/* Requirement 1: View Profile Header */}
          <ProfileHeader profile={profileData.profile} academic={profileData.academic} />

          {/* Requirement 1 (Continued): Profile Details */}
          <AcademicDetailsSection
            profile={profileData.profile}
            academic={profileData.academic}
            guardian={profileData.guardian}
          />

          {/* Requirement 2: Update Contact Information */}
          <ContactInfoSection contact={profileData.contact} onSave={handleUpdateContact} />

          {/* Requirement 3: Change Password */}
          <ChangePasswordSection />

          {/* Requirement 4: Logout */}
          <LogoutSection />
        </main>
      </div>
    </div>
  );
};