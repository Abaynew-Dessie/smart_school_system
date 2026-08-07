import React, { useMemo, useState } from 'react';
import {
  BookOpen, Download, FileText, GraduationCap, HardDrive, Search
} from 'lucide-react';

import { studentDashboardData } from '../../data/studentDashboardData';
import { useStudyMaterials } from '../../../teacher/data/studyMaterialsStore';
import { downloadMaterial } from '../../../teacher/components/StudyMaterials/StudyMaterialsUtils';
import {
  formatSize,
  typeColors,
  FileTypeIcon,
} from '../../../teacher/components/StudyMaterials/StudyMaterialsData';

import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

import styles from './StudentStudyMaterialsPage.module.css';

export const StudentStudyMaterialsPage = () => {
  const materials = useStudyMaterials();
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All Classes');

  const classOptions = useMemo(() => {
    const classes = ['All Classes'];
    materials.forEach((m) => {
      if (!classes.includes(m.class)) classes.push(m.class);
    });
    return classes;
  }, [materials]);

  const filtered = useMemo(
    () =>
      materials.filter(
        (item) =>
          (classFilter === 'All Classes' || item.class === classFilter) &&
          item.title.toLowerCase().includes(search.toLowerCase()),
      ),
    [materials, classFilter, search],
  );

  const totalSize = materials.reduce((sum, m) => sum + m.size, 0);

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Study Materials</h2>
            <p>Books, notes, and resources shared by your teachers. New uploads appear here automatically.</p>
          </div>

          <div className={styles.banner}>
            <div className={styles.bannerContent}>
              <span className={styles.bannerTitle}>Teacher-Shared Library</span>
              <span className={styles.bannerSubtitle}>
                Every book or file a teacher uploads in their portal is instantly available to you here.
              </span>
            </div>
            <div className={styles.bannerIcon}>
              <BookOpen size={26} />
            </div>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconBlue}`}>
                <FileText size={20} />
              </div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{materials.length}</span>
                <span className={styles.statLabel}>Materials</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconPurple}`}>
                <GraduationCap size={20} />
              </div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{classOptions.length - 1}</span>
                <span className={styles.statLabel}>Classes Covered</span>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={`${styles.statIcon} ${styles.iconGreen}`}>
                <HardDrive size={20} />
              </div>
              <div className={styles.statInfo}>
                <span className={styles.statValue}>{formatSize(totalSize)}</span>
                <span className={styles.statLabel}>Total Size</span>
              </div>
            </div>
          </div>

          <div className={styles.toolbar}>
            <div className={styles.searchBox}>
              <Search size={16} className={styles.searchIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search materials..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className={styles.filterSelect}
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
            >
              {classOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <FileText size={32} />
              <p>No materials found.</p>
              <span>Your teachers haven&apos;t shared anything for this filter yet.</span>
            </div>
          ) : (
            <div className={styles.materialsGrid}>
              {filtered.map((item) => {
                const colors = typeColors[item.type] || typeColors.default;
                return (
                  <div key={item.id} className={styles.card}>
                    <div
                      className={styles.cardIcon}
                      style={{ backgroundColor: colors.bg, color: colors.color }}
                    >
                      <FileTypeIcon type={item.type} size={22} />
                    </div>
                    <div className={styles.cardContent}>
                      <div className={styles.cardTopRow}>
                        <span className={styles.classBadge}>{item.class}</span>
                        <span
                          className={styles.typeBadge}
                          style={{ backgroundColor: colors.bg, color: colors.color }}
                        >
                          {item.type}
                        </span>
                      </div>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                      <p className={styles.metaText}>
                        Shared by teacher • {item.date} • {formatSize(item.size)}
                      </p>
                    </div>
                    <button
                      className={styles.downloadBtn}
                      title="Download"
                      onClick={() => downloadMaterial(item)}
                    >
                      <Download size={16} />
                      <span>Download</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default StudentStudyMaterialsPage;
