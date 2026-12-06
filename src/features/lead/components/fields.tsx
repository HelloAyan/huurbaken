import { clsx } from "clsx";
import { ChevronDown } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

/**
 * Accessible form primitives for the lead form. Each field wires its
 * label, hint and error to the control with `aria-describedby`, and
 * accepts React Hook Form's `register()` output (including `ref`).
 */

const controlBase =
  "block w-full rounded-control border bg-white px-3.5 text-[1rem] text-ink placeholder:text-slate/70 " +
  "transition-colors focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-1 focus-visible:outline-canal";

const controlState = (invalid: boolean) => (invalid ? "border-danger" : "border-line hover:border-slate/60");

function describedBy(...ids: (string | false | undefined)[]) {
  const value = ids.filter(Boolean).join(" ");
  return value || undefined;
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-sm font-medium text-danger">
      {children}
    </p>
  );
}

type FieldShellProps = {
  id: string;
  label: ReactNode;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function FieldShell({ id, label, hint, error, className, children }: FieldShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-[0.9375rem] font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate">
          {hint}
        </p>
      ) : null}
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}

type TextFieldProps = Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};

export function TextField({ id, label, hint, error, className, ...props }: TextFieldProps) {
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} className={className}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(hint && !error && `${id}-hint`, error && `${id}-error`)}
        className={clsx(controlBase, controlState(Boolean(error)), "h-12")}
        {...props}
      />
    </FieldShell>
  );
}

type TextAreaFieldProps = Omit<ComponentProps<"textarea">, "id"> & {
  id: string;
  label: string;
  error?: string;
};

export function TextAreaField({ id, label, error, className, ...props }: TextAreaFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error} className={className}>
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(error && `${id}-error`)}
        className={clsx(controlBase, controlState(Boolean(error)), "min-h-24 py-3 leading-normal")}
        {...props}
      />
    </FieldShell>
  );
}

type SelectFieldProps = Omit<ComponentProps<"select">, "id"> & {
  id: string;
  label: string;
  error?: string;
  placeholder?: string;
  options: { value: string; label: string }[];
};

export function SelectField({
  id,
  label,
  error,
  placeholder,
  options,
  className,
  ...props
}: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error} className={className}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(error && `${id}-error`)}
          className={clsx(controlBase, controlState(Boolean(error)), "h-12 appearance-none pr-10")}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-slate"
        />
      </div>
    </FieldShell>
  );
}

type SegmentedFieldProps = {
  id: string;
  legend: string;
  error?: string;
  options: { value: string; label: string }[];
  /** Props from `register(name)`; applied to every radio. */
  inputProps: Omit<ComponentProps<"input">, "type" | "value" | "id">;
  className?: string;
};

/** Radio group styled as a segmented control. Arrow keys work natively. */
export function SegmentedField({ id, legend, error, options, inputProps, className }: SegmentedFieldProps) {
  return (
    <fieldset className={className} aria-describedby={describedBy(error && `${id}-error`)}>
      <legend className="mb-1.5 block text-[0.9375rem] font-semibold text-ink">{legend}</legend>
      <div
        className={clsx(
          "grid auto-cols-fr grid-flow-col gap-1 rounded-control border bg-stone/60 p-1",
          error ? "border-danger" : "border-line",
        )}
      >
        {options.map((option) => (
          <label key={option.value} className="relative block cursor-pointer">
            <input
              type="radio"
              value={option.value}
              id={`${id}-${option.value}`}
              className="peer absolute inset-0 cursor-pointer opacity-0"
              {...inputProps}
            />
            <span
              className={clsx(
                "flex h-10 items-center justify-center rounded-[4px] px-3 text-[0.9375rem] font-semibold text-slate transition-colors",
                "peer-checked:bg-white peer-checked:text-ink peer-checked:shadow-[0_1px_2px_rgb(20_35_43/0.12)]",
                "peer-focus-visible:outline-3 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-canal",
              )}
            >
              {option.label}
            </span>
          </label>
        ))}
      </div>
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </fieldset>
  );
}

type CheckboxFieldProps = Omit<ComponentProps<"input">, "id" | "type"> & {
  id: string;
  label: ReactNode;
  error?: string;
};

export function CheckboxField({ id, label, error, className, ...props }: CheckboxFieldProps) {
  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(error && `${id}-error`)}
          className={clsx(
            "mt-0.5 size-5 shrink-0 cursor-pointer rounded-[4px] accent-dusk",
            error && "outline-2 outline-danger",
          )}
          {...props}
        />
        <label htmlFor={id} className="cursor-pointer text-[0.9375rem] leading-snug text-slate">
          {label}
        </label>
      </div>
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}
