import React from "react";
import { Camera, Upload } from "lucide-react";
import styles from "./TeacherProfile.module.css";

export const ProfilePhotoCard = ({ avatar, name, onChange }) => (
  <div className={styles.card}>
    <div className={styles.cardHeader}>
      <Camera size={16} className={styles.cardIcon} />
      <h3 className={styles.cardTitle}>Profile Photo</h3>
    </div>
    <div className={styles.photoCardBody}>
      <img src={avatar} alt={name} className={styles.photoCardAvatar} />
      <div className={styles.photoCardText}>
        <p>
          Your photo appears on your profile and in school communications.
        </p>
        <button type="button" className={styles.photoCardBtn} onClick={onChange}>
          <Upload size={14} /> Change Photo
        </button>
      </div>
    </div>
  </div>
);

export default ProfilePhotoCard;
