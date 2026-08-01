import React, { useState, useMemo, useEffect } from "react";
import {
  AlertCircle,
  ArrowLeft,
  BellRing,
  BookOpen,
  CheckCircle2,
  Clock,
  Edit3,
  FileText,
  FolderCheck,
  GraduationCap,
  Mail,
  Send,
  User,
  Users,
} from "lucide-react";
import styles from "./ReviewConfirmForm.module.css";

const isFile = (doc) => typeof File !== "undefined" && doc instanceof File;

const getDocName = (doc) => {
  if (typeof doc === "string") {
    return doc.split("/").pop() || doc.split("\\").pop() || "Uploaded File";
  }
  return doc?.name || "Uploaded File";
};

const getDocExt = (doc) => {
  const parts = getDocName(doc).split(".");
  return parts.length > 1 ? parts.pop().toUpperCase() : "FILE";
};

const getDocSize = (doc) => {
  if (!isFile(doc) || typeof doc.size !== "number") return null;
  if (doc.size < 1024 * 1024) return `${(doc.size / 1024).toFixed(1)} KB`;
  return `${(doc.size / (1024 * 1024)).toFixed(2)} MB`;
};

const DOC_ENTRIES = [
  { key: "photo", label: "Passport Size Photo", accepts: "JPG / PNG" },
  { key: "birthCertificate", label: "Birth Certificate / ID", accepts: "PDF / JPG / PNG" },
  { key: "transcript", label: "Academic Transcript / Report Card", accepts: "PDF / JPG / PNG" },
];

export const ReviewConfirmForm = ({
  formData = {},
  onSubmit,
  onBack,
  onGoToStep,
}) => {
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  // Single source of truth lives in the parent (Registration page).
  // Support both current keys and legacy section keys for robustness.
  const personal = formData.personal || formData.personalInfo || {};
  const parent = formData.parent || formData.parentInfo || {};
  const academic = formData.academic || formData.academicInfo || {};
  const documents = formData.documents || {};

  // Real-time completeness validation check across sections
  const missingSections = useMemo(() => {
    const missing = [];

    // Check Personal Info required fields
    if (
      !personal.fullName ||
      !personal.dateOfBirth ||
      !personal.gender ||
      !personal.email ||
      !personal.phone
    ) {
      missing.push({ name: "Student Information", step: 1 });
    }
    // Check Parent Info required fields
    if (
      !parent.guardianType ||
      !parent.fullName ||
      !parent.relationship ||
      !parent.phone ||
      !parent.email ||
      !parent.emergencyPhone
    ) {
      missing.push({ name: "Parent / Guardian Information", step: 2 });
    }
    // Check Academic Info required fields
    if (
      !academic.applyingGrade ||
      !academic.academicYear ||
      !academic.previousSchool ||
      !academic.lastGradeCompleted ||
      !academic.gpa ||
      !academic.programTrack
    ) {
      missing.push({ name: "Academic Information", step: 3 });
    }
    // Check Document required fields
    if (!documents.photo || !documents.birthCertificate || !documents.transcript) {
      missing.push({ name: "Uploaded Documents", step: 4 });
    }

    return missing;
  }, [personal, parent, academic, documents]);

  // Build object URLs for image previews once per set of documents, and
  // revoke them when the documents change to avoid memory leaks.
  const previewUrls = useMemo(() => {
    const urls = {};
    DOC_ENTRIES.forEach(({ key }) => {
      const doc = documents[key];
      if (doc && isFile(doc) && doc.type?.startsWith("image/")) {
        urls[key] = URL.createObjectURL(doc);
      }
    });
    return urls;
  }, [documents]);

  useEffect(() => {
    const urls = Object.values(previewUrls);
    return () => urls.forEach((url) => URL.revokeObjectURL(url));
  }, [previewUrls]);

  const isSectionComplete = (step) => !missingSections.some((m) => m.step === step);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (missingSections.length > 0) {
      setError(
        `Please complete all required fields in: ${missingSections.map((m) => m.name).join(", ")}.`,
      );
      return;
    }

    if (!agreed) {
      setError(
        "You must confirm that all the information provided is accurate and complete.",
      );
      return;
    }

    setError("");
    onSubmit();
  };

  // Helper to safely render value or muted N/A state
  const renderValue = (val) => {
    if (val !== undefined && val !== null && String(val).trim() !== "") {
      return <span className={styles.value}>{val}</span>;
    }
    return <span className={styles.valueMuted}>N/A</span>;
  };

  const renderDocItem = (key, label) => {
    const doc = documents[key];

    if (!doc) {
      return (
        <div className={styles.docRowMissing}>
          <AlertCircle size={15} className={styles.missingIcon} />
          <span className={styles.docLabel}>{label}</span>
          <span className={styles.docBadgeMissing}>Missing</span>
        </div>
      );
    }

    const isImage = isFile(doc) && doc.type?.startsWith("image/");
    const preview = isImage ? previewUrls[key] : null;
    const size = getDocSize(doc);
    const ext = getDocExt(doc);

    return (
      <div className={styles.docRow}>
        {preview ? (
          <img src={preview} alt={label} className={styles.docPreviewThumb} />
        ) : isFile(doc) && doc.type === "application/pdf" ? (
          <span className={styles.docKindChip}>PDF</span>
        ) : (
          <FileText size={18} className={styles.fileIcon} />
        )}
        <div className={styles.docMeta}>
          <span className={styles.docLabel}>{label}</span>
          <span className={styles.docFileName}>{getDocName(doc)}</span>
        </div>
        <div className={styles.docRight}>
          {size && <span className={styles.docFileSize}>{size}</span>}
          <span className={styles.docBadgeUploaded}>
            <CheckCircle2 size={11} />
            Uploaded
          </span>
        </div>
      </div>
    );
  };

  const studentAddress = [
    personal.streetAddress,
    personal.city,
    personal.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  const gradeCompleted = academic.lastGradeCompleted
    ? `${academic.lastGradeCompleted}${academic.yearCompleted ? ` (${academic.yearCompleted})` : ""}`
    : null;

  return (
    <form onSubmit={handleSubmit} className={styles.container}>
      {/* Main Review Section (Left Side) */}
      <div className={styles.leftSection}>
        {/* Page Title Header */}
        <div className={styles.formHeader}>
          <h2 className={styles.title}>Review Your Information</h2>
          <p className={styles.subtitle}>
            Please review all details before submitting. Click "Edit" on any
            section to modify its values.
          </p>
        </div>

        {/* Global Missing Fields Notice */}
        {missingSections.length > 0 && (
          <div className={styles.warningBanner} role="alert">
            <AlertCircle size={18} className={styles.warningIcon} />
            <div>
              <strong>Incomplete Sections Detected:</strong>
              <ul className={styles.warningList}>
                {missingSections.map((sec) => (
                  <li key={sec.step}>
                    {sec.name} —{" "}
                    <button
                      type="button"
                      className={styles.inlineEditBtn}
                      onClick={() => onGoToStep?.(sec.step)}
                    >
                      Complete Step {sec.step}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* 2x2 Details Grid */}
        <div className={styles.detailsGrid}>
          {/* Section 1: Student Information */}
          <section
            className={`${styles.infoBlock} ${!isSectionComplete(1) ? styles.blockIncomplete : ""}`}
          >
            <div className={styles.blockHeader}>
              <div className={styles.blockTitleGroup}>
                <User size={16} className={styles.sectionIcon} />
                <h3 className={styles.blockTitle}>Student Information</h3>
              </div>
              <div className={styles.blockActions}>
                {isSectionComplete(1) ? (
                  <span className={styles.statusBadgeComplete}>
                    <CheckCircle2 size={12} />
                    Complete
                  </span>
                ) : (
                  <span className={styles.statusBadgeIncomplete}>
                    <AlertCircle size={12} />
                    Incomplete
                  </span>
                )}
                <button
                  type="button"
                  className={styles.editBtn}
                  onClick={() => onGoToStep?.(1)}
                >
                  <Edit3 size={13} />
                  <span>Edit</span>
                </button>
              </div>
            </div>
            <div className={styles.dataRows}>
              <div className={styles.dataRow}>
                <span className={styles.label}>Full Name *</span>
                {renderValue(personal.fullName)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Date of Birth *</span>
                {renderValue(personal.dateOfBirth)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Gender *</span>
                {renderValue(personal.gender)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Nationality *</span>
                {renderValue(personal.nationality)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Religion</span>
                {renderValue(personal.religion)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Email *</span>
                {renderValue(personal.email)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Phone *</span>
                {renderValue(personal.phone)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Address</span>
                {renderValue(studentAddress)}
              </div>
            </div>
          </section>

          {/* Section 2: Parent / Guardian Information */}
          <section
            className={`${styles.infoBlock} ${!isSectionComplete(2) ? styles.blockIncomplete : ""}`}
          >
            <div className={styles.blockHeader}>
              <div className={styles.blockTitleGroup}>
                <Users size={16} className={styles.sectionIcon} />
                <h3 className={styles.blockTitle}>
                  Parent / Guardian Information
                </h3>
              </div>
              <div className={styles.blockActions}>
                {isSectionComplete(2) ? (
                  <span className={styles.statusBadgeComplete}>
                    <CheckCircle2 size={12} />
                    Complete
                  </span>
                ) : (
                  <span className={styles.statusBadgeIncomplete}>
                    <AlertCircle size={12} />
                    Incomplete
                  </span>
                )}
                <button
                  type="button"
                  className={styles.editBtn}
                  onClick={() => onGoToStep?.(2)}
                >
                  <Edit3 size={13} />
                  <span>Edit</span>
                </button>
              </div>
            </div>
            <div className={styles.dataRows}>
              <div className={styles.dataRow}>
                <span className={styles.label}>Guardian Type *</span>
                {renderValue(parent.guardianType)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Full Name *</span>
                {renderValue(parent.fullName)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Relationship *</span>
                {renderValue(parent.relationship)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Phone *</span>
                {renderValue(parent.phone)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Email *</span>
                {renderValue(parent.email)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Emergency Phone *</span>
                {renderValue(parent.emergencyPhone)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Occupation</span>
                {renderValue(parent.occupation)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Workplace</span>
                {renderValue(parent.workplace)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Address</span>
                {renderValue(parent.address)}
              </div>
            </div>
          </section>

          {/* Section 3: Academic Information */}
          <section
            className={`${styles.infoBlock} ${!isSectionComplete(3) ? styles.blockIncomplete : ""}`}
          >
            <div className={styles.blockHeader}>
              <div className={styles.blockTitleGroup}>
                <BookOpen size={16} className={styles.sectionIcon} />
                <h3 className={styles.blockTitle}>Academic Information</h3>
              </div>
              <div className={styles.blockActions}>
                {isSectionComplete(3) ? (
                  <span className={styles.statusBadgeComplete}>
                    <CheckCircle2 size={12} />
                    Complete
                  </span>
                ) : (
                  <span className={styles.statusBadgeIncomplete}>
                    <AlertCircle size={12} />
                    Incomplete
                  </span>
                )}
                <button
                  type="button"
                  className={styles.editBtn}
                  onClick={() => onGoToStep?.(3)}
                >
                  <Edit3 size={13} />
                  <span>Edit</span>
                </button>
              </div>
            </div>
            <div className={styles.dataRows}>
              <div className={styles.dataRow}>
                <span className={styles.label}>Applying For *</span>
                {renderValue(academic.applyingGrade)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Academic Year *</span>
                {renderValue(academic.academicYear)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Previous School *</span>
                {renderValue(academic.previousSchool)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>School Address</span>
                {renderValue(academic.schoolAddress)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Last Grade Completed *</span>
                {renderValue(gradeCompleted)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>GPA / Average *</span>
                {renderValue(academic.gpa)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Program / Track *</span>
                {renderValue(academic.programTrack)}
              </div>
              <div className={styles.dataRow}>
                <span className={styles.label}>Additional Info</span>
                {renderValue(academic.additionalInfo)}
              </div>
            </div>
          </section>

          {/* Section 4: Uploaded Documents */}
          <section
            className={`${styles.infoBlock} ${!isSectionComplete(4) ? styles.blockIncomplete : ""}`}
          >
            <div className={styles.blockHeader}>
              <div className={styles.blockTitleGroup}>
                <FolderCheck size={16} className={styles.sectionIcon} />
                <h3 className={styles.blockTitle}>Uploaded Documents</h3>
              </div>
              <div className={styles.blockActions}>
                {isSectionComplete(4) ? (
                  <span className={styles.statusBadgeComplete}>
                    <CheckCircle2 size={12} />
                    Complete
                  </span>
                ) : (
                  <span className={styles.statusBadgeIncomplete}>
                    <AlertCircle size={12} />
                    Incomplete
                  </span>
                )}
                <button
                  type="button"
                  className={styles.editBtn}
                  onClick={() => onGoToStep?.(4)}
                >
                  <Edit3 size={13} />
                  <span>Edit</span>
                </button>
              </div>
            </div>
            <div className={styles.docRows}>
              {DOC_ENTRIES.map(({ key, label }) => renderDocItem(key, label))}
            </div>
          </section>
        </div>

        {/* Confirmation Banner */}
        <div className={styles.confirmBox}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (e.target.checked) setError("");
              }}
            />
            <span className={styles.checkboxText}>
              I confirm that all the information provided is accurate and
              complete. I understand that any false information may result in
              rejection of the application.
            </span>
          </label>
          {error && <p className={styles.errorText}>{error}</p>}
        </div>

        {/* Navigation Action Buttons */}
        <div className={styles.actions}>
          <button type="button" className={styles.backBtn} onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>
          <button type="submit" className={styles.submitBtn}>
            <span>Submit Registration</span>
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* "Almost Done!" Side Panel (Right Side) */}
      <div className={styles.rightSidePanel}>
        <div className={styles.panelContent}>
          <div className={styles.graphicWrapper}>
            <div className={styles.capBg}>
              <GraduationCap size={44} className={styles.capIcon} />
              <div className={styles.checkBadge}>
                <CheckCircle2 size={18} />
              </div>
            </div>
          </div>

          <h3 className={styles.panelTitle}>Almost Done!</h3>
          <p className={styles.panelSubtitle}>
            After submission, our admission team will review your application
            and contact you shortly.
          </p>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <Clock size={16} className={styles.infoIcon} />
              <span>
                <strong>Review period:</strong> 3–5 working days
              </span>
            </div>
            <div className={styles.infoItem}>
              <Mail size={16} className={styles.infoIcon} />
              <span>You will receive an email confirmation</span>
            </div>
            <div className={styles.infoItem}>
              <BellRing size={16} className={styles.infoIcon} />
              <span>Check your email and phone for updates</span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default ReviewConfirmForm;
