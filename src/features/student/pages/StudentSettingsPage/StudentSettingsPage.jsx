import React, { useState } from 'react';
import { Bell, Mail, MessageSquare, Globe, BellRing } from 'lucide-react';

import { studentDashboardData } from '../../data/studentDashboardData';
import { ChangePasswordSection } from '../../components/profile/ChangePasswordSection/ChangePasswordSection';

import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

import styles from './StudentSettingsPage.module.css';

export const StudentSettingsPage = () => {
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    messageNotifications: true,
    announcements: true,
    grades: true,
  });

  const [language, setLanguage] = useState('English');

  const togglePref = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const prefItems = [
    { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive updates via email', icon: Mail },
    { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Receive text message alerts', icon: MessageSquare },
    { key: 'pushNotifications', label: 'Push Notifications', desc: 'Real-time browser alerts', icon: Bell },
    { key: 'messageNotifications', label: 'New Messages', desc: 'Notify when a new message arrives', icon: BellRing },
    { key: 'announcements', label: 'Announcements', desc: 'School and class announcements', icon: Bell },
    { key: 'grades', label: 'Grade Updates', desc: 'Notify when new grades are published', icon: Bell },
  ];

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Settings</h2>
            <p>Manage your notification preferences, language, and account security.</p>
          </div>

          <div className={styles.grid}>
            <div className={styles.leftCol}>
              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <Bell size={18} className={styles.cardIcon} />
                  <div>
                    <h3>Notification Preferences</h3>
                    <p>Choose how you want to be notified.</p>
                  </div>
                </div>

                <div className={styles.prefList}>
                  {prefItems.map((item) => {
                    const Icon = item.icon;
                    const value = preferences[item.key];
                    return (
                      <button
                        key={item.key}
                        className={styles.prefRow}
                        onClick={() => togglePref(item.key)}
                        role="switch"
                        aria-checked={value}
                      >
                        <div className={styles.prefInfo}>
                          <Icon size={16} className={styles.prefIcon} />
                          <div>
                            <span className={styles.prefLabel}>{item.label}</span>
                            <span className={styles.prefDesc}>{item.desc}</span>
                          </div>
                        </div>
                        <span className={value ? styles.toggleOn : styles.toggleOff}>
                          <span className={styles.toggleDot} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <Globe size={18} className={styles.cardIcon} />
                  <div>
                    <h3>Language & Region</h3>
                    <p>Set your preferred language.</p>
                  </div>
                </div>
                <div className={styles.field}>
                  <label>Preferred Language</label>
                  <select
                    className={styles.select}
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option value="English">English</option>
                    <option value="Amharic">Amharic</option>
                    <option value="French">French</option>
                  </select>
                </div>
              </div>
            </div>

            <div className={styles.rightCol}>
              <ChangePasswordSection />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentSettingsPage;
