import React, { forwardRef } from 'react';
import styles from './TextInput.module.css';

export const TextInput = forwardRef(
  (
    {
      label,
      name,
      type = 'text',
      placeholder,
      error,
      required = false,
      icon: Icon,
      className = '',
      ...props
    },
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
        <div className={styles.inputWrapper}>
          {Icon && <Icon className={styles.inputIcon} size={20} aria-hidden="true" />}
          <input
            ref={ref}
            id={name}
            name={name}
            type={type}
            placeholder={placeholder}
            aria-invalid={!!error}
            className={`${styles.input} ${Icon ? styles.inputWithIcon : ''} ${
              error ? styles.inputError : ''
            }`}
            {...props}
          />
        </div>
        {error && <p className={styles.errorMessage}>{error}</p>}
      </div>
    );
  }
);

TextInput.displayName = 'TextInput';