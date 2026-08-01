import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { GraduationCap, ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./AcademicInfoForm.module.css";

const academicInfoSchema = z.object({
  applyingGrade: z
    .string()
    .min(1, "Please select the grade you are applying for"),
  academicYear: z.string().min(1, "Please select academic year"),
  previousSchool: z.string().min(2, "Previous school name is required"),
  schoolAddress: z.string().min(2, "School address is required"),
  lastGradeCompleted: z.string().min(1, "Please select last grade completed"),
  yearCompleted: z.string().min(1, "Year completed is required"),
  gpa: z.string().min(1, "GPA or average score is required"),
  programTrack: z.string().min(1, "Please select program track"),
  additionalInfo: z.string().optional(),
});

export const AcademicInfoForm = ({ initialValues = {}, onNext, onBack }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(academicInfoSchema),
    defaultValues: {
      applyingGrade: initialValues.applyingGrade || "",
      academicYear: initialValues.academicYear || "",
      previousSchool: initialValues.previousSchool || "",
      schoolAddress: initialValues.schoolAddress || "",
      lastGradeCompleted: initialValues.lastGradeCompleted || "",
      yearCompleted: initialValues.yearCompleted || "",
      gpa: initialValues.gpa || "",
      programTrack: initialValues.programTrack || "",
      additionalInfo: initialValues.additionalInfo || "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className={styles.formContainer}>
      {/* Header section */}
      <div className={styles.formHeader}>
        <div>
          <h2 className={styles.title}>Academic Information</h2>
          <p className={styles.subtitle}>
            Tell us about the student's previous education and desired entry
            level.
          </p>
        </div>
        <div className={styles.headerIconWrapper}>
          <GraduationCap size={24} className={styles.headerIcon} />
        </div>
      </div>

      <div className={styles.formGrid}>
        {/* Grade Applying For */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Grade Applying For *</label>
          <select
            className={`${styles.select} ${errors.applyingGrade ? styles.inputError : ""}`}
            {...register("applyingGrade")}
          >
            <option value="" disabled>
              Select applying grade
            </option>
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 11">Grade 11</option>
            <option value="Grade 12">Grade 12</option>
          </select>
          {errors.applyingGrade && (
            <span className={styles.errorMsg}>
              {errors.applyingGrade.message}
            </span>
          )}
        </div>

        {/* Academic Year */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Academic Year *</label>
          <select
            className={`${styles.select} ${errors.academicYear ? styles.inputError : ""}`}
            {...register("academicYear")}
          >
            <option value="" disabled>
              Select academic year
            </option>
            <option value="2025/2026">2025/2026</option>
            <option value="2026/2027">2026/2027</option>
          </select>
          {errors.academicYear && (
            <span className={styles.errorMsg}>
              {errors.academicYear.message}
            </span>
          )}
        </div>

        {/* Previous School Name */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Previous School Name *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.previousSchool ? styles.inputError : ""}`}
            placeholder="e.g. Addis Ababa Secondary School"
            {...register("previousSchool")}
          />
          {errors.previousSchool && (
            <span className={styles.errorMsg}>
              {errors.previousSchool.message}
            </span>
          )}
        </div>

        {/* School Address */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>School Address *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.schoolAddress ? styles.inputError : ""}`}
            placeholder="e.g. Addis Ababa, Ethiopia"
            {...register("schoolAddress")}
          />
          {errors.schoolAddress && (
            <span className={styles.errorMsg}>
              {errors.schoolAddress.message}
            </span>
          )}
        </div>

        {/* Last Grade Completed */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Last Grade Completed *</label>
          <select
            className={`${styles.select} ${errors.lastGradeCompleted ? styles.inputError : ""}`}
            {...register("lastGradeCompleted")}
          >
            <option value="" disabled>
              Select last completed grade
            </option>
            <option value="Grade 8">Grade 8</option>
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 11">Grade 11</option>
          </select>
          {errors.lastGradeCompleted && (
            <span className={styles.errorMsg}>
              {errors.lastGradeCompleted.message}
            </span>
          )}
        </div>

        {/* Year Completed */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Year Completed *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.yearCompleted ? styles.inputError : ""}`}
            placeholder="e.g. 2024/2025"
            {...register("yearCompleted")}
          />
          {errors.yearCompleted && (
            <span className={styles.errorMsg}>
              {errors.yearCompleted.message}
            </span>
          )}
        </div>

        {/* GPA / Average Score */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>GPA / Average Score *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.gpa ? styles.inputError : ""}`}
            placeholder="e.g. 3.85 or 88.5%"
            {...register("gpa")}
          />
          {errors.gpa && (
            <span className={styles.errorMsg}>{errors.gpa.message}</span>
          )}
        </div>

        {/* Program / Track */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Program Track *</label>
          <select
            className={`${styles.select} ${errors.programTrack ? styles.inputError : ""}`}
            {...register("programTrack")}
          >
            <option value="" disabled>
              Select program track
            </option>
            <option value="Natural Science">Natural Science</option>
            <option value="Social Science">Social Science</option>
            <option value="General Stream">General Stream</option>
          </select>
          {errors.programTrack && (
            <span className={styles.errorMsg}>
              {errors.programTrack.message}
            </span>
          )}
        </div>

        {/* Additional Information */}
        <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
          <label className={styles.label}>
            Additional Information (Optional)
          </label>
          <textarea
            className={styles.textarea}
            placeholder="e.g. Mention academic achievements, extracurricular activities, or special learning requirements..."
            rows={4}
            {...register("additionalInfo")}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className={styles.actions}>
        <button type="button" className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <button type="submit" className={styles.nextBtn}>
          <span>Next: Document Upload</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
};

export default AcademicInfoForm;
