import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, Calendar, Bell, Mail, Menu, ChevronRight,
  LayoutDashboard, Megaphone, Mail as MailIcon, FileText, GraduationCap, Clock
} from 'lucide-react';
import { initialAnnouncementsData } from '../../data/studentAnnouncementsData';
import { initialMessagesData } from '../../data/studentMessagesData';
import { initialAssignmentsData } from '../../data/studentAssignmentsData';
import { initialGradesData } from '../../data/studentGradesData';
import { studentDashboardData } from '../../data/studentDashboardData';
import styles from './StudentHeader.module.css';

export const StudentHeader = ({ student }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const notificationsRef = useRef(null);
  const messagesRef = useRef(null);
  const searchWrapRef = useRef(null);
  const searchInputRef = useRef(null);
  const navigate = useNavigate();

  const notifications = initialAnnouncementsData.map((ann) => ({
    id: ann.id,
    title: ann.title,
    summary: ann.shortSummary,
    time: `${ann.date} • ${ann.time}`,
  }));

  const messages = initialMessagesData.map((msg) => ({
    id: msg.id,
    senderName: msg.senderName,
    senderRole: msg.senderRole,
    avatar: msg.avatar,
    subject: msg.subject,
    preview: msg.messages[0]?.text,
    time: `${msg.timestamp} • ${msg.date}`,
    isUnread: msg.isUnread,
  }));

  const unreadMessageCount = messages.filter((msg) => msg.isUnread).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const pages = studentDashboardData.sidebarNav
      .filter((item) => item.label.toLowerCase().includes(q))
      .map((item) => ({
        id: `page-${item.id}`,
        category: 'Pages',
        icon: 'pages',
        label: item.label,
        sub: item.path,
        path: item.path,
      }));

    const announcements = initialAnnouncementsData
      .filter((a) => `${a.title} ${a.shortSummary}`.toLowerCase().includes(q))
      .map((a) => ({
        id: `ann-${a.id}`,
        category: 'Announcements',
        icon: 'announcements',
        label: a.title,
        sub: a.shortSummary,
        path: '/student/announcements',
      }));

    const messageResults = initialMessagesData
      .filter((m) => `${m.subject} ${m.senderName}`.toLowerCase().includes(q))
      .map((m) => ({
        id: `msg-${m.id}`,
        category: 'Messages',
        icon: 'messages',
        label: m.subject,
        sub: m.senderName,
        path: '/student/messages',
      }));

    const assignments = initialAssignmentsData
      .filter((a) => `${a.title} ${a.subject}`.toLowerCase().includes(q))
      .map((a) => ({
        id: `assign-${a.id}`,
        category: 'Assignments',
        icon: 'assignments',
        label: a.title,
        sub: a.subject,
        path: '/student/assignments',
      }));

    const courses = initialGradesData.courses
      .filter((c) => `${c.name} ${c.code} ${c.teacher}`.toLowerCase().includes(q))
      .map((c) => ({
        id: `course-${c.id}`,
        category: 'Grades',
        icon: 'grades',
        label: c.name,
        sub: `${c.code} • ${c.teacher}`,
        path: '/student/grades',
      }));

    const timetable = studentDashboardData.timetable
      .filter((t) => `${t.subject} ${t.teacher}`.toLowerCase().includes(q))
      .map((t) => ({
        id: `timetable-${t.id}`,
        category: 'Timetable',
        icon: 'timetable',
        label: t.subject,
        sub: `${t.period} • ${t.teacher}`,
        path: '/student/timetable',
      }));

    return [...pages, ...announcements, ...messageResults, ...assignments, ...courses, ...timetable];
  }, [searchQuery]);

  const renderSearchIcon = (type) => {
    switch (type) {
      case 'pages': return <LayoutDashboard size={14} />;
      case 'announcements': return <Megaphone size={14} />;
      case 'messages': return <MailIcon size={14} />;
      case 'assignments': return <FileText size={14} />;
      case 'grades': return <GraduationCap size={14} />;
      case 'timetable': return <Clock size={14} />;
      default: return <Search size={14} />;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      const inNotifications = notificationsRef.current && notificationsRef.current.contains(event.target);
      const inMessages = messagesRef.current && messagesRef.current.contains(event.target);
      const inSearch = searchWrapRef.current && searchWrapRef.current.contains(event.target);

      if (!inNotifications && !inMessages) setOpenDropdown(null);
      if (!inSearch) setSearchOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setOpenDropdown(null);
      }
    };

    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, []);

  const toggleDropdown = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
    setSearchOpen(false);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setSearchOpen(e.target.value.trim() !== '');
  };

  const handleSearchSelect = (path) => {
    setSearchQuery('');
    setSearchOpen(false);
    navigate(path);
  };

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <button className={styles.menuToggle}><Menu size={20} /></button>

        <div className={styles.searchWrap} ref={searchWrapRef}>
          <div className={styles.searchBox}>
            <Search size={16} className={styles.searchIcon} />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search for anything... ⌘ K"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => searchQuery.trim() && setSearchOpen(true)}
            />
          </div>

          {searchOpen && (
            <div className={styles.searchDropdown}>
              {searchResults.length === 0 ? (
                <div className={styles.searchEmpty}>No results found for &quot;{searchQuery.trim()}&quot;.</div>
              ) : (
                <>
                  {[...new Set(searchResults.map((r) => r.category))].map((category) => (
                    <div key={category}>
                      <div className={styles.searchGroupHeader}>{category}</div>
                      {searchResults
                        .filter((r) => r.category === category)
                        .map((result) => (
                          <button
                            key={result.id}
                            className={styles.searchResultItem}
                            onClick={() => handleSearchSelect(result.path)}
                          >
                            <span className={styles.searchResultIcon}>{renderSearchIcon(result.icon)}</span>
                            <div className={styles.searchResultText}>
                              <h5>{result.label}</h5>
                              <p>{result.sub}</p>
                            </div>
                            <ChevronRight size={14} className={styles.searchResultArrow} />
                          </button>
                        ))}
                    </div>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={styles.rightSection}>
        <Link to="/student/timetable" className={styles.iconBtn}><Calendar size={18} /></Link>

        <div className={styles.dropdownWrap} ref={notificationsRef}>
          <button
            className={styles.iconBtn}
            onClick={() => toggleDropdown('notifications')}
            aria-label="Notifications"
          >
            <Bell size={18} />
            <span className={styles.badge}>{notifications.length}</span>
          </button>

          {openDropdown === 'notifications' && (
            <div className={styles.dropdownPanel}>
              <div className={styles.dropdownHeader}>
                <h4>Notifications</h4>
                <span className={styles.dropdownCount}>{notifications.length} New</span>
              </div>

              <div className={styles.dropdownList}>
                {notifications.map((item) => (
                  <div key={item.id} className={styles.notificationItem}>
                    <span className={styles.notificationDot} />
                    <div className={styles.notificationText}>
                      <h5>{item.title}</h5>
                      <p>{item.summary}</p>
                      <span className={styles.dropdownTime}>{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/student/announcements" className={styles.dropdownFooter}>
                View All Notifications <ChevronRight size={16} />
              </Link>
            </div>
          )}
        </div>

        <div className={styles.dropdownWrap} ref={messagesRef}>
          <button
            className={styles.iconBtn}
            onClick={() => toggleDropdown('messages')}
            aria-label="Messages"
          >
            <Mail size={18} />
            <span className={styles.badge}>{unreadMessageCount}</span>
          </button>

          {openDropdown === 'messages' && (
            <div className={styles.dropdownPanel}>
              <div className={styles.dropdownHeader}>
                <h4>Messages</h4>
                <span className={styles.dropdownCount}>{unreadMessageCount} Unread</span>
              </div>

              <div className={styles.dropdownList}>
                {messages.map((item) => (
                  <div key={item.id} className={styles.msgItem}>
                    <img src={item.avatar} alt={item.senderName} className={styles.msgAvatar} />
                    <div className={styles.msgText}>
                      <div className={styles.msgTopRow}>
                        <h5 className={item.isUnread ? styles.unreadTitle : ''}>
                          {item.isUnread && <span className={styles.msgDot} />}
                          {item.subject}
                        </h5>
                        <span className={styles.dropdownTime}>{item.timestamp}</span>
                      </div>
                      <span className={styles.msgSender}>{item.senderName}</span>
                      <p>{item.preview}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to="/student/messages" className={styles.dropdownFooter}>
                View All Messages <ChevronRight size={16} />
              </Link>
            </div>
          )}
        </div>

        <Link to="/student/profile" className={styles.profileBadge}>
          <img src={student.avatar} alt={student.name} />
          <div className={styles.profileText}>
            <span className={styles.name}>{student.name}</span>
            <span className={styles.role}>{student.role}</span>
          </div>
        </Link>
      </div>
    </header>
  );
};
