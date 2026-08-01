import React, { useState } from "react";
import { X, FileUp, Upload } from "lucide-react";
import styles from "./StudyMaterials.module.css";
import { classOptions } from "./StudyMaterialsData";
import { StudyMaterialsDropZone } from "./StudyMaterialsDropZone";

export const StudyMaterialsModal = ({
  form,
  formError,
  onFormChange,
  onFileSelect,
  onClose,
  onSubmit,
}) => {
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <div className={styles.modalHeaderIcon}>
            <FileUp size={18} />
          </div>
          <div>
            <h3 className={styles.modalTitle}>Upload New Material</h3>
            <p className={styles.modalSubtitle}>
              Share a file with your students
            </p>
          </div>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={onSubmit} className={styles.modalForm}>
          <label className={styles.fieldLabel}>Material Title</label>
          <input
            type="text"
            placeholder="e.g. Chapter 5: Electricity Notes"
            value={form.title}
            onChange={(e) => onFormChange({ ...form, title: e.target.value })}
            className={styles.formInput}
          />

          <label className={styles.fieldLabel}>Class</label>
          <select
            value={form.class}
            onChange={(e) => onFormChange({ ...form, class: e.target.value })}
            className={styles.formInput}
          >
            {classOptions.slice(1).map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>

          <label className={styles.fieldLabel}>File *</label>
          <StudyMaterialsDropZone
            file={form.file}
            dragOver={dragOver}
            onFileSelect={onFileSelect}
            onDrop={handleDrop}
            onDragOver={() => setDragOver(true)}
            onDragLeave={() => setDragOver(false)}
          />

          {formError && <div className={styles.formError}>{formError}</div>}

          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className={styles.submitBtn}>
              <Upload size={16} /> Upload Material
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudyMaterialsModal;
