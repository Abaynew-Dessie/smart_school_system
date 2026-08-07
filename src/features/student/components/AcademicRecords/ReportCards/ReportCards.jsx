import React from 'react';
import { Download, FileText } from 'lucide-react';
import styles from './ReportCards.module.css';

const escapePdfText = (s) =>
  String(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

const buildReportPdf = (card, studentName) => {
  const lines = [
    { text: 'Smart High School', size: 20, bold: true },
    { text: 'Official Progress Report & Report Card', size: 14, bold: true },
    { text: '', size: 12, bold: false },
    { text: `${card.term} Report Card`, size: 12, bold: true },
    { text: `Student: ${studentName || 'N/A'}`, size: 12, bold: false },
    { text: `Issued on: ${card.issuedDate}`, size: 12, bold: false },
    { text: `Conduct: ${card.conduct}`, size: 12, bold: false },
    { text: `Average: ${card.gpa}%`, size: 12, bold: false },
    { text: '', size: 12, bold: false },
    { text: 'This is a certified term performance record issued by Smart High School.', size: 10, bold: false },
  ];

  let y = 740;
  const content = [];
  for (const line of lines) {
    if (line.text) {
      content.push(
        `BT /${line.bold ? 'F1' : 'F2'} ${line.size} Tf 72 ${y} Td (${escapePdfText(line.text)}) Tj ET`
      );
    }
    y -= line.size + 10;
  }

  const stream = content.join('\n');
  const streamLength = new TextEncoder().encode(stream).length;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  const push = (obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  };

  push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  push('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>\nendobj\n');
  push(`4 0 obj\n<< /Length ${streamLength} >>\nstream\n${stream}\nendstream\nendobj\n`);
  push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
  push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');

  const xrefStart = pdf.length;
  pdf += `xref\n0 7\n0000000000 65535 f \n`;
  for (let i = 1; i <= 6; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  return pdf;
};

export const ReportCards = ({ reportCards, studentName }) => {
  const handleDownload = (card) => {
    const pdf = buildReportPdf(card, studentName);
    const blob = new Blob([pdf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = card.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={styles.cardContainer}>
      <div className={styles.header}>
        <h3>Official Progress Reports & Report Cards</h3>
        <p>Download certified term performance records and transcripts</p>
      </div>

      <div className={styles.cardList}>
        {reportCards.map((card) => (
          <div key={card.id} className={styles.reportCard}>
            <div className={styles.leftMeta}>
              <FileText size={24} className={styles.icon} />
              <div>
                <h4 className={styles.termTitle}>{card.term} Report Card</h4>
                <span className={styles.subMeta}>Issued on {card.issuedDate} • Conduct: {card.conduct}</span>
              </div>
            </div>

            <div className={styles.rightActions}>
              <span className={styles.gpaBadge}>Average: {card.gpa}%</span>
              <button
                className={styles.downloadBtn}
                onClick={() => handleDownload(card)}
              >
                <Download size={14} /> Download PDF
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
