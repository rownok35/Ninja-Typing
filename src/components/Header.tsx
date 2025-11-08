import React from "react";

interface HeaderProps {
  modeLabel: string;
}

export const Header: React.FC<HeaderProps> = ({ modeLabel }) => {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 md:mb-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="text-emerald-400">Ninja</span>{" "}
          <span className="text-slate-100">Typing</span>
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Sharpen your fingers. 30-second ninja training session.
        </p>
      </div>

      <div className="flex flex-col items-end gap-1 mt-3 sm:mt-0 text-right">
        <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Mode
        </span>
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/60 px-3 py-1 text-xs font-medium text-emerald-200 bg-emerald-500/10 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {modeLabel}
        </div>
      </div>
    </header>
  );
};
