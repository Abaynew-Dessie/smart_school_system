import React from 'react';
import { Calendar, CheckCircle2 } from 'lucide-react';
import styles from './AcademicTermsTab.module.css';

export const AcademicTermsTab = ({ terms, onSetCurrentTerm }) => {
  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {terms.map((term) => (
          <div key={term.id} className={`${styles.card} ${term.isCurrent ? styles.activeCard : ''}`}>
            <div className={styles.cardHeader}>
              <div>
                <span className={styles.yearTag}>{term.year}</span>
                <h4>{term.termName}</h4>
              </div>
              {term.isCurrent && (
                <span className={styles.activeBadge}>
                  <CheckCircle2 size={12} /> Active Term
                </span>
              )}
            </div>

            <div className={styles.dates}>
              <p><Calendar size={13} /> {term.startDate} — {term.endDate}</p>
            </div>

            {!term.isCurrent && (
              <button
                className={styles.setBtn}
                onClick={() => onSetCurrentTerm(term.id)}
              >
                Set as Active Academic Term
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};