import React from "react";
import { Pencil, Building2 } from "lucide-react";
import styles from "./TeacherProfile.module.css";

export const ProfileBanner = ({ form, onEdit }) => (
  <div className={styles.banner}>
    <div className={styles.bannerTop}>
      <span className={styles.onlinePill}>
        <span className={styles.onlineDot} /> Active
      </span>
      <button className={styles.editBtn} onClick={onEdit}>
        <Pencil size={14} /> Edit Profile
      </button>
    </div>
    <div className={styles.bannerMain}>
      <div className={styles.avatarWrap}>
        <img src={form.avatar} alt={form.name} className={styles.avatarLarge} />
      </div>
      <div>
        <h2 className={styles.bannerName}>{form.name}</h2>
        <span className={styles.bannerRole}>{form.role}</span>
        <div className={styles.bannerDept}>
          <Building2 size={13} /> {form.department}
        </div>
      </div>
    </div>
  </div>
);

export default ProfileBanner;
