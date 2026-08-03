import React from 'react';
import styles from './PermissionsTab.module.css';

export const PermissionsTab = ({ permissions, onToggle }) => {
  return (
    <div className={styles.permTableWrapper}>
      <table className={styles.permTable}>
        <thead>
          <tr>
            <th>User Role</th>
            <th>View Academic Grades</th>
            <th>Edit / Submit Grades</th>
            <th>Manage Attendance</th>
            <th>Post Announcements</th>
          </tr>
        </thead>
        <tbody>
          {permissions.map((perm, idx) => (
            <tr key={perm.role}>
              <td><strong>{perm.role}</strong></td>
              <td>
                <input
                  type="checkbox"
                  checked={perm.viewGrades}
                  onChange={() => onToggle(idx, 'viewGrades')}
                />
              </td>
              <td>
                <input
                  type="checkbox"
                  checked={perm.editGrades}
                  onChange={() => onToggle(idx, 'editGrades')}
                />
              </td>
              <td>
                <input
                  type="checkbox"
                  checked={perm.manageAttendance}
                  onChange={() => onToggle(idx, 'manageAttendance')}
                />
              </td>
              <td>
                <input
                  type="checkbox"
                  checked={perm.postNotices}
                  onChange={() => onToggle(idx, 'postNotices')}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};