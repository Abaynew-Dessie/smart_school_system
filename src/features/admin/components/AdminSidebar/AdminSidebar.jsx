import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserCheck, ClipboardList,
  BookOpen, Megaphone, MessageSquare, BarChart3, Settings, LogOut,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import { ProfileModal } from '../ProfileModal/ProfileModal';
import { useRegistrations } from '../../data/registrationsStore';
import { useMessages } from '../../data/messagesStore';
import { useAdminAnnouncements } from '../../data/noticesStore';
import { useSidebar } from '../../../../context/SidebarContext';
import { SchoolLogo } from '../../../../components/common/SchoolLogo/SchoolLogo';
import { X } from 'lucide-react';
import styles from './AdminSidebar.module.css';

const iconMap = {
  LayoutDashboard, Users, UserCheck, ClipboardList,
  BookOpen, Megaphone, MessageSquare, BarChart3, Settings
};

export const AdminSidebar = ({ adminInfo, navItems, activePath = "/admin/dashboard" }) => {
  const navigate = useNavigate();
  const { collapsed, toggle, mobileOpen, closeMobile } = useSidebar();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const registrations = useRegistrations();
  const messages = useMessages();
  const pendingCount = registrations.filter((app) => app.status === 'Pending').length;
  const unreadCount = messages.filter((m) => m.status === 'Unread').length;
  const { unreadCount: unreadAnnouncementCount } = useAdminAnnouncements();

  const getBadgeCount = (path) => {
    if (path === '/admin/registration') return pendingCount;
    if (path === '/admin/noticeboard') return unreadAnnouncementCount;
    if (path === '/admin/messages') return unreadCount;
    return 0;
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
        <div className={styles.brand}>
          {collapsed ? (
          <button
            className={styles.collapsedToggle}
            onClick={toggle}
            aria-label="Expand sidebar"
            title="Expand sidebar"
          >
            <ChevronRight size={28} />
          </button>
        ) : (
          <>
            <SchoolLogo size={28} />
            <div className={styles.brandText}>
              <h2 className={styles.brandTitle}>AdminPortal</h2>
              <span className={styles.brandSub}>High School System</span>
            </div>
            <button
              className={styles.collapseBtn}
              onClick={toggle}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
            >
              <ChevronLeft size={18} />
            </button>
          </>
        )}
      </div>

      <nav className={styles.navigation}>
        {navItems.map((item) => {
          const IconComp = iconMap[item.icon] || LayoutDashboard;
          const isActive = item.path === activePath;
          const badgeCount = getBadgeCount(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              title={collapsed ? item.label : undefined}
              className={`${styles.navItem} ${isActive ? styles.activeNav : ''}`}
            >
              <span className={styles.navIcon}>
                <IconComp size={18} />
                {collapsed && badgeCount > 0 && (
                  <span className={styles.badge}>{badgeCount}</span>
                )}
              </span>
              <span className={styles.navLabel}>{item.label}</span>
              {!collapsed && badgeCount > 0 && (
                <span className={styles.badge}>{badgeCount}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className={styles.sidebarFooter}>
        <div
          className={styles.adminProfile}
          onClick={() => setIsProfileModalOpen(true)}
          title={collapsed ? adminInfo.name : "View Profile"}
        >
          <img src={adminInfo.avatar} alt={adminInfo.name} className={styles.avatar} />
          <div className={styles.profileText}>
            <span className={styles.adminName}>{adminInfo.name}</span>
            <span className={styles.adminRole}>{adminInfo.role}</span>
          </div>
        </div>
        <button
          className={styles.logoutBtn}
          title="Sign Out"
          onClick={() => navigate('/login')}
        >
          <LogOut size={16} />
        </button>
      </div>

      {isProfileModalOpen && (
        <ProfileModal adminInfo={adminInfo} onClose={() => setIsProfileModalOpen(false)} />
      )}
      </aside>
    </>
  );
};
