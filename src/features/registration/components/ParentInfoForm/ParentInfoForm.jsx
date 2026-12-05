import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Users, ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./ParentInfoForm.module.css";

const parentInfoSchema = z.object({
  guardianType: z.enum(["Father", "Mother", "Other Guardian"], {
    errorMap: () => ({ message: "Please select guardian type" }),
  }),
  fullName: z.string().min(2, "Full name is required"),
  relationship: z.string().min(1, "Please select relationship to student"),
  phone: z.string().min(8, "Phone number is required"),
  email: z.string().email("Please enter a valid email address"),
  occupation: z.string().optional(),
  workplace: z.string().optional(),
  address: z.string().optional(),
  emergencyPhone: z.string().min(8, "Emergency contact number is required"),
});

export const ParentInfoForm = ({ initialValues = {}, onNext, onBack }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(parentInfoSchema),
    defaultValues: {
      guardianType: initialValues.guardianType || "", // Set to empty so no radio is selected by default
      fullName: initialValues.fullName || "",
      relationship: initialValues.relationship || "",
      phone: initialValues.phone || "",
      email: initialValues.email || "",
      occupation: initialValues.occupation || "",
      workplace: initialValues.workplace || "",
      address: initialValues.address || "",
      emergencyPhone: initialValues.emergencyPhone || "",
    },
  });

  const selectedGuardianType = watch("guardianType");

  return (
    <form onSubmit={handleSubmit(onNext)} className={styles.formContainer}>
      {/* Header section */}
      <div className={styles.formHeader}>
        <div>
          <h2 className={styles.title}>Parent or Guardian Information</h2>
          <p className={styles.subtitle}>
            Please provide parent or guardian details for official school
            communication.
          </p>
        </div>
        <div className={styles.headerIconWrapper}>
          <Users size={24} className={styles.headerIcon} />
        </div>
      </div>

      <div className={styles.formGrid}>
        {/* Guardian Type Radio Selection */}
        <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
          <label className={styles.label}>Guardian Type *</label>
          <div className={styles.radioGroup}>
            {["Father", "Mother", "Other Guardian"].map((type) => (
              <label key={type} className={styles.radioOption}>
                <input
                  type="radio"
                  name="guardianType"
                  value={type}
                  checked={selectedGuardianType === type}
                  onChange={() =>
                    setValue("guardianType", type, { shouldValidate: true })
                  }
                />
                <span className={styles.radioLabelText}>{type}</span>
              </label>
            ))}
          </div>
          {errors.guardianType && (
            <span className={styles.errorMsg}>
              {errors.guardianType.message}
            </span>
          )}
        </div>

        {/* Full Name */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Full Name *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.fullName ? styles.inputError : ""}`}
            placeholder="e.g. First Name Middle Name Last Name"
            {...register("fullName")}
          />
          {errors.fullName && (
            <span className={styles.errorMsg}>{errors.fullName.message}</span>
          )}
        </div>

        {/* Relationship to Student */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Relationship to Student *</label>
          <select
            className={`${styles.select} ${errors.relationship ? styles.inputError : ""}`}
            {...register("relationship")}
          >
            <option value="" disabled>
              Select relationship
            </option>
            <option value="Father">Father</option>
            <option value="Mother">Mother</option>
            <option value="Guardian">Legal Guardian</option>
            <option value="Uncle">Uncle</option>
            <option value="Aunt">Aunt</option>
            <option value="Grandparent">Grandparent</option>
            <option value="Other">Other</option>
          </select>
          {errors.relationship && (
            <span className={styles.errorMsg}>
              {errors.relationship.message}
            </span>
          )}
        </div>

        {/* Phone Number */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Phone Number *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
            placeholder="e.g. +251 911 234 567"
            {...register("phone")}
          />
          {errors.phone && (
            <span className={styles.errorMsg}>{errors.phone.message}</span>
          )}
        </div>

        {/* Email Address */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Email Address *</label>
          <input
            type="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
            placeholder="e.g. parent@example.com"
            {...register("email")}
          />
          {errors.email && (
            <span className={styles.errorMsg}>{errors.email.message}</span>
          )}
        </div>

        {/* Occupation */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Occupation</label>
          <input
            type="text"
            className={styles.input}
            placeholder="e.g. Civil Engineer, Accountant, Teacher"
            {...register("occupation")}
          />
        </div>

        {/* Workplace */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Workplace</label>
          <input
            type="text"
            className={styles.input}
            placeholder="e.g. Commercial Bank of Ethiopia, Ministry of Health"
            {...register("workplace")}
          />
        </div>

        {/* Address */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Address</label>
          <input
            type="text"
            className={styles.input}
            placeholder="e.g. Bole Sub-City, Woreda 03, House No. 456"
            {...register("address")}
          />
        </div>

        {/* Emergency Contact Number */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Emergency Contact Number *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.emergencyPhone ? styles.inputError : ""}`}
            placeholder="e.g. +251 911 987 654"
            {...register("emergencyPhone")}
          />
          {errors.emergencyPhone && (
            <span className={styles.errorMsg}>
              {errors.emergencyPhone.message}
            </span>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className={styles.actions}>
        <button type="button" className={styles.backBtn} onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Back</span>
        </button>
        <button type="submit" className={styles.nextBtn}>
          <span>Next: Academic Information</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
};

export default ParentInfoForm;
