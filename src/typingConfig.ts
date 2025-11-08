// src/typingConfig.ts
// --------------------------------------------------
// Central config and helper utilities for Ninja Typing
// --------------------------------------------------

// Default test duration (in seconds)
export const TEST_DURATION_SECONDS = 30 as const;
export type WordStatus = "pending" | "correct" | "incorrect";
// Typing test state machine
export type TestState = "idle" | "running" | "finished";

// Master word list — we can later replace with different sets
export const WORDS: string[] = [
  "ninja",
  "shadow",
  "silent",
  "focus",
  "blade",
  "swift",
  "strike",
  "ghost",
  "dojo",
  "spirit",
  "speed",
  "calm",
  "honor",
  "practice",
  "combo",
  "perfect",
  "typing",
  "master",
  "sensei",
  "training",
  "hidden",
  "fast",
  "stealth",
  "skill",
  "balance",
  "energy",
  "discipline",
  "motion",
  "precision",
  "reaction",
  "reflex",
  "zen",
  "blade",
  "path",
  "courage",
  "wind",
  "silence",
  "control",
  "light",
  "form",
  "focus",
  "strike",
  "peace",
];

// Utility: returns a random set of words
export function getRandomWords(count: number): string[] {
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    const word = WORDS[Math.floor(Math.random() * WORDS.length)];
    result.push(word);
  }
  return result;
}
