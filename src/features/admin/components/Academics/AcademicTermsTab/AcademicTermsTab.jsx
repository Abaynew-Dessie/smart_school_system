import React, { useState } from 'react';
import { Calendar, CheckCircle2, Plus, Trash2, ClipboardList } from 'lucide-react';
import styles from './AcademicTermsTab.module.css';

const EMPTY_TERM_FORM = { termName: '', year: '', startDate: '', endDate: '' };
const EMPTY_EXAM_FORM = { examName: '', startDate: '', endDate: '' };

export const AcademicTermsTab = ({
  terms,
  onSetCurrentTerm,
  onAddTerm,
  onDeleteTerm,
  onScheduleExam,
  onDeleteExam
}) => {
  const [termForm, setTermForm] = useState(EMPTY_TERM_FORM);
  const [examForms, setExamForms] = useState({});

  const handleCreateTerm = (e) => {
    e.preventDefault();
    const { termName, year, startDate, endDate } = termForm;
    if (!termName.trim() || !year.trim() || !startDate || !endDate) return;

    onAddTerm({
      id: `term-${Date.now()}`,
      termName: termName.trim(),
      year: year.trim(),
      startDate,
      endDate,
      isCurrent: false,
      exams: []
    });

    setTermForm(EMPTY_TERM_FORM);
  };

  const updateExamForm = (termId, field, value) => {
    setExamForms((prev) => ({
      ...prev,
      [termId]: { ...prev[termId], [field]: value }
    }));
  };

  const handleScheduleExam = (e, termId) => {
    e.preventDefault();
    const form = examForms[termId] || EMPTY_EXAM_FORM;
    if (!form.examName || !form.startDate || !form.endDate) return;

    onScheduleExam(termId, {
      id: `exam-${Date.now()}`,
      examName: form.examName,
      startDate: form.startDate,
      endDate: form.endDate
    });

    setExamForms((prev) => ({ ...prev, [termId]: EMPTY_EXAM_FORM }));
  };

  const renderExamForm = (term) => {
    const form = examForms[term.id] || EMPTY_EXAM_FORM;

    return (
      <form
        onSubmit={(e) => handleScheduleExam(e, term.id)}
        className={styles.examForm}
      >
        <select
          value={form.examName}
          onChange={(e) => updateExamForm(term.id, 'examName', e.target.value)}
        >
          <option value="">Select exam type</option>
          <option value="Midterm Exam">Midterm Exam</option>
          <option value="Final Term Exam">Final Term Exam</option>
        </select>
        <input
          type="date"
          value={form.startDate}
          onChange={(e) => updateExamForm(term.id, 'startDate', e.target.value)}
          required
        />
        <input
          type="date"
          value={form.endDate}
          onChange={(e) => updateExamForm(term.id, 'endDate', e.target.value)}
          required
        />
        <button type="submit" className={styles.examAddBtn}>
          <Plus size={13} /> Schedule
        </button>
      </form>
    );
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleCreateTerm} className={styles.addCard}>
        <h3><Plus size={16} /> Create Academic Term</h3>
        <p className={styles.formHint}>
          Admin can create terms such as First Semester and Second Semester with their own timeline.
        </p>
        <div className={styles.formGrid}>
          <input
            type="text"
            placeholder="Term Name (e.g. First Semester)"
            value={termForm.termName}
            onChange={(e) => setTermForm({ ...termForm, termName: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Academic Year (e.g. 2026 - 2027)"
            value={termForm.year}
            onChange={(e) => setTermForm({ ...termForm, year: e.target.value })}
            required
          />
          <input
            type="date"
            value={termForm.startDate}
            onChange={(e) => setTermForm({ ...termForm, startDate: e.target.value })}
            required
          />
          <input
            type="date"
            value={termForm.endDate}
            onChange={(e) => setTermForm({ ...termForm, endDate: e.target.value })}
            required
          />
          <button type="submit" className={styles.submitBtn}>Create Term</button>
        </div>
      </form>

      <div className={styles.grid}>
        {terms.map((term) => (
          <div key={term.id} className={`${styles.card} ${term.isCurrent ? styles.activeCard : ''}`}>
            <div className={styles.cardHeader}>
              <div>
                <span className={styles.yearTag}>{term.year}</span>
                <h4>{term.termName}</h4>
              </div>
              <div className={styles.cardHeaderActions}>
                {term.isCurrent && (
                  <span className={styles.activeBadge}>
                    <CheckCircle2 size={12} /> Active
                  </span>
                )}
                <button
                  className={styles.deleteBtn}
                  title="Delete Term"
                  onClick={() => onDeleteTerm(term.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <div className={styles.dates}>
              <p><Calendar size={13} /> {term.startDate} — {term.endDate}</p>
            </div>

            <div className={styles.scheduleSection}>
              <div className={styles.scheduleTitle}>
                <ClipboardList size={13} /> Exam Schedule
              </div>

              {term.exams && term.exams.length > 0 ? (
                <div className={styles.examList}>
                  {term.exams.map((exam) => (
                    <div key={exam.id} className={styles.examRow}>
                      <div>
                        <span className={styles.examName}>{exam.examName}</span>
                        <span className={styles.examDates}>
                          {exam.startDate} — {exam.endDate}
                        </span>
                      </div>
                      <button
                        className={styles.deleteBtn}
                        title="Remove Exam"
                        onClick={() => onDeleteExam(term.id, exam.id)}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.noExams}>No exams scheduled for this term yet.</p>
              )}

              {renderExamForm(term)}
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
