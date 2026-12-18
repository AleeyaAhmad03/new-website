import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

const easeOut = [0.16, 1, 0.3, 1] as const;

export interface ContactInfo {
  Icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

export function ContactInfoCard({ info, index }: { info: ContactInfo; index: number }) {
  const { Icon, label, value, href } = info;
  const Wrapper = href ? 'a' : 'div';
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: 0.15 + index * 0.1, ease: easeOut }}
      whileHover={{ y: -4 }}
      className="block"
    >
      <Wrapper
        {...(href ? { href } : {})}
        className="group flex items-center gap-4 rounded-2xl border border-sky-400/15 bg-white/[0.04] p-4 backdrop-blur-xl transition-colors hover:border-sky-400/40 hover:bg-white/[0.07]"
      >
        <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/20 transition-all group-hover:bg-sky-500/25 group-hover:ring-sky-400/40">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
          <p className="truncate text-sm font-semibold text-white">{value}</p>
        </div>
      </Wrapper>
    </motion.div>
  );
}