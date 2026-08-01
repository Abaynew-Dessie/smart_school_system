import { Settings, HelpCircle } from "lucide-react";

export const settingsConfig = {
  title: "Settings",
  description:
    "Personalize your teaching workspace — preferences, notifications, and account tools are being carefully crafted for you.",
  features: [
    { label: "Profile & Account Preferences", status: "In progress" },
    { label: "Notification Controls", status: "Planned" },
    { label: "Workspace & Theme Customization", status: "Planned" },
  ],
  progress: 35,
  icon: <Settings size={32} />,
  accent: "#2563eb",
};

export const helpConfig = {
  title: "Help Center",
  description:
    "Guides, FAQs, and dedicated support are on the way to help you make the most of Smart School.",
  features: [
    { label: "Getting Started Guides", status: "In progress" },
    { label: "FAQs & Troubleshooting", status: "Planned" },
    { label: "Live Chat Support", status: "Planned" },
  ],
  progress: 30,
  icon: <HelpCircle size={32} />,
  accent: "#7c3aed",
};
