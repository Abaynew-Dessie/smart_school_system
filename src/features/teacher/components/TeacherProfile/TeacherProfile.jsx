import React, { useState } from "react";
import { ProfileBanner } from "./ProfileBanner";
import { ProfileInfoCards } from "./ProfileInfoCards";
import { ProfilePhotoCard } from "./ProfilePhotoCard";
import { ProfilePhotoModal } from "./ProfilePhotoModal";
import { ChangePasswordSection } from "../../../student/components/profile/ChangePasswordSection/ChangePasswordSection";
import styles from "./TeacherProfile.module.css";

const DEFAULT_DETAILS = {
  phone: "(555) 123-4567",
  employeeId: "TCH-1084",
  yearsExperience: 12,
  joinedDate: "2014-08-01",
  location: "New York, USA",
};

export const TeacherProfile = ({ profile, onSave }) => {
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const form = { ...DEFAULT_DETAILS, ...profile };

  const handleSavePhoto = (avatar) => {
    onSave?.({ ...profile, avatar });
  };

  return (
    <div className={styles.container}>
      <ProfileBanner form={form} onChangePhoto={() => setPhotoModalOpen(true)} />
      <ProfileInfoCards form={form} />

      <div className={styles.securityGrid}>
        <ProfilePhotoCard
          avatar={form.avatar}
          name={form.name}
          onChange={() => setPhotoModalOpen(true)}
        />
        <ChangePasswordSection />
      </div>

      <ProfilePhotoModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        currentAvatar={form.avatar}
        name={form.name}
        onSave={handleSavePhoto}
      />
    </div>
  );
};

export default TeacherProfile;
