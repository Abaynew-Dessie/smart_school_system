import React, { useState } from 'react';
import { Plus, Trash2, Pencil, Check, X } from 'lucide-react';
import styles from './ClassesTab.module.css';

const DEFAULT_GRADES = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

const toSectionList = (sections) =>
  (sections || []).map((s) =>
    typeof s === 'string'
      ? { name: s, headTeacher: '', totalStudents: 0 }
      : {
          name: s.name,
          headTeacher: s.headTeacher || '',
          totalStudents: s.totalStudents ?? 0
        }
  );

export const ClassesTab = ({
  classes,
  onAddClass,
  onUpdateSectionHeadTeacher,
  onUpdateSection,
  onDeleteSection
}) => {
  const [gradeName, setGradeName] = useState('');
  const [sectionsInput, setSectionsInput] = useState('');
  const [headTeacher, setHeadTeacher] = useState('');
  const [editingKey, setEditingKey] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', headTeacher: '', totalStudents: 0 });

  const gradeOptions = [
    ...new Set([
      ...DEFAULT_GRADES,
      ...classes.map((c) => c.gradeName).filter(Boolean)
    ])
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!gradeName.trim()) return;

    const parsedSections = sectionsInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0)
      .map((name) => ({ name, headTeacher: headTeacher.trim() || 'Unassigned', totalStudents: 0 }));

    onAddClass({
      id: `cls-${Date.now()}`,
      gradeName,
      sections:
        parsedSections.length > 0
          ? parsedSections
          : [{ name: 'Section A', headTeacher: headTeacher.trim() || 'Unassigned', totalStudents: 0 }],
      classTeacher: headTeacher.trim() || 'Unassigned',
      totalStudents: 0
    });

    setGradeName('');
    setSectionsInput('');
    setHeadTeacher('');
  };

  const startEdit = (clsId, idx, section) => {
    setEditingKey(`${clsId}-${idx}`);
    setEditForm({
      name: section.name,
      headTeacher: section.headTeacher || '',
      totalStudents: section.totalStudents ?? 0
    });
  };

  const saveEdit = (clsId, idx) => {
    if (!editForm.name.trim()) return;
    onUpdateSection(clsId, idx, {
      name: editForm.name.trim(),
      headTeacher: editForm.headTeacher,
      totalStudents: Number(editForm.totalStudents) || 0
    });
    setEditingKey(null);
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.addCard}>
        <h3><Plus size={16} /> Create Class / Grade Level</h3>
        <div className={styles.formRow}>
          <input
            type="text"
            list="grade-options"
            placeholder="Grade Name (e.g. Grade 12)"
            value={gradeName}
            onChange={(e) => setGradeName(e.target.value)}
            required
          />
          <datalist id="grade-options">
            {gradeOptions.map((g) => (
              <option key={g} value={g} />
            ))}
          </datalist>
          <input
            type="text"
            placeholder="Comma separated sections (e.g. Section A, Section B)"
            value={sectionsInput}
            onChange={(e) => setSectionsInput(e.target.value)}
          />
          <input
            type="text"
            placeholder="Head Teacher (applies to all sections)"
            value={headTeacher}
            onChange={(e) => setHeadTeacher(e.target.value)}
          />
          <button type="submit" className={styles.submitBtn}>Add Class</button>
        </div>
      </form>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Grade</th>
              <th>Section</th>
              <th>Head Teacher</th>
              <th>Enrolled Students</th>
              <th className={styles.actionHeader}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) =>
              toSectionList(cls.sections).map((section, idx) => {
                const key = `${cls.id}-${idx}`;
                const isEditing = editingKey === key;

                return (
                  <tr key={key}>
                    <td>{idx === 0 ? <strong>{cls.gradeName}</strong> : ''}</td>

                    {isEditing ? (
                      <>
                        <td>
                          <input
                            type="text"
                            className={styles.editInput}
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm({ ...editForm, name: e.target.value })
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className={styles.editInput}
                            value={editForm.headTeacher}
                            placeholder="Unassigned"
                            onChange={(e) =>
                              setEditForm({ ...editForm, headTeacher: e.target.value })
                            }
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            className={styles.editInput}
                            value={editForm.totalStudents}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                totalStudents: e.target.value
                              })
                            }
                          />
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{section.name}</td>
                        <td>
                          {section.headTeacher ? (
                            <span className={styles.assignedTeacher}>{section.headTeacher}</span>
                          ) : (
                            <span className={styles.unassignedTeacher}>Unassigned</span>
                          )}
                        </td>
                        <td>
                          <input
                            type="number"
                            min="0"
                            className={styles.studentsInput}
                            value={section.totalStudents ?? 0}
                            onChange={(e) =>
                              onUpdateSection(cls.id, idx, {
                                totalStudents: Number(e.target.value) || 0
                              })
                            }
                          />
                        </td>
                      </>
                    )}

                    <td className={styles.actionHeader}>
                      {isEditing ? (
                        <span className={styles.editActions}>
                          <button
                            className={styles.saveBtn}
                            title="Save Section"
                            onClick={() => saveEdit(cls.id, idx)}
                          >
                            <Check size={14} />
                          </button>
                          <button
                            className={styles.cancelBtn}
                            title="Cancel"
                            onClick={() => setEditingKey(null)}
                          >
                            <X size={14} />
                          </button>
                        </span>
                      ) : (
                        <span className={styles.rowActions}>
                          <button
                            className={styles.editBtn}
                            title="Edit Section"
                            onClick={() => startEdit(cls.id, idx, section)}
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            className={styles.deleteBtn}
                            title="Delete Section"
                            onClick={() => onDeleteSection(cls.id, idx)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
            {classes.length === 0 && (
              <tr>
                <td colSpan="5" className={styles.emptyCell}>No classes created yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
