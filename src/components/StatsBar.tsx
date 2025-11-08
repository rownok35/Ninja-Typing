import React from "react";
import type { TestState } from "../typingConfig";

interface StatsBarProps {
  timeLeft: number;
  wpm: number;
  accuracy: number;
  state: TestState;
}

export const StatsBar: React.FC<StatsBarProps> = ({
  timeLeft,
  wpm,
  accuracy,
  state,
}) => {
  const safeTime = state === "finished" ? 0 : timeLeft;

  const StatCard = ({
    label,
    value,
    color,
  }: {
    label: string;
    value: string;
    color: string;
  }) => (
    <div className="rounded-xl bg-slate-800/70 border border-slate-700 px-3 py-3 shadow-inner">
      <div className="text-slate-400 text-xs">{label}</div>
      <div className={`text-lg md:text-xl font-semibold ${color}`}>
        {value}
      </div>
    </div>
  );

  return (
    <section className="grid grid-cols-3 gap-3 text-center">
      <StatCard label="Time Left" value={`${safeTime}s`} color="text-emerald-400" />
      <StatCard label="WPM" value={wpm.toFixed(1)} color="text-sky-400" />
      <StatCard label="Accuracy" value={`${accuracy.toFixed(1)}%`} color="text-amber-400" />
    </section>
  );
};
