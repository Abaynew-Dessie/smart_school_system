import { Presentation, FileSpreadsheet, FileArchive, FileText } from "lucide-react";

export const CheckMark = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
  >
    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const classOptions = [
  "All Classes",
  "Grade 10 - Physics",
  "Grade 11 - Chemistry",
  "Grade 12 - Physics Advanced",
  "Other",
];
export const kb = (mb) => Math.round(mb * 1024 * 1024);
export const formatSize = (bytes) => {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${bytes} B`;
};
export const getFileType = (fileName) => {
  const ext = (fileName || "").split(".").pop()?.toLowerCase() || "";
  const map = {
    pdf: "PDF",
    doc: "DOC",
    docx: "DOCX",
    ppt: "PPT",
    pptx: "PPTX",
    xls: "XLS",
    xlsx: "XLSX",
    zip: "ZIP",
    rar: "RAR",
    txt: "TXT",
    png: "PNG",
    jpg: "JPG",
    jpeg: "JPG",
  };
  return map[ext] || ext.toUpperCase() || "FILE";
};
export const typeColors = {
  PDF: { bg: "#fee2e2", color: "#dc2626" },
  DOC: { bg: "#dbeafe", color: "#2563eb" },
  DOCX: { bg: "#dbeafe", color: "#2563eb" },
  PPT: { bg: "#ffedd5", color: "#ea580c" },
  PPTX: { bg: "#ffedd5", color: "#ea580c" },
  XLS: { bg: "#dcfce7", color: "#16a34a" },
  XLSX: { bg: "#dcfce7", color: "#16a34a" },
  ZIP: { bg: "#f3e8ff", color: "#9333ea" },
  RAR: { bg: "#f3e8ff", color: "#9333ea" },
  default: { bg: "#e2e8f0", color: "#475569" },
};
export const FileTypeIcon = ({ type, size = 22 }) => {
  if (type === "PPT" || type === "PPTX") return <Presentation size={size} />;
  if (type === "XLS" || type === "XLSX") return <FileSpreadsheet size={size} />;
  if (type === "ZIP" || type === "RAR") return <FileArchive size={size} />;
  return <FileText size={size} />;
};

export const initialMaterials = [
  {
    id: 1,
    title: "Chapter 4: Thermodynamics Lecture Notes",
    class: "Grade 10 - Physics",
    date: "Jul 28, 2026",
    size: kb(2.4),
    type: "PDF",
    file: null,
  },
  {
    id: 2,
    title: "Organic Chemistry Lab Worksheet #2",
    class: "Grade 11 - Chemistry",
    date: "Jul 25, 2026",
    size: kb(1.1),
    type: "DOCX",
    file: null,
  },
  {
    id: 3,
    title: "Advanced Quantum Mechanics Intro Slide",
    class: "Grade 12 - Physics Advanced",
    date: "Jul 20, 2026",
    size: kb(5.8),
    type: "PPTX",
    file: null,
  },
];
