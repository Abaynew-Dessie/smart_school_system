import React, { useState } from 'react';
import { Search, Filter, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';
import styles from './AttendanceTable.module.css';

export const AttendanceTable = ({ logs }) => {
  const [filterStatus, setFilterStatus] = useState('All');
  const [search, setSearch] = useState('');

  const filteredLogs = logs.filter((log) => {
    const matchesStatus = filterStatus === 'All' || log.status === filterStatus;
    const matchesSearch =
      log.subject.toLowerCase().includes(search.toLowerCase()) ||
      log.date.toLowerCase().includes(search.toLowerCase()) ||
      log.remarks.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Present':
        return <span className={`${styles.badge} ${styles.present}`}><CheckCircle2 size={12} /> Present</span>;
      case 'Absent':
        return <span className={`${styles.badge} ${styles.absent}`}><XCircle size={12} /> Absent</span>;
      case 'Late':
        return <span className={`${styles.badge} ${styles.late}`}><Clock size={12} /> Late</span>;
      case 'Excused':
        return <span className={`${styles.badge} ${styles.excused}`}><AlertCircle size={12} /> Excused</span>;
      default:
        return null;
    }
  };

  return (
    <div className={styles.tableCard}>
      <div className={styles.tableHeader}>
        <h3>Daily Attendance Log</h3>

        <div className={styles.controls}>
          <div className={styles.searchBox}>
            <Search size={14} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search date, subject, remarks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className={styles.filterTabs}>
            <Filter size={14} className={styles.filterIcon} />
            {['All', 'Present', 'Absent', 'Excused'].map((tab) => (
              <button
                key={tab}
                className={`${styles.tabBtn} ${filterStatus === tab ? styles.active : ''}`}
                onClick={() => setFilterStatus(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Day</th>
              <th>Period / Subject</th>
              <th>Status</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td className={styles.dateCell}>{log.date}</td>
                  <td>{log.day}</td>
                  <td>
                    <div className={styles.subjectInfo}>
                      <strong>{log.subject}</strong>
                      <span>{log.period}</span>
                    </div>
                  </td>
                  <td>{getStatusBadge(log.status)}</td>
                  <td className={styles.remarksCell}>{log.remarks}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className={styles.emptyCell}>
                  No attendance records found matching criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};