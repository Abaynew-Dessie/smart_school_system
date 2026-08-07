import React from 'react';
import { X, Calendar, User, Download, FileText } from 'lucide-react';
import { downloadAnnouncementAttachment } from './announcementPdf';
import styles from './AnnouncementModal.module.css';

export const AnnouncementModal = ({ announcement, onClose }) => {
  if (!announcement) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <div>
            <span className={styles.typeBadge}>{announcement.type}</span>
            <h2 className={styles.modalTitle}>{announcement.title}</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}><User size={13} /> Posted by <strong>{announcement.author}</strong></span>
          <span className={styles.metaItem}><Calendar size={13} /> {announcement.date} at {announcement.time}</span>
        </div>

        <div className={styles.body}>
          <p className={styles.fullText}>{announcement.content}</p>

          {announcement.attachments.length > 0 && (
            <div className={styles.attachmentBox}>
              <h4>Attached Documents</h4>
              <div className={styles.fileList}>
                {announcement.attachments.map((file, idx) => (
                  <div key={idx} className={styles.fileCard}>
                    <FileText size={18} className={styles.fileIcon} />
                    <div className={styles.fileDetails}>
                      <span className={styles.fileName}>{file.name}</span>
                      <span className={styles.fileSize}>{file.size}</span>
                    </div>
                    <button
                      className={styles.downloadBtn}
                      onClick={() => downloadAnnouncementAttachment(announcement, file)}
                    >
                      <Download size={14} /> Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};