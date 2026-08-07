import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, CalendarCheck, FileText, GraduationCap, ScrollText,
  Calendar, Mail, Bell, BookOpen, Users, Settings, ChevronDown,
  ChevronUp, ChevronLeft, ChevronRight, LogOut, User, Pencil, Mail as MailIcon,
  Library
} from 'lucide-react';
import { initialStudentProfileData } from '../../data/studentProfileData';
import { useStudentActivity } from '../../data/studentActivityStore';
import { useRoleAnnouncements } from '../../../admin/data/noticesStore';
import { useSidebar } from '../../../../context/SidebarContext';
import { SchoolLogo } from '../../../../components/common/SchoolLogo/SchoolLogo';
import { X } from 'lucide-react';
import styles from './StudentSidebar.module.css';

export const StudentSidebar = ({ student, navItems }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const { collapsed, toggle, mobileOpen, closeMobile } = useSidebar();

  const { unreadMessageCount } = useStudentActivity();
  const { unreadCount: unreadAnnouncementCount } = useRoleAnnouncements('student');
  const profileData = initialStudentProfileData;

  const getIcon = (name) => {
    switch (name) {
      case 'LayoutDashboard': return <LayoutDashboard size={18} />;
      case 'CalendarCheck': return <CalendarCheck size={18} />;
      case 'FileText': return <FileText size={18} />;
      case 'GraduationCap': return <GraduationCap size={18} />;
      case 'ScrollText': return <ScrollText size={18} />;
      case 'Calendar': return <Calendar size={18} />;
      case 'Mail': return <Mail size={18} />;
      case 'Bell': return <Bell size={18} />;
      case 'BookOpen': return <BookOpen size={18} />;
      case 'Library': return <Library size={18} />;
      case 'Users': return <Users size={18} />;
      case 'Settings': return <Settings size={18} />;
      default: return <LayoutDashboard size={18} />;
    }
  };

  const getBadge = (item) => {
    if (item.path === '/student/messages') return unreadMessageCount;
    if (item.path === '/student/announcements') return unreadAnnouncementCount;
    return item.badge || 0;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleProfile = () => {
    setProfileOpen((prev) => !prev);
  };

  const handleEditClick = () => {
    setProfileOpen(false);
    navigate('/student/profile');
  };

  const handleLogout = () => {
    navigate('/landing');
  };

  return (
    <>
      <div
        className={`${styles.backdrop} ${mobileOpen ? styles.backdropVisible : ''}`}
        onClick={closeMobile}
        aria-hidden="true"
      />
      <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${mobileOpen ? styles.mobileOpen : ''}`}>
        <button
          className={styles.mobileCloseBtn}
          onClick={closeMobile}
          aria-label="Close menu"
          title="Close menu"
        >
          <X size={20} />
        </button>
        {/* Brand Header */}
      <div className={styles.brandHeader}>
        <div className={styles.logoIcon}>
          <SchoolLogo size={24} />
        </div>
        <div className={styles.brandText}>
          <h2 className={styles.brandTitle}>Smart High School</h2>
          <span className={styles.brandSub}>Excellence in Education</span>
        </div>
        <button
          className={styles.collapseBtn}
          onClick={toggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation Items */}
      <nav className={styles.navMenu}>
        {navItems?.map((item) => {
          const badge = getBadge(item);
          return (
            <NavLink
              key={item.id}
              to={item.path}
              end
              title={collapsed ? item.label : undefined}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <span className={styles.icon}>
                {getIcon(item.icon)}
                {collapsed && badge > 0 && <span className={styles.badge}>{badge}</span>}
              </span>
              <span className={styles.label}>{item.label}</span>
              {!collapsed && badge > 0 && <span className={styles.badge}>{badge}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* User Footer Profile */}
      <div className={styles.userWrap} ref={profileRef}>
        <button className={styles.userFooter} onClick={toggleProfile} aria-label="Account menu">
          <img src={student.avatar} alt={student.name} className={styles.avatar} />
          <div className={styles.userInfo}>
            <span className={styles.userName}>{student.name}</span>
            <span className={styles.userGrade}>{student.grade}</span>
            <span className={styles.userId}>{student.studentId}</span>
          </div>
          {profileOpen ? <ChevronUp size={16} className={styles.dropdownIcon} /> : <ChevronDown size={16} className={styles.dropdownIcon} />}
        </button>

        {profileOpen && (
          <div className={styles.profilePopup}>
            <div className={styles.popupHeader}>
              <img src={profileData.profile.avatar} alt={profileData.profile.fullName} className={styles.popupAvatar} />
              <div>
                <h4>{profileData.profile.fullName}</h4>
                <span>{profileData.profile.grade}</span>
              </div>
            </div>

            <div className={styles.popupInfo}>
              <div className={styles.popupRow}>
                <span className={styles.popupLabel}><User size={13} /> Full Name</span>
                <span className={styles.popupValue}>{profileData.profile.fullName}</span>
              </div>
              <div className={styles.popupRow}>
                <span className={styles.popupLabel}><Users size={13} /> Gender</span>
                <span className={styles.popupValue}>{profileData.profile.gender}</span>
              </div>
              <div className={styles.popupRow}>
                <span className={styles.popupLabel}><MailIcon size={13} /> Email</span>
                <span className={styles.popupValue}>{profileData.contact.email}</span>
              </div>
            </div>

            <div className={styles.popupActions}>
              <button className={styles.editBtn} onClick={handleEditClick}>
                <Pencil size={14} /> Edit Profile
              </button>
              <button className={styles.logoutBtn} onClick={handleLogout}>
                <LogOut size={14} /> Logout
              </button>
            </div>
          </div>
        )}
      </div>
      </aside>
    </>
  );
};
