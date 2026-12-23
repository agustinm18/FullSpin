import { useEffect, useRef, useState } from "react";

export default function AnswerForm({ type, label, onSubmit }) {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);

  useEffect(() => inputRef.current.focus(), []);

  const submit = (e) => {
    e.preventDefault();
    onSubmit(value.trim().toLowerCase());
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
          onChange={(e) => setValue(e.target.value)}
          // Holding Enter must not submit the next round's empty box.
          onKeyDown={(e) => e.key === "Enter" && e.repeat && e.preventDefault()}
        />
      </span>
      <button type="submit">Enter</button>
    </form>
  );
}
