import React, { useEffect, useRef, useState } from 'react';
import { Search, X, Bell, Calendar, CheckCheck, ChevronDown, User, Settings, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import styles from './AdminHeader.module.css';
import { ProfileModal } from '../ProfileModal/ProfileModal';
import { adminNotifIcon } from './AdminNotificationsData';
import { adminSearchIndex, adminCategoryIcon } from './AdminSearchData';
import { useRegistrations } from '../../data/registrationsStore';
import { notificationsStore, useAdminNotifications } from '../../data/adminNotificationsStore';

export const AdminHeader = ({ adminInfo }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isDashboard = location.pathname === '/admin/dashboard';
  const containerRef = useRef(null);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const registrations = useRegistrations();
  const pendingCount = registrations.filter((app) => app.status === 'Pending').length;
  const notifications = useAdminNotifications();
  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    notificationsStore.upsertPending(pendingCount);
  }, [pendingCount]);

  // Profile modal state
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Search state
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const inputRef = useRef(null);

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsNotifOpen(false);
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

  const results = query.trim()
    ? adminSearchIndex.filter((item) => {
        const q = query.trim().toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      })
    : [];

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
    setIsNotifOpen(false);
    navigate(item.route);
  };

  const handleNotificationClick = (id) => {
    const target = notifications.find((n) => n.id === id);
    notificationsStore.markRead(id);
    setIsNotifOpen(false);
    if (target) navigate(target.route);
  };

  const markAllRead = () => {
    notificationsStore.markAllRead();
  };

  return (
    <header className={styles.header}>
      {isDashboard && (
        <div className={styles.searchBar}>
          <Search size={16} className={styles.searchIcon} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search students, teachers, classes, or records..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setHighlighted(0);
            }}
            onKeyDown={handleSearchKeyDown}
          />
          {query && (
            <button
              className={styles.clearSearch}
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
            >
              <X size={14} />
            </button>
          )}

          {query.trim() && (
            <div className={styles.searchDropdown}>
              {results.length === 0 ? (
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
              )}
            </div>
          )}
        </div>
      )}

        <div className={styles.rightActions}>
        <div className={styles.dateBadge}>
          <Calendar size={14} />
          <span>{currentDate}</span>
        </div>

        <div className={styles.menuWrap} ref={containerRef}>
          <div className={styles.notificationWrap}>
            <button
              className={`${styles.iconBtn} ${isNotifOpen ? styles.activeIcon : ''}`}
              title="System Notifications"
              onClick={() => {
                setIsNotifOpen((prev) => !prev);
                setIsProfileOpen(false);
              }}
            >
              <Bell size={18} />
              {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
            </button>

            {isNotifOpen && (
              <div className={styles.notificationDropdown}>
                <div className={styles.notificationHeader}>
                  <div>
                    <h4 className={styles.notificationTitle}>Notifications</h4>
                    <span className={styles.notificationCount}>
                      {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}
                    </span>
                  </div>
                  {unreadCount > 0 && (
                    <button className={styles.markReadBtn} onClick={markAllRead}>
                      <CheckCheck size={14} /> Mark all read
                    </button>
                  )}
                </div>

                <div className={styles.notificationList}>
                  {notifications.map((notif) => (
                    <button
                      key={notif.id}
                      className={`${styles.notificationItem} ${notif.unread ? styles.unreadItem : ''}`}
                      onClick={() => handleNotificationClick(notif.id)}
                    >
                      <span
                        className={`${styles.notificationIcon} ${styles[`notificationIcon${notif.type[0].toUpperCase()}${notif.type.slice(1)}`]}`}
                      >
                        {adminNotifIcon(notif.type)}
                      </span>
                      <span className={styles.notificationContent}>
                        <span className={styles.notificationTitleText}>
                          {notif.title}
                          {notif.unread && <span className={styles.unreadDot} />}
                        </span>
                        <span className={styles.notificationDesc}>{notif.description}</span>
                        <span className={styles.notificationTime}>{notif.time}</span>
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  className={styles.viewAllBtn}
                  onClick={() => setIsNotifOpen(false)}
                >
                  View all activity
                </button>
              </div>
            )}
          </div>

          <div className={styles.userProfile} onClick={() => {
            setIsProfileOpen((prev) => !prev);
            setIsNotifOpen(false);
          }}>
            <img
              src={adminInfo.avatar}
              alt={adminInfo.name}
              className={styles.avatar}
            />
            <div className={styles.userInfo}>
              <span className={styles.userName}>{adminInfo.name}</span>
              <span className={styles.userRole}>{adminInfo.role}</span>
            </div>
            <ChevronDown
              size={16}
              className={`${styles.chevron} ${isProfileOpen ? styles.chevronOpen : ''}`}
            />
          </div>

          {isProfileOpen && (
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
          )}
        </div>
      </div>

      {isProfileModalOpen && (
        <ProfileModal adminInfo={adminInfo} onClose={() => setIsProfileModalOpen(false)} />
      )}
    </header>
  );
};
