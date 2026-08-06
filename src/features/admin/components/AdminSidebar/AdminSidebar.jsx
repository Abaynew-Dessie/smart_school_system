import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserCheck, ClipboardList,
  BookOpen, Megaphone, BarChart3, Settings, ShieldCheck, LogOut
} from 'lucide-react';
import { ProfileModal } from '../ProfileModal/ProfileModal';
import { useRegistrations } from '../../data/registrationsStore';
import styles from './AdminSidebar.module.css';

const iconMap = {
  LayoutDashboard, Users, UserCheck, ClipboardList,
  BookOpen, Megaphone, BarChart3, Settings
};

export const AdminSidebar = ({ adminInfo, navItems, activePath = "/admin/dashboard" }) => {
  const navigate = useNavigate();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const registrations = useRegistrations();
  const pendingCount = registrations.filter((app) => app.status === 'Pending').length;

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <ShieldCheck size={28} className={styles.brandIcon} />
        <div>
          <h2 className={styles.brandTitle}>AdminPortal</h2>
          <span className={styles.brandSub}>High School System</span>
        </div>
      </div>

      <nav className={styles.navigation}>
        {navItems.map((item) => {
          const IconComp = iconMap[item.icon] || LayoutDashboard;
          const isActive = item.path === activePath;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`${styles.navItem} ${isActive ? styles.activeNav : ''}`}
            >
              <IconComp size={18} />
              <span className={styles.navLabel}>{item.label}</span>
              {item.badge && (
                <span className={styles.badge}>
                  {item.path === '/admin/registration' ? pendingCount : item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className={styles.sidebarFooter}>
        <div
          className={styles.adminProfile}
          onClick={() => setIsProfileModalOpen(true)}
          title="View Profile"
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
  );
};
