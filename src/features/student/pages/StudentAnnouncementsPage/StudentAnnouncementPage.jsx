import React, { useState } from 'react';

// Data
import { useRoleAnnouncements, noticesStore } from '../../../admin/data/noticesStore';
import { studentDashboardData } from '../../data/studentDashboardData';

// Shared Layout
import { StudentSidebar } from '../../components/StudentSidebar/StudentSidebar';
import { StudentHeader } from '../../components/StudentHeader/StudentHeader';

// Components
import { AnnouncementFilter } from '../../components/Announcements/AnnouncementFilter/AnnouncementFilter';
import { AnnouncementCard } from '../../components/Announcements/AnnouncementCard/AnnouncementCard';
import { AnnouncementModal } from '../../components/Announcements/AnnouncementModal/AnnouncementModal';

import styles from './StudentAnnouncementPage.module.css';

export const StudentAnnouncementsPage = () => {
  const { announcements } = useRoleAnnouncements('student');
  const [activeType, setActiveType] = useState('All');
  const [activePriority, setActivePriority] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  // Handle Opening & Mark as Read
  const handleOpenAnnouncement = (item) => {
    setSelectedAnnouncement(item);
    handleMarkRead(item);
  };

  const handleMarkRead = (item) => {
    if (!item.read) noticesStore.markAnnouncementRead(item.id, 'student');
  };

  // Filter Logic
  const filteredAnnouncements = announcements.filter((item) => {
    const matchesType = activeType === 'All' || item.type === activeType;
    const matchesPriority = activePriority === 'All' || item.priority === activePriority;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesType && matchesPriority && matchesSearch;
  });

  return (
    <div className={styles.pageLayout}>
      <StudentSidebar student={studentDashboardData.student} navItems={studentDashboardData.sidebarNav} />

      <div className={styles.mainWrapper}>
        <StudentHeader student={studentDashboardData.student} />

        <main className={styles.content}>
          <div className={styles.headerTitle}>
            <h2>Announcements & Bulletins</h2>
            <p>Stay updated with school-wide notices, class announcements, emergency alerts, and exam schedules.</p>
          </div>

          <AnnouncementFilter
            activeType={activeType}
            onTypeChange={setActiveType}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activePriority={activePriority}
            onPriorityChange={setActivePriority}
          />

          <div className={styles.cardList}>
            {filteredAnnouncements.length > 0 ? (
              filteredAnnouncements.map((item) => (
                <AnnouncementCard
                  key={item.id}
                  announcement={item}
                  onClick={() => handleOpenAnnouncement(item)}
                  onMarkRead={handleMarkRead}
                />
              ))
            ) : (
              <div className={styles.emptyState}>
                <p>No announcements found matching your criteria.</p>
              </div>
            )}
          </div>

          {/* Expanded Modal */}
          {selectedAnnouncement && (
            <AnnouncementModal
              announcement={selectedAnnouncement}
              onClose={() => setSelectedAnnouncement(null)}
            />
          )}
        </main>
      </div>
    </div>
  );
};