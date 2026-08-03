import React, { useState } from 'react';

// Data
import { initialNoticeboardData, audienceOptions } from '../../data/adminNoticeboardData';
import { adminDashboardData } from '../../data/adminDashboardData';

// Shared Layout
import { AdminSidebar } from '../../components/AdminSidebar/AdminSidebar';
import { AdminHeader } from '../../components/AdminHeader/AdminHeader';

// Components
import { NoticeCard } from '../../components/Noticeboard/NoticeCard/NoticeCard';
import { CreateNoticeModal } from '../../components/Noticeboard/CreateNoticeModal/CreateNoticeModal';

import { Plus, Search } from 'lucide-react';
import styles from './AdminNoticeboardPage.module.css';

export const AdminNoticeboardPage = () => {
  const [notices, setNotices] = useState(initialNoticeboardData);
  const [searchQuery, setSearchQuery] = useState('');
  const [audienceFilter, setAudienceFilter] = useState('All Filter');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sorting & Filtering
  const filteredNotices = notices
    .filter((n) => {
      const matchesSearch =
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesAudience =
        audienceFilter === 'All Filter' || n.targetAudience === audienceFilter;

      return matchesSearch && matchesAudience;
    })
    .sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));

  // Actions
  const handleTogglePin = (id) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned } : n))
    );
  };

  const handleDeleteNotice = (id) => {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  };

  const handlePublishNotice = (newNotice) => {
    setNotices((prev) => [newNotice, ...prev]);
    setIsModalOpen(false);
  };

  return (
    <div className={styles.pageLayout}>
      <AdminSidebar
        adminInfo={adminDashboardData.adminInfo}
        navItems={adminDashboardData.sidebarNav}
        activePath="/admin/noticeboard"
      />

      <div className={styles.mainWrapper}>
        <AdminHeader adminInfo={adminDashboardData.adminInfo} />

        <main className={styles.content}>
          <div className={styles.headerRow}>
            <div>
              <h2>School Notice Board & Announcements</h2>
              <p>Post announcements to students, faculty, or parents and pin urgent notifications.</p>
            </div>

            <button className={styles.addBtn} onClick={() => setIsModalOpen(true)}>
              <Plus size={15} /> Create Announcement
            </button>
          </div>

          {/* Filters */}
          <div className={styles.filtersBar}>
            <div className={styles.searchBox}>
              <Search size={14} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search announcements..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              value={audienceFilter}
              onChange={(e) => setAudienceFilter(e.target.value)}
            >
              <option value="All Filter">All Audiences</option>
              {audienceOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {/* Notice Board Grid */}
          <div className={styles.noticeGrid}>
            {filteredNotices.length > 0 ? (
              filteredNotices.map((notice) => (
                <NoticeCard
                  key={notice.id}
                  notice={notice}
                  onTogglePin={handleTogglePin}
                  onDelete={handleDeleteNotice}
                />
              ))
            ) : (
              <div className={styles.emptyState}>No announcements match your search criteria.</div>
            )}
          </div>

          {/* Modal */}
          {isModalOpen && (
            <CreateNoticeModal
              onClose={() => setIsModalOpen(false)}
              onPublish={handlePublishNotice}
            />
          )}
        </main>
      </div>
    </div>
  );
};