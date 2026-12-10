"use client";

import React from "react";
import clsx from "clsx";
import styles from "./Textarea.module.scss";

export type TextareaLabelMode = "default" | "floating";
export type TextareaGap = "xs" | "sm" | "md" | "lg";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: React.ReactNode;
  labelMode?: TextareaLabelMode;
  error?: string;
  helperText?: string;
  wrapperClassName?: string;
  gap?: TextareaGap;
}

const Textarea = ({
  label,
  labelMode = "default",
  id,
  error,
  helperText,
  className,
  wrapperClassName,
  required,
  gap = "xs",
  placeholder,
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaProps) => {
  const generatedId = React.useId();
  const textareaId = id ?? `textarea-${generatedId}`;

  const errorId = `${textareaId}-error`;
  const helperId = `${textareaId}-helper`;

  const isFloating = labelMode === "floating" && Boolean(label);
  const ariaDescribedBy = [
    describedBy,
    error && errorId,
    helperText && !error && helperId,
  ]
    .filter(Boolean)
    .join(" ");

  const control = (
    <textarea
      {...props}
      id={textareaId}
      required={required}
      aria-invalid={error ? true : ariaInvalid}
      aria-describedby={ariaDescribedBy || undefined}
      placeholder={isFloating ? (placeholder || " ") : placeholder}
      className={clsx(
        styles.textarea,
        isFloating && styles.floatingTextarea,
        error && styles.invalid,
        className,
      )}
    />
  );
  const labelContent = label && (
    <label
      className={isFloating ? styles.floatingLabel : styles.label}
      htmlFor={textareaId}
    >
      {label}
      {required && <span className={styles.required} aria-hidden="true">*</span>}
    </label>
  );

  return (
    <div className={clsx(styles.wrapper, styles[`gap-${gap}`], wrapperClassName)}>
      {isFloating ? (
        <div className={styles.floatingWrapper}>
          {control}
          {labelContent}
        </div>
      ) : (
        <>
          {labelContent}
          {control}
        </>
      )}

      {error && (
        <div
          className={styles.error}
          id={errorId}
          role="alert"
        >
          {error}
        </div>
      )}

      {helperText && !error && (
        <div
          className={styles.helperText}
          id={helperId}
        >
          {helperText}
        </div>
      )}
    </div>
  );
};

export default Textarea;