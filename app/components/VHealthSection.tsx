"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";
import AnimatedContent from "@/app/components/react-bits/AnimatedContent";
import Counter from "@/app/components/react-bits/Counter";
import ScrollFloat from "@/app/components/react-bits/ScrollFloat";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { VHealthProgrammeTabs } from "@/app/components/VHealthProgrammeTabs";
import { VHealthEnvironmentGallery } from "@/app/components/VHealthEnvironmentGallery";
import {
  VHEALTH_ENVIRONMENTS,
  VHEALTH_EVIDENCE_METRICS,
  VHEALTH_PROGRAMMES,
  type WellnessMode,
} from "@/app/components/vhealthData";

function EvidenceMetric({
  value,
  suffix,
  places,
  label,
}: (typeof VHEALTH_EVIDENCE_METRICS)[number]) {
  const reducedMotion = usePrefersReducedMotion();
  const metricRef = useRef<HTMLDivElement>(null);
  const [displayValue, setDisplayValue] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) return;

    const metric = metricRef.current;
    if (!metric) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setDisplayValue(value);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(metric);
    return () => observer.disconnect();
  }, [reducedMotion, value]);

  return (
    <div ref={metricRef} className="min-w-0 py-6 lg:py-7">
      <div className="flex items-end text-[#FF5A4E]">
        <Counter
          value={reducedMotion ? value : displayValue}
          places={[...places]}
          fontSize={42}
          gap={0}
          horizontalPadding={0}
          fontWeight={600}
          gradientHeight={8}
          gradientFrom="#141B2D"
          gradientTo="transparent"
        />
        {suffix && <span className="pb-1 text-2xl font-semibold">{suffix}</span>}
      </div>
      <p className="mt-3 text-sm font-medium text-[#F4F1EA]">{label}</p>
    </div>
  );
}

const MAX_SHEEN_RUNS = 2;
const SHEEN_DURATION_MS = 2400;

export function VHealthSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [activeEnvironmentIndex, setActiveEnvironmentIndex] = useState(0);
  const [sheenRunning, setSheenRunning] = useState(false);
  const sheenTargetRef = useRef<HTMLParagraphElement>(null);
  const sheenRunsRef = useRef(0);

  const activeEnvironment = VHEALTH_ENVIRONMENTS[activeEnvironmentIndex];
  const activeMode = activeEnvironment.mode;
  const activeProgramme =
    VHEALTH_PROGRAMMES.find((programme) => programme.id === activeMode) ?? VHEALTH_PROGRAMMES[0];

  useEffect(() => {
    if (reducedMotion) return;

    const target = sheenTargetRef.current;
    if (!target) return;

    let hideTimeout: number | undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (sheenRunsRef.current >= MAX_SHEEN_RUNS) {
          observer.disconnect();
          return;
        }
        sheenRunsRef.current += 1;
        setSheenRunning(true);
        window.clearTimeout(hideTimeout);
        hideTimeout = window.setTimeout(() => setSheenRunning(false), SHEEN_DURATION_MS);
      },
      { threshold: 0.6 }
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
      window.clearTimeout(hideTimeout);
    };
  }, [reducedMotion]);

  const selectEnvironment = useCallback((index: number) => {
    setActiveEnvironmentIndex(index);
  }, []);

  const selectMode = useCallback((mode: WellnessMode) => {
    const matchingIndex = VHEALTH_ENVIRONMENTS.findIndex((environment) => environment.mode === mode);
    if (matchingIndex >= 0) setActiveEnvironmentIndex(matchingIndex);
  }, []);

  return (
    <section
      id="vhealth"
      data-navbar-theme="dark"
      aria-labelledby="vhealth-heading"
      className="relative isolate overflow-x-clip bg-[#141B2D] text-[#F4F1EA]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(255,90,78,0.12),transparent_30%),radial-gradient(circle_at_45%_65%,rgba(244,241,234,0.04),transparent_34%),linear-gradient(180deg,#141B2D_0%,#182238_52%,#141B2D_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(244,241,234,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(244,241,234,.12)_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="relative mx-auto max-w-[1480px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32 xl:px-16">
        <div className="grid min-w-0 items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 xl:gap-14">
          <div className="relative z-10 min-w-0 max-w-xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#FF5A4E]">
              <span className="h-px w-8 bg-[#FF5A4E]/70" />
              VHealth
            </div>

            {reducedMotion ? (
              <h2
                id="vhealth-heading"
                className="mt-7 max-w-full text-[clamp(2.75rem,12vw,3.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] wrap-normal lg:text-[clamp(2.75rem,4.8vw,4.75rem)] lg:leading-[0.98]"
              >
                <span className="block">Immersive support</span>
                <span className="block">for mental wellness.</span>
              </h2>
            ) : (
              <div id="vhealth-heading" className="max-w-full wrap-normal">
                <ScrollFloat
                  allowWrap
                  containerClassName="!my-7"
                  textClassName="!text-[clamp(2.75rem,12vw,3.75rem)] !font-semibold !leading-[0.95] !tracking-[-0.045em] lg:!text-[clamp(2.75rem,4.8vw,4.75rem)] lg:!leading-[0.98]"
                  animationDuration={0.65}
                  ease="power2.out"
                  scrollStart="top bottom-=8%"
                  scrollEnd="center center+=18%"
                  stagger={0.008}
                >
                  {["Immersive support", "for mental wellness."]}
                </ScrollFloat>
              </div>
            )}

            <p
              ref={sheenTargetRef}
              className={`relative inline-block max-w-full wrap-normal text-lg font-medium tracking-[0.2em] text-[#F4F1EA] sm:text-xl ${
                sheenRunning ? "vhealth-sheen-run" : ""
              }`}
            >
              Calm. Reset. Recover.
              <span aria-hidden="true" className="vhealth-sheen-glow">
                Calm. Reset. Recover.
              </span>
            </p>
            <p className="mt-6 w-full max-w-lg break-words text-base leading-8 text-[#F4F1EA]/70 sm:text-lg">
              Guided virtual-reality wellness experiences designed to support relaxation, focused
              attention, stress management and structured immersive practice.
            </p>
            <div className="mt-5 flex min-w-0 items-start gap-3 text-xs text-[#F4F1EA]/70">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A4E]" aria-hidden="true" />
              <p className="min-w-0 break-words">
                Structured support within the wider Sihat AI ecosystem
              </p>
            </div>

            <div className="mt-9">
              <VHealthProgrammeTabs activeMode={activeMode} onSelect={selectMode} />
            </div>

            <div
              className="mt-7 w-full min-w-0 border-l border-[#FF5A4E]/60 pl-5 transition-opacity duration-300"
              aria-live="polite"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A4E]">
                Programme
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F4F1EA]">{activeProgramme.title}</p>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A4E]">
                Environment
              </p>
              <p className="mt-1 text-sm font-semibold text-[#F4F1EA]">{activeEnvironment.title}</p>
              <p className="mt-3 max-w-md text-sm leading-6 text-[#F4F1EA]/70">
                {activeEnvironment.description}
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-24">
            {/* Mobile VR viewport + cutout (below lg) */}
            <div className="relative mb-4 w-full max-w-full lg:hidden">
              <AnimatedContent
                distance={36}
                duration={0.85}
                initialOpacity={0}
                animateOpacity
                blur={false}
                scale={0.985}
                threshold={0.16}
                className="relative w-full"
              >
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl border border-[#F4F1EA]/15 bg-[#141B2D] shadow-[0_34px_100px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(244,241,234,0.06),inset_0_0_40px_rgba(20,27,45,0.35)]">
                  {VHEALTH_ENVIRONMENTS.map((environment, index) => (
                    <Image
                      key={environment.id}
                      src={environment.image}
                      alt=""
                      fill
                      sizes="100vw"
                      priority={index === 0}
                      className={`object-cover transition-opacity duration-[400ms] ${
                        index === activeEnvironmentIndex ? "opacity-60" : "opacity-0"
                      }`}
                    />
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141B2D]/85 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A4E]">
                      Environment
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#F4F1EA]">
                      {activeEnvironment.title}
                    </p>
                  </div>

                  {/* VR person sits INSIDE the clipped frame on mobile, so the frame's
                      overflow-hidden crops the lower body cleanly at its bottom edge. */}
                  <div className="pointer-events-none absolute bottom-[-1%] right-[-1%] z-20 w-[60%] aspect-960/871">
                    <Image
                      src="/vhealth-person-cutout-mobile.webp"
                      alt="A VHealth participant using a virtual-reality headset"
                      fill
                      sizes="60vw"
                      priority={false}
                      className="object-contain object-bottom-right"
                    />
                  </div>
                </div>
              </AnimatedContent>
            </div>

            {/* Desktop VR viewport + cutout (lg and above) — unchanged from approved design */}
            <div className="hidden lg:block">
              <AnimatedContent
                distance={36}
                duration={0.85}
                initialOpacity={0}
                animateOpacity
                blur={false}
                scale={0.985}
                threshold={0.16}
                className="relative"
              >
                <div className="relative isolate h-[380px] overflow-visible sm:h-[440px] lg:h-[480px]">
                  <div className="absolute inset-0 overflow-hidden rounded-[2rem] border border-[#F4F1EA]/15 bg-[#141B2D] shadow-[0_34px_100px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(244,241,234,0.06),inset_0_0_40px_rgba(20,27,45,0.35)]">
                    {VHEALTH_ENVIRONMENTS.map((environment, index) => (
                      <Image
                        key={environment.id}
                        src={environment.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        priority={index === 0}
                        className={`object-cover transition-opacity duration-[400ms] ${
                          index === activeEnvironmentIndex ? "opacity-60" : "opacity-0"
                        }`}
                      />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141B2D]/85 via-transparent to-transparent" />
                    <div className="absolute left-5 top-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A4E]">
                        Environment
                      </p>
                      <p className="mt-1 text-base font-semibold text-[#F4F1EA]">
                        {activeEnvironment.title}
                      </p>
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[6%] right-[6%] h-[45%] w-[45%] rounded-full bg-[#FF5A4E]/10 blur-[70px]"
                  />
                  <Image
                    src="/vhealth-transparent.png"
                    alt="A VHealth participant using a virtual-reality headset"
                    width={1536}
                    height={1024}
                    priority={false}
                    className="absolute bottom-0 right-[-6%] z-10 h-auto w-[62%] max-w-none object-contain object-bottom drop-shadow-[0_28px_40px_rgba(0,0,0,0.55)] sm:right-[-4%] sm:w-[58%] lg:right-[-5%] lg:w-[60%]"
                  />
                </div>
              </AnimatedContent>

              <div className="mt-4">
                <VHealthEnvironmentGallery
                  activeIndex={activeEnvironmentIndex}
                  onSelect={selectEnvironment}
                />
              </div>
            </div>

            {/* Mobile gallery — directly below the mobile viewport, no unrelated content between them.
                Spacing is reserved by the composition stage's mb-[clamp(...)], which accounts for the
                cutout's ~7% overhang below the frame; no extra top margin here. */}
            <div className="lg:hidden">
              <VHealthEnvironmentGallery
                activeIndex={activeEnvironmentIndex}
                onSelect={selectEnvironment}
              />
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-[#F4F1EA]/10 lg:mt-24">
          <div className="pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]/75">
              Statistics
            </p>
          </div>
          <div className="mt-3 grid min-w-0 divide-y divide-[#F4F1EA]/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {VHEALTH_EVIDENCE_METRICS.map((metric, index) => (
              <div key={metric.label} className={`min-w-0 ${index === 0 ? "" : "sm:pl-8 lg:pl-12"}`}>
                <EvidenceMetric {...metric} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex min-w-0 flex-col gap-5 border-t border-[#F4F1EA]/10 pt-9 sm:flex-row sm:items-end sm:justify-between">
          <p className="min-w-0 max-w-3xl break-words text-2xl font-medium tracking-[-0.025em] text-[#F4F1EA] sm:text-3xl">
            Guided experiences. Structured support. Technology-enabled care.
          </p>
          <p className="shrink-0 text-xs uppercase tracking-[0.2em] text-[#FF5A4E]">
            VHealth · Sihat AI ecosystem
          </p>
        </div>
      </div>
    </section>
  );
}
