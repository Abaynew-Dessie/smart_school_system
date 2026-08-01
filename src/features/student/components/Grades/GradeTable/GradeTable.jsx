import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Download, CheckCircle } from 'lucide-react';
import styles from './GradeTable.module.css';

export const GradeTable = ({ courses, terms }) => {
  const [selectedTerm, setSelectedTerm] = useState("Spring 2024");
  const [expandedCourseId, setExpandedCourseId] = useState(null);

  const filteredCourses = courses.filter((c) => c.term === selectedTerm);

  const toggleExpand = (courseId) => {
    setExpandedCourseId(expandedCourseId === courseId ? null : courseId);
  };

  const getGradeStyle = (grade) => {
    if (grade.startsWith("A")) return styles.gradeA;
    if (grade.startsWith("B")) return styles.gradeB;
    return styles.gradeC;
  };

  return (
    <div className={styles.tableCard}>
      <div className={styles.tableHeader}>
        <div>
          <h3>Academic Transcript & Grades</h3>
          <p>Detailed performance breakdown by term and course</p>
        </div>

        <div className={styles.actions}>
          <select
            value={selectedTerm}
            onChange={(e) => setSelectedTerm(e.target.value)}
            className={styles.termDropdown}
          >
            {terms.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>

          <button className={styles.downloadBtn} onClick={() => alert("Downloading Official Transcript PDF...")}>
            <Download size={14} /> Official Transcript
          </button>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Course Code & Name</th>
              <th>Teacher</th>
              <th>Credits</th>
              <th>Score (%)</th>
              <th>Grade</th>
              <th>Status</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredCourses.map((course) => {
              const isExpanded = expandedCourseId === course.id;
              return (
                <React.Fragment key={course.id}>
                  <tr className={styles.mainRow} onClick={() => toggleExpand(course.id)}>
                    <td>
                      <div className={styles.courseInfo}>
                        <strong>{course.name}</strong>
                        <span>{course.code}</span>
                      </div>
                    </td>
                    <td>{course.teacher}</td>
                    <td>{course.credits} Credits</td>
                    <td><strong>{course.percentage}%</strong></td>
                    <td>
                      <span className={`${styles.gradeBadge} ${getGradeStyle(course.letterGrade)}`}>
                        {course.letterGrade}
                      </span>
                    </td>
                    <td>
                      <span className={styles.statusPassed}>
                        <CheckCircle size={12} /> {course.status}
                      </span>
                    </td>
                    <td>
                      <button className={styles.expandBtn}>
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </td>
                  </tr>

                  {/* Expandable Assessment Breakdown Row */}
                  {isExpanded && (
                    <tr className={styles.detailsRow}>
                      <td colSpan="7">
                        <div className={styles.assessmentBox}>
                          <h4>Assessment Breakdown for {course.name}</h4>
                          <div className={styles.assessmentGrid}>
                            {course.assessments.map((a, idx) => (
                              <div key={idx} className={styles.assessmentCard}>
                                <span className={styles.aName}>{a.name}</span>
                                <div className={styles.aMeta}>
                                  <span>Weight: <strong>{a.weight}</strong></span>
                                  <span className={styles.aScore}>Score: <strong>{a.score}</strong></span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};