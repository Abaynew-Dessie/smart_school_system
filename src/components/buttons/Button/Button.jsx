import React from 'react';
import { Loader2 } from 'lucide-react';
import styles from './Button.module.css';

export const Button = ({
  children,
  variant = 'primary',
  type = 'button',
  isLoading = false,
  disabled = false,
  fullWidth = false,
  icon: Icon,
  onClick,
  className = '',
  ...props
}) => {
  const buttonClasses = [
    styles.button,
    styles[variant] || styles.primary,
    fullWidth ? styles.fullWidth : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled || isLoading}
      onClick={onClick}
      {...props}
    >
      {isLoading ? (
        <Loader2 className={styles.spinner} size={20} aria-hidden="true" />
      ) : (
        <>
          {Icon && <Icon size={20} aria-hidden="true" />}
          {children && <span>{children}</span>}
        </>
      )}
    </button>
  );
};