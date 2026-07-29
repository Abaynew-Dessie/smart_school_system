import React from 'react';
import styles from './IconButton.module.css';

export const IconButton = ({
  icon: Icon,
  ariaLabel,
  variant = 'default',
  disabled = false,
  onClick,
  className = '',
  ...props
}) => {
  const classes = [styles.iconButton, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-label={ariaLabel}
      title={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      <Icon size={18} aria-hidden="true" />
    </button>
  );
};