import React, { useState } from "react";
import { HelpCircle } from "lucide-react";
import { SchoolLogo } from "../../components/common/SchoolLogo/SchoolLogo";
import { RegistrationStepper } from "../../features/registration/components/RegistrationStepper/RegistrationStepper";
import { PersonalInfoForm } from "../../features/registration/components/PersonalInfoForm/PersonalInfoForm";
import { ParentInfoForm } from "../../features/registration/components/ParentInfoForm/ParentInfoForm";
import { AcademicInfoForm } from "../../features/registration/components/AcademicInfoForm/AcademicInfoForm";
import { DocumentUploadForm } from "../../features/registration/components/DocumentUploadForm/DocumentUploadForm";
import { ReviewConfirmForm } from "../../features/registration/components/ReviewConfirmForm/ReviewConfirmForm";
import { RegistrationSuccess } from "../../features/registration/components/RegistrationSuccess/RegistrationSuccess";

import styles from "./Registration.module.css";

const STEPS = [
  { id: 1, title: "Personal Information", subtitle: "Basic student details" },
  { id: 2, title: "Parent / Guardian", subtitle: "Parent or guardian details" },
  {
    id: 3,
    title: "Academic Information",
    subtitle: "Previous school & program",
  },
  { id: 4, title: "Documents Upload", subtitle: "Required documents" },
  { id: 5, title: "Review & Confirm", subtitle: "Review and submit" },
];

export const Registration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [trackingId, setTrackingId] = useState("");

  const [formData, setFormData] = useState({
    personal: {},
    parent: {},
    academic: {},
    documents: {},
  });

  const handleNextStep = (stepKey, stepData) => {
    setFormData((prev) => ({ ...prev, [stepKey]: stepData }));
    setCurrentStep((prev) => Math.min(prev + 1, STEPS.length));
  };

  const handlePrevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleGoToStep = (step) => {
    setCurrentStep(step);
  };

  const handleFinalSubmit = async () => {
    const generatedId = `SHS-${Math.floor(100000 + Math.random() * 900000)}`;
    setTrackingId(generatedId);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className={styles.pageWrapper}>
        <RegistrationSuccess
          trackingId={trackingId}
          studentName={`${formData.personal.fullName || "Student"}`}
        />
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <header className={styles.topHeader}>
        <div className={styles.brandGroup}>
          <div className={styles.brandLogo}>
            <div className={styles.logoIcon}>
              <SchoolLogo size={28} />
            </div>
            <div className={styles.brandText}>
              <h1>Smart High School</h1>
              <span>Excellence in Education</span>
            </div>
          </div>
          <div className={styles.brandDivider} />
          <div className={styles.brandTitle}>
            <span className={styles.badge}>STEP {currentStep} OF 5</span>
            <h2>{STEPS[currentStep - 1].title}</h2>
          </div>
        </div>
        <div className={styles.needHelp}>
          <HelpCircle size={16} />
          <span>Need help?</span>
        </div>
      </header>

      <div className={styles.mainContainer}>
        {/* Left Sidebar Stepper */}
        <RegistrationStepper steps={STEPS} currentStep={currentStep} />

        {/* Dynamic Form Content */}
        <main className={styles.contentArea}>
          {currentStep === 1 && (
            <PersonalInfoForm
              initialValues={formData.personal}
              onNext={(data) => handleNextStep("personal", data)}
            />
          )}

          {currentStep === 2 && (
            <ParentInfoForm
              initialValues={formData.parent}
              onNext={(data) => handleNextStep("parent", data)}
              onBack={handlePrevStep}
            />
          )}

          {currentStep === 3 && (
            <AcademicInfoForm
              initialValues={formData.academic}
              onNext={(data) => handleNextStep("academic", data)}
              onBack={handlePrevStep}
            />
          )}

          {currentStep === 4 && (
            <DocumentUploadForm
              initialValues={formData.documents}
              onNext={(data) => handleNextStep("documents", data)}
              onBack={handlePrevStep}
            />
          )}

          {currentStep === 5 && (
            <ReviewConfirmForm
              formData={formData}
              onSubmit={handleFinalSubmit}
              onBack={handlePrevStep}
              onGoToStep={handleGoToStep}
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default Registration;
