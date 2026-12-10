"use client";

import React from "react";
import Input, { type InputProps } from "../input/Input";
import styles from "./AutoSearch.module.scss";

export interface AutoSearchOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface AutoSearchProps extends Omit<
  InputProps,
  "type" | "value" | "defaultValue" | "onChange" | "list" | "role"
> {
  options: readonly AutoSearchOption[];
  value?: string;
  defaultValue?: string;
  minQueryLength?: number;
  emptyMessage?: string;
  onValueChange?: (value: string) => void;
  onOptionSelect?: (option: AutoSearchOption) => void;
}

export default function AutoSearch({
  id,
  options,
  value,
  defaultValue = "",
  minQueryLength = 0,
  emptyMessage = "No matching results.",
  onValueChange,
  onOptionSelect,
  onKeyDown,
  onFocus,
  onClick,
  disabled,
  readOnly,
  autoComplete = "off",
  ...inputProps
}: AutoSearchProps) {
  const generatedId = React.useId();
  const inputId = id ?? `auto-search-${generatedId}`;
  const listId = `${inputId}-options`;
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const [activeValue, setActiveValue] = React.useState<string>();
  const text = value ?? uncontrolledValue;
  const query = text.trim().toLowerCase();
  const canSearch = !disabled && !readOnly && query.length >= minQueryLength;
  const expanded = open && canSearch;
  const matches = canSearch
    ? options.filter((option) => option.label.toLowerCase().includes(query))
    : [];
  const selectable = matches.filter((option) => !option.disabled);
  const activeIndex = selectable.findIndex((option) => option.value === activeValue);
  const activeOption = activeIndex < 0 ? undefined : selectable[activeIndex];
  const activeId = expanded && activeOption
    ? `${listId}-${matches.indexOf(activeOption)}`
    : undefined;

  React.useEffect(() => {
    if (activeId) {
      document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
    }
  }, [activeId]);

  function close() {
    setOpen(false);
    setActiveValue(undefined);
  }

  function changeText(next: string) {
    if (value === undefined) setUncontrolledValue(next);
    onValueChange?.(next);
  }

  function selectOption(option: AutoSearchOption) {
    if (option.disabled) return;
    changeText(option.label);
    onOptionSelect?.(option);
    close();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing || !canSearch) return;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp": {
        if (!selectable.length) return;
        event.preventDefault();
        setOpen(true);
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const index = activeIndex < 0
          ? (direction === 1 ? 0 : selectable.length - 1)
          : (activeIndex + direction + selectable.length) % selectable.length;
        setActiveValue(selectable[index].value);
        break;
      }
      case "Enter":
        if (expanded && activeOption) {
          event.preventDefault();
          selectOption(activeOption);
        }
        break;
      case "Escape":
        if (expanded) {
          event.preventDefault();
          event.stopPropagation();
          close();
        }
        break;
    }
  }

  return (
    <div className={styles.root} onBlur={close}>
      <Input
        {...inputProps}
        id={inputId}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={expanded ? listId : undefined}
        aria-activedescendant={activeId}
        autoComplete={autoComplete}
        disabled={disabled}
        readOnly={readOnly}
        value={text}
        onFocus={(event) => {
          onFocus?.(event);
          setOpen(true);
        }}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) setOpen(true);
        }}
        onChange={(event) => {
          changeText(event.currentTarget.value);
          setActiveValue(undefined);
          setOpen(true);
        }}
        onKeyDown={handleKeyDown}
      />
      {expanded && (
        <div className={styles.popup}>
          <ul
            id={listId}
            role="listbox"
            aria-label={inputProps.label ?? inputProps["aria-label"] ?? "Suggestions"}
            className={styles.options}
          >
            {matches.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={activeOption === option}
                aria-disabled={option.disabled || undefined}
                className={styles.option}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectOption(option)}
              >
                {option.label}
              </li>
            ))}
          </ul>
          {matches.length === 0 && <div className={styles.empty} role="status">{emptyMessage}</div>}
        </div>
      )}
    </div>
  );
}
