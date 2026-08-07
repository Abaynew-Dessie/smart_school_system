import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { SchoolLogo } from "../../../../components/common/SchoolLogo/SchoolLogo";
import styles from "./RegistrationSuccess.module.css";

export const RegistrationSuccess = ({ trackingId, studentName }) => {
  return (
    <div className={styles.successWrapper}>
      <div className={styles.badge}>
        <div className={styles.badgeRings}>
          <span className={styles.ringOne} />
          <span className={styles.ringTwo} />
          <span className={styles.ringThree} />
        </div>
        <div className={styles.capIcon}>
          <SchoolLogo size={46} />
        </div>
        <Sparkles size={18} className={styles.sparkle} />
        <Sparkles size={12} className={styles.sparkleTwo} />
        <Sparkles size={14} className={styles.sparkleThree} />
      </div>

      <div className={styles.schoolBadge}>
        <span className={styles.schoolDot} />
        <span className={styles.schoolName}>Smart High School</span>
        <span className={styles.schoolDot} />
      </div>

      <h1 className={styles.title}>Application Submitted Successfully!</h1>
      <p className={styles.subtitle}>
        Thank you for applying to Smart High School,{" "}
        <strong>{studentName}</strong>.
      </p>

      <div className={styles.trackingCard}>
        <span className={styles.trackingLabel}>
          YOUR APPLICATION TRACKING ID
        </span>
        <span className={styles.trackingId}>{trackingId}</span>
        <p className={styles.trackingDesc}>
          Please keep this ID for your records. You can use it to track your
          admission status.
        </p>
      </div>

      <div className={styles.actions}>
        <Link to="/" className={styles.outlineBtn}>
          <ArrowLeft size={16} />
          <span>Return to Home</span>
        </Link>
        <Link to="/login" className={styles.primaryBtn}>
          <span>Go to Portal Login</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default RegistrationSuccess;
