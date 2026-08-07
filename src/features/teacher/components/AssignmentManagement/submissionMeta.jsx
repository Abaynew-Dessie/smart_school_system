import { Clock, CheckCircle, RotateCcw } from "lucide-react";
import { parseUTCDate, formatDateTimeUTC } from "../../../../utils/dateTime";

export const STATUS_META = {
  Pending: { label: "Pending", icon: Clock },
  Graded: { label: "Graded", icon: CheckCircle },
  Returned: { label: "Returned", icon: RotateCcw },
};

export const getInitials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const formatDate = (value) => {
  if (!value) return "-";
  const parsed = parseUTCDate(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return formatDateTimeUTC(parsed, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getGradeTone = (grade) => {
  if (typeof grade !== "number") return "";
  if (grade >= 16) return "high";
  if (grade >= 12) return "mid";
  return "low";
};

export const downloadFile = (fileName, fileUrl) => {
  if (fileUrl) {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    link.target = "_blank";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const blob = new Blob(
    [`This is a placeholder for the submitted file: ${fileName}`],
    { type: "application/octet-stream" },
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName || "submission.txt";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
