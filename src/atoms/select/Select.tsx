"use client";

import React from "react";
import clsx from "clsx";
import styles from "./Select.module.scss";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type SelectGap = "xs" | "sm" | "md" | "lg";
export type SelectLabelMode = "default" | "floating";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: React.ReactNode;
  labelMode?: SelectLabelMode;
  placeholder?: string;
  error?: string;
  helperText?: string;
  options?: SelectOption[];
  wrapperClassName?: string;
  gap?: SelectGap;
}

const Select = ({
  label,
  labelMode = "default",
  placeholder,
  error,
  helperText,
  options,
  children,
  className,
  wrapperClassName,
  required,
  disabled,
  id,
  gap = "xs",
  value,
  defaultValue,
  multiple,
  size,
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: SelectProps) => {
  const generatedId = React.useId();
  const selectId = id ?? `select-${generatedId}`;

  const errorId = `${selectId}-error`;
  const helperId = `${selectId}-helper`;

  const isFloating = labelMode === "floating" && Boolean(label);

  const isListbox = multiple || (size !== undefined && size > 1);
  const showEmptyOption = isFloating && !isListbox;
  const ariaDescribedBy = [describedBy, error && errorId, helperText && !error && helperId]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={clsx(
        styles.wrapper,
        styles[`gap-${gap}`],
        isFloating && styles.floatingWrapper,
        wrapperClassName,
      )}
    >
      {label && !isFloating && (
        <label className={styles.label} htmlFor={selectId}>
          {label}

          {required && (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <select
        {...props}
        id={selectId}
        required={required}
        disabled={disabled}
        multiple={multiple}
        size={size}
        value={value}
        defaultValue={
          value === undefined
            ? (defaultValue ?? (showEmptyOption ? "" : undefined))
            : undefined
        }
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={ariaDescribedBy || undefined}
        className={clsx(
          styles.select,
          isFloating && styles.floatingSelect,
          isFloating && (isListbox || Boolean(placeholder?.trim())) && styles.raised,
          error && styles.invalid,
          className,
        )}
      >
        {showEmptyOption && (
          <option value="" disabled>
            {placeholder ?? " "}
          </option>
        )}

        {options
          ? options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))
          : children}
      </select>

      {isFloating && (
        <label
          className={clsx(
            styles.floatingLabel,
            required && styles.floatingRequired,
            disabled && styles.disabledLabel,
          )}
          htmlFor={selectId}
        >
          {label}

          {required && <span aria-hidden="true">*</span>}
        </label>
      )}

      {error && (
        <div className={styles.error} id={errorId} role="alert">
          {error}
        </div>
      )}

      {helperText && !error && (
        <div className={styles.helperText} id={helperId}>
          {helperText}
        </div>
      )}
    </div>
  );
};

export default Select;
