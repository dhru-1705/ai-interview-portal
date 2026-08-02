import React, { useState } from 'react';
import clsx from 'clsx';
import styles from './Input.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  fullWidth?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, fullWidth, onFocus, onBlur, onChange, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    
    const isControlled = props.value !== undefined;
    const [localValue, setLocalValue] = useState(props.defaultValue !== undefined && props.defaultValue !== null ? String(props.defaultValue) : '');
    
    const value = isControlled ? props.value : localValue;
    const hasValue = value !== undefined && value !== null && String(value).trim() !== '';

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      if (onFocus) onFocus(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      if (onBlur) onBlur(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setLocalValue(e.target.value);
      }
      if (onChange) onChange(e);
    };

    return (
      <div className={clsx(styles.container, fullWidth && styles.fullWidth, className)}>
        <div className={styles.inputWrapper}>
          <input
            ref={ref}
            className={clsx(
              styles.input,
              (isFocused || hasValue) && styles.active,
              error && styles.errorInput
            )}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
            {...props}
          />
          <label
            className={clsx(
              styles.label,
              (isFocused || hasValue) && styles.activeLabel,
              error && styles.errorLabel
            )}
          >
            {label}
          </label>
        </div>
        {error && <span className={styles.errorText}>{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
