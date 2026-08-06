import React, { useState } from 'react';

// Hooks
import { usePersistentState } from '../../../../hooks/usePersistentState';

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
  const [classes, setClasses] = usePersistentState('admin-classes', initialClassesData);
  const [subjects, setSubjects] = usePersistentState('admin-subjects', initialSubjectsData);
  const [terms, setTerms] = usePersistentState('admin-academic-terms', initialAcademicTerms);

  // Class Actions
  const handleAddClass = (newCls) => {
    setClasses((prev) => {
      const gradeName = newCls.gradeName.trim();
      const existing = prev.find(
        (c) => c.gradeName.toLowerCase() === gradeName.toLowerCase()
      );

      if (!existing) return [...prev, newCls];

      let sections = (existing.sections || []).map((s) =>
        typeof s === 'string'
          ? { name: s, headTeacher: '', totalStudents: 0 }
          : { ...s }
      );

      (newCls.sections || []).forEach((sec) => {
        const idx = sections.findIndex(
          (s) => (s.name || '').toLowerCase() === sec.name.toLowerCase()
        );

        if (idx !== -1) {
          const replace = window.confirm(
            `${sec.name} already exists in ${existing.gradeName}. Do you want to replace it with the new section?`
          );
          if (replace) {
            const old = sections[idx] || {};
            sections = sections.map((s, i) =>
              i === idx
                ? { ...old, ...sec, totalStudents: old.totalStudents ?? sec.totalStudents }
                : s
            );
          }
        } else {
          sections = [...sections, sec];
        }
      });

      const totalStudents = sections.reduce(
        (sum, s) => sum + (Number(s.totalStudents) || 0),
        0
      );

      return prev.map((c) =>
        c.id === existing.id
          ? { ...c, sections, totalStudents }
          : c
      );
    });
  };

  const handleUpdateSection = (clsId, sectionIndex, updates) => {
    setClasses((prev) =>
      prev.map((c) =>
        c.id === clsId
          ? {
              ...c,
              sections: (c.sections || []).map((s, i) =>
                i === sectionIndex
                  ? typeof s === 'string'
                    ? { name: s, ...updates }
                    : { ...s, ...updates }
                  : s
              )
            }
          : c
      )
    );
  };

  const handleDeleteSection = (clsId, sectionIndex) => {
    setClasses((prev) =>
      prev.map((c) =>
        c.id === clsId
          ? {
              ...c,
              sections: (c.sections || []).filter((_, i) => i !== sectionIndex)
            }
          : c
      )
    );
  };

  // Subject Actions
  const handleAddSubject = (newSub) => setSubjects((prev) => [...prev, newSub]);
  const handleDeleteSubject = (id) => setSubjects((prev) => prev.filter((s) => s.id !== id));

  // Term Actions
  const handleSetCurrentTerm = (id) => {
    setTerms((prev) =>
      prev.map((t) => ({ ...t, isCurrent: t.id === id }))
    );
  };

  const handleAddTerm = (newTerm) => setTerms((prev) => [...prev, newTerm]);

  const handleDeleteTerm = (id) => setTerms((prev) => prev.filter((t) => t.id !== id));

  const handleScheduleExam = (termId, exam) => {
    setTerms((prev) =>
      prev.map((t) =>
        t.id === termId ? { ...t, exams: [...(t.exams || []), exam] } : t
      )
    );
  };

  const handleDeleteExam = (termId, examId) => {
    setTerms((prev) =>
      prev.map((t) =>
        t.id === termId
          ? { ...t, exams: (t.exams || []).filter((ex) => ex.id !== examId) }
          : t
      )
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
              onUpdateSection={handleUpdateSection}
              onDeleteSection={handleDeleteSection}
            />
          )}

          {activeTab === 'subjects' && (
            <SubjectsTab
              subjects={subjects}
              classes={classes}
              onAddSubject={handleAddSubject}
              onDeleteSubject={handleDeleteSubject}
            />
          )}

          {activeTab === 'terms' && (
            <AcademicTermsTab
              terms={terms}
              onSetCurrentTerm={handleSetCurrentTerm}
              onAddTerm={handleAddTerm}
              onDeleteTerm={handleDeleteTerm}
              onScheduleExam={handleScheduleExam}
              onDeleteExam={handleDeleteExam}
            />
          )}
        </main>
      </div>
    </div>
  );
};