import React, { useEffect, useRef } from "react";
import type { TestState, WordStatus } from "../typingConfig";

interface WordStreamProps {
  words: string[];
  currentIndex: number;
  currentInput: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  state: TestState;
  wordStatuses: WordStatus[];
  typedHistory: string[];
}

export const WordStream: React.FC<WordStreamProps> = ({
  words,
  currentIndex,
  currentInput,
  onInputChange,
  state,
  wordStatuses,
  typedHistory,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Keep hidden input focused so typing always works
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const currentWord = words[currentIndex] || "";
  const currentChars = currentWord.split("");
  const typedChars = currentInput.split("");
  const caretIndex = typedChars.length;

  return (
    <section>
      {/* Hidden input for capturing keystrokes */}
      <input
        ref={inputRef}
        value={currentInput}
        onChange={onInputChange}
        className="absolute opacity-0 pointer-events-none -z-10"
        autoFocus
        onBlur={() => inputRef.current?.focus()}
      />

      <div
        className="
          min-h-[6rem]
          rounded-xl bg-slate-950 border border-slate-800
          px-4 py-4
          text-2xl md:text-3xl leading-relaxed
          shadow-inner
        "
        onClick={() => inputRef.current?.focus()}
      >
        {/* flex-wrap so words wrap nicely and the page scrolls, not the box */}
        <div className="select-none flex flex-wrap gap-x-4 gap-y-3">
          {words.map((word, index) => {
            const isCurrent = index === currentIndex;

            // ---------- PAST & FUTURE WORDS ----------
            if (!isCurrent) {
              // future word: simple grey word
              if (index > currentIndex) {
                return (
                  <span key={index} className="text-slate-300">
                    {word}
                  </span>
                );
              }

              // past word: compare with what user typed
              const typed = typedHistory[index] ?? "";
              const wordChars = word.split("");
              const typedPrevChars = typed.split("");
              const baseColor = "text-slate-600"; // dim for past word

              return (
                <span key={index} className="relative">
                  {wordChars.map((ch, i) => {
                    const typedCh = typedPrevChars[i];
                    const isWrong =
                      typedCh !== undefined && typedCh !== ch;
                    const cls = isWrong ? "text-rose-500" : baseColor;

                    return (
                      <span key={i} className={cls}>
                        {ch}
                      </span>
                    );
                  })}

                  {/* extra typed chars beyond word length → show as red */}
                  {typedPrevChars.length > wordChars.length &&
                    typedPrevChars
                      .slice(wordChars.length)
                      .map((extra, idx) => (
                        <span
                          key={`extra-${idx}`}
                          className="text-rose-500"
                        >
                          {extra}
                        </span>
                      ))}
                </span>
              );
            }

            // ---------- CURRENT WORD ----------
            return (
              <span key={index} className="relative">
                {/* caret before first char */}
                {caretIndex === 0 && state !== "finished" && (
                  <span className="inline-block align-baseline border-l-2 border-emerald-400 h-[1.1em] mr-[2px] animate-pulse" />
                )}

                {currentChars.map((ch, i) => {
                  const typed = typedChars[i];

                  // default: normal color
                  let colorClass = "text-slate-200";

                  // only wrong characters become red
                  if (typed !== undefined && typed !== ch) {
                    colorClass = "text-rose-500";
                  }

                  const showCaretHere =
                    caretIndex === i + 1 && state !== "finished";

                  return (
                    <span key={i} className={colorClass}>
                      {ch}
                      {showCaretHere && (
                        <span className="inline-block align-baseline border-l-2 border-emerald-400 h-[1.1em] -ml-[1px] animate-pulse" />
                      )}
                    </span>
                  );
                })}

                {/* Extra typed characters after word length -> red */}
                {typedChars.length > currentChars.length &&
                  typedChars
                    .slice(currentChars.length)
                    .map((extra, idx) => (
                      <span key={`extra-${idx}`} className="text-rose-500">
                        {extra}
                      </span>
                    ))}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};
