import React from 'react';
import { Check, X, Eye, DollarSign } from 'lucide-react';
import styles from './RegistrationTable.module.css';

export const RegistrationTable = ({
  applications,
  selectedIds,
  onSelectRow,
  onSelectAll,
  onView,
  onApproveSingle,
  onRejectSingle,
  onTogglePayment
}) => {
  const isAllSelected = applications.length > 0 && selectedIds.length === applications.length;

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.checkboxCell}>
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={(e) => onSelectAll(e.target.checked)}
              />
            </th>
            <th>App ID</th>
            <th>Applicant Name</th>
            <th>Grade Applied</th>
            <th>Parent Contact</th>
            <th>Fee Status</th>
            <th>App Status</th>
            <th className={styles.actionHeader}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.length > 0 ? (
            applications.map((app) => {
              const isSelected = selectedIds.includes(app.id);
              const isPaid = app.paymentStatus === 'Paid';
              const isPending = app.status === 'Pending';

              return (
                <tr key={app.id} className={isSelected ? styles.selectedRow : ''}>
                  <td className={styles.checkboxCell}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onSelectRow(app.id)}
                    />
                  </td>
                  <td><span className={styles.appId}>{app.id}</span></td>
                  <td>
                    <div className={styles.nameCell}>
                      <strong>{app.applicantName}</strong>
                      <span className={styles.subText}>Submitted: {app.submittedDate}</span>
                    </div>
                  </td>
                  <td><span className={styles.gradeBadge}>{app.appliedGrade}</span></td>
                  <td>
                    <div className={styles.contactCell}>
                      <span>{app.parentName}</span>
                      <span className={styles.subText}>{app.email}</span>
                    </div>
                  </td>
                  <td>
                    <button
                      className={`${styles.paymentBtn} ${isPaid ? styles.paid : styles.unpaid}`}
                      title="Click to toggle payment status"
                      onClick={() => onTogglePayment(app.id)}
                    >
                      <DollarSign size={12} /> {app.paymentStatus} ({app.feeAmount})
                    </button>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[app.status]}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionButtons}>
                      <button
                        className={styles.iconBtn}
                        title="Review Application Details"
                        onClick={() => onView(app)}
                      >
                        <Eye size={14} />
                      </button>

                      {isPending && (
                        <>
                          <button
                            className={`${styles.iconBtn} ${styles.approveBtn}`}
                            title="Approve Application"
                            onClick={() => onApproveSingle(app.id)}
                          >
                            <Check size={14} />
                          </button>

                          <button
                            className={`${styles.iconBtn} ${styles.rejectBtn}`}
                            title="Reject Application"
                            onClick={() => onRejectSingle(app.id)}
                          >
                            <X size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="8" className={styles.emptyState}>
                No registration applications found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};