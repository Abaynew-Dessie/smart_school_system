import React, { useState } from 'react';

// Data
import {
  initialSchoolProfile,
  initialAcademicRules,
  initialPermissions
} from '../../data/adminSettingsData';
import { adminDashboardData } from '../../data/adminDashboardData';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Components
import { SchoolProfileTab } from '../../components/Settings/SchoolProfileTab/SchoolProfileTab';
import { AcademicRulesTab } from '../../components/Settings/AcademicRulesTab/AcademicRulesTab';
import { PermissionsTab } from '../../components/Settings/PermissionsTab/PermissionsTab';

import { Building, Award, ShieldCheck, Save, Check } from 'lucide-react';
import styles from './AdminSettingsPage.module.css';

export const AdminSettingsPage = () => {
  const [activeTab, setActiveTab] = useState('school'); // 'school' | 'academic' | 'permissions'
  const [schoolProfile, setSchoolProfile] = useState(initialSchoolProfile);
  const [academicRules, setAcademicRules] = useState(initialAcademicRules);
  const [permissions, setPermissions] = useState(initialPermissions);
  const [savedNotice, setSavedNotice] = useState(false);

  // Field change handlers
  const handleProfileChange = (key, value) => {
    setSchoolProfile((prev) => ({ ...prev, [key]: value }));
  };

  const handleRulesChange = (key, value) => {
    setAcademicRules((prev) => ({ ...prev, [key]: value }));
  };

  const handleTogglePermission = (roleIndex, key) => {
    setPermissions((prev) =>
      prev.map((perm, idx) =>
        idx === roleIndex ? { ...perm, [key]: !perm[key] } : perm
      )
    );
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/settings"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.headerRow}>
            <div>
              <h2>System Settings & Configurations</h2>
              <p>Manage institution profile, global grading/attendance rules, and role access permissions.</p>
            </div>

            {savedNotice && (
              <div className={styles.savedBadge}>
                <Check size={14} /> Settings Saved Successfully
              </div>
            )}
          </div>

          {/* Navigation Tabs */}
          <div className={styles.tabNav}>
            <button
              className={activeTab === 'school' ? styles.activeTab : ''}
              onClick={() => setActiveTab('school')}
            >
              <Building size={15} /> School Profile
            </button>
            <button
              className={activeTab === 'academic' ? styles.activeTab : ''}
              onClick={() => setActiveTab('academic')}
            >
              <Award size={15} /> Academic & Attendance Rules
            </button>
            <button
              className={activeTab === 'permissions' ? styles.activeTab : ''}
              onClick={() => setActiveTab('permissions')}
            >
              <ShieldCheck size={15} /> User Permissions
            </button>
          </div>

          {/* Form Card Container */}
          <form onSubmit={handleSave} className={styles.settingsCard}>
            {activeTab === 'school' && (
              <SchoolProfileTab
                profile={schoolProfile}
                onChange={handleProfileChange}
              />
            )}

            {activeTab === 'academic' && (
              <AcademicRulesTab
                rules={academicRules}
                onChange={handleRulesChange}
              />
            )}

            {activeTab === 'permissions' && (
              <PermissionsTab
                permissions={permissions}
                onToggle={handleTogglePermission}
              />
            )}

            <div className={styles.cardFooter}>
              <button type="submit" className={styles.saveBtn}>
                <Save size={14} /> Save Configuration Changes
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};