import React, { forwardRef } from 'react';
import { Check } from 'lucide-react';
import styles from './Checkbox.module.css';

export const Checkbox = forwardRef(
  ({ label, name, checked, onChange, error, className = '', ...props }, ref) => {
    return (
      <div className={`${styles.container} ${className}`}>
        <label className={styles.wrapper}>
          <input
            ref={ref}
            type="checkbox"
            id={name}
            name={name}
            checked={checked}
            onChange={onChange}
            className={styles.checkbox}
            {...props}
          />
          <span className={styles.customBox}>
            <Check size={14} strokeWidth={3} />
          </span>
          {label && <span className={styles.label}>{label}</span>}
        </label>
        {error && <p className={styles.errorMessage}>{error}</p>}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';