import React from "react";
import type { TestState } from "../typingConfig";

interface TypingInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled: boolean;
  state: TestState;
}

export const TypingInput: React.FC<TypingInputProps> = ({
  value,
  onChange,
  disabled,
  state,
}) => {
  const placeholderText =
    state === "idle"
      ? "Press any key to begin your training..."
      : "Type the current word and press space…";

  return (
    <section>
      <input
        type="text"
        className="w-full rounded-xl bg-slate-950 border border-slate-700 px-5 py-4 text-lg md:text-xl text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 placeholder:text-slate-500 shadow-sm"
        placeholder={placeholderText}
        value={value}
        onChange={onChange}
        disabled={disabled}
        autoFocus
      />
    </section>
  );
};
