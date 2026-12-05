import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, AlertTriangle, X } from 'lucide-react';
import styles from './LogoutSection.module.css';

export const LogoutSection = () => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();

  const handleConfirm = async () => {
    setIsLoggingOut(true);
    localStorage.removeItem('auth_token');
    await new Promise((resolve) => setTimeout(resolve, 400));
    navigate('/landing');
  };

  useEffect(() => {
    if (!showConfirm) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setShowConfirm(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showConfirm]);

  if (!showConfirm) {
    return (
      <div className={styles.card}>
        <div className={styles.header}>
          <LogOut size={18} className={styles.icon} />
          <div>
            <h3>Logout</h3>
            <p>End your current session and securely sign out of the student portal.</p>
          </div>
        </div>

        <div className={styles.btnRow}>
          <button className={styles.logoutBtn} onClick={() => setShowConfirm(true)}>
            <LogOut size={14} /> Log Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={styles.backdrop} onClick={() => setShowConfirm(false)} />

      <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="logout-modal-title">
        <button className={styles.closeBtn} onClick={() => setShowConfirm(false)} aria-label="Close">
          <X size={16} />
        </button>

        <div className={styles.modalIcon}>
          <AlertTriangle size={26} />
        </div>

        <h3 id="logout-modal-title">Are you sure you want to log out?</h3>
        <p>
          You will be signed out of your account and returned to the school website.
          Any unsaved changes will be lost.
        </p>

        <div className={styles.modalActions}>
          <button
            className={styles.cancelBtn}
            onClick={() => setShowConfirm(false)}
            disabled={isLoggingOut}
          >
            Cancel
          </button>
          <button
            className={styles.confirmBtn}
            onClick={handleConfirm}
            disabled={isLoggingOut}
          >
            <LogOut size={14} />
            {isLoggingOut ? 'Logging Out...' : 'Log Out'}
          </button>
        </div>
      </div>
    </>
  );
};
