"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { cn } from "@/app/lib/utils";

/**
 * Adapted from React Bits' MagicBento (TS + Tailwind variant): keeps its
 * global-spotlight architecture (a fixed, GSAP-smoothed radial-gradient
 * element whose opacity is driven by proximity to the grid) and its
 * border-glow mechanism (per-tile --glow-x/--glow-y/--glow-intensity CSS
 * custom properties lit by a mask-composite ring, styled in globals.css
 * as .bento-tile per project convention rather than an injected <style>
 * tag). Dropped for the healthcare aesthetic: particle stars, click
 * ripples, 3D tilt, magnetism, text auto-hide, and the demo's six-card
 * data + nth-child grid. The original's non-particle code path attached
 * per-card listeners inside ref callbacks with no cleanup (accumulating on
 * re-render); here a single document-level listener lives in one useEffect
 * with full teardown, and hover styling is pure CSS.
 */

const GLOW_COLOR = "255, 90, 78";
const SPOTLIGHT_RADIUS = 250;

export interface EcosystemBentoProps {
  kioskImage: string;
  vrImage: string;
  mobileImage: string;
  /** Per-tile entrance state, driven by the hero's phase sequence. */
  revealed: { kiosk: boolean; vr: boolean; mobile: boolean };
}

type TileCopy = { eyebrow: string; title: string; alt: string };

// Tile copy lives here (not in markup) so assets and wording can be swapped
// without touching the layout or interaction systems.
const TILE_COPY: Record<"kiosk" | "vr" | "mobile", TileCopy> = {
  kiosk: {
    eyebrow: "Physical access",
    title: "Intelligent Health Kiosk",
    alt: "Sihat AI smart wellness kiosk",
  },
  vr: {
    eyebrow: "Immersive experience",
    title: "Mental Wellness",
    alt: "Person experiencing the Sihat AI VR healthcare session",
  },
  mobile: {
    eyebrow: "Continuous digital care",
    title: "Mobile Platform",
    alt: "Sihat AI mobile app showing live health vitals",
  },
};

/**
 * Spotlight/border-glow run only on motion-tolerant desktops with a real
 * pointer — the equivalent of MagicBento's mobile detection, widened to
 * also respect coarse pointers and prefers-reduced-motion.
 */
function useInteractiveDesktop() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const update = () =>
      setEnabled(
        window.matchMedia("(min-width: 1024px)").matches &&
          window.matchMedia("(pointer: fine)").matches &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return enabled;
}

function TileShell({
  copy,
  revealed,
  className,
  split = false,
  children,
}: {
  copy: TileCopy;
  revealed: boolean;
  className?: string;
  /**
   * Default (false): copy block in flow, children as absolute overlays that
   * share the tile's full box — right for tiles whose image intentionally
   * runs behind/under the text area (kiosk, VR).
   * Split (true): a two-row grid — row 1 is the copy block, row 2 is the
   * children — for tiles whose media must occupy its own region with a
   * definite height and zero possibility of overlapping the title
   * (mobile). Definite row heights also make percentage-based image
   * sizing inside the region resolve reliably.
   */
  split?: boolean;
  children: React.ReactNode;
}) {
  const copyBlock = (
    <div
      className={cn(
        "bento-tile-copy relative z-10 flex flex-col gap-1 p-5 lg:p-6",
        split ? "pb-2 lg:pb-3" : "pb-6 lg:pb-8"
      )}
    >
      <span
        className={cn(
          "text-[11px] font-medium uppercase tracking-[0.18em] text-[#FF5A4E]",
          split && "whitespace-nowrap text-[10px] tracking-[0.14em] sm:text-[11px]"
        )}
      >
        {copy.eyebrow}
      </span>
      <p className="text-base font-semibold text-[#F4F1EA] lg:text-lg">
        {copy.title}
      </p>
    </div>
  );

  return (
    <article
      className={cn(
        "bento-tile relative overflow-hidden rounded-3xl border border-[#141B2D]/15 bg-[#141B2D] shadow-[0_16px_36px_-18px_rgba(20,27,45,0.45)]",
        revealed ? "hero-tile-visible" : "hero-tile-hidden",
        className
      )}
    >
      {split ? (
        <div className="grid h-full grid-rows-[auto_minmax(0,1fr)]">
          {copyBlock}
          {children}
        </div>
      ) : (
        <>
          {copyBlock}
          {children}
        </>
      )}
    </article>
  );
}

export function EcosystemBento({
  kioskImage,
  vrImage,
  mobileImage,
  revealed,
}: EcosystemBentoProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const interactive = useInteractiveDesktop();

  useEffect(() => {
    if (!interactive) return;
    const grid = gridRef.current;
    if (!grid) return;

    // MagicBento's GlobalSpotlight, toned down: smaller element, roughly
    // half the gradient opacity, and a 0.35 ceiling (vs the original 0.8)
    // so it reads as ambient light traveling across the cluster rather
    // than a cursor flashlight competing with DarkVeil.
    const spotlight = document.createElement("div");
    spotlight.style.cssText = `
      position: fixed;
      width: ${SPOTLIGHT_RADIUS * 2.5}px;
      height: ${SPOTLIGHT_RADIUS * 2.5}px;
      border-radius: 50%;
      pointer-events: none;
      background: radial-gradient(circle,
        rgba(${GLOW_COLOR}, 0.10) 0%,
        rgba(${GLOW_COLOR}, 0.05) 20%,
        rgba(${GLOW_COLOR}, 0.025) 35%,
        rgba(${GLOW_COLOR}, 0.012) 55%,
        transparent 70%
      );
      z-index: 40;
      opacity: 0;
      transform: translate(-50%, -50%);
      mix-blend-mode: screen;
    `;
    document.body.appendChild(spotlight);

    const proximity = SPOTLIGHT_RADIUS * 0.5;
    const fadeDistance = SPOTLIGHT_RADIUS * 0.75;
    const tiles = () => grid.querySelectorAll<HTMLElement>(".bento-tile");

    const clearGlow = () =>
      tiles().forEach((tile) => tile.style.setProperty("--glow-intensity", "0"));

    const hideSpotlight = () => {
      gsap.to(spotlight, { opacity: 0, duration: 0.4, ease: "power2.out" });
      clearGlow();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = grid.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!inside) {
        hideSpotlight();
        return;
      }

      let minDistance = Infinity;
      tiles().forEach((tile) => {
        const r = tile.getBoundingClientRect();
        const centerX = r.left + r.width / 2;
        const centerY = r.top + r.height / 2;
        const distance = Math.max(
          0,
          Math.hypot(e.clientX - centerX, e.clientY - centerY) -
            Math.max(r.width, r.height) / 2
        );
        minDistance = Math.min(minDistance, distance);

        let intensity = 0;
        if (distance <= proximity) intensity = 1;
        else if (distance <= fadeDistance)
          intensity = (fadeDistance - distance) / (fadeDistance - proximity);

        tile.style.setProperty("--glow-x", `${((e.clientX - r.left) / r.width) * 100}%`);
        tile.style.setProperty("--glow-y", `${((e.clientY - r.top) / r.height) * 100}%`);
        tile.style.setProperty("--glow-intensity", intensity.toString());
        tile.style.setProperty("--glow-radius", `${SPOTLIGHT_RADIUS}px`);
      });

      gsap.to(spotlight, {
        left: e.clientX,
        top: e.clientY,
        duration: 0.12,
        ease: "power2.out",
      });

      const targetOpacity =
        minDistance <= proximity
          ? 0.35
          : minDistance <= fadeDistance
            ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.35
            : 0;

      gsap.to(spotlight, {
        opacity: targetOpacity,
        duration: targetOpacity > 0 ? 0.2 : 0.5,
        ease: "power2.out",
      });
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", hideSpotlight);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", hideSpotlight);
      clearGlow();
      gsap.killTweensOf(spotlight);
      spotlight.remove();
    };
  }, [interactive]);

  return (
    <div
      ref={gridRef}
      className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:h-[36rem] lg:grid-cols-[minmax(0,1.5fr)_minmax(220px,0.85fr)] lg:grid-rows-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
    >
      {/* Kiosk: the anchor tile — full left column, both rows, largest by
          design. The product stands bottom-center, grounded, at ~85% of
          the tile height. */}
      <TileShell
        copy={TILE_COPY.kiosk}
        revealed={revealed.kiosk}
        className="h-[22rem] md:col-span-2 md:h-[24rem] lg:col-span-1 lg:col-start-1 lg:row-span-2 lg:h-auto"
      >
        <div className="bento-tile-vignette pointer-events-none absolute inset-x-0 bottom-0 top-16 lg:top-20" />
        <div className="bento-tile-media absolute inset-x-0 bottom-0 top-16 flex items-end justify-center px-6 pb-5 lg:top-20">
          <Image
            src={kioskImage}
            alt={TILE_COPY.kiosk.alt}
            width={610}
            height={720}
            priority
            className="h-full w-auto object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)]"
          />
        </div>
      </TileShell>

      {/* VR: upper-right tile, on TileShell's split layout like the mobile
          tile — row 1 is the title block, row 2 is the visual region, so
          the person structurally cannot overlap the text. Inside row 2 the
          image is bottom-anchored and sized at 130% of the region's height
          (not the card's): the region's overflow-hidden crops away the
          source photo's transparent top margin while headset, head, and
          upper body stay in frame, with headroom below the title that
          scales with the region at every breakpoint. */}
      <TileShell
        copy={TILE_COPY.vr}
        revealed={revealed.vr}
        split
        className="h-64 md:h-60 lg:col-start-2 lg:row-start-1 lg:h-auto"
      >
        <div className="bento-tile-media relative min-h-0 overflow-hidden">
          <div className="bento-tile-vignette pointer-events-none absolute inset-0" />
          <Image
            src={vrImage}
            alt={TILE_COPY.vr.alt}
            width={1536}
            height={1024}
            className="absolute bottom-0 left-1/2 h-[115%] w-auto max-w-none -translate-x-1/2"
          />
        </div>
      </TileShell>

      {/* Mobile: lower-right tile, using TileShell's split layout — row 1
          is the real title block, row 2 is the visual region. The phone is
          sized directly against the row via an absolute positioning box
          (inset from the row's edges) rather than any percentage-height
          wrapper: absolute inset values always resolve against the row's
          real laid-out height, so the phone consumes the full available
          space and can never overlap the title or escape the card. */}
      <TileShell
        copy={TILE_COPY.mobile}
        revealed={revealed.mobile}
        split
        className="h-72 md:h-60 lg:col-start-2 lg:row-start-2 lg:h-auto"
      >
        <div className="bento-tile-media relative min-h-0 overflow-hidden">
          <div className="bento-tile-vignette pointer-events-none absolute inset-0" />
          <div className="absolute inset-x-4 top-3 bottom-3 flex items-center justify-center">
            <Image
              src={mobileImage}
              alt={TILE_COPY.mobile.alt}
              width={868}
              height={1813}
              className="h-full w-auto max-w-full -rotate-2 object-contain drop-shadow-[0_16px_30px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
      </TileShell>
    </div>
  );
}