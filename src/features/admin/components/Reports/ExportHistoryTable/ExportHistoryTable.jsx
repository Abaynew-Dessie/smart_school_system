import React from 'react';
import { Download, Trash2, CheckCircle2 } from 'lucide-react';
import styles from './ExportHistoryTable.module.css';

export const ExportHistoryTable = ({ history, onDownload, onRemove }) => {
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
                    <span className={styles.rowActions}>
                      <button
                        className={styles.downloadBtn}
                        onClick={() => onDownload(item)}
                      >
                        <Download size={13} /> Download
                      </button>
                      <button
                        className={styles.removeBtn}
                        title="Remove Report"
                        onClick={() => onRemove(item.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </span>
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
