import { motion } from 'framer-motion';
import type { Partner, PartnerCategory } from '@/app/components/PartnersData';

const CATEGORY_COLOR: Record<PartnerCategory, string> = {
  Government: 'hover:border-sky-400/70',
  Healthcare: 'hover:border-rose-400/70',
  University: 'hover:border-indigo-400/70',
  Corporate: 'hover:border-amber-400/70',
  Technology: 'hover:border-emerald-400/70',
  Wellness: 'hover:border-cyan-400/70',
};

export function PartnerLogoCard({ partner }: { partner: Partner }) {
  const { name, category, imageSrc, Icon } = partner;
  const accent = CATEGORY_COLOR[category];
  return (
    <motion.div
      whileHover={{ y: -6,}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`border relative flex h-40 w-72 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.03] ${accent} px-8 py-8 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:shadow-[0_10px_40px_rgba(56,189,248,0.15)] sm:h-48 sm:w-80 sm:rounded-3xl sm:px-10 sm:py-10`}
    >

    {/* Blue glow on hover
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-blue-500/10" />
        <div className="absolute -inset-px rounded-xl ring-1 ring-sky-400/50 sm:rounded-2xl" />
        <div className="absolute -top-10 left-1/2 h-20 w-40 -translate-x-1/2 rounded-full bg-sky-500/25 blur-2xl" />
      </div>
    */}

      <div className="relative flex flex-col items-center gap-4 sm:gap-5">
        {imageSrc ? (
          // Real logo (SVG/PNG/JPG/WebP) — object-contain preserves aspect ratio.
          <div className={`flex h-24 w-24 items-center justify-center rounded-full bg-white ring-1 ring-white/10 backdrop-blur-md transition-all duration-500 group-hover:bg-white sm:h-24 sm:w-24`}>
            <img
              src={imageSrc}
              alt={name}
              loading="lazy"
              className="h-full w-full object-contain p-3 brightness-110 contrast-125 transition-all duration-500 group-hover:scale-105 group-hover:brightness-125"
            />
        </div>
        ) : Icon ? (
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.03] text-slate-500 grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:bg-white/[0.06] group-hover:text-current sm:h-14 sm:w-14">
            <span className={accent}>
              <Icon className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={1.8} />
            </span>
          </span>
        ) : null}
        <span className="text-center text-[11px] font-semibold leading-tight text-slate-400 transition-colors duration-500 group-hover:text-white sm:text-xs">
          {name}
        </span>
      </div>
    </motion.div>
  );
}