import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Contact, ArrowRight } from "lucide-react";
import styles from "./PersonalInfoForm.module.css";

const personalInfoSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["Male", "Female"], {
    required_error: "Please select a gender",
  }),
  nationality: z.string().min(1, "Nationality is required"),
  religion: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(8, "Phone number is required"),
  streetAddress: z.string().min(3, "Street address is required"),
  city: z.string().min(2, "City is required"),
  postalCode: z.string().optional(),
});

export const PersonalInfoForm = ({ initialValues = {}, onNext }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: {
      fullName: initialValues.fullName || "",
      dateOfBirth: initialValues.dateOfBirth || "",
      gender: initialValues.gender || "",
      nationality: initialValues.nationality || "Ethiopian",
      religion: initialValues.religion || "",
      email: initialValues.email || "",
      phone: initialValues.phone || "",
      streetAddress: initialValues.streetAddress || "",
      city: initialValues.city || "",
      postalCode: initialValues.postalCode || "",
    },
  });

  const selectedGender = watch("gender");

  return (
    <form onSubmit={handleSubmit(onNext)} className={styles.formContainer}>
      {/* Header section */}
      <div className={styles.formHeader}>
        <div>
          <h2 className={styles.title}>
            Let's start with the student's basic information
          </h2>
          <p className={styles.subtitle}>
            Please provide accurate information as it will be used for official
            school records.
          </p>
        </div>
        <div className={styles.headerIconWrapper}>
          <Contact size={24} className={styles.headerIcon} />
        </div>
      </div>

      <div className={styles.formGrid}>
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

        {/* Date of Birth */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Date of Birth *</label>
          <input
            type="date"
            className={`${styles.input} ${errors.dateOfBirth ? styles.inputError : ""}`}
            {...register("dateOfBirth")}
          />
          {errors.dateOfBirth && (
            <span className={styles.errorMsg}>
              {errors.dateOfBirth.message}
            </span>
          )}
        </div>

        {/* Gender Selection */}
        <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
          <label className={styles.label}>Gender *</label>
          <div className={styles.radioGroup}>
            {["Male", "Female"].map((option) => (
              <label key={option} className={styles.radioOption}>
                <input
                  type="radio"
                  name="gender"
                  value={option}
                  checked={selectedGender === option}
                  onChange={() =>
                    setValue("gender", option, { shouldValidate: true })
                  }
                />
                <span className={styles.radioLabelText}>{option}</span>
              </label>
            ))}
          </div>
          {errors.gender && (
            <span className={styles.errorMsg}>{errors.gender.message}</span>
          )}
        </div>

        {/* Nationality */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Nationality *</label>
          <select
            className={`${styles.select} ${errors.nationality ? styles.inputError : ""}`}
            {...register("nationality")}
          >
            <option value="Ethiopian">Ethiopian</option>
            <option value="Other">Other</option>
          </select>
          {errors.nationality && (
            <span className={styles.errorMsg}>
              {errors.nationality.message}
            </span>
          )}
        </div>

        {/* Religion */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Religion</label>
          <select className={styles.select} {...register("religion")}>
            <option value="" disabled>
              Select religion (optional)
            </option>
            <option value="Orthodox">Orthodox</option>
            <option value="Protestant">Protestant</option>
            <option value="Islam">Islam</option>
            <option value="Catholic">Catholic</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Email Address */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Email Address *</label>
          <input
            type="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
            placeholder="e.g. student@example.com"
            {...register("email")}
          />
          {errors.email && (
            <span className={styles.errorMsg}>{errors.email.message}</span>
          )}
        </div>

        {/* Phone Number */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Phone Number *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
            placeholder="e.g. +251 912 345 678"
            {...register("phone")}
          />
          {errors.phone && (
            <span className={styles.errorMsg}>{errors.phone.message}</span>
          )}
        </div>

        {/* Street Address */}
        <div className={`${styles.fieldGroup} ${styles.fullWidth}`}>
          <label className={styles.label}>Street Address *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.streetAddress ? styles.inputError : ""}`}
            placeholder="e.g. Bole Sub-City, Woreda 03, House No. 123"
            {...register("streetAddress")}
          />
          {errors.streetAddress && (
            <span className={styles.errorMsg}>
              {errors.streetAddress.message}
            </span>
          )}
        </div>

        {/* City */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>City *</label>
          <input
            type="text"
            className={`${styles.input} ${errors.city ? styles.inputError : ""}`}
            placeholder="e.g. Addis Ababa"
            {...register("city")}
          />
          {errors.city && (
            <span className={styles.errorMsg}>{errors.city.message}</span>
          )}
        </div>

        {/* Postal Code */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Postal Code</label>
          <input
            type="text"
            className={styles.input}
            placeholder="e.g. 1000"
            {...register("postalCode")}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className={styles.actions}>
        <button type="button" className={styles.cancelBtn}>
          Cancel
        </button>
        <button type="submit" className={styles.nextBtn}>
          <span>Next: Parent / Guardian</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
};

export default PersonalInfoForm;
