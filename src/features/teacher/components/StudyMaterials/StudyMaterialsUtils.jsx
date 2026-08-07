import { formatSize, getFileType } from "./StudyMaterialsData";
import { formatDateUTC } from "../../../../utils/dateTime";

const sanitizeFileName = (title) =>
  (title || "material").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "_");

const buildPdf = (lines) => {
  const text = lines.join("\n");
  const stream = `BT\n/F1 12 Tf\n72 720 Td\n(${text.replace(/[()\\]/g, "")}) Tj\nET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  ];
  const parts = ["%PDF-1.4\n"];
  const offsets = [];
  objects.forEach((obj, i) => {
    offsets.push(parts.join("").length);
    parts.push(`${i + 1} 0 obj\n${obj}\nendobj\n`);
  });
  const xrefOffset = parts.join("").length;
  parts.push(
    `xref\n0 6\n0000000000 65535 f \n${offsets
      .map((o) => `${String(o).padStart(10, "0")} 00000 n \n`)
      .join("")}`,
  );
  parts.push(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
  return parts.join("");
};

export const buildMaterialFile = (item) => {
  const meta = [
    `Material: ${item.title}`,
    `Class: ${item.class}`,
    `Date: ${item.date}`,
    `Size: ${formatSize(item.size)}`,
    "",
    "Smart High School - Study Materials",
  ];
  if (item.type === "PDF") {
    return {
      content: buildPdf(meta),
      mime: "application/pdf",
      ext: "pdf",
    };
  }
  return {
    content: meta.join("\n"),
    mime: "text/plain;charset=utf-8;",
    ext: (item.type || "txt").toLowerCase(),
  };
};

export const buildNewItem = (form) => ({
  id: Date.now(),
  title: form.title.trim(),
  class: form.class,
  date: formatDateUTC(),
  size: form.file.size,
  type: getFileType(form.file.name),
  file: form.file,
});

export const downloadMaterial = (item) => {
  if (item.file) {
    const url = URL.createObjectURL(item.file);
    const link = document.createElement("a");
    link.href = url;
    link.download = item.file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return;
  }

  const { content, mime, ext } = buildMaterialFile(item);
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${sanitizeFileName(item.title)}.${ext}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
