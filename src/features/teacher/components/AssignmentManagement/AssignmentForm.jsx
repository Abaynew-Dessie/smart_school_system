import React, { useState } from "react";
import { Upload, X } from "lucide-react";
import styles from "./AssignmentManagement.module.css";

export const AssignmentForm = ({
  editingId,
  initialData,
  onSave,
  onCancel,
}) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [selectedClass, setSelectedClass] = useState(
    initialData?.class || "Grade 10 - Physics",
  );
  const [deadline, setDeadline] = useState(initialData?.deadline || "");
  const [description, setDescription] = useState(
    initialData?.description || "",
  );
  const [assignmentFile, setAssignmentFile] = useState(
    initialData?.assignmentFile || "",
  );
  const [resources, setResources] = useState(initialData?.resources || []);
  const [errors, setErrors] = useState({});

  const handleAssignmentFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAssignmentFile(file.name);
      setErrors((prev) => ({ ...prev, assignmentFile: undefined }));
    }
  };

  const handleResourcesUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length) {
      setResources((prev) => [
        ...prev,
        ...files.map((f) => f.name).filter((n) => !prev.includes(n)),
      ]);
    }
    e.target.value = "";
  };

  const handleRemoveResource = (name) => {
    setResources((prev) => prev.filter((r) => r !== name));
  };

  const validate = () => {
    const next = {};
    if (!title.trim()) next.title = "Please enter an assignment title.";
    if (!deadline) next.deadline = "Please choose a deadline.";
    if (!assignmentFile)
      next.assignmentFile = "Please attach the assignment file.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave({ title, selectedClass, deadline, description, assignmentFile, resources });
  };

  return (
    <div className={styles.formCard}>
      <h3 className={styles.formHeading}>
        {editingId ? "Edit Assignment" : "Create New Assignment"}
      </h3>
      <form onSubmit={handleSubmit} className={styles.formBody}>
        <div className={styles.formGroup}>
          <label className={styles.label}>
            Assignment Title <span className={styles.requiredStar}>*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Quantum Mechanics Practice Set"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (e.target.value.trim()) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            className={`${styles.input} ${errors.title ? styles.inputError : ""}`}
            required
          />
          {errors.title && <span className={styles.errorText}>{errors.title}</span>}
        </div>

        <div className={styles.formRow}>
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Target Class <span className={styles.requiredStar}>*</span>
            </label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className={styles.select}
            >
              <option>Grade 10 - Physics</option>
              <option>Grade 11 - Chemistry</option>
              <option>Grade 12 - Advanced Physics</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>
              Deadline <span className={styles.requiredStar}>*</span>
            </label>
            <input
              type="datetime-local"
              value={deadline}
              onChange={(e) => {
                setDeadline(e.target.value);
                if (e.target.value) setErrors((prev) => ({ ...prev, deadline: undefined }));
              }}
              className={`${styles.input} ${errors.deadline ? styles.inputError : ""}`}
              required
            />
            {errors.deadline && (
              <span className={styles.errorText}>{errors.deadline}</span>
            )}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Instructions / Description{" "}
            <span className={styles.optionalHint}>(optional)</span>
          </label>
          <textarea
            rows={4}
            placeholder="Provide details or instructions for students..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.textarea}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Assignment File <span className={styles.requiredStar}>*</span>
          </label>
          <div
            className={`${styles.uploadArea} ${errors.assignmentFile ? styles.uploadError : ""}`}
          >
            <Upload size={20} className={styles.uploadIcon} />
            <span>
              {assignmentFile ? assignmentFile : "Click to attach assignment file"}
            </span>
            <input
              type="file"
              onChange={handleAssignmentFileUpload}
              className={styles.hiddenFileInput}
            />
          </div>
          {errors.assignmentFile && (
            <span className={styles.errorText}>{errors.assignmentFile}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>
            Supporting Resource Files{" "}
            <span className={styles.optionalHint}>(optional)</span>
          </label>
          <div className={styles.uploadArea}>
            <Upload size={20} className={styles.uploadIcon} />
            <span>Click to attach supporting resources (multiple)</span>
            <input
              type="file"
              multiple
              onChange={handleResourcesUpload}
              className={styles.hiddenFileInput}
            />
          </div>
          {resources.length > 0 && (
            <div className={styles.fileList}>
              {resources.map((name) => (
                <div key={name} className={styles.fileListItem}>
                  <span className={styles.fileListName}>{name}</span>
                  <button
                    type="button"
                    className={styles.fileListRemove}
                    onClick={() => handleRemoveResource(name)}
                    title="Remove"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.formFooter}>
          <button
            type="button"
            className={styles.secondaryBtn}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button type="submit" className={styles.primaryBtn}>
            {editingId ? "Save Changes" : "Publish Assignment"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AssignmentForm;
