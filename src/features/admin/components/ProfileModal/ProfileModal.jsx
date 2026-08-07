import React, { useRef, useState } from 'react';
import { X, Camera } from 'lucide-react';
import styles from './ProfileModal.module.css';

export const ProfileModal = ({ adminInfo, onClose }) => {
  const [profilePhoto, setProfilePhoto] = useState(adminInfo.avatar);
  const photoInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setProfilePhoto(url);
    e.target.value = '';
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.profileModal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modalCloseBtn} onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className={styles.modalPhoto}>
          <img src={profilePhoto} alt={adminInfo.name} className={styles.modalAvatar} />
          <label className={styles.changePhotoBtn}>
            <Camera size={14} /> Change Profile Photo
            <input
              type="file"
              accept="image/*"
              ref={photoInputRef}
              onChange={handlePhotoChange}
            />
          </label>
        </div>

        <h3 className={styles.modalName}>{adminInfo.name}</h3>
        <span className={styles.modalRole}>{adminInfo.role}</span>

        <div className={styles.modalDetails}>
          <div className={styles.modalDetailRow}>
            <span className={styles.modalDetailLabel}>Full Name</span>
            <span className={styles.modalDetailValue}>{adminInfo.name}</span>
          </div>
          <div className={styles.modalDetailRow}>
            <span className={styles.modalDetailLabel}>Email Address</span>
            <span className={styles.modalDetailValue}>{adminInfo.email}</span>
          </div>
          <div className={styles.modalDetailRow}>
            <span className={styles.modalDetailLabel}>Role</span>
            <span className={styles.modalDetailValue}>{adminInfo.role}</span>
          </div>
        </div>

        <button className={styles.modalDoneBtn} onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
};
