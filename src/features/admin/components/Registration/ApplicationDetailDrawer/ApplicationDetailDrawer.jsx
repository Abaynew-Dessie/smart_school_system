import React from 'react';
import { X, FileCheck, Check } from 'lucide-react';
import styles from './ApplicationDetailDrawer.module.css';

export const ApplicationDetailDrawer = ({ application, onClose, onApprove, onReject }) => {
  if (!application) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        <div className={styles.drawerHeader}>
          <div>
            <span className={styles.appId}>{application.id}</span>
            <h3 className={styles.applicantName}>{application.applicantName}</h3>
          </div>
          <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <div className={styles.drawerContent}>
          <div className={styles.statusRow}>
            <span className={`${styles.statusBadge} ${styles[application.status]}`}>
              Status: {application.status}
            </span>
          </div>

          <div className={styles.section}>
            <h4>Applicant Details</h4>
            <div className={styles.infoGrid}>
              <div><label>Applied Grade:</label><span>{application.appliedGrade}</span></div>
              <div><label>Submission Date:</label><span>{application.submittedDate}</span></div>
            </div>
          </div>

          <div className={styles.section}>
            <h4>Parent / Guardian Contact</h4>
            <div className={styles.infoGrid}>
              <div><label>Parent Name:</label><span>{application.parentName}</span></div>
              <div><label>Email Address:</label><span>{application.email}</span></div>
              <div><label>Phone Number:</label><span>{application.phone}</span></div>
            </div>
          </div>

          <div className={styles.section}>
            <h4><FileCheck size={16} /> Documents Verified</h4>
            <ul className={styles.docList}>
              {application.documentsSubmitted.map((doc, idx) => (
                <li key={idx}><Check size={14} className={styles.checkIcon} /> {doc}</li>
              ))}
            </ul>
          </div>

          {application.notes && (
            <div className={styles.section}>
              <h4>Administrative Notes</h4>
              <p className={styles.notesText}>{application.notes}</p>
            </div>
          )}
        </div>

        <div className={styles.drawerFooter}>
          <button
            className={application.status === 'Rejected' ? styles.activeReject : styles.rejectBtn}
            onClick={() => onReject(application.id)}
          >
            Reject Application
          </button>
          <button
            className={application.status === 'Approved' ? styles.activeApprove : styles.approveBtn}
            onClick={() => onApprove(application.id)}
          >
            Approve Application
          </button>
        </div>
      </div>
    </div>
  );
};