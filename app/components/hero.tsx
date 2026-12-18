"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/app/lib/utils";
import Link from "next/link";
import { EcosystemBento } from "./react-bits/EcosystemBento";

type Phase =
  | "idle"
  | "headline"
  | "sweep"
  | "text"
  | "kiosk"
  | "vr"
  | "phone"
  | "settled";

// Entrance beats (ms): the message lands first (headline → sweep →
// paragraph), then the ecosystem bento reveals its hierarchy — anchor
// tile, VR tile ~150ms later, mobile tile ~150ms after that — reading as
// core platform → immersive experience → connected mobile extension.
const HEADLINE_AT = 100;
const SWEEP_AT = 800;
const TEXT_AT = 1000;
const KIOSK_AT = 1300;
const VR_AT = 1450;
const PHONE_AT = 1600;
const SETTLED_AT = 2500;

// Phases in sequence order, so "has this phase been reached yet" can be
// expressed as an index comparison instead of an ever-growing enumerated
// list that breaks each time a phase is inserted in the middle.
const PHASE_ORDER: Phase[] = [
  "idle",
  "headline",
  "sweep",
  "text",
  "kiosk",
  "vr",
  "phone",
  "settled",
];

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Hero() {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [phase, setPhase] = useState<Phase>(() => (prefersReducedMotion() ? "settled" : "idle"));
  const sectionRef = useRef<HTMLElement>(null);
  const wasVisibleRef = useRef(false);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (reducedMotion) return;

    const runSequence = () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
      setPhase("idle");

      timeoutsRef.current.push(setTimeout(() => setPhase("headline"), HEADLINE_AT));
      timeoutsRef.current.push(setTimeout(() => setPhase("sweep"), SWEEP_AT));
      timeoutsRef.current.push(setTimeout(() => setPhase("text"), TEXT_AT));
      timeoutsRef.current.push(setTimeout(() => setPhase("kiosk"), KIOSK_AT));
      timeoutsRef.current.push(setTimeout(() => setPhase("vr"), VR_AT));
      timeoutsRef.current.push(setTimeout(() => setPhase("phone"), PHONE_AT));
      timeoutsRef.current.push(setTimeout(() => setPhase("settled"), SETTLED_AT));
    };

    // Initial entrance on mount.
    runSequence();
    wasVisibleRef.current = true;

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // isIntersecting is true as soon as any part of the hero enters the
        // viewport and false once it's fully scrolled out — a coarser but
        // more reliable "left and came back" signal than a specific
        // intersection-ratio threshold, which can be skipped over entirely
        // if the hero (a full viewport tall) is only partially scrolled
        // away from before scrolling back.
        const isVisible = entry.isIntersecting;
        // Only replay on the not-visible -> visible edge, never continuously
        // while the hero remains in view.
        if (isVisible && !wasVisibleRef.current) {
          runSequence();
        }
        wasVisibleRef.current = isVisible;
      },
      { threshold: 0 }
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, [reducedMotion]);

  const phaseIndex = PHASE_ORDER.indexOf(phase);
  const atLeast = (p: Phase) => reducedMotion || phaseIndex >= PHASE_ORDER.indexOf(p);

  const headlineIn = atLeast("headline");
  const sweeping = !reducedMotion && atLeast("sweep");
  const textIn = atLeast("text");
  const kioskIn = atLeast("kiosk");
  const vrIn = atLeast("vr");
  const mobileIn = atLeast("phone");

  return (
    <section
      ref={sectionRef}
      id="hero"
      data-navbar-theme="dark"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F4F1EA]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,27,45,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(20,27,45,0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage:
            "radial-gradient(ellipse at 72% 48%, black 20%, transparent 72%)",
          maskImage:
            "radial-gradient(ellipse at 72% 48%, black 20%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -left-28 bottom-[-8rem] h-[26rem] w-[26rem] rounded-full bg-[#FF5A4E]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-7rem] top-[-8rem] h-[28rem] w-[28rem] rounded-full bg-[#141B2D]/10 blur-[120px]"
      />

      <main className="relative z-10 grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-[60px] lg:py-28">
        {/* Left column: the message. Headline and paragraph animations are
            unchanged from before the bento redesign. */}
        <div className="mx-auto flex max-w-xl flex-col items-center gap-7 text-center lg:col-span-5 lg:mx-0 lg:items-start lg:text-left">
          <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#FF5A4E]">
            <span className="h-px w-8 bg-[#FF5A4E]" aria-hidden="true" />
            Intelligent preventive care
          </div>
          <h1
            className={cn(
              "text-[clamp(2.25rem,5.5vw,4.5rem)] font-semibold uppercase leading-[0.92] tracking-[-0.055em] text-[#141B2D]",
              headlineIn ? "hero-fade-visible" : "hero-fade-hidden",
              sweeping && "hero-headline-sweep"
            )}
          >
            Healthcare.
            <span className="mt-1 block text-[#FF5A4E]">Smarter. Closer.</span>
          </h1>
          <p
            className={cn(
              "max-w-lg text-base leading-relaxed text-[#141B2D]/75 sm:text-md",
              textIn ? "hero-paragraph-visible" : "hero-paragraph-hidden"
            )}
          >
            Sihat AI is an intelligent health kiosk that provides instant health screening, live consultations, and connected care—bringing accessible healthcare closer to the people who need it.
          </p>
        </div>

        {/* Right column: the ecosystem bento — kiosk anchor tile spanning
            both rows, VR and mobile tiles stacked beside it. Tiles enter
            on the phase sequence's kiosk/vr/phone beats; after entrance
            the containers stay static while the bento's spotlight provides
            user-driven interaction. */}
        <div className="lg:col-span-7">
          <EcosystemBento
            kioskImage="/kiosk-transparent.png"
            vrImage="/vhealth-transparent.png"
            mobileImage="/sihatai-phone.png"
            revealed={{ kiosk: kioskIn, vr: vrIn, mobile: mobileIn }}
          />
        </div>
      </main>
    </section>
  );
}