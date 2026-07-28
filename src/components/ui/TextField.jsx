import { useId } from "react";
import "./ui.css";

function TextField({
  label,
  error,
  id,
  as = "input",
  className = "",
  ...props
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const Field = as;

  return (
    <div className={`field ${className}`}>
      <label htmlFor={inputId} className="field-label">
        {label}
      </label>
      <Field
        id={inputId}
        className={[
          "field-input",
          as === "textarea" ? "field-textarea" : "",
          error ? "field-input-error" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default TextField;
