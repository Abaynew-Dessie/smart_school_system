import React, { useState } from "react";
import {
  Upload,
  FileText,
  CheckCircle,
  Trash2,
  ArrowLeft,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import styles from "./DocumentUploadForm.module.css";

export const DocumentUploadForm = ({ initialValues = {}, onNext, onBack }) => {
  const [documents, setDocuments] = useState({
    photo: initialValues.photo || null,
    birthCertificate: initialValues.birthCertificate || null,
    transcript: initialValues.transcript || null,
    paymentReceipt: initialValues.paymentReceipt || null,
  });

  const [errors, setErrors] = useState({});

  const handleFileChange = (field, e) => {
    const file = e.target.files[0];
    if (file) {
      setDocuments((prev) => ({ ...prev, [field]: file }));
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleRemove = (field) => {
    setDocuments((prev) => ({ ...prev, [field]: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!documents.photo) newErrors.photo = "Passport photograph is required";
    if (!documents.birthCertificate)
      newErrors.birthCertificate = "Birth certificate is required";
    if (!documents.transcript)
      newErrors.transcript = "Previous academic transcript is required";
    if (!documents.paymentReceipt)
      newErrors.paymentReceipt = "Payment receipt is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onNext(documents);
  };

  const renderUploadCard = (field, label, description, acceptTypes) => {
    const file = documents[field];
    const error = errors[field];

    return (
      <div className={`${styles.uploadCard} ${error ? styles.cardError : ""}`}>
        <div className={styles.cardHeader}>
          <div>
            <h3 className={styles.cardTitle}>{label} *</h3>
            <p className={styles.cardDesc}>{description}</p>
          </div>
          {file && <CheckCircle size={20} className={styles.checkIcon} />}
        </div>

        {!file ? (
          <label className={styles.dropZone}>
            <Upload size={24} className={styles.uploadIcon} />
            <span className={styles.dropText}>
              <strong className={styles.browseText}>Click to upload</strong> or
              drag & drop
            </span>
            <span className={styles.formatText}>{acceptTypes}</span>
            <input
              type="file"
              className={styles.hiddenInput}
              onChange={(e) => handleFileChange(field, e)}
              accept={
                acceptTypes.includes("PDF")
                  ? ".pdf,.jpg,.jpeg,.png"
                  : ".jpg,.jpeg,.png"
              }
            />
          </label>
        ) : (
          <div className={styles.filePreview}>
            <div className={styles.fileDetails}>
              <FileText size={20} className={styles.fileIcon} />
              <div className={styles.fileMeta}>
                <span className={styles.fileName}>{file.name}</span>
                <span className={styles.fileSize}>
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </span>
              </div>
            </div>
            <button
              type="button"
              className={styles.removeBtn}
              onClick={() => handleRemove(field)}
              title="Remove file"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}

        {error && <span className={styles.errorText}>{error}</span>}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className={styles.formContainer}>
      {/* Header section */}
      <div className={styles.formHeader}>
        <div>
          <h2 className={styles.title}>Document Upload</h2>
          <p className={styles.subtitle}>
            Please upload clear copies or official scans of the required
            documents.
          </p>
        </div>
        <div className={styles.headerIconWrapper}>
          <Upload size={24} className={styles.headerIcon} />
        </div>
      </div>

      {/* Info notice */}
      <div className={styles.noticeBox}>
        <ShieldAlert size={18} className={styles.noticeIcon} />
        <p className={styles.noticeText}>
          Accepted formats: PDF, JPG, PNG. Maximum file size per document is
          5MB.
        </p>
      </div>

      <div className={styles.uploadGrid}>
        {renderUploadCard(
          "photo",
          "Student Passport Photo",
          "Recent passport-style photograph with a clear background.",
          "PNG or JPG (Max 2MB)",
        )}

        {renderUploadCard(
          "birthCertificate",
          "Birth Certificate / ID Card",
          "Official government-issued birth certificate or national identity document.",
          "PDF, PNG, or JPG (Max 5MB)",
        )}

        {renderUploadCard(
          "transcript",
          "Academic Transcript / Grade Report",
          "Official report card or transcript from the most recent academic year.",
          "PDF, PNG, or JPG (Max 5MB)",
        )}

        {renderUploadCard(
          "paymentReceipt",
          "Application / Tuition Payment Receipt",
          "Proof of payment for the application fee or tuition. Accepted formats: PDF, PNG, or JPG (Max 5MB).",
          "PDF, PNG, or JPG (Max 5MB)",
        )}
      </div>

      {/* Action Buttons */}
      <div className={styles.actions}>
        <button type="button" className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <button type="submit" className={styles.nextBtn}>
          <span>Next: Review & Submit</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
};

export default DocumentUploadForm;
