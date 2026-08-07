import React, { useEffect, useRef, useState } from "react";
import { X, Upload, Check, AlertCircle } from "lucide-react";
import styles from "./TeacherProfile.module.css";

const MAX_FILE_SIZE = 2 * 1024 * 1024;

export const ProfilePhotoModal = ({
  isOpen,
  onClose,
  currentAvatar,
  name,
  onSave,
}) => {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid image file (JPG or PNG).");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError("Image must be 2MB or smaller.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e) => {
    handleFile(e.target.files?.[0]);
    e.target.value = "";
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files?.[0]);
  };

  const handleSave = () => {
    if (!preview) return;
    onSave(preview);
    handleClose();
  };

  const handleClose = () => {
    setPreview(null);
    setError("");
    onClose();
  };

  return (
    <div className={styles.photoModalOverlay} onClick={handleClose}>
      <div
        className={styles.photoModal}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Update profile photo"
      >
        <div className={styles.photoModalHeader}>
          <h3>Update Profile Photo</h3>
          <button
            type="button"
            className={styles.photoModalClose}
            onClick={handleClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className={styles.photoModalBody}>
          <div className={styles.photoPreviewWrap}>
            <img
              src={preview || currentAvatar}
              alt={name}
              className={styles.photoPreview}
            />
            <span className={styles.photoPreviewLabel}>
              {preview ? "New photo" : "Current photo"}
            </span>
          </div>

          {error && (
            <div className={styles.photoError}>
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={handleInputChange}
          />

          <div
            className={styles.photoDropZone}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
          >
            <Upload size={22} />
            <p>
              Drag &amp; drop your photo here, or <span>browse files</span>
            </p>
            <small>JPG or PNG, max 2MB</small>
          </div>
        </div>

        <div className={styles.photoModalFooter}>
          <button
            type="button"
            className={styles.photoCancelBtn}
            onClick={handleClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className={styles.photoSaveBtn}
            onClick={handleSave}
            disabled={!preview}
          >
            <Check size={15} /> Save Photo
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePhotoModal;
