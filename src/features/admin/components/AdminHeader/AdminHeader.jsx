import React, { useEffect, useRef, useState } from 'react';
import { Search, Bell, Mail, Calendar, CheckCheck, User, Settings, LogOut, Megaphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../../../../components/common/Header/Header';
import { useSidebar } from '../../../../context/SidebarContext';
import styles from './AdminHeader.module.css';
import { ProfileModal } from '../ProfileModal/ProfileModal';
import { adminSearchIndex, adminCategoryIcon } from './AdminSearchData';
import { searchItems, searchFields } from '../../../../utils/search';
import { noticesStore, useAdminAnnouncements } from '../../data/noticesStore';
import { useMessages, messagesStore } from '../../data/messagesStore';
import { formatDateUTC, getUTCFullDate } from '../../../../utils/dateTime';

export const AdminHeader = ({ adminInfo }) => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const { mobileOpen, toggleMobile } = useSidebar();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { announcements: adminAnnouncements, unreadCount } = useAdminAnnouncements();
  const [seenCount, setSeenCount] = useState(0);
  const messages = useMessages();
  const unreadMessageCount = messages.filter((m) => m.status === 'Unread').length;

  const formatNotifTime = (notice) => {
    const parts = String(notice.date || '').split('-');
    let dateStr = notice.date || '';
    if (parts.length === 3) {
      const d = new Date(Date.UTC(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2])));
      if (!Number.isNaN(d.getTime())) {
        dateStr = formatDateUTC(d, {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
      }
    }
    return notice.time ? `${dateStr} • ${notice.time}` : dateStr;
  };

  // Profile modal state
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Search state
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);

  const currentDate = getUTCFullDate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsNotifOpen(false);
        setIsMessageOpen(false);
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setIsProfileOpen(false);
    navigate('/login');
  };

  const closeAll = () => {
    setIsNotifOpen(false);
    setIsMessageOpen(false);
    setIsProfileOpen(false);
  };

  const results = searchItems(
    adminSearchIndex,
    query,
    (item) => searchFields(item.title, item.subtitle, item.category),
  );

  const handleSearchKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlighted((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlighted((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      selectResult(results[highlighted]);
    } else if (e.key === 'Escape') {
      setQuery('');
    }
  };

  const selectResult = (item) => {
    setQuery('');
    closeAll();
    navigate(item.route);
  };

  const handleNotificationClick = () => {
    setIsNotifOpen(false);
    navigate('/admin/noticeboard');
  };

  const markAllRead = () => {
    noticesStore.markAllAnnouncementsRead('admin');
    setSeenCount(0);
  };

  const search = {
        placeholder: 'Search students, teachers, classes, or records...',
        value: query,
        onChange: (e) => {
          setQuery(e.target.value);
          setHighlighted(0);
        },
        onKeyDown: handleSearchKeyDown,
        onClear: () => setQuery(''),
        showDropdown: query.trim() !== '',
        dropdown:
          results.length === 0 ? (
            <div className={styles.noResults}>
              <Search size={20} />
              <span>No results for &quot;{query}&quot;</span>
              <small>Try a different keyword or navigate from the menu.</small>
            </div>
          ) : (
            <>
              <div className={styles.dropdownLabel}>
                {results.length} result{results.length > 1 ? 's' : ''} found
              </div>
              {results.map((item, idx) => (
                <button
                  key={`${item.category}-${item.title}`}
                  className={`${styles.searchResult} ${idx === highlighted ? styles.highlighted : ''}`}
                  onMouseEnter={() => setHighlighted(idx)}
                  onClick={() => selectResult(item)}
                >
                  <span className={styles.resultIcon}>
                    {adminCategoryIcon(item.category)}
                  </span>
                  <span className={styles.resultText}>
                    <span className={styles.resultTitle}>{item.title}</span>
                    <span className={styles.resultSubtitle}>{item.subtitle}</span>
                  </span>
                  <span className={styles.resultCategory}>{item.category}</span>
                </button>
              ))}
              <div className={styles.searchFooter}>
                <span>↑↓ to navigate</span>
                <span>↵ to select</span>
                <span>esc to close</span>
              </div>
            </>
          ),
  };

  const actions = [
    {
      key: 'notifications',
      icon: <Bell size={18} />,
      label: 'System Notifications',
      count: unreadCount,
      open: isNotifOpen,
      onToggle: () => {
        const opening = !isNotifOpen;
        setIsNotifOpen(opening);
        setIsMessageOpen(false);
        setIsProfileOpen(false);
        if (opening) {
          setSeenCount(unreadCount);
          noticesStore.markAllAnnouncementsRead('admin');
        }
      },
      panel: (
        <div className={styles.notificationDropdown}>
          <div className={styles.notificationHeader}>
            <div>
              <h4 className={styles.notificationTitle}>Notifications</h4>
              <span className={styles.notificationCount}>
                {seenCount > 0 ? `${seenCount} new` : 'All caught up'}
              </span>
            </div>
            {seenCount > 0 && (
              <button className={styles.markReadBtn} onClick={markAllRead}>
                <CheckCheck size={14} /> Mark all read
              </button>
            )}
          </div>

          <div className={styles.notificationList}>
            {adminAnnouncements.length === 0 ? (
              <div className={styles.noMessages}>
                <Megaphone size={20} />
                <span>No announcements yet</span>
              </div>
            ) : (
              adminAnnouncements.slice(0, 6).map((ann) => (
                <button
                  key={ann.id}
                  className={`${styles.notificationItem} ${ann.read ? '' : styles.unreadItem}`}
                  onClick={handleNotificationClick}
                >
                  <span className={`${styles.notificationIcon} ${styles.notificationIconAnnouncement}`}>
                    <Megaphone size={16} />
                  </span>
                  <span className={styles.notificationContent}>
                    <span className={styles.notificationTitleText}>
                      {ann.title}
                      {!ann.read && <span className={styles.unreadDot} />}
                    </span>
                    <span className={styles.notificationDesc}>{ann.content}</span>
                    <span className={styles.notificationTime}>{formatNotifTime(ann)}</span>
                  </span>
                </button>
              ))
            )}
          </div>

          <button
            className={styles.viewAllBtn}
            onClick={() => {
              setIsNotifOpen(false);
              navigate('/admin/noticeboard');
            }}
          >
            View all announcements
          </button>
        </div>
      ),
    },
    {
      key: 'messages',
      icon: <Mail size={18} />,
      label: 'Messages',
      count: unreadMessageCount,
      open: isMessageOpen,
      onToggle: () => {
        setIsMessageOpen((prev) => !prev);
        setIsNotifOpen(false);
        setIsProfileOpen(false);
      },
      panel: (
        <div className={styles.notificationDropdown}>
          <div className={styles.notificationHeader}>
            <div>
              <h4 className={styles.notificationTitle}>Messages</h4>
              <span className={styles.notificationCount}>
                {unreadMessageCount > 0
                  ? `${unreadMessageCount} unread`
                  : 'All caught up'}
              </span>
            </div>
          </div>

          <div className={styles.notificationList}>
            {messages.length === 0 ? (
              <div className={styles.noMessages}>
                <Mail size={20} />
                <span>No messages yet</span>
              </div>
            ) : (
              messages.slice(0, 6).map((msg) => (
                <button
                  key={msg.id}
                  className={`${styles.notificationItem} ${msg.status === 'Unread' ? styles.unreadItem : ''}`}
                  onClick={() => {
                    messagesStore.markRead(msg.id);
                    setIsMessageOpen(false);
                    navigate('/admin/messages');
                  }}
                >
                  <span className={`${styles.notificationIcon} ${styles.notificationIconMessage}`}>
                    <Mail size={16} />
                  </span>
                  <span className={styles.notificationContent}>
                    <span className={styles.notificationTitleText}>
                      {msg.subject}
                      {msg.status === 'Unread' && <span className={styles.unreadDot} />}
                    </span>
                    <span className={styles.notificationDesc}>{msg.fullName}</span>
                    <span className={styles.notificationTime}>{msg.date}</span>
                  </span>
                </button>
              ))
            )}
          </div>

          <button
            className={styles.viewAllBtn}
            onClick={() => {
              setIsMessageOpen(false);
              navigate('/admin/messages');
            }}
          >
            View all messages
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <Header
        containerRef={containerRef}
        search={search}
        actions={actions}
        menuToggle={{ open: mobileOpen, onToggle: toggleMobile }}
        rightExtra={
          <div className={styles.dateBadge}>
            <Calendar size={14} />
            <span>{currentDate}</span>
          </div>
        }
        profile={{
          name: adminInfo.name,
          role: adminInfo.role,
          avatar: adminInfo.avatar,
          hasDropdown: true,
          open: isProfileOpen,
          onClick: () => {
            setIsProfileOpen((prev) => !prev);
            setIsNotifOpen(false);
            setIsMessageOpen(false);
          },
          dropdown: (
            <div className={styles.profileDropdown}>
              <div className={styles.profileHeader}>
                <img
                  src={adminInfo.avatar}
                  alt={adminInfo.name}
                  className={styles.profileAvatar}
                />
                <div className={styles.profileInfo}>
                  <span className={styles.profileName}>{adminInfo.name}</span>
                  <span className={styles.profileRole}>{adminInfo.role}</span>
                  <span className={styles.profileEmail}>{adminInfo.email}</span>
                </div>
              </div>
              <div className={styles.profileMenu}>
                <button
                  className={styles.profileItem}
                  onClick={() => {
                    setIsProfileOpen(false);
                    setIsProfileModalOpen(true);
                  }}
                >
                  <User size={16} /> My Profile
                </button>
                <button
                  className={styles.profileItem}
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate('/admin/settings');
                  }}
                >
                  <Settings size={16} /> System Settings
                </button>
              </div>
              <div className={styles.profileDivider} />
              <button
                className={`${styles.profileItem} ${styles.logoutItem}`}
                onClick={handleLogout}
              >
                <LogOut size={16} /> Log Out
              </button>
            </div>
          ),
        }}
      />

      {isProfileModalOpen && (
        <ProfileModal adminInfo={adminInfo} onClose={() => setIsProfileModalOpen(false)} />
      )}
    </>
  );
};

export default AdminHeader;
