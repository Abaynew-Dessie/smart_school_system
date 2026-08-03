import React, { useState } from 'react';

// Data
import {
  initialClassesData,
  initialSubjectsData,
  initialAcademicTerms
} from '../../data/adminAcademicsData';
import { adminDashboardData } from '../../data/adminDashboardData';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Components
import { ClassesTab } from '../../components/Academics/ClassesTab/ClassesTab';
import { SubjectsTab } from '../../components/Academics/SubjectsTab/SubjectsTab';
import { AcademicTermsTab } from '../../components/Academics/AcademicTermsTab/AcademicTermsTab';

import { Layers, BookOpen, Calendar } from 'lucide-react';
import styles from './AdminAcademicsPage.module.css';

export const AdminAcademicsPage = () => {
  const [activeTab, setActiveTab] = useState('classes'); // 'classes' | 'subjects' | 'terms'
  const [classes, setClasses] = useState(initialClassesData);
  const [subjects, setSubjects] = useState(initialSubjectsData);
  const [terms, setTerms] = useState(initialAcademicTerms);

  // Class Actions
  const handleAddClass = (newCls) => setClasses((prev) => [...prev, newCls]);
  const handleDeleteClass = (id) => setClasses((prev) => prev.filter((c) => c.id !== id));

  // Subject Actions
  const handleAddSubject = (newSub) => setSubjects((prev) => [...prev, newSub]);
  const handleDeleteSubject = (id) => setSubjects((prev) => prev.filter((s) => s.id !== id));

  // Term Actions
  const handleSetCurrentTerm = (id) => {
    setTerms((prev) =>
      prev.map((t) => ({ ...t, isCurrent: t.id === id }))
    );
  };

  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/academics"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.headerRow}>
            <h2>Academic Management</h2>
            <p>Configure classes, manage subjects, and update school academic terms.</p>
          </div>

          {/* Navigation Tabs */}
          <div className={styles.tabNav}>
            <button
              className={activeTab === 'classes' ? styles.activeTab : ''}
              onClick={() => setActiveTab('classes')}
            >
              <Layers size={15} /> Classes & Sections
            </button>
            <button
              className={activeTab === 'subjects' ? styles.activeTab : ''}
              onClick={() => setActiveTab('subjects')}
            >
              <BookOpen size={15} /> Subject Catalog
            </button>
            <button
              className={activeTab === 'terms' ? styles.activeTab : ''}
              onClick={() => setActiveTab('terms')}
            >
              <Calendar size={15} /> Academic Terms
            </button>
          </div>

          {/* Tab Views */}
          {activeTab === 'classes' && (
            <ClassesTab
              classes={classes}
              onAddClass={handleAddClass}
              onDeleteClass={handleDeleteClass}
            />
          )}

          {activeTab === 'subjects' && (
            <SubjectsTab
              subjects={subjects}
              onAddSubject={handleAddSubject}
              onDeleteSubject={handleDeleteSubject}
            />
          )}

          {activeTab === 'terms' && (
            <AcademicTermsTab
              terms={terms}
              onSetCurrentTerm={handleSetCurrentTerm}
            />
          )}
        </main>
      </div>
    </div>
  );
};