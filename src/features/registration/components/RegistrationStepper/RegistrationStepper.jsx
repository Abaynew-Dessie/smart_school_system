import React from 'react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './RegistrationStepper.module.css';

export const RegistrationStepper = ({ steps, currentStep }) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.progressHeader}>
        <h3 className={styles.progressTitle}>Registration Progress</h3>
      </div>

      <nav aria-label="Registration Steps" className={styles.stepperNav}>
        <ul className={styles.stepList}>
          {steps.map((step, index) => {
            const stepNumber = index + 1;
            const isCompleted = currentStep > stepNumber;
            const isActive = currentStep === stepNumber;

            return (
              <li key={step.id} className={styles.stepItem}>
                <div
                  className={`${styles.indicator} ${
                    isCompleted ? styles.completed : isActive ? styles.active : ''
                  }`}
                >
                  {isCompleted ? <Check size={16} /> : <span>{stepNumber}</span>}
                </div>
                <div className={styles.stepContent}>
                  <span className={`${styles.stepTitle} ${isActive ? styles.activeTitle : ''}`}>
                    {step.title}
                  </span>
                  <span className={styles.stepSubtitle}>{step.subtitle}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className={styles.helpBox}>
        <p className={styles.helpText}>Already have an account?</p>
        <Link to="/login" className={styles.signinLink}>
          Sign in here &rarr;
        </Link>
      </div>
    </aside>
  );
};

export default RegistrationStepper;