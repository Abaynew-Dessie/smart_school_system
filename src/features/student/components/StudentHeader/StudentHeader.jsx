import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Bell, Mail, ChevronRight,
  LayoutDashboard, Megaphone, Mail as MailIcon, FileText, GraduationCap, Clock
} from 'lucide-react';
import { useStudentActivity, studentActivityStore } from '../../data/studentActivityStore';
import { useRoleAnnouncements, noticesStore } from '../../../admin/data/noticesStore';
import { initialAssignmentsData } from '../../data/studentAssignmentsData';
import { initialGradesData } from '../../data/studentGradesData';
import { studentDashboardData } from '../../data/studentDashboardData';
import { Header } from '../../../../components/common/Header/Header';
import { useSidebar } from '../../../../context/SidebarContext';
import { searchItems, searchFields } from '../../../../utils/search';
import styles from './StudentHeader.module.css';

export const StudentHeader = ({ student }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const { mobileOpen, toggleMobile } = useSidebar();

  const { messages, unreadMessageCount } = useStudentActivity();
  const { announcements, unreadCount: unreadAnnouncementCount } =
    useRoleAnnouncements('student');
  const [seenCount, setSeenCount] = useState(0);

  const notifications = announcements.map((ann) => ({
    id: ann.id,
    title: ann.title,
    summary: ann.shortSummary,
    time: `${ann.date} • ${ann.time}`,
    read: ann.read,
  }));

  const messageList = messages.map((msg) => ({
    id: msg.id,
    senderName: msg.senderName,
    senderRole: msg.senderRole,
    avatar: msg.avatar,
    subject: msg.subject,
    preview: msg.messages[0]?.text,
    time: `${msg.timestamp} • ${msg.date}`,
    isUnread: msg.isUnread,
  }));

  const openPage = (path) => {
    setOpenDropdown(null);
    setSearchQuery('');
    setSearchOpen(false);
    navigate(path);
  };

  const searchResults = useMemo(() => {
    const candidates = [
      ...studentDashboardData.sidebarNav.map((item) => ({
        id: `page-${item.id}`,
        category: 'Pages',
        icon: 'pages',
        label: item.label,
        sub: item.path,
        path: item.path,
        fields: searchFields(item.label, item.path, 'Pages'),
      })),
      ...announcements.map((a) => ({
        id: `ann-${a.id}`,
        category: 'Announcements',
        icon: 'announcements',
        label: a.title,
        sub: a.shortSummary,
        path: '/student/announcements',
        fields: searchFields(a.title, a.shortSummary, 'Announcements'),
      })),
      ...messages.map((m) => ({
        id: `msg-${m.id}`,
        category: 'Messages',
        icon: 'messages',
        label: m.subject,
        sub: m.senderName,
        path: '/student/messages',
        fields: searchFields(m.subject, m.senderName, 'Messages'),
      })),
      ...initialAssignmentsData.map((a) => ({
        id: `assign-${a.id}`,
        category: 'Assignments',
        icon: 'assignments',
        label: a.title,
        sub: a.subject,
        path: '/student/assignments',
        fields: searchFields(a.title, a.subject, 'Assignments'),
      })),
      ...initialGradesData.courses.map((c) => ({
        id: `course-${c.id}`,
        category: 'Grades',
        icon: 'grades',
        label: c.name,
        sub: `${c.code} • ${c.teacher}`,
        path: '/student/academic-records',
        fields: searchFields(c.name, `${c.code} ${c.teacher}`, 'Grades'),
      })),
      ...studentDashboardData.timetable.map((t) => ({
        id: `timetable-${t.id}`,
        category: 'Timetable',
        icon: 'timetable',
        label: t.subject,
        sub: `${t.period} • ${t.teacher}`,
        path: '/student/timetable',
        fields: searchFields(t.subject, `${t.period} ${t.teacher}`, 'Timetable'),
      })),
    ];

    return searchItems(candidates, searchQuery, (item) => item.fields);
  }, [searchQuery, announcements, messages]);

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
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', handleShortcut);
    return () => document.removeEventListener('keydown', handleShortcut);
  }, []);

  const toggleDropdown = (name) => {
    const opening = openDropdown !== name;
    setOpenDropdown(opening ? name : null);
    setSearchOpen(false);
    if (opening && name === 'notifications') {
      setSeenCount(unreadAnnouncementCount);
      noticesStore.markAllAnnouncementsRead('student');
    }
    if (opening && name === 'messages') {
      studentActivityStore.markAllMessagesRead();
    }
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

  const search = {
    placeholder: 'Search for anything...',
    value: searchQuery,
    onChange: handleSearchChange,
    onFocus: () => searchQuery.trim() && setSearchOpen(true),
    onKeyDown: (e) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
      } else if (e.key === 'Enter' && searchResults.length > 0) {
        e.preventDefault();
        handleSearchSelect(searchResults[0].path);
      }
    },
    onClear: () => {
      setSearchQuery('');
      setSearchOpen(false);
    },
        showDropdown: searchOpen,
        dropdown:
          searchResults.length === 0 ? (
            <div className={styles.searchEmpty}>
              No results found for &quot;{searchQuery.trim()}&quot;.
            </div>
          ) : (
            [...new Set(searchResults.map((r) => r.category))].map((category) => (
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
                      <span className={styles.searchResultIcon}>
                        {renderSearchIcon(result.icon)}
                      </span>
                      <div className={styles.searchResultText}>
                        <h5>{result.label}</h5>
                        <p>{result.sub}</p>
                      </div>
                      <ChevronRight size={14} className={styles.searchResultArrow} />
                    </button>
                  ))}
              </div>
            ))
          ),
  };

  const actions = [
    {
      key: 'notifications',
      icon: <Bell size={18} />,
      label: 'Notifications',
      count: unreadAnnouncementCount,
      open: openDropdown === 'notifications',
      onToggle: () => toggleDropdown('notifications'),
      panel: (
        <div className={styles.dropdownPanel}>
          <div className={styles.dropdownHeader}>
            <h4>Notifications</h4>
            {seenCount > 0 ? (
              <span className={styles.dropdownCount}>{seenCount} New</span>
            ) : (
              <span className={styles.dropdownClear}>All caught up</span>
            )}
          </div>

          <div className={styles.dropdownList}>
            {notifications.map((item) => (
              <button
                key={item.id}
                className={styles.notificationItem}
                onClick={() => openPage('/student/announcements')}
              >
                {!item.read && <span className={styles.notificationDot} />}
                <div className={styles.notificationText}>
                  <h5>{item.title}</h5>
                  <p>{item.summary}</p>
                  <span className={styles.dropdownTime}>{item.time}</span>
                </div>
              </button>
            ))}
          </div>

          <button
            className={styles.dropdownFooter}
            onClick={() => openPage('/student/announcements')}
          >
            View All Notifications <ChevronRight size={16} />
          </button>
        </div>
      ),
    },
    {
      key: 'messages',
      icon: <Mail size={18} />,
      label: 'Messages',
      count: unreadMessageCount,
      open: openDropdown === 'messages',
      onToggle: () => toggleDropdown('messages'),
      panel: (
        <div className={styles.dropdownPanel}>
          <div className={styles.dropdownHeader}>
            <h4>Messages</h4>
            {unreadMessageCount > 0 ? (
              <span className={styles.dropdownCount}>{unreadMessageCount} Unread</span>
            ) : (
              <span className={styles.dropdownClear}>All caught up</span>
            )}
          </div>

          <div className={styles.dropdownList}>
            {messageList.map((item) => (
              <button
                key={item.id}
                className={styles.msgItem}
                onClick={() => {
                  studentActivityStore.markMessageRead(item.id);
                  openPage('/student/messages');
                }}
              >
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
              </button>
            ))}
          </div>

          <button
            className={styles.dropdownFooter}
            onClick={() => openPage('/student/messages')}
          >
            View All Messages <ChevronRight size={16} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <Header
      containerRef={containerRef}
      search={search}
      actions={actions}
      menuToggle={{ open: mobileOpen, onToggle: toggleMobile }}
      profile={{
        name: student.name,
        role: student.role,
        avatar: student.avatar,
        onClick: () => navigate('/student/profile'),
      }}
    />
  );
};

export default StudentHeader;
