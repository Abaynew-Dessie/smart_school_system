import React from 'react';
import { Edit2, UserX, UserCheck, ArrowRightLeft } from 'lucide-react';
import styles from './StudentTable.module.css';

export const StudentTable = ({
  students,
  onEdit,
  onToggleStatus,
  onTransfer,
  selectedIds,
  onSelectRow,
  onSelectAll
}) => {
  const isAllSelected = students.length > 0 && selectedIds.length === students.length;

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
            <th>Roll No.</th>
            <th>Student Name</th>
            <th>Class / Section</th>
            <th>Guardian Info</th>
            <th>Status</th>
            <th className={styles.actionHeader}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((std) => {
              const isSelected = selectedIds.includes(std.id);
              const isDisabled = std.status === 'Disabled';
              const isTransferred = std.status === 'Transferred';

              return (
                <tr key={std.id} className={isSelected ? styles.selectedRow : ''}>
                  <td className={styles.checkboxCell}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onSelectRow(std.id)}
                    />
                  </td>
                  <td><span className={styles.rollBadge}>{std.rollNumber}</span></td>
                  <td>
                    <div className={styles.nameCell}>
                      <strong>{std.name}</strong>
                      <span className={styles.emailText}>{std.email}</span>
                    </div>
                  </td>
                  <td>
                    <span className={styles.classBadge}>
                      {std.grade} — {std.section}
                    </span>
                  </td>
                  <td>
                    <div className={styles.guardianCell}>
                      <span>{std.guardianName}</span>
                      <span className={styles.phoneText}>{std.guardianPhone}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[std.status]}`}>
                      {std.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionButtons}>
                      <button
                        className={styles.iconBtn}
                        title="Edit Student Record"
                        onClick={() => onEdit(std)}
                      >
                        <Edit2 size={14} />
                      </button>

                      <button
                        className={styles.iconBtn}
                        title={isDisabled ? "Enable Account" : "Disable Account"}
                        onClick={() => onToggleStatus(std.id)}
                      >
                        {isDisabled ? <UserCheck size={14} className={styles.greenIcon} /> : <UserX size={14} className={styles.redIcon} />}
                      </button>

                      <button
                        className={styles.iconBtn}
                        title="Transfer Student"
                        onClick={() => onTransfer(std)}
                        disabled={isTransferred}
                      >
                        <ArrowRightLeft size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="7" className={styles.emptyState}>
                No student records found matching the active filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};