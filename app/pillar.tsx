"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import FoldText from "./components/react-bits/Foldtext";

/**
 * Colour system (2 + 1 odd), light theme:
 *   Ink Navy       #141B2D  -> text, image overlays, hover fills
 *   Pearl White    #F4F1EA  -> cards, secondary surfaces (section sits on white)
 *   Electric Coral #FF5A4E  -> the odd colour: numbers, taglines, CTA, glow
 */

type Pillar = {
  readonly title: string;
  readonly tagline: string;
  readonly image: string;
  readonly count: number;
  readonly biomarkers: readonly string[];
};

type DragState = {
  active: boolean;
  startX: number;
  scrollLeft: number;
  moved: boolean;
};

const PILLARS: readonly Pillar[] = [
  {
    title: "Smart Health Screening",
    tagline: "Real-time Health Insights.",
    image: "/try.jpeg",
    count: 8,
    biomarkers: ["Blood Pressure", "Sp0₂", "Glucose", "Cholesterol", "Uric Acid", "Temperature", "BMI & Body Composition"],
  },
  {
    title: "MyHealth",
    tagline: "Health Records.",
    image: "/try.jpeg",
    count: 3,
    biomarkers: ["Complete Health Records", "Personalized Insights", "Access Anytime & Anywhere"],
  },
  {
    title: "AI Face Scan",
    tagline: "60-Second Contactless Health Scan.",
    image: "/try.jpeg",
    count: 3,
    biomarkers: ["20+ Facial Biomarkers", "Accessible Anywhere", "Instant Insights"],
  },
  {
    title: "AI Sihat Chat",
    tagline: "The Conversational Layer, Your AI Health Companion.",
    image: "/try.jpeg",
    count: 3,
    biomarkers: ["Multi-Language Support", "24/7 Support", "Instant Health Advice"],
  },
  {
    title: "Mental Wellness and VR",
    tagline: "Immersive Support for Mental Wellness.",
    image: "/try.jpeg",
    count: 3,
    biomarkers: ["Stress Assessment", "Mood & Wellbeing", "Personalized Guidance"],
  },
  {
    title: "Telehealth & Medical Advice",
    tagline: "Replenish your essentials.",
    image: "/try.jpeg",
    count: 3,
    biomarkers: ["Healthcare Professionals Consultation", "Convenient & Accessible", "Follow-up Care & Referrals"],
  },
];

const COLLAPSED_COUNT = 3;

function PillarCard({ pillar, index }: { pillar: Pillar; index: number }) {
  const [expanded, setExpanded] = useState<boolean>(false);
  const hasOverflow: boolean = pillar.biomarkers.length > COLLAPSED_COUNT;
  const visible: readonly string[] =
    expanded || !hasOverflow
      ? pillar.biomarkers
      : pillar.biomarkers.slice(0, COLLAPSED_COUNT);

  return (
    <article className="group relative flex min-h-[580px] w-[82vw] max-w-[420px] shrink-0 snap-center flex-col overflow-hidden rounded-[32px] border border-[#141B2D]/10 bg-[#F4F1EA] shadow-[0_18px_40px_-24px_rgba(20,27,45,0.35)] transition-all duration-500 hover:-translate-y-2 hover:border-[#FF5A4E] hover:shadow-[0_30px_70px_-20px_rgba(255,90,78,0.5)] sm:w-[360px]">
      {/* Image header */}
      <div className="relative h-[220px] overflow-hidden">
        <img
          src={pillar.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-[#141B2D]/55 transition-colors duration-500 group-hover:bg-[#141B2D]/30" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F4F1EA] to-transparent" />

        {/* Index number */}
        <span className="absolute left-6 top-5 text-5xl font-semibold leading-none tracking-[-0.05em] text-[#FF5A4E] sm:left-7 sm:text-6xl">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Arrow badge */}
        <span
          aria-hidden="true"
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/20 text-lg text-white backdrop-blur transition-all duration-300 group-hover:rotate-45 group-hover:border-[#FF5A4E] group-hover:bg-[#FF5A4E] group-hover:text-white"
        >
          →
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 pt-4 sm:p-8 sm:pt-4">
        <header>
          <h3 className="text-2xl font-medium leading-tight tracking-[-0.03em] text-[#141B2D] sm:text-[28px]">
            {pillar.title}
          </h3>
          <p className="mt-2 text-base font-medium text-[#FF5A4E] sm:text-lg">
            {pillar.tagline}
          </p>
        </header>

        <div className="mt-6">
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {visible.map((marker) => (
              <span
                key={marker}
                className="rounded-full border border-[#141B2D]/20 bg-white px-4 py-2 text-sm font-medium text-[#141B2D] transition-colors duration-200 hover:border-[#141B2D] hover:bg-[#141B2D] hover:text-white"
              >
                {marker}
              </span>
            ))}
            {hasOverflow && (
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="px-2 text-sm text-[#141B2D] underline underline-offset-4 transition-colors hover:text-[#FF5A4E]"
              >
                {expanded ? "Show less" : "View all"}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SihatAIEcosystem() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragState>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const [dragging, setDragging] = useState<boolean>(false);

  // Click-and-drag scrolling for mouse users (touch/trackpad scroll natively)
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>): void => {
    if (e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>): void => {
    const d = dragRef.current;
    const el = scrollerRef.current;
    if (!d.active || !el) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      setDragging(true);
    }
    if (d.moved) el.scrollLeft = d.scrollLeft - dx;
  };

  const endDrag = (): void => {
    dragRef.current.active = false;
    setDragging(false);
  };

  return (
    <section
      id="ecosystem"
      className="relative z-10 scroll-mt-24 overflow-hidden bg-white px-5 sm:px-8 lg:px-[60px]"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(20,27,45,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(20,27,45,0.06) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            WebkitMaskImage:
              "radial-gradient(ellipse at top, black 30%, transparent 75%)",
            maskImage:
              "radial-gradient(ellipse at top, black 30%, transparent 75%)",
          }}
        />
        <div className="absolute -right-32 top-20 h-[420px] w-[420px] rounded-full bg-[#FF5A4E]/20 blur-[120px]" />
        <div className="absolute -left-40 bottom-10 h-[380px] w-[380px] rounded-full bg-[#141B2D]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1810px] py-16 sm:py-20 md:py-24 lg:py-28 xl:py-32">
        {/* Heading */}
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 className="mt-6 text-[clamp(3rem,9vw,6.5rem)] leading-[1.08] tracking-[-0.04em] text-[#141B2D]">
            <FoldText
              text="Sihat AI Ecosystem"
              trigger="scroll"
              fontSize="inherit"
              fontWeight={500}
              style={{ lineHeight: 1.08 }}
            />
          </h2>
          <p className="mx-auto mt-6 max-w-[720px] text-center text-base leading-relaxed text-[#141B2D]/75 sm:mt-8 sm:text-lg lg:text-[19px] lg:leading-[1.55]">
            Six pillars of preventive wellness, each tracked through key
            biomarkers and translated into insights you can act on.
          </p>
        </div>

        {/* Cards: interactive horizontal scroller on all screen sizes */}
        <div
          ref={scrollerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onPointerCancel={endDrag}
          className={`-mx-5 mt-12 flex gap-5 overflow-x-auto px-5 pb-8 pt-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-16 lg:gap-6 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            dragging
              ? "cursor-grabbing select-none snap-none"
              : "cursor-grab snap-x snap-mandatory scroll-smooth"
          }`}
        >
          {PILLARS.map((pillar, i) => (
            <PillarCard key={pillar.title} pillar={pillar} index={i} />
          ))}
        </div>

        {/* Drag hint */}
        <p className="mt-2 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#141B2D]/55">
          Drag or swipe to explore
        </p>

        {/* CTA */}
        <div className="mt-10 flex flex-wrap justify-center gap-4 sm:mt-12">
          <a
            href="/sihat-ecosystem"
            className="group inline-flex min-h-[56px] items-center justify-center gap-2 rounded-full border border-[#FF5A4E] bg-[#FF5A4E] px-8 py-3 text-base font-medium uppercase tracking-wider text-white shadow-[0_10px_30px_-10px_rgba(255,90,78,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#141B2D] hover:bg-[#141B2D] hover:text-white sm:min-h-[60px] sm:px-10 sm:text-lg"
          >
            Explore Ecosystem
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}