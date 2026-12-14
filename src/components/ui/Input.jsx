import { useState } from "react";

export default function Input({ label, error, hint, type = "text", id, className = "", ...props }) {
  const [show, setShow] = useState(false);
  const inputId = id || `f-${label?.toLowerCase().replace(/\s+/g, "-")}`;
  const isPassword = type === "password";
  return (
    <div className={`field ${className}`}>
      {label && <label htmlFor={inputId}>{label}</label>}
      <div className="input-wrap">
        <input id={inputId} type={isPassword && show ? "text" : type} className={error ? "has-error" : ""} {...props} />
        {isPassword && (
          <button type="button" className="input-toggle" onClick={() => setShow((s) => !s)}>
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error ? <p className="field-error">{error}</p> : hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}
