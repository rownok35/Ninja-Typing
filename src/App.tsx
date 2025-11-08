// src/App.tsx
import React, { useEffect, useState } from "react";
import { TEST_DURATION_SECONDS, getRandomWords } from "./typingConfig";
import type { TestState, WordStatus } from "./typingConfig";
import { Header } from "./components/Header";
import { StatsBar } from "./components/StatsBar";
import { WordStream } from "./components/WordStream";
import { SessionFooter } from "./components/SessionFooter";

const INITIAL_WORD_COUNT = 60;

const App: React.FC = () => {
  const [state, setState] = useState<TestState>("idle");
  const [timeLeft, setTimeLeft] = useState<number>(TEST_DURATION_SECONDS);
  const [inputValue, setInputValue] = useState<string>("");
  const [words, setWords] = useState<string[]>(() =>
    getRandomWords(INITIAL_WORD_COUNT)
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [typedHistory, setTypedHistory] = useState<string[]>(() =>
  Array(INITIAL_WORD_COUNT).fill("")
);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalChars, setTotalChars] = useState(0);
  const [correctWords, setCorrectWords] = useState(0);
  const [incorrectWords, setIncorrectWords] = useState(0);
  const [wordStatuses, setWordStatuses] = useState<WordStatus[]>(() =>
  Array(INITIAL_WORD_COUNT).fill("pending")
);


 const startTest = () => {
  setState("running");
  setTimeLeft(TEST_DURATION_SECONDS);
  setInputValue("");
  setWords(getRandomWords(INITIAL_WORD_COUNT));
  setCurrentIndex(0);

  setCorrectChars(0);
  setTotalChars(0);
  setCorrectWords(0);
  setIncorrectWords(0);
  setWordStatuses(Array(INITIAL_WORD_COUNT).fill("pending"));
  setTypedHistory(Array(INITIAL_WORD_COUNT).fill(""));
};



  const finishTest = () => {
    setState("finished");
  };

  // Timer
  useEffect(() => {
    if (state !== "running") return;
    if (timeLeft <= 0) {
      finishTest();
      return;
    }

    const interval = setInterval(
      () => setTimeLeft((prev) => prev - 1),
      1000
    );
    return () => clearInterval(interval);
  }, [state, timeLeft]);

  // Input handler (used by hidden input inside WordStream)
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (state === "finished") return;

    if (state === "idle") {
      setState("running");
      setTimeLeft(TEST_DURATION_SECONDS);
      setInputValue(value);
      return;
    }

    if (value.endsWith(" ")) {
  const cleaned = value.trim();
  const currentWord = words[currentIndex] || "";
  const isCorrect = cleaned === currentWord;

  setTypedHistory((prev) => {
  const updated = [...prev];
  if (currentIndex < updated.length) {
    updated[currentIndex] = cleaned;
  }
  return updated;
});


  setWordStatuses((prev) => {
    const updated = [...prev];
    if (currentIndex < updated.length) {
      updated[currentIndex] = isCorrect ? "correct" : "incorrect";
    }
    return updated;
  });

  setTotalChars((prev) => prev + currentWord.length);

  if (isCorrect) {
    setCorrectWords((prev) => prev + 1);
    setCorrectChars((prev) => prev + currentWord.length);
  } else {
    setIncorrectWords((prev) => prev + 1);
    let localCorrect = 0;
    for (
      let i = 0;
      i < Math.min(cleaned.length, currentWord.length);
      i++
    ) {
      if (cleaned[i] === currentWord[i]) localCorrect++;
    }
    setCorrectChars((prev) => prev + localCorrect);
  }

  setCurrentIndex((prev) => prev + 1);
  setInputValue("");
} else {
  setInputValue(value);
}

  };

  // Stats
  const elapsedSeconds = TEST_DURATION_SECONDS - timeLeft;
  const minutes = elapsedSeconds > 0 ? elapsedSeconds / 60 : 1;
  const wpm =
    correctChars > 0 ? (correctChars / 5) / minutes : 0;
  const accuracy =
    totalChars > 0 ? (correctChars / totalChars) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <Header modeLabel="Speed Training · 30s" />

        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 md:p-6 shadow-lg">
          <StatsBar
            timeLeft={timeLeft}
            wpm={wpm}
            accuracy={accuracy}
            state={state}
          />
        </div>

        {/* word area now also handles input + caret */}
        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 md:p-6 shadow-lg">
          <WordStream
  words={words}
  currentIndex={currentIndex}
  currentInput={inputValue}
  onInputChange={handleInputChange}
  state={state}
  wordStatuses={wordStatuses}
  typedHistory={typedHistory}
/>
        </div>

        <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 md:p-5 shadow-lg mb-4">
          <SessionFooter
            correctWords={correctWords}
            incorrectWords={incorrectWords}
            state={state}
            wpm={wpm}
            accuracy={accuracy}
            onRestart={startTest}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
