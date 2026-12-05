import React from 'react';
import { HelpCircle, FileText, CalendarCheck } from 'lucide-react';
import styles from './AssessmentScores.module.css';

export const AssessmentScores = ({ subject }) => {
  if (!subject) return null;

  return (
    <div className={styles.detailsCard}>
      <div className={styles.cardHeader}>
        <div>
          <h3>Detailed Grades & Progress: {subject.name} ({subject.code})</h3>
          <p>Teacher: {subject.teacher} • Overall Percentage: {subject.overallPercentage}% ({subject.finalGrade})</p>
        </div>
      </div>

      <div className={styles.tablesContainer}>
        {/* Quiz Scores */}
        <div className={styles.sectionBlock}>
          <h4 className={styles.blockTitle}>
            <HelpCircle size={16} /> Quiz Scores
          </h4>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Quiz Name</th>
                <th>Date</th>
                <th>Score</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {subject.quizzes.map((quiz, idx) => (
                <tr key={idx}>
                  <td><strong>{quiz.title}</strong></td>
                  <td>{quiz.date}</td>
                  <td>{quiz.score}</td>
                  <td><span className={styles.scoreBadge}>{quiz.percentage}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Assessment Results */}
        <div className={styles.sectionBlock}>
          <h4 className={styles.blockTitle}>
            <FileText size={16} /> Assessment Results
          </h4>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Assessment</th>
                <th>Weight</th>
                <th>Score</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {subject.assessments.map((a, idx) => (
                <tr key={idx}>
                  <td><strong>{a.title}</strong></td>
                  <td>{a.weight}</td>
                  <td><span className={styles.scoreBadge}>{a.earned}/{a.maxScore}</span></td>
                  <td>{a.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Exam Scores */}
        <div className={styles.sectionBlock}>
          <h4 className={styles.blockTitle}>
            <CalendarCheck size={16} /> Exam Scores
          </h4>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Exam Name</th>
                <th>Weight</th>
                <th>Score</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              {subject.exams.map((exam, idx) => (
                <tr key={idx}>
                  <td><strong>{exam.title}</strong></td>
                  <td>{exam.weight}</td>
                  <td><span className={`${styles.scoreBadge} ${styles.examScore}`}>{exam.earned}/{exam.maxScore}</span></td>
                  <td>{exam.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};