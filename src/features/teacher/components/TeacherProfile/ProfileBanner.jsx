import React from "react";
import { Camera, Building2 } from "lucide-react";
import styles from "./TeacherProfile.module.css";

export const ProfileBanner = ({ form, onChangePhoto }) => (
  <div className={styles.banner}>
    <div className={styles.bannerTop}>
      <span className={styles.onlinePill}>
        <span className={styles.onlineDot} /> Active
      </span>
    </div>
    <div className={styles.bannerMain}>
      <div className={styles.avatarWrap}>
        <img src={form.avatar} alt={form.name} className={styles.avatarLarge} />
        <button
          type="button"
          className={styles.avatarEditBtn}
          onClick={onChangePhoto}
          aria-label="Change profile photo"
          title="Change profile photo"
        >
          <Camera size={15} />
        </button>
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
