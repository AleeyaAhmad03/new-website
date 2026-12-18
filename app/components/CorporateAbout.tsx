"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  BrainCircuit,
  Building2,
  Cpu,
  Database,
  Factory,
  Hand,
  HeartPulse,
  Landmark,
  Network,
  RadioTower,
  ScanEye,
  Signal,
  UsersRound,
} from "lucide-react";
import {
  CapabilityNetwork,
  type ActiveCapability,
  type CapabilityDefinition,
} from "@/app/components/about/CapabilityNetwork";
import {
  LeadershipProfileCard,
  type LeadershipProfile,
} from "@/app/components/about/LeadershipProfileCard";
import { AnimatedBeam } from "../../app/components/magic-ui/AnimatedBeam";
import FadeContent from "@/app/components/react-bits/FadeContent";
import SpotlightCard from "@/app/components/react-bits/SpotlightCard";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { cn } from "@/app/lib/utils";

type Capability = CapabilityDefinition;

const CORE_CAPABILITIES: Capability[] = [
  { label: "AI", Icon: BrainCircuit },
  { label: "XR / VR / AR / MR", Icon: Boxes },
  { label: "Big Data", Icon: Database },
  { label: "IoT", Icon: Network },
  { label: "5G", Icon: Signal },
  { label: "Computer Vision", Icon: ScanEye },
  { label: "Human-Computer Interface", Icon: Hand },
];

const ADVANCED_CAPABILITIES: Capability[] = [
  { label: "Natural Interaction", Icon: BrainCircuit },
  { label: "Gestural Congruence", Icon: Hand },
  { label: "Scene Understanding", Icon: ScanEye },
  { label: "Tangible User Interface", Icon: Cpu },
  { label: "Ubiquitous Computing", Icon: Network },
  { label: "Context Awareness", Icon: RadioTower },
  { label: "Computer Vision", Icon: ScanEye },
  { label: "Extended Reality", Icon: Boxes },
  { label: "Big Data Engineering", Icon: Database },
];

const EXPERIENCE = [
  {
    value: "20+",
    label: "Government & Statutory Bodies",
    Icon: Landmark,
  },
  { value: "10+", label: "Industries Served", Icon: Factory },
  { value: "50K+", label: "Lives Impacted and Counting", Icon: UsersRound },
  {
    value: "Continuous Innovation",
    label: "for Better Outcomes",
    Icon: HeartPulse,
  },
];

const ORGANISATIONS = [
  "PETRONAS",
  "HICOM",
  "PERODUA",
  "PROTON",
  "RHB",
  "Universiti Teknologi MARA",
];

const ABOUT_OFFERINGS = [
  { title: "AI & Data", description: "Turning data into meaningful health insights." },
  { title: "Preventive Care", description: "Early detection, protect tomorrow." },
  { title: "Better Lives", description: "Healthier people, stronger communities." },
];

const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    id: "ceo",
    name: "Navinderan Mageswaran",
    role: "Chief Executive Officer",
    shortRole: "CEO",
    image: "/leadership-ceo.webp",
    description: "Drives COEXRT AI's overall vision, strategic partnerships, corporate growth, and inovation across smart healthcare and technology initiatives.",
    email: "navin@coexrt.com",
    phone: "+60 16-977 8919",
    linkedin: "https://www.linkedin.com/in/navinderan"
  },
  {
    id: "coo",
    name: "Mohan Raj Kumarason",
    role: "Chief Operating Officer",
    shortRole: "COO",
    image: "/leadership-coo.webp",
    description: "Oversees operational execution, deployment logistics, and project delivery, ensuring Sihat AI initiatives achieve measurable health outcomes.",
    email: "mohan@coexrt.com",
    phone: "+60 16-364 1043",
    linkedin: "https://www.linkedin.com/in/ts-mohanraj-kumarason-62562078"
  },
  {
    id: "cto",
    name: "Yogathipan Shanmugam",
    role: "Chief Technology Officer",
    shortRole: "CTO",
    image: "/leadership-cto.webp",
    description: "Leads the core technology architecture, overseeing the development and integration of AI-drive solutions, IoT diagnostic hardware, and cloud health platforms.",
    email: "yoga@coexrt.com",
    phone: "+60 14-615 5770",
    linkedin: "https://www.linkedin.com/in/yogathipan-shanmugam"
  },
];

function SectionHeading({
  title,
  body,
  dark = false,
}: {
  title: React.ReactNode;
  body?: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <h2
        className={`text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-4xl lg:text-5xl ${
          dark ? "text-[#F4F1EA]" : "text-[#141B2D]"
        }`}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={`mt-6 max-w-2xl text-base leading-7 sm:text-lg ${
            dark ? "text-[#F4F1EA]/75" : "text-[#141B2D]/70"
          }`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}

type CompanyNodeId = "coexrt" | "sihat" | "platform";

function CompanyNode({
  nodeRef,
  id,
  title,
  subtitle,
  detail,
  Icon,
  logoSrc,
  logoWide = false,
  accent,
  activeId,
  selectedId,
  arrivalActive = false,
  disabled = false,
  onPreview,
  onSelect,
}: {
  nodeRef: RefObject<HTMLButtonElement | null>;
  id: CompanyNodeId;
  title: string;
  subtitle: string;
  detail?: string;
  Icon: LucideIcon;
  logoSrc?: string;
  logoWide?: boolean;
  accent: "sky" | "emerald" | "blue";
  activeId: CompanyNodeId | null;
  selectedId: CompanyNodeId | null;
  arrivalActive?: boolean;
  disabled?: boolean;
  onPreview: (id: CompanyNodeId | null) => void;
  onSelect: (id: CompanyNodeId) => void;
}) {
  const isActive = activeId === id || arrivalActive;
  const isMuted = activeId !== null && !isActive;
  const accentStyles = {
    sky: {
      card: "border-[#FF5A4E]/30 bg-[#F4F1EA]/[0.06]",
      active: "border-[#FF5A4E]/70 shadow-[0_0_38px_-18px_rgba(255,90,78,0.75)]",
      subtitle: "text-[#FF5A4E]",
      icon: "border-[#FF5A4E]/30 bg-[#FF5A4E]/10 text-[#FF5A4E]",
      spotlight: "rgba(255, 90, 78, 0.16)",
    },
    emerald: {
      card: "border-[#F4F1EA]/20 bg-[#F4F1EA]/[0.08]",
      active: "border-[#F4F1EA]/65 shadow-[0_0_38px_-18px_rgba(244,241,234,0.65)]",
      subtitle: "text-[#F4F1EA]/80",
      icon: "border-[#F4F1EA]/25 bg-[#F4F1EA]/10 text-[#F4F1EA]",
      spotlight: "rgba(244, 241, 234, 0.14)",
    },
    blue: {
      card: "border-[#FF5A4E]/20 bg-[#FF5A4E]/[0.08]",
      active: "border-[#FF5A4E]/65 shadow-[0_0_38px_-18px_rgba(255,90,78,0.7)]",
      subtitle: "text-[#FF5A4E]/90",
      icon: "border-[#FF5A4E]/25 bg-[#FF5A4E]/10 text-[#FF5A4E]",
      spotlight: "rgba(255, 90, 78, 0.14)",
    },
  }[accent];

  return (
    <SpotlightCard
      spotlightColor={accentStyles.spotlight}
      className={cn(
        "rounded-2xl border shadow-[0_22px_70px_-35px_rgba(56,189,248,0.55)] transition-[opacity,border-color,box-shadow] duration-300",
        accentStyles.card,
        isActive && accentStyles.active,
        isMuted && "opacity-75"
      )}
    >
      <button
        ref={nodeRef}
        type="button"
        disabled={disabled}
        aria-pressed={selectedId === id}
        onPointerEnter={() => onPreview(id)}
        onPointerLeave={() => onPreview(null)}
        onFocus={() => onPreview(id)}
        onBlur={() => onPreview(null)}
        onClick={() => onSelect(id)}
        className="group w-full rounded-2xl p-5 text-left outline-none transition-transform active:scale-[0.995] focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141B2D] disabled:pointer-events-none sm:p-6"
      >
        <span className="flex items-start justify-between gap-5">
          <span>
            <span className="block text-xl font-semibold tracking-tight text-[#F4F1EA]">{title}</span>
            <span className={cn("mt-1 block text-sm", accentStyles.subtitle)}>{subtitle}</span>
          </span>
          {logoSrc ? (
            <span
              aria-hidden="true"
              className={cn(
                "flex h-12 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105",
                logoWide ? "w-24" : "w-14"
              )}
            >
              <Image
                src={logoSrc}
                alt=""
                width={logoWide ? 88 : 48}
                height={logoWide ? 36 : 48}
                className="h-full w-full object-contain"
              />
            </span>
          ) : (
            <span
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105",
                accentStyles.icon
              )}
            >
              <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
            </span>
          )}
        </span>
        {detail ? <span className="mt-5 block text-sm leading-6 text-[#F4F1EA]/60">{detail}</span> : null}
      </button>
    </SpotlightCard>
  );
}

function CompanyStructure() {
  const containerRef = useRef<HTMLDivElement>(null);
  const coexrtRef = useRef<HTMLButtonElement>(null);
  const sihatRef = useRef<HTMLButtonElement>(null);
  const platformRef = useRef<HTMLButtonElement>(null);
  const timersRef = useRef<number[]>([]);
  const cycleActiveRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();
  const [isInView, setIsInView] = useState(false);
  const [selectedId, setSelectedId] = useState<CompanyNodeId | null>(null);
  const [previewId, setPreviewId] = useState<CompanyNodeId | null>(null);
  const [visibleNodes, setVisibleNodes] = useState<Set<CompanyNodeId>>(() => new Set());
  const [signal, setSignal] = useState<"first" | "second" | null>(null);
  const [signalRevision, setSignalRevision] = useState(0);
  const [arrivalNode, setArrivalNode] = useState<CompanyNodeId | null>(null);
  const [introCompleted, setIntroCompleted] = useState(false);
  const activeId = previewId ?? selectedId;

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const revealNode = useCallback((id: CompanyNodeId) => {
    setVisibleNodes((current) => new Set(current).add(id));
  }, []);

  const startSignal = useCallback((relationship: "first" | "second") => {
    setSignal(relationship);
    setSignalRevision((current) => current + 1);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "-12% 0px -12% 0px", threshold: 0.18 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !isInView || cycleActiveRef.current) return;
    cycleActiveRef.current = true;

    const later = (delay: number, action: () => void) => {
      const timer = window.setTimeout(action, delay);
      timersRef.current.push(timer);
    };

    const runReplay = () => {
      startSignal("first");
      later(1700, () => {
        setSignal(null);
        setArrivalNode("sihat");
      });
      later(2200, () => setArrivalNode(null));
      later(2700, () => startSignal("second"));
      later(4400, () => {
        setSignal(null);
        setArrivalNode("platform");
      });
      later(4900, () => setArrivalNode(null));
      later(12900, runReplay);
    };

    revealNode("coexrt");
    later(700, () => startSignal("first"));
    later(2400, () => {
      setSignal(null);
      revealNode("sihat");
      setArrivalNode("sihat");
    });
    later(2900, () => setArrivalNode(null));
    later(3350, () => startSignal("second"));
    later(5050, () => {
      setSignal(null);
      revealNode("platform");
      setArrivalNode("platform");
      setIntroCompleted(true);
    });
    later(5550, () => setArrivalNode(null));
    later(13550, runReplay);

  }, [isInView, reducedMotion, revealNode, startSignal]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const handleSelect = useCallback((id: CompanyNodeId) => {
    setSelectedId((current) => (current === id ? null : id));
  }, []);

  const effectiveSignal = reducedMotion || !isInView ? null : signal;
  const effectiveArrivalNode = reducedMotion || !isInView ? null : arrivalNode;
  const nodeVisibility = (id: CompanyNodeId) =>
    reducedMotion || introCompleted || visibleNodes.has(id);

  return (
    <div
      ref={containerRef}
      aria-label="Sihat corporate structure"
      className="relative mx-auto w-full max-w-xl"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={coexrtRef}
          toRef={sihatRef}
          duration={1.7}
          repeat={0}
          pathOpacity={0}
          pathWidth={0.7}
          gradientStartColor="#FF5A4E"
          gradientStopColor="#F4F1EA"
          animated={effectiveSignal === "first"}
          animationKey={`company-first-${signalRevision}`}
          beamOpacity={0.72}
          ease="linear"
          gradientDirection="vertical"
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={sihatRef}
          toRef={platformRef}
          duration={1.7}
          repeat={0}
          pathOpacity={0}
          pathWidth={0.7}
          gradientStartColor="#F4F1EA"
          gradientStopColor="#FF5A4E"
          animated={effectiveSignal === "second"}
          animationKey={`company-second-${signalRevision}`}
          beamOpacity={0.68}
          ease="linear"
          gradientDirection="vertical"
        />
      </div>

      <ol className="relative z-10 space-y-3">
        <li
          aria-hidden={!nodeVisibility("coexrt")}
          className={cn(
            "transition-[opacity,transform] duration-500",
            nodeVisibility("coexrt") ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
          )}
        >
          <CompanyNode
            nodeRef={coexrtRef}
            id="coexrt"
            title="COEXRT AI"
            subtitle="Parent technology group"
            detail="AI & Analytics · XR & Immersive · Data Engineering · Digital Platforms"
            Icon={Cpu}
            logoSrc="/coexrt.png"
            accent="sky"
            activeId={activeId}
            selectedId={selectedId}
            disabled={!nodeVisibility("coexrt")}
            onPreview={setPreviewId}
            onSelect={handleSelect}
          />
        </li>
        <li aria-hidden="true" className="flex flex-col items-center text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]/55">
            Wholly owned subsidiary
          </span>
          <span aria-hidden="true" className="mt-1 h-5" />
        </li>
        <li
          aria-hidden={!nodeVisibility("sihat")}
          className={cn(
            "transition-[opacity,transform] duration-500",
            nodeVisibility("sihat") ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
          )}
        >
          <CompanyNode
            nodeRef={sihatRef}
            id="sihat"
            title="Sihat Tech"
            subtitle="Healthcare / HealthTech arm"
            detail="Preventive health · Healthcare technology"
            Icon={HeartPulse}
            logoSrc="/sihattech.png"
            logoWide
            accent="emerald"
            activeId={activeId}
            selectedId={selectedId}
            arrivalActive={effectiveArrivalNode === "sihat"}
            disabled={!nodeVisibility("sihat")}
            onPreview={setPreviewId}
            onSelect={handleSelect}
          />
        </li>
        <li aria-hidden="true" className="flex flex-col items-center text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]/55">
            Develops and operates
          </span>
          <span aria-hidden="true" className="mt-1 h-5" />
        </li>
        <li
          aria-hidden={!nodeVisibility("platform")}
          className={cn(
            "transition-[opacity,transform] duration-500",
            nodeVisibility("platform") ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
          )}
        >
          <CompanyNode
            nodeRef={platformRef}
            id="platform"
            title="SIHAT AI"
            subtitle="Healthcare technology platform"
            Icon={Building2}
            accent="blue"
            activeId={activeId}
            selectedId={selectedId}
            arrivalActive={effectiveArrivalNode === "platform"}
            disabled={!nodeVisibility("platform")}
            onPreview={setPreviewId}
            onSelect={handleSelect}
          />
        </li>
      </ol>
    </div>
  );
}

function CorporateIntroduction() {
  return (
    <section
      id="about"
      data-navbar-theme="dark"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#141B2D] py-24 text-[#F4F1EA] sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_28%,rgba(255,90,78,0.18),transparent_30%),radial-gradient(circle_at_12%_88%,rgba(244,241,234,0.06),transparent_28%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(148,163,184,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.2)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-20 lg:px-10">
        <FadeContent blur duration={850} distance={20} threshold={0.14}>
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF5A4E] sm:text-xs">
            <span className="h-px w-8 bg-[#FF5A4E]/70" aria-hidden="true" />
            Who we are
          </div>
          <h2
            id="about-heading"
            className="mt-7 max-w-xl text-[clamp(2.75rem,11vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] lg:text-[4.8rem]"
          >
            Sihat Tech, the <span className="text-[#FF5A4E]">HealthTech arm</span> of COEXRT AI.
          </h2>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF5A4E]">
            Healthier today. Smarter tomorrow.
          </p>
          <div className="mt-7 max-w-xl space-y-4 text-base leading-7 text-[#F4F1EA]/75 sm:text-lg">
            <p>
              Sihat Tech Sdn Bhd is a wholly owned subsidiary of COEXRT AI dedicated to
              preventive-health technology.
            </p>
            <p>
              COEXRT AI is a Malaysian technology company building AI, extended-reality and
              digital-transformation ecosystems for governments, industries and communities.
            </p>
            <p>
              Sihat Tech carries the group&apos;s engineering and data capability into healthcare,
              turning periodic screening into continuous, data-driven care through SIHAT AI.
            </p>
          </div>
        </FadeContent>

        <FadeContent blur duration={900} distance={24} delay={120} threshold={0.14}>
          <div className="rounded-[28px] border border-white/10 bg-white/[0.035] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-6">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]/55">
              Our company structure
            </p>
            <CompanyStructure />
          </div>
        </FadeContent>
      </div>

      <div className="relative mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-10">
        <FadeContent duration={850} distance={18} threshold={0.14}>
          <div className="border-t border-white/10 pt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]/55">
              What we offer
            </p>
            <div className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-8">
              {ABOUT_OFFERINGS.map(({ title, description }) => (
                <div key={title} className="border-l border-[#FF5A4E]/50 pl-4">
                  <h3 className="text-base font-semibold text-[#F4F1EA]">{title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-[#F4F1EA]/60">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}

function TechnologyFoundation() {
  const [activeCapability, setActiveCapability] = useState<ActiveCapability | null>(null);
  const handleActiveCapabilityChange = useCallback(
    (capability: ActiveCapability | null) => setActiveCapability(capability),
    []
  );

  return (
    <section
      id="technology-foundation"
      aria-labelledby="technology-heading"
      className="scroll-mt-24 bg-[#F4F1EA] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1500px] gap-12 px-4 sm:px-6 xl:grid-cols-[minmax(18rem,0.44fr)_minmax(0,1.16fr)] xl:items-start xl:gap-8 xl:px-10">
        <FadeContent duration={800} distance={18} threshold={0.14} className="lg:pt-10">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5A4E]">
            <span className="h-px w-8 bg-[#FF5A4E]/70" aria-hidden="true" />
            Technology foundation
          </div>
          <div className="mt-6">
            <SectionHeading
              title={
                <span id="technology-heading">
                  Built on a <span className="text-[#FF5A4E]">national tech foundation.</span>
                </span>
              }
              body="Sihat Tech is the healthcare arm of COEXRT AI, drawing on the group's AI, immersive-technology and data-engineering capability to build intelligent platforms that create real-world impact."
            />
          </div>

          <div
            className={cn(
              "lg:min-h-28",
              activeCapability && "mt-10 border-t border-[#141B2D]/15 pt-6"
            )}
            aria-live="polite"
            aria-atomic="true"
          >
            {activeCapability ? (
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A4E]">
                  {activeCapability.category}
                </p>
                <p className="mt-3 text-xl font-semibold tracking-[-0.025em] text-[#141B2D]">
                  {activeCapability.label}
                </p>
              </div>
            ) : null}
          </div>
        </FadeContent>

        <FadeContent duration={850} distance={20} threshold={0.12}>
          <CapabilityNetwork
            coreCapabilities={CORE_CAPABILITIES}
            advancedCapabilities={ADVANCED_CAPABILITIES}
            onActiveCapabilityChange={handleActiveCapabilityChange}
          />
        </FadeContent>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section
      id="organisational-experience"
      data-navbar-theme="dark"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#141B2D] py-24 text-[#F4F1EA] sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_15%,rgba(255,90,78,0.16),transparent_28%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <FadeContent duration={800} distance={18} threshold={0.14}>
          <SectionHeading
            dark
            title={<span id="experience-heading">Experience grounded in real-world delivery.</span>}
            body="Live deployments and engagements across government, industry and community, with strong Ministry of Health collaboration."
          />
        </FadeContent>

        <div className="mt-14 grid overflow-hidden rounded-[28px] border border-[#F4F1EA]/10 bg-[#F4F1EA]/[0.025] sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE.map(({ value, label, Icon }, index) => (
            <FadeContent
              key={label}
              duration={700}
              distance={14}
              delay={index * 70}
              threshold={0.12}
              className="h-full"
            >
              <div className="group flex h-full min-h-56 flex-col border-[#F4F1EA]/10 p-6 transition-colors duration-300 hover:bg-[#FF5A4E]/[0.06] sm:p-7 sm:[&:nth-child(odd)]:border-r lg:border-r lg:[&:last-child]:border-r-0">
                <Icon
                  aria-hidden="true"
                  className="h-6 w-6 text-[#FF5A4E] transition-[filter,transform] duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_rgba(255,90,78,0.55)]"
                  strokeWidth={1.6}
                />
                <p
                  className={`mt-auto pt-10 font-semibold tracking-[-0.035em] text-[#F4F1EA] ${
                    value === "Continuous Innovation" ? "max-w-48 text-2xl leading-tight" : "text-4xl"
                  }`}
                >
                  {value}
                </p>
                <p className="mt-3 max-w-48 text-sm leading-6 text-[#F4F1EA]/60">{label}</p>
              </div>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChairmanSection() {
  return (
    <section
      id="chairman"
      data-navbar-theme="dark"
      aria-labelledby="chairman-heading"
      className="relative scroll-mt-24 overflow-hidden bg-[#141B2D] py-16 text-[#F4F1EA] sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,transparent_38%,rgba(255,90,78,0.055)_65%,rgba(244,241,234,0.06)_100%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.28fr)_minmax(0,1fr)] lg:gap-12">
          <FadeContent
            blur
            duration={850}
            distance={20}
            threshold={0.14}
            className="min-w-0"
          >
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF5A4E] sm:text-xs">
              <span className="h-px w-8 bg-[#FF5A4E]/70" aria-hidden="true" />
              Our chairman
            </div>
            <h2
              id="chairman-heading"
              className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.03] tracking-[-0.045em] sm:text-5xl lg:text-[3.375rem]"
            >
              Tan Sri Dato&apos; Sri Haji Syed Zainal Abidin Bin Syed Mohamed Tahir
            </h2>
            <p className="mt-6 text-lg font-semibold leading-7 text-[#FF5A4E]">
              Non-Independent, Executive Chairman
              <span className="mt-1 block text-base font-medium text-[#F4F1EA]/75">Sihat Tech</span>
            </p>
            <p className="mt-8 max-w-xl text-base leading-7 text-[#F4F1EA]/75 sm:text-lg">
              Brings decades of senior leadership across major Malaysian national and
              government-linked corporations, spanning energy, automotive, heavy industry,
              banking and higher education.
            </p>
            <div className="mt-8 border-t border-[#F4F1EA]/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]/55">
                Previously held key positions at
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5" aria-label="Previous organisations">
                {ORGANISATIONS.map((organisation) => (
                  <span
                    key={organisation}
                    className="rounded-full border border-[#FF5A4E]/25 bg-[#FF5A4E]/[0.06] px-4 py-2 text-xs font-semibold text-[#F4F1EA]/80 transition-[border-color,background-color] duration-300 hover:border-[#FF5A4E]/60 hover:bg-[#FF5A4E]/[0.12]"
                  >
                    {organisation}
                  </span>
                ))}
              </div>
            </div>
            <blockquote className="mt-9 max-w-xl border-l-2 border-[#FF5A4E] pl-6 text-lg font-medium leading-8 text-[#F4F1EA]/85 sm:text-xl sm:leading-8">
              “Bringing institutional leadership, national-level experience and strategic
              stewardship to Sihat Tech&apos;s next phase of growth.”
            </blockquote>
          </FadeContent>

          <FadeContent
            duration={850}
            distance={18}
            delay={100}
            threshold={0.14}
            className="relative w-full lg:self-center"
          >
            {/* Frame the PNG's visible alpha bounds without cropping the person. */}
            <div className="relative mx-auto aspect-[802/856] w-full max-w-[340px] overflow-hidden sm:max-w-[400px] md:max-w-[460px] lg:mr-0 lg:ml-auto lg:max-w-[500px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 inset-y-[8%] bg-[radial-gradient(ellipse_at_center,rgba(255,90,78,0.12)_0%,rgba(244,241,234,0.04)_48%,transparent_75%)]"
              />
              <Image
                src="/syed_zainal_transparent.png"
                alt="Portrait of Tan Sri Dato' Sri Haji Syed Zainal Abidin Bin Syed Mohamed Tahir"
                width={1024}
                height={1024}
                sizes="(max-width: 640px) 112vw, (max-width: 1024px) 590px, 640px"
                className="absolute top-[-19.6%] left-[-13%] h-auto w-[127.7%] max-w-none"
              />
            </div>
          </FadeContent>
        </div>
      </div>
    </section>
  );
}

function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="scroll-mt-24 bg-[#F4F1EA] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <FadeContent duration={800} distance={18} threshold={0.14}>
          <SectionHeading
            title={<span id="leadership-heading">Leadership.</span>}
            body="Meet the leadership team guiding Sihat Tech's strategic direction, innovation priorities and operational execution."
          />
        </FadeContent>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {LEADERSHIP_PROFILES.map((profile, index) => (
            <FadeContent
              key={profile.id}
              duration={700}
              distance={14}
              delay={index * 65}
              threshold={0.12}
              className="mx-auto w-full max-w-[390px]"
            >
              <LeadershipProfileCard profile={profile} />
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CorporateAbout() {
  return (
    <div>
      <CorporateIntroduction />
      <TechnologyFoundation />
      <ExperienceSection />
      <div id="teams" className="scroll-mt-24">
        <ChairmanSection />
        <LeadershipSection />
      </div>
    </div>
  );
}