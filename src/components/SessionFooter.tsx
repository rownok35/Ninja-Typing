import React from "react";
import type { TestState } from "../typingConfig";

interface SessionFooterProps {
  correctWords: number;
  incorrectWords: number;
  state: TestState;
  wpm: number;
  accuracy: number;
  onRestart: () => void;
}

export const SessionFooter: React.FC<SessionFooterProps> = ({
  correctWords,
  incorrectWords,
  state,
  wpm,
  accuracy,
  onRestart,
}) => {
  return (
    <footer className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs md:text-sm">
      <div className="text-slate-400">
        Correct words:{" "}
        <span className="text-emerald-300 font-medium">
          {correctWords}
        </span>{" "}
        · Incorrect:{" "}
        <span className="text-rose-300 font-medium">
          {incorrectWords}
        </span>
      </div>

      <div className="flex flex-col items-end gap-2 md:flex-row md:items-center">
        {state === "finished" && (
          <div className="text-slate-300 text-right">
            Session complete.{" "}
            <span className="text-emerald-300 font-semibold">
              {wpm.toFixed(1)} WPM
            </span>{" "}
            ·{" "}
            <span className="text-amber-300 font-semibold">
              {accuracy.toFixed(1)}% accuracy
            </span>
          </div>
        )}

        <button
          onClick={onRestart}
          className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-2 text-sm md:text-base font-semibold text-slate-900 hover:bg-emerald-400 active:scale-[0.98] transition transform shadow-md"
        >
          {state === "finished" ? "Train Again" : "Restart"}
        </button>
      </div>
    </footer>
  );
};
