import React from 'react';
import { Download, FileText } from 'lucide-react';
import styles from './ReportCards.module.css';

export const ReportCards = ({ reportCards }) => {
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
              <span className={styles.gpaBadge}>GPA: {card.gpa}</span>
              <button
                className={styles.downloadBtn}
                onClick={() => alert(`Downloading ${card.fileName}...`)}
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