import { useNavigate } from "react-router-dom";
import { ChevronDown, User, Settings, HelpCircle, LogOut } from "lucide-react";
import styles from "./TeacherHeader.module.css";

export const HeaderUserMenu = ({
  profile,
  open,
  onToggle,
  onClose,
  onSelectTab,
  onOpenSettings,
  onOpenHelp,
}) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onClose();
    navigate("/login");
  };

  return (
    <>
      <div className={styles.userProfile} onClick={onToggle}>
        <img
          src={profile.avatar}
          alt={profile.name}
          className={styles.avatar}
        />
        <div className={styles.userInfo}>
          <span className={styles.userName}>{profile.name}</span>
          <span className={styles.userRole}>{profile.department}</span>
        </div>
        <ChevronDown
          size={16}
          className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
        />
      </div>

      {open && (
        <div className={styles.profileDropdown}>
          <div className={styles.profileHeader}>
            <img
              src={profile.avatar}
              alt={profile.name}
              className={styles.profileAvatar}
            />
            <div className={styles.profileInfo}>
              <span className={styles.profileName}>{profile.name}</span>
              <span className={styles.profileRole}>{profile.role}</span>
              <span className={styles.profileEmail}>{profile.email}</span>
            </div>
          </div>
          <div className={styles.profileMenu}>
            <button
              className={styles.profileItem}
              onClick={() => {
                onClose();
                onSelectTab("profile");
              }}
            >
              <User size={16} /> My Profile
            </button>
            <button
              className={styles.profileItem}
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
            >
              <Settings size={16} /> Settings
            </button>
            <button
              className={styles.profileItem}
              onClick={() => {
                onClose();
                onOpenHelp();
              }}
            >
              <HelpCircle size={16} /> Help & Support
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
    </>
  );
};

export default HeaderUserMenu;
