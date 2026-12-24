import { useEffect, useRef, useState } from "react";

// onSubmit gets the typed text. If it returns some text, that replaces what's in the box.
export default function AnswerForm({ type, label, onSubmit, onEdit, button = "Enter" }) {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => inputRef.current.focus(), []);

  const submit = (e) => {
    e.preventDefault();
    const corrected = onSubmit(value.trim().toLowerCase());
    if (corrected) setValue(corrected);
  };

  return (
    <form onSubmit={submit} noValidate>
      {/* The wrapper is the border, so the focus ring follows the stepped corners. */}
      <span className="field">
        <input
          ref={inputRef}
          type={type}
          autoComplete="off"
          aria-label={label}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            onEdit?.();
          }}
          // Holding Enter must not submit the next round's empty box.
          onKeyDown={(e) => e.key === "Enter" && e.repeat && e.preventDefault()}
        />
      </span>
      <button type="submit">{button}</button>
    </form>
  );
}
