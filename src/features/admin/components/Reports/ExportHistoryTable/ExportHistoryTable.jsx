import React from 'react';
import { Download, CheckCircle2 } from 'lucide-react';
import styles from './ExportHistoryTable.module.css';

export const ExportHistoryTable = ({ history }) => {
  return (
    <div className={styles.historySection}>
      <h3>Recently Generated Reports</h3>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Report Title</th>
              <th>Category</th>
              <th>Date Generated</th>
              <th>Format</th>
              <th>Status</th>
              <th className={styles.actionHeader}>Action</th>
            </tr>
          </thead>
          <tbody>
            {history.length > 0 ? (
              history.map((item) => (
                <tr key={item.id}>
                  <td><strong>{item.reportName}</strong></td>
                  <td><span className={styles.tag}>{item.category}</span></td>
                  <td>{item.date}</td>
                  <td><span className={styles.formatBadge}>{item.format}</span></td>
                  <td>
                    <span className={styles.statusReady}>
                      <CheckCircle2 size={12} /> {item.status}
                    </span>
                  </td>
                  <td className={styles.actionHeader}>
                    <button className={styles.downloadBtn}>
                      <Download size={13} /> Download
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className={styles.emptyState}>
                  No reports generated yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};