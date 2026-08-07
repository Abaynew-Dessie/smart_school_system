import React, { useState } from 'react';

import { useRoleAnnouncements, noticesStore } from '../../../admin/data/noticesStore';

import { AnnouncementFilter } from '../../../student/components/Announcements/AnnouncementFilter/AnnouncementFilter';
import { AnnouncementCard } from '../../../student/components/Announcements/AnnouncementCard/AnnouncementCard';
import { AnnouncementModal } from '../../../student/components/Announcements/AnnouncementModal/AnnouncementModal';

import { PageHeader } from '../PageHeader/PageHeader';

import styles from './TeacherAnnouncements.module.css';

export const TeacherAnnouncements = () => {
  const { announcements } = useRoleAnnouncements('teacher');
  const [activeType, setActiveType] = useState('All');
  const [activePriority, setActivePriority] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);

  const handleOpenAnnouncement = (item) => {
    setSelectedAnnouncement(item);
    if (!item.read) noticesStore.markAnnouncementRead(item.id, 'teacher');
  };

  const handleMarkRead = (item) => {
    if (!item.read) noticesStore.markAnnouncementRead(item.id, 'teacher');
  };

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
    <div className={styles.container}>
      <PageHeader
        title="Announcements & Bulletins"
        subtitle="School-wide notices published for teachers by the administration. Only approved announcements are shown here."
      />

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

      {selectedAnnouncement && (
        <AnnouncementModal
          announcement={selectedAnnouncement}
          onClose={() => setSelectedAnnouncement(null)}
        />
      )}
    </div>
  );
};

export default TeacherAnnouncements;
