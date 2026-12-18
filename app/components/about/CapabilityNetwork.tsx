"use client";

import {
  createRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import type { LucideIcon } from "lucide-react";
import { Cpu } from "lucide-react";
import SpotlightCard from "@/app/components/react-bits/SpotlightCard";
import { AnimatedBeam } from "@/app/components/magic-ui/AnimatedBeam";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { cn } from "@/app/lib/utils";

export type CapabilityDefinition = {
  label: string;
  Icon: LucideIcon;
};

export type ActiveCapability = {
  label: string;
  category: "Core Technology" | "Advanced Capability";
};

type NetworkCapability = CapabilityDefinition & ActiveCapability & {
  id: string;
  position: { x: number; y: number };
  nodeRef: RefObject<HTMLButtonElement | null>;
};

// Stable desktop coordinates keep the three capability families close enough to
// scan together without drawing category boxes over the network.
const CORE_POSITIONS = [
  { x: 13, y: 22 }, // AI: intelligence
  { x: 87, y: 27 }, // XR / VR / AR / MR: immersive
  { x: 43, y: 75 }, // Big Data: connected systems
  { x: 85, y: 79 }, // IoT: connected systems
  { x: 20, y: 91 }, // 5G: connected systems
  { x: 47, y: 22 }, // Computer Vision: intelligence
  { x: 87, y: 43 }, // Human-Computer Interface: immersive
];

const ADVANCED_POSITIONS = [
  { x: 22, y: 7 }, // Natural Interaction: intelligence
  { x: 87, y: 9 }, // Gestural Congruence: immersive
  { x: 55, y: 7 }, // Scene Understanding: intelligence
  { x: 89, y: 59 }, // Tangible User Interface: immersive
  { x: 61, y: 92 }, // Ubiquitous Computing: connected systems
  { x: 16, y: 38 }, // Context Awareness: intelligence
  { x: 52, y: 37 }, // Computer Vision also appears in the approved advanced set
  { x: 60, y: 59 }, // Extended Reality: immersive
  { x: 14, y: 71 }, // Big Data Engineering: connected systems
];

function TechnologyNode({
  capability,
  activeId,
  selectedId,
  isOnline,
  isArriving,
  isAvailable,
  onPreview,
  onSelect,
  onActivate,
  onDeactivate,
  advanced = false,
}: {
  capability: NetworkCapability;
  activeId: string | null;
  selectedId: string | null;
  isOnline: boolean;
  isArriving: boolean;
  isAvailable: boolean;
  onPreview: (id: string | null) => void;
  onSelect: (id: string) => void;
  onActivate: (id: string) => void;
  onDeactivate: (id: string) => void;
  advanced?: boolean;
}) {
  const { Icon, id, label, position, nodeRef } = capability;
  const isActive = activeId === id;
  const isMuted = activeId !== null && !isActive;
  const isDisabled = !isAvailable;

  const activate = () => {
    onPreview(id);
    onActivate(id);
  };

  return (
    <div
      aria-hidden={!isAvailable}
      className={cn(
        "relative w-fit max-w-full min-w-0 transition-[opacity,transform] duration-500 before:absolute before:-left-5 before:top-1/2 before:h-px before:w-5 before:bg-[#FF5A4E]/30 lg:pointer-events-auto lg:absolute lg:left-[var(--node-x)] lg:top-[var(--node-y)] lg:w-max lg:max-w-[155px] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:before:hidden",
        !isAvailable && "pointer-events-none scale-[0.97] opacity-0",
        isAvailable && !isOnline && !isActive && "opacity-40",
        isOnline && !isActive && !isMuted && "opacity-90",
        isMuted && "opacity-75",
        isActive && "opacity-100"
      )}
      style={
        {
          "--node-x": `${position.x}%`,
          "--node-y": `${position.y}%`,
        } as CSSProperties
      }
    >
      <SpotlightCard
        spotlightColor={advanced ? "rgba(244, 241, 234, 0.10)" : "rgba(255, 90, 78, 0.12)"}
        className={cn(
          "h-full rounded-2xl border transition-[border-color,background-color,box-shadow] duration-300",
          advanced ? "border-[#141B2D]/10 bg-white" : "border-[#FF5A4E]/20 bg-white",
          isOnline && !isActive && "border-[#FF5A4E]/35",
          isActive && "border-[#FF5A4E] bg-[#FF5A4E]/[0.06] shadow-[0_8px_20px_-18px_rgba(255,90,78,0.45)]",
          isArriving && "border-[#141B2D] bg-[#141B2D]/[0.05] shadow-[0_10px_30px_-18px_rgba(20,27,45,0.5)]"
        )}
      >
        <button
          ref={nodeRef}
          type="button"
          disabled={isDisabled}
          aria-pressed={selectedId === id}
          aria-label={`${label}, ${capability.category}`}
          onPointerEnter={activate}
          onPointerLeave={(event) => {
            if (event.currentTarget.matches(":focus-visible")) return;
            onPreview(null);
            onDeactivate(id);
          }}
          onFocus={activate}
          onBlur={(event) => {
            if (event.currentTarget.matches(":hover")) return;
            onPreview(null);
            onDeactivate(id);
          }}
          onClick={() => onSelect(id)}
          className={cn(
            "flex min-h-[52px] w-full items-center gap-2 rounded-2xl px-2.5 py-2 text-left outline-none transition-transform active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none"
          )}
        >
          <span
            className={cn(
              "flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300",
              isActive || isArriving
                ? "border-[#FF5A4E]/40 bg-[#FF5A4E]/10 text-[#FF5A4E]"
                : "border-[#141B2D]/10 bg-[#F4F1EA] text-[#141B2D]/70"
            )}
          >
            <Icon aria-hidden="true" className="h-[16px] w-[16px]" strokeWidth={1.6} />
          </span>
          <span
            className={cn(
              "max-w-[100px] text-[12px] font-semibold leading-[1.15] transition-colors duration-300",
              isActive ? "text-[#141B2D]" : "text-[#141B2D]/80"
            )}
          >
            {label}
          </span>
        </button>
      </SpotlightCard>
    </div>
  );
}

export function CapabilityNetwork({
  coreCapabilities,
  advancedCapabilities,
  onActiveCapabilityChange,
}: {
  coreCapabilities: CapabilityDefinition[];
  advancedCapabilities: CapabilityDefinition[];
  onActiveCapabilityChange?: (capability: ActiveCapability | null) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLButtonElement>(null);
  const sequenceTimersRef = useRef<number[]>([]);
  const interactionTimerRef = useRef<number | null>(null);
  const introStartedRef = useRef(false);
  const reducedMotion = usePrefersReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [isInView, setIsInView] = useState(false);
  const [viewCycle, setViewCycle] = useState(0);
  const [hubVisible, setHubVisible] = useState(false);
  const [hubActive, setHubActive] = useState(false);
  const [advancedRevealed, setAdvancedRevealed] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [onlineIds, setOnlineIds] = useState<Set<string>>(() => new Set());
  const [arrivalIds, setArrivalIds] = useState<Set<string>>(() => new Set());
  const [introSignalIds, setIntroSignalIds] = useState<Set<string>>(() => new Set());
  const [interactionSignalId, setInteractionSignalId] = useState<string | null>(null);
  const [signalRevision, setSignalRevision] = useState(0);

  const coreRefs = useMemo(
    () => coreCapabilities.map(() => createRef<HTMLButtonElement>()),
    [coreCapabilities]
  );
  const advancedRefs = useMemo(
    () => advancedCapabilities.map(() => createRef<HTMLButtonElement>()),
    [advancedCapabilities]
  );

  const coreNodes = useMemo<NetworkCapability[]>(
    () =>
      coreCapabilities.map((capability, index) => ({
        ...capability,
        id: `core-${index}`,
        category: "Core Technology",
        position: CORE_POSITIONS[index],
        nodeRef: coreRefs[index],
      })),
    [coreCapabilities, coreRefs]
  );

  const advancedNodes = useMemo<NetworkCapability[]>(
    () =>
      advancedCapabilities.map((capability, index) => ({
        ...capability,
        id: `advanced-${index}`,
        category: "Advanced Capability",
        position: ADVANCED_POSITIONS[index],
        nodeRef: advancedRefs[index],
      })),
    [advancedCapabilities, advancedRefs]
  );

  const allNodes = useMemo(() => [...coreNodes, ...advancedNodes], [coreNodes, advancedNodes]);
  const ambientCycleLength = allNodes.length * 0.7;
  const activeId = previewId ?? selectedId;
  const selectedNode = allNodes.find((node) => node.id === selectedId) ?? null;
  const effectiveHubVisible = reducedMotion || hubVisible;
  const effectiveHubActive = reducedMotion || hubActive;
  const effectiveAdvancedRevealed = reducedMotion || advancedRevealed;

  const clearSequenceTimers = useCallback(() => {
    sequenceTimersRef.current.forEach((timer) => window.clearTimeout(timer));
    sequenceTimersRef.current = [];
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let wasInView = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && !wasInView) setViewCycle((current) => current + 1);
        wasInView = entry.isIntersecting;
      },
      { rootMargin: "-12% 0px -12% 0px", threshold: 0.12 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || reducedMotion || introStartedRef.current) return;

    introStartedRef.current = true;
    setHubVisible(true);

    const later = (delay: number, action: () => void) => {
      const timer = window.setTimeout(action, delay);
      sequenceTimersRef.current.push(timer);
    };

    const scheduleNode = (id: string, startAt: number) => {
      later(startAt, () => {
        setIntroSignalIds((current) => new Set(current).add(id));
      });
      later(startAt + 1500, () => {
        setIntroSignalIds((current) => {
          const next = new Set(current);
          next.delete(id);
          return next;
        });
        setOnlineIds((current) => new Set(current).add(id));
        setArrivalIds((current) => new Set(current).add(id));
      });
      later(startAt + 1950, () => {
        setArrivalIds((current) => {
          const next = new Set(current);
          next.delete(id);
          return next;
        });
      });
    };

    later(300, () => setHubActive(true));
    coreNodes.forEach((node, index) => scheduleNode(node.id, 650 + index * 500));
    later(5650, () => setAdvancedRevealed(true));
    advancedNodes.forEach((node, index) => scheduleNode(node.id, 5900 + index * 500));
    later(11900, () => setIntroComplete(true));
  }, [advancedNodes, coreNodes, isInView, reducedMotion]);

  useEffect(
    () => () => {
      clearSequenceTimers();
      if (interactionTimerRef.current !== null) window.clearTimeout(interactionTimerRef.current);
    },
    [clearSequenceTimers]
  );

  useEffect(() => {
    onActiveCapabilityChange?.(
      selectedNode ? { label: selectedNode.label, category: selectedNode.category } : null
    );
  }, [onActiveCapabilityChange, selectedNode]);

  const triggerInteractionSignal = useCallback(
    (id: string) => {
      if (reducedMotion) return;
      if (interactionTimerRef.current !== null) window.clearTimeout(interactionTimerRef.current);
      setInteractionSignalId(id);
      setSignalRevision((current) => current + 1);
      interactionTimerRef.current = window.setTimeout(() => {
        setInteractionSignalId(null);
        interactionTimerRef.current = null;
      }, 1700);
    },
    [reducedMotion]
  );

  const stopPreviewSignal = useCallback(
    (id: string) => {
      if (selectedId === id) return;
      if (interactionTimerRef.current !== null) window.clearTimeout(interactionTimerRef.current);
      interactionTimerRef.current = null;
      setInteractionSignalId((current) => (current === id ? null : current));
    },
    [selectedId]
  );

  const handleSelect = useCallback(
    (id: string) => {
      const next = selectedId === id ? null : id;
      setSelectedId(next);
      if (next) triggerInteractionSignal(next);
    },
    [selectedId, triggerInteractionSignal]
  );

  const resetSelection = useCallback(() => {
    if (interactionTimerRef.current !== null) window.clearTimeout(interactionTimerRef.current);
    interactionTimerRef.current = null;
    setSelectedId(null);
    setPreviewId(null);
    setInteractionSignalId(null);
  }, []);

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#141B2D]/10 bg-white">
      <div
        ref={containerRef}
        className="relative isolate overflow-hidden px-4 py-8 sm:px-7 lg:h-[840px] lg:p-0"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_34%_55%,rgba(255,90,78,0.08),transparent_24%),linear-gradient(145deg,#ffffff_0%,#F4F1EA_52%,#ffffff_100%)]"
        />
        <div
          className={cn(
            "relative z-20 mx-auto w-full max-w-40 transition-[opacity,transform] duration-500 lg:absolute lg:left-[34%] lg:top-[55%] lg:mx-0 lg:w-32 lg:-translate-x-1/2 lg:-translate-y-1/2",
            effectiveHubVisible ? "opacity-100" : "scale-[0.97] opacity-0"
          )}
        >
          <SpotlightCard
            spotlightColor="rgba(255, 90, 78, 0.12)"
            className={cn(
              "rounded-2xl border bg-white transition-[border-color,box-shadow] duration-500",
              effectiveHubActive
                ? "border-[#FF5A4E] shadow-[0_18px_50px_-24px_rgba(255,90,78,0.45)]"
                : "border-[#141B2D]/15"
            )}
          >
            <button
              ref={hubRef}
              type="button"
              onClick={resetSelection}
              aria-label="COEXRT AI, reset capability selection"
              className="flex min-h-[88px] w-full flex-col items-center justify-center rounded-2xl px-3 py-3 text-center text-[#141B2D] outline-none transition-transform active:scale-[0.985] focus-visible:ring-2 focus-visible:ring-[#FF5A4E] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <Cpu aria-hidden="true" className="h-5 w-5 text-[#FF5A4E]" strokeWidth={1.6} />
              <span className="mt-2 text-sm font-semibold tracking-tight">COEXRT AI</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FF5A4E]/90">
                Technology foundation
              </span>
            </button>
          </SpotlightCard>
        </div>

        <div className="relative z-20 mt-10 grid grid-cols-2 gap-4 border-l border-[#FF5A4E]/30 pl-5 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:block lg:border-0 lg:p-0">
          <p className="col-span-2 mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A4E]/90 lg:sr-only">
            Core Technology
          </p>
          {coreNodes.map((capability) => (
            <TechnologyNode
              key={capability.id}
              capability={capability}
              activeId={activeId}
              selectedId={selectedId}
              isOnline={reducedMotion || onlineIds.has(capability.id)}
              isArriving={!reducedMotion && arrivalIds.has(capability.id)}
              isAvailable
              onPreview={setPreviewId}
              onSelect={handleSelect}
              onActivate={triggerInteractionSignal}
              onDeactivate={stopPreviewSignal}
            />
          ))}
        </div>

        <div className="relative z-20 mt-10 grid grid-cols-2 gap-4 border-l border-[#FF5A4E]/30 pl-5 lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:block lg:border-0 lg:p-0">
          <p className="col-span-2 mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF5A4E]/90 lg:sr-only">
            Advanced Capabilities
          </p>
          {advancedNodes.map((capability) => (
            <TechnologyNode
              key={capability.id}
              capability={capability}
              activeId={activeId}
              selectedId={selectedId}
              isOnline={reducedMotion || onlineIds.has(capability.id)}
              isArriving={!reducedMotion && arrivalIds.has(capability.id)}
              isAvailable={effectiveAdvancedRevealed}
              onPreview={setPreviewId}
              onSelect={handleSelect}
              onActivate={triggerInteractionSignal}
              onDeactivate={stopPreviewSignal}
              advanced
            />
          ))}
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
          {allNodes.map((node, index) => {
            const isAvailable = node.category === "Core Technology" || effectiveAdvancedRevealed;
            const isActivePath = activeId === node.id;
            const isInteractionRoute = interactionSignalId === node.id;
            const isAmbientRoute = introComplete && isAvailable;
            const isSignalling =
              (!reducedMotion && introSignalIds.has(node.id)) ||
              isInteractionRoute ||
              isAmbientRoute;
            const staticOpacity = !isAvailable
              ? 0
              : isActivePath
                ? 0.5
                : activeId !== null
                  ? 0.1
                : reducedMotion || onlineIds.has(node.id)
                  ? 0.21
                  : 0.16;

            const deltaX = node.position.x - 34;
            const deltaY = node.position.y - 55;
            const useVerticalGradient = Math.abs(deltaY) > Math.abs(deltaX);
            const introReverse = useVerticalGradient ? deltaY < 0 : deltaX < 0;
            return (
              <AnimatedBeam
                key={node.id}
                containerRef={containerRef}
                fromRef={hubRef}
                toRef={node.nodeRef}
                className="hidden lg:block"
                curvature={index % 2 === 0 ? 18 : -18}
                reverse={isInteractionRoute ? !introReverse : introReverse}
                duration={1.5}
                delay={isAmbientRoute && !isInteractionRoute ? index * 0.7 : 0}
                repeat={isAmbientRoute && !isInteractionRoute ? Infinity : 0}
                repeatDelay={isAmbientRoute ? ambientCycleLength - 1.5 : 0}
                pathColor="#FF5A4E"
                pathWidth={isActivePath ? 1.4 : 1.1}
                pathOpacity={staticOpacity}
                startXOffset={Math.sign(deltaX) * 8}
                endXOffset={-Math.sign(deltaX) * 8}
                startYOffset={Math.sign(deltaY) * 6}
                endYOffset={-Math.sign(deltaY) * 6}
                gradientStartColor="#FF5A4E"
                gradientStopColor="#141B2D"
                animated={!reducedMotion && isInView && isSignalling}
                animationKey={`${node.id}-${isInteractionRoute ? `focus-${signalRevision}` : isAmbientRoute ? `ambient-${viewCycle}` : "intro"}`}
                beamOpacity={isInteractionRoute ? 0.9 : isAmbientRoute ? 0.66 : 0.52}
                ease="linear"
                gradientDirection={useVerticalGradient ? "vertical" : "horizontal"}
              />
            );
          })}

          {allNodes.map((node, index) => {
            const isAvailable = node.category === "Core Technology" || effectiveAdvancedRevealed;
            const isInteractionRoute = interactionSignalId === node.id;
            const isAmbientRoute = introComplete && isAvailable;
            const isSignalling =
              (!reducedMotion && introSignalIds.has(node.id)) ||
              isInteractionRoute ||
              isAmbientRoute;
            return (
              <AnimatedBeam
                key={`mobile-${node.id}`}
                containerRef={containerRef}
                fromRef={hubRef}
                toRef={node.nodeRef}
                className="lg:hidden"
                curvature={index % 2 === 0 ? 14 : -14}
                reverse={isInteractionRoute}
                duration={1.5}
                delay={isAmbientRoute && !isInteractionRoute ? index * 0.7 : 0}
                repeat={isAmbientRoute && !isInteractionRoute ? Infinity : 0}
                repeatDelay={isAmbientRoute ? ambientCycleLength - 1.5 : 0}
                pathOpacity={0}
                pathWidth={0.65}
                gradientStartColor="#FF5A4E"
                gradientStopColor="#141B2D"
                animated={!reducedMotion && isInView && isSignalling}
                animationKey={`mobile-${node.id}-${isInteractionRoute ? `focus-${signalRevision}` : isAmbientRoute ? `ambient-${viewCycle}` : "intro"}`}
                beamOpacity={isInteractionRoute ? 0.78 : 0.5}
                ease="linear"
                gradientDirection="vertical"
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
