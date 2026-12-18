"use client";

import { useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { VHEALTH_ENVIRONMENTS } from "@/app/components/vhealthData";

interface VHealthEnvironmentGalleryProps {
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function VHealthEnvironmentGallery({
  activeIndex,
  onSelect,
}: VHealthEnvironmentGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const scrollToIndex = useCallback((index: number) => {
    const item = itemRefs.current[index];
    item?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, []);

  const selectAndScroll = useCallback(
    (index: number) => {
      onSelect(index);
      scrollToIndex(index);
    },
    [onSelect, scrollToIndex]
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = (activeIndex + 1) % VHEALTH_ENVIRONMENTS.length;
        selectAndScroll(next);
        itemRefs.current[next]?.focus();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev =
          (activeIndex - 1 + VHEALTH_ENVIRONMENTS.length) % VHEALTH_ENVIRONMENTS.length;
        selectAndScroll(prev);
        itemRefs.current[prev]?.focus();
      }
    },
    [activeIndex, selectAndScroll]
  );

  const goPrev = useCallback(() => {
    const prev = (activeIndex - 1 + VHEALTH_ENVIRONMENTS.length) % VHEALTH_ENVIRONMENTS.length;
    selectAndScroll(prev);
  }, [activeIndex, selectAndScroll]);

  const goNext = useCallback(() => {
    const next = (activeIndex + 1) % VHEALTH_ENVIRONMENTS.length;
    selectAndScroll(next);
  }, [activeIndex, selectAndScroll]);

  return (
    <div className="relative w-full max-w-full min-w-0">
      <div className="mb-3 flex items-center justify-between lg:hidden">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F4F1EA]/65">
          Explore environments
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous environment"
            onClick={goPrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EA]/10 bg-[#141B2D]/90 text-[#F4F1EA]/80 transition-colors hover:border-[#FF5A4E]/50 hover:text-[#FF5A4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A4E]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next environment"
            onClick={goNext}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1EA]/10 bg-[#141B2D]/90 text-[#F4F1EA]/80 transition-colors hover:border-[#FF5A4E]/50 hover:text-[#FF5A4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A4E]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        role="listbox"
        aria-label="Explore VHealth environments"
        aria-activedescendant={`vhealth-env-${VHEALTH_ENVIRONMENTS[activeIndex].id}`}
        className="flex w-full max-w-full min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-px-6 px-1 py-2 lg:px-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {VHEALTH_ENVIRONMENTS.map((environment, index) => {
          const selected = index === activeIndex;
          return (
            <button
              key={environment.id}
              id={`vhealth-env-${environment.id}`}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              role="option"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectAndScroll(index)}
              onKeyDown={handleKeyDown}
              className={`relative shrink-0 min-w-0 snap-center overflow-hidden rounded-2xl border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A4E] flex-[0_0_clamp(104px,32vw,132px)] aspect-3/4 lg:flex-none lg:aspect-auto ${
                selected
                  ? "border-[#FF5A4E] opacity-100 scale-[1.02] lg:h-50 lg:w-37.5 sm:lg:h-[220px] sm:lg:w-[165px]"
                  : "border-[#F4F1EA]/15 opacity-50 hover:border-[#FF5A4E]/50 hover:opacity-75 lg:h-40 lg:w-30 sm:lg:h-[176px] sm:lg:w-[132px]"
              }`}
            >
              <Image
                src={environment.image}
                alt=""
                fill
                sizes="200px"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141B2D]/90 to-transparent px-2 pb-2 pt-6 text-left text-xs font-medium text-[#F4F1EA]">
                {environment.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        aria-label="Previous environment"
        onClick={goPrev}
        className="absolute left-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[#F4F1EA]/10 bg-[#141B2D]/90 p-2 text-[#F4F1EA]/80 backdrop-blur-md transition-colors hover:border-[#FF5A4E]/50 hover:text-[#FF5A4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A4E] lg:block"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Next environment"
        onClick={goNext}
        className="absolute right-0 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-[#F4F1EA]/10 bg-[#141B2D]/90 p-2 text-[#F4F1EA]/80 backdrop-blur-md transition-colors hover:border-[#FF5A4E]/50 hover:text-[#FF5A4E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A4E] lg:block"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
