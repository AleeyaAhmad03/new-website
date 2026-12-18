"use client";

import { VHEALTH_PROGRAMMES, type WellnessMode } from "@/app/components/vhealthData";

interface VHealthProgrammeTabsProps {
  activeMode: WellnessMode;
  onSelect: (mode: WellnessMode) => void;
}

export function VHealthProgrammeTabs({ activeMode, onSelect }: VHealthProgrammeTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Choose a VHealth programme"
      className="grid w-full min-w-0 grid-cols-2 gap-2 lg:flex lg:w-auto lg:flex-wrap"
    >
      {VHEALTH_PROGRAMMES.map((programme, index) => {
        const selected = programme.id === activeMode;
        const isLast = index === VHEALTH_PROGRAMMES.length - 1;
        return (
          <button
            key={programme.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onSelect(programme.id)}
            className={`flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58a6ff] ${
              isLast ? "col-span-2 lg:col-span-1" : ""
            } ${
              selected
                ? "border-2 border-[#2f81f7]/70 bg-[#0d2038] text-white"
                : "border border-white/10 bg-white/[0.025] text-slate-400 hover:border-white/20 hover:text-white"
            }`}
          >
            <programme.icon
              className={`h-4 w-4 shrink-0 ${selected ? "text-[#58a6ff]" : "text-slate-500"}`}
              aria-hidden="true"
            />
            <span className="truncate lg:hidden">{programme.shortTitle ?? programme.title}</span>
            <span className="hidden lg:inline">{programme.title}</span>
          </button>
        );
      })}
    </div>
  );
}
