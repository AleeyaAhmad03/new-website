"use client";

import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type PropsWithChildren,
  type PointerEvent as ReactPointerEvent,
} from "react";

interface SpotlightCardProps extends PropsWithChildren {
  className?: string;
  spotlightColor?: string;
}

/**
 * Adapted from React Bits' SpotlightCard (TypeScript + Tailwind variant).
 * Pointer coordinates are written to CSS variables instead of React state so
 * cursor movement does not trigger a component render on every frame.
 */
const SpotlightCard = forwardRef<HTMLDivElement, SpotlightCardProps>(
  ({ children, className = "", spotlightColor = "rgba(56, 189, 248, 0.16)" }, ref) => {
    const localRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => localRef.current as HTMLDivElement);

    const setSpotlight = (x: number, y: number, opacity: number) => {
      const card = localRef.current;
      if (!card) return;
      card.style.setProperty("--spotlight-x", `${x}px`);
      card.style.setProperty("--spotlight-y", `${y}px`);
      card.style.setProperty("--spotlight-opacity", `${opacity}`);
    };

    const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
      const rect = localRef.current?.getBoundingClientRect();
      if (!rect) return;
      setSpotlight(event.clientX - rect.left, event.clientY - rect.top, 1);
    };

    const handleFocus = () => {
      const rect = localRef.current?.getBoundingClientRect();
      if (!rect) return;
      setSpotlight(rect.width / 2, rect.height / 2, 1);
    };

    const handleBlur = () => setSpotlight(0, 0, 0);

    return (
      <div
        ref={localRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerMove}
        onPointerLeave={handleBlur}
        onFocusCapture={handleFocus}
        onBlurCapture={handleBlur}
        className={`relative overflow-hidden ${className}`}
        style={
          {
            "--spotlight-x": "50%",
            "--spotlight-y": "50%",
            "--spotlight-opacity": 0,
          } as CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[var(--spotlight-opacity)] transition-opacity duration-500 ease-out"
          style={{
            background: `radial-gradient(circle at var(--spotlight-x) var(--spotlight-y), ${spotlightColor}, transparent 72%)`,
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    );
  }
);

SpotlightCard.displayName = "SpotlightCard";

export default SpotlightCard;
