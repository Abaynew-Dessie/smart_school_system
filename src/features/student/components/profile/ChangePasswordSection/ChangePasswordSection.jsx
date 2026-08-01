import React, { useState } from 'react';
import { Lock, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';
import styles from './ChangePasswordSection.module.css';

export const ChangePasswordSection = () => {
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (passwords.newPassword.length < 6) {
      setStatus({ type: 'error', message: 'New password must be at least 6 characters long.' });
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setStatus({ type: 'error', message: 'New passwords do not match.' });
      return;
    }

    setStatus({ type: 'success', message: 'Password changed successfully!' });
    setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });

    setTimeout(() => setStatus({ type: '', message: '' }), 4000);
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <Lock size={18} className={styles.icon} />
        <div>
          <h3>Change Password</h3>
          <p>Ensure your account remains secure by using a strong password.</p>
        </div>
      </div>

      {status.message && (
        <div className={status.type === 'error' ? styles.alertError : styles.alertSuccess}>
          {status.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{status.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label>Current Password</label>
          <input
            type="password"
            name="currentPassword"
            required
            placeholder="Enter current password"
            value={passwords.currentPassword}
            onChange={handleChange}
          />
        </div>

        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label>New Password</label>
            <input
              type="password"
              name="newPassword"
              required
              placeholder="Enter new password"
              value={passwords.newPassword}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label>Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              required
              placeholder="Re-enter new password"
              value={passwords.confirmPassword}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className={styles.btnRow}>
          <button type="submit" className={styles.submitBtn}>
            <KeyRound size={14} /> Update Password
          </button>
        </div>
      </form>
    </div>
  );
};