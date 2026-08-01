import React, { useState } from "react";
import { Pencil } from "lucide-react";
import { ProfileBanner } from "./ProfileBanner";
import { ProfileInfoCards } from "./ProfileInfoCards";
import { AboutMeCard } from "./AboutMeCard";
import { ComingSoon } from "../../../../components/feedback/ComingSoon/ComingSoon";
import styles from "./TeacherProfile.module.css";

const DEFAULT_DETAILS = {
  phone: "(555) 123-4567",
  employeeId: "TCH-1084",
  yearsExperience: 12,
  joinedDate: "2014-08-01",
  location: "New York, USA",
  bio: "Passionate science educator with over a decade of experience helping students discover the wonders of physics and chemistry. Committed to making complex concepts approachable and fun through hands-on experiments and real-world applications.",
};

const editConfig = {
  title: "Edit Profile",
  description:
    "We're crafting a richer profile editing experience. Your current information remains saved and fully visible.",
  features: [
    { label: "Photo & Avatar Upload", status: "In progress" },
    { label: "Contact Details Update", status: "Planned" },
    { label: "Bio & About Section", status: "Planned" },
  ],
  progress: 60,
  icon: <Pencil size={32} />,
  accent: "#2563eb",
};

export const TeacherProfile = ({ profile }) => {
  const [comingSoon, setComingSoon] = useState(false);
  const form = { ...DEFAULT_DETAILS, ...profile };

  return (
    <div className={styles.container}>
      <ProfileBanner form={form} onEdit={() => setComingSoon(true)} />
      <ProfileInfoCards form={form} />
      <AboutMeCard bio={form.bio} />
      <ComingSoon
        isOpen={comingSoon}
        onClose={() => setComingSoon(false)}
        {...editConfig}
      />
    </div>
  );
};

export default TeacherProfile;
