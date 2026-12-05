import React, { useState } from 'react';
import { X, Award, ArrowRightLeft } from 'lucide-react';
import { gradeOptions, sectionOptions } from '../../../data/adminStudentsData';
import styles from './PromoteTransferModal.module.css';

export const PromoteTransferModal = ({ mode, count, student, onClose, onConfirm }) => {
  const isPromote = mode === 'promote';
  const [targetGrade, setTargetGrade] = useState(gradeOptions[0]);
  const [targetSection, setTargetSection] = useState(sectionOptions[0]);
  const [transferReason, setTransferReason] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isPromote) {
      onConfirm({ targetGrade, targetSection });
    } else {
      onConfirm({ reason: transferReason });
    }
  };

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3>
            {isPromote ? <Award size={18} className={styles.blueIcon} /> : <ArrowRightLeft size={18} className={styles.amberIcon} />}
            {isPromote ? `Bulk Promote (${count} Selected)` : `Transfer Record: ${student?.name}`}
          </h3>
          <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          {isPromote ? (
            <>
              <p className={styles.infoText}>
                Select the target academic grade level and section to promote the selected <strong>{count}</strong> student(s).
              </p>
              <div className={styles.field}>
                <label>Target Grade Level</label>
                <select value={targetGrade} onChange={(e) => setTargetGrade(e.target.value)}>
                  {gradeOptions.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              <div className={styles.field}>
                <label>Target Section</label>
                <select value={targetSection} onChange={(e) => setTargetSection(e.target.value)}>
                  {sectionOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </>
          ) : (
            <>
              <p className={styles.infoText}>
                Marking student <strong>{student?.name}</strong> as Transferred will archive their active enrollment and update status flags.
              </p>
              <div className={styles.field}>
                <label>Reason for Transfer / Destination School *</label>
                <input
                  type="text"
                  required
                  value={transferReason}
                  onChange={(e) => setTransferReason(e.target.value)}
                  placeholder="e.g. Relocated to East High School"
                />
              </div>
            </>
          )}

          <div className={styles.modalFooter}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" className={isPromote ? styles.promoteBtn : styles.transferBtn}>
              {isPromote ? 'Confirm Promotion' : 'Mark Transferred'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};