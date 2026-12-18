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
            className={`flex min-h-11 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A4E] ${
              isLast ? "col-span-2 lg:col-span-1" : ""
            } ${
              selected
                ? "border-2 border-[#FF5A4E] bg-[#FF5A4E] text-[#141B2D]"
                : "border border-[#F4F1EA]/10 bg-[#F4F1EA]/[0.025] text-[#F4F1EA]/65 hover:border-[#FF5A4E]/40 hover:text-[#F4F1EA]"
            }`}
          >
            <programme.icon
              className={`h-4 w-4 shrink-0 ${selected ? "text-[#141B2D]" : "text-[#F4F1EA]/50"}`}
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
