import React from 'react';
import { Edit2, UserX, UserCheck, BookOpen } from 'lucide-react';
import styles from './TeacherTable.module.css';

export const TeacherTable = ({
  teachers,
  onEdit,
  onToggleStatus,
  onAssign
}) => {
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>EMP ID</th>
            <th>Teacher Info</th>
            <th>Department</th>
            <th>Assigned Subjects</th>
            <th>Assigned Classes</th>
            <th>Status</th>
            <th className={styles.actionHeader}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.length > 0 ? (
            teachers.map((tch) => {
              const isDisabled = tch.status === 'Disabled';

              return (
                <tr key={tch.id}>
                  <td><span className={styles.empBadge}>{tch.employeeId}</span></td>
                  <td>
                    <div className={styles.infoCell}>
                      <strong>{tch.name}</strong>
                      <span className={styles.subText}>{tch.email} • {tch.phone}</span>
                    </div>
                  </td>
                  <td><span className={styles.deptTag}>{tch.department}</span></td>
                  <td>
                    <div className={styles.tagsGroup}>
                      {tch.assignedSubjects.map((sub, i) => (
                        <span key={i} className={styles.subTag}>{sub}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className={styles.tagsGroup}>
                      {tch.assignedClasses.map((cls, i) => (
                        <span key={i} className={styles.classTag}>{cls}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${styles[tch.status]}`}>
                      {tch.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionButtons}>
                      <button
                        className={styles.iconBtn}
                        title="Assign Subjects & Classes"
                        onClick={() => onAssign(tch)}
                      >
                        <BookOpen size={14} className={styles.blueIcon} />
                      </button>

                      <button
                        className={styles.iconBtn}
                        title="Edit Teacher Profile"
                        onClick={() => onEdit(tch)}
                      >
                        <Edit2 size={14} />
                      </button>

                      <button
                        className={styles.iconBtn}
                        title={isDisabled ? "Enable Account" : "Disable Account"}
                        onClick={() => onToggleStatus(tch.id)}
                      >
                        {isDisabled ? (
                          <UserCheck size={14} className={styles.greenIcon} />
                        ) : (
                          <UserX size={14} className={styles.redIcon} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="7" className={styles.emptyState}>
                No faculty members match your filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};