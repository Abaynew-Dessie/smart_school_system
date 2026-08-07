import React from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Calendar,
  BadgeCheck,
  Building2,
  GraduationCap,
  Award,
} from "lucide-react";
import { ProfileDetailRow } from "./ProfileDetailRow";
import styles from "./TeacherProfile.module.css";
import { formatDateUTC } from "../../../../utils/dateTime";

const formatDate = (date) => {
  if (!date) return "—";
  return formatDateUTC(new Date(`${date}T00:00:00Z`), {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export const ProfileInfoCards = ({ form }) => (
  <div className={styles.detailsGrid}>
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <User size={16} className={styles.cardIcon} />
        <h3 className={styles.cardTitle}>Personal Information</h3>
      </div>
      <ProfileDetailRow label="Full Name" value={form.name} Icon={User} />
      <ProfileDetailRow label="Email Address" value={form.email} Icon={Mail} />
      <ProfileDetailRow label="Phone Number" value={form.phone} Icon={Phone} />
      <ProfileDetailRow label="Location" value={form.location} Icon={MapPin} />
    </div>

    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <Briefcase size={16} className={styles.cardIcon} />
        <h3 className={styles.cardTitle}>Professional Information</h3>
      </div>
      <ProfileDetailRow label="Employee ID" value={form.employeeId} Icon={BadgeCheck} />
      <ProfileDetailRow label="Department" value={form.department} Icon={Building2} />
      <ProfileDetailRow label="Role / Title" value={form.role} Icon={GraduationCap} />
      <ProfileDetailRow label="Date Joined" value={formatDate(form.joinedDate)} Icon={Calendar} />
      <ProfileDetailRow label="Experience" value={`${form.yearsExperience} years`} Icon={Award} />
    </div>
  </div>
);

export default ProfileInfoCards;
