import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, FlaskConical, BookOpen, Compass } from 'lucide-react';
import styles from './UpcomingAssignments.module.css';

export const UpcomingAssignments = ({ assignments }) => {
  if (!assignments) return null;

  const renderSubjectIcon = (subject) => {
    switch (subject) {
      case 'Mathematics': return <Calculator size={18} className={styles.purpleIcon} />;
      case 'Chemistry': return <FlaskConical size={18} className={styles.greenIcon} />;
      case 'English': return <BookOpen size={18} className={styles.orangeIcon} />;
      case 'History': return <Compass size={18} className={styles.yellowIcon} />;
      default: return <BookOpen size={18} />;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Upcoming Assignments</h3>
        <Link to="/student/assignments" className={styles.linkBtn}>View All</Link>
      </div>

      <div className={styles.list}>
        {assignments.map((item) => (
          <div key={item.id} className={styles.row}>
            <div className={`${styles.iconBox} ${styles[`bg_${item.subject}`]}`}>
              {renderSubjectIcon(item.subject)}
            </div>

            <div className={styles.infoGroup}>
              <h4 className={styles.title}>{item.title}</h4>
              <span className={styles.subject}>{item.subject}</span>
            </div>

            <div className={styles.metaGroup}>
              <span className={styles.dueDate}>📅 {item.dueDate}</span>
              <span className={`${styles.priorityBadge} ${styles[item.priority.toLowerCase()]}`}>
                {item.priority}
              </span>
            </div>
          </div>
        ))}
      </div>

      <Link to="/student/assignments" className={styles.footerLink}>View All Assignments →</Link>
    </div>
  );
};