import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, FlaskConical, BookOpen, Compass, Atom, Code2, Library } from 'lucide-react';
import styles from './TimetableWidget.module.css';

export const TimetableWidget = ({ timetable }) => {
  if (!timetable) return null;

  const renderSubjectIcon = (iconType) => {
    switch (iconType) {
      case 'Math': return <Calculator size={18} className={styles.purpleIcon} />;
      case 'Chemistry': return <FlaskConical size={18} className={styles.greenIcon} />;
      case 'English': return <BookOpen size={18} className={styles.orangeIcon} />;
      case 'History': return <Compass size={18} className={styles.yellowIcon} />;
      case 'Physics': return <Atom size={18} className={styles.pinkIcon} />;
      case 'CompSci': return <Code2 size={18} className={styles.indigoIcon} />;
      case 'Library': return <Library size={18} className={styles.cyanIcon} />;
      default: return <BookOpen size={18} />;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Today's Timetable</h3>
        <Link to="/student/timetable" className={styles.linkBtn}>View Full Timetable</Link>
      </div>

      <div className={styles.list}>
        {timetable.map((item) => (
          <div key={item.id} className={styles.row}>
            <div className={styles.leftGroup}>
              <div className={`${styles.iconBox} ${styles[`bg_${item.icon}`]}`}>
                {renderSubjectIcon(item.icon)}
              </div>
              <div className={styles.timeGroup}>
                <span className={styles.period}>{item.period}</span>
                <span className={styles.time}>{item.time}</span>
              </div>
            </div>

            <div className={styles.centerGroup}>
              <h4 className={styles.subject}>{item.subject}</h4>
              <span className={styles.teacher}>{item.teacher}</span>
            </div>

            <div className={styles.rightGroup}>
              <span className={styles.roomBadge}>{item.room}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};