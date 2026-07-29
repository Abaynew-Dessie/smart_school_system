import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Select.module.css';

export const Select = forwardRef(
  (
    { label, name, options = [], error, required = false, placeholder, className = '', ...props },
    ref
  ) => {
    return (
      <div className={`${styles.container} ${className}`}>
        {label && (
          <label htmlFor={name} className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}
        <div className={styles.selectWrapper}>
          <select
            ref={ref}
            id={name}
            name={name}
            aria-invalid={!!error}
            className={`${styles.select} ${error ? styles.selectError : ''}`}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className={styles.chevronIcon} size={20} aria-hidden="true" />
        </div>
        {error && <p className={styles.errorMessage}>{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';