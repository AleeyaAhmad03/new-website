"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Mail, Phone } from "lucide-react";
import SpotlightCard from "@/app/components/react-bits/SpotlightCard";
import { usePrefersReducedMotion } from "@/app/hooks/usePrefersReducedMotion";
import { cn } from "@/app/lib/utils";

export type LeadershipProfile = {
  id: "ceo" | "coo" | "cto";
  name: string;
  role: string;
  shortRole: string;
  image: string;
  description: string;
  email?: string;
  phone?: string;
  linkedin?: string;
};

export function LeadershipProfileCard({ profile }: { profile: LeadershipProfile }) {
  const [flipped, setFlipped] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const frontButtonRef = useRef<HTMLButtonElement>(null);
  const returnButtonRef = useRef<HTMLButtonElement>(null);
  const hasInteracted = useRef(false);
  const hasContact = Boolean(profile.email || profile.phone || profile.linkedin);

  useEffect(() => {
    if (!hasInteracted.current) return;
    const frame = requestAnimationFrame(() => {
      (flipped ? returnButtonRef : frontButtonRef).current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [flipped]);

  const showContact = () => {
    hasInteracted.current = true;
    setFlipped(true);
  };

  const showProfile = () => {
    hasInteracted.current = true;
    setFlipped(false);
  };

  return (
    <article
      aria-label={`${profile.role} profile`}
      className="group relative h-[560px] w-full rounded-[28px] transition-transform duration-300 motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1 motion-reduce:transition-none [perspective:1400px] sm:h-[580px] lg:h-[560px]"
    >
      <div
        className={cn(
          "relative h-full w-full",
          !reducedMotion &&
            "[transform-style:preserve-3d] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
          !reducedMotion && flipped && "[transform:rotateY(180deg)]"
        )}
      >
        <div
          aria-hidden={flipped}
          inert={flipped}
          className={cn(
            "absolute inset-0 overflow-hidden rounded-[28px]",
            !reducedMotion && "[backface-visibility:hidden]",
            reducedMotion && flipped && "hidden"
          )}
        >
          <SpotlightCard
            spotlightColor="rgba(255, 90, 78, 0.08)"
            className="h-full rounded-[28px] border border-[#141B2D]/10 bg-white shadow-[0_22px_55px_-38px_rgba(20,27,45,0.25)] transition-[border-color,box-shadow] duration-300 group-hover:border-[#FF5A4E]/40 group-hover:shadow-[0_25px_60px_-38px_rgba(255,90,78,0.22)]"
          >
            <button
              ref={frontButtonRef}
              type="button"
              onClick={showContact}
              aria-label={`View contact for ${profile.role}`}
              aria-expanded={flipped}
              tabIndex={flipped ? -1 : 0}
              className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#FF5A4E]"
            >
              <span className="relative block h-[340px] w-full shrink-0 overflow-hidden bg-[#F4F1EA]">
                <Image
                  src={profile.image}
                  alt={`Portrait supplied for the ${profile.role}`}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover object-[center_18%] transition-transform duration-500 motion-safe:group-hover:scale-[1.025] motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/80 to-transparent"
                />
              </span>
              <span className="flex min-h-0 flex-1 flex-col px-6 pb-6 pt-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5A4E]">
                  {profile.shortRole}
                </span>
                <span className="mt-2 text-[22px] font-semibold leading-tight tracking-[-0.03em] text-[#141B2D]">
                  {profile.name}
                </span>
                <span className="mt-1 text-sm font-medium text-[#141B2D]/70">{profile.role}</span>
                <span className="mt-3 text-sm leading-5 text-[#141B2D]/60">{profile.description}</span>
                <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-[#FF5A4E]">
                  View contact <ArrowUpRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
                </span>
              </span>
            </button>
          </SpotlightCard>
        </div>

        <div
          aria-hidden={!flipped}
          inert={!flipped}
          className={cn(
            "absolute inset-0 flex flex-col overflow-hidden rounded-[28px] border border-[#FF5A4E]/30 bg-[linear-gradient(145deg,#F4F1EA_0%,#ffffff_70%)] p-7 shadow-[0_22px_55px_-38px_rgba(20,27,45,0.25)] sm:p-8",
            !reducedMotion && "[backface-visibility:hidden] [transform:rotateY(180deg)]",
            reducedMotion && !flipped && "hidden"
          )}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF5A4E]">
            {profile.shortRole}
          </p>
          <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] text-[#141B2D]">
            {profile.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#141B2D]/70">{profile.role}</p>

          <div className="mt-10 border-t border-[#141B2D]/10 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#141B2D]/60">Contact</p>
            {hasContact ? (
              <div className="mt-5 space-y-4 text-sm font-medium text-[#141B2D]/80">
                {profile.email && (
                  <a className="flex items-center gap-3 hover:text-[#FF5A4E] focus-visible:outline-[#FF5A4E]" href={`mailto:${profile.email}`}>
                    <Mail aria-hidden="true" className="h-4 w-4 shrink-0" /> {profile.email}
                  </a>
                )}
                {profile.phone && (
                  <a className="flex items-center gap-3 hover:text-[#FF5A4E] focus-visible:outline-[#FF5A4E]" href={`tel:${profile.phone}`}>
                    <Phone aria-hidden="true" className="h-4 w-4 shrink-0" /> {profile.phone}
                  </a>
                )}
                {/*{profile.linkedin && (
                  <a className="flex items-center gap-3 hover:text-blue-700 focus-visible:outline-blue-600" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin aria-hidden="true" className="h-4 w-4 shrink-0" /> {profile.name}
                  </a>
                )}*/}
              </div>
            ) : (
              <p className="mt-5 max-w-xs text-base leading-7 text-[#141B2D]/70">
                Contact details pending approval.
              </p>
            )}
          </div>

          <button
            ref={returnButtonRef}
            type="button"
            onClick={showProfile}
            tabIndex={flipped ? 0 : -1}
            className="mt-auto inline-flex w-fit items-center gap-2 rounded-md py-2 text-sm font-semibold text-[#FF5A4E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A4E]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.7} />
            Return to profile
          </button>
        </div>
      </div>
    </article>
  );
}
