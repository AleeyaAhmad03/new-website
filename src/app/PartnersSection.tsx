import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { PartnerMarquee } from './PartnerMarquee';

const easeOut = [0.16, 1, 0.3, 1] as const;

export function PartnersSection() {
  return (
    <section
      id="partners-showcase"
      data-navbar-theme="dark"
      className="relative overflow-hidden bg-[#020617] py-16 sm:py-24 lg:py-32"
    >
      {/* Background — identical language to the Contact section */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="bg-grid-dark absolute inset-0 opacity-[0.12]"
          style={{
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />

        <motion.div
          className="absolute -right-40 top-0 h-[280px] w-[280px] rounded-full bg-[#2563EB] opacity-18 blur-[100px] sm:h-[400px] sm:w-[400px] sm:blur-[130px] lg:h-[520px] lg:w-[520px] lg:blur-[160px]"
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -left-40 bottom-0 h-[260px] w-[260px] rounded-full bg-[#06142B] opacity-55 blur-[100px] sm:h-[380px] sm:w-[380px] sm:blur-[130px] lg:h-[480px] lg:w-[480px] lg:blur-[160px]"
          animate={{ y: [0, -30, 0], x: [0, 30, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute left-1/3 top-1/2 h-[180px] w-[180px] rounded-full bg-sky-500 opacity-10 blur-[80px] sm:h-[240px] sm:w-[240px] sm:blur-[100px] lg:h-[300px] lg:w-[300px] lg:blur-[120px]"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        />

        {PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-sky-400"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
            animate={{ y: [0, -24, 0], opacity: [0, 0.5, 0] }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="container-px relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            Trusted Network
          </span> */}
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:mt-6 sm:text-4xl lg:text-5xl">
            Our <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">Partners</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400 sm:mt-5 sm:text-lg">
            Sihat AI collaborates with government agencies, healthcare providers, universities,
            research institutions, corporate organizations, and technology partners to build a
            connected preventive healthcare ecosystem powered by AI.
          </p>
        </motion.div>

        {/* Logo marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeOut }}
          className="mt-10 sm:mt-16"
        >
          <PartnerMarquee />
        </motion.div>
      </div>
    </section>
  );
}

const PARTICLES = [
  { x: 12, y: 22, size: 3, duration: 6, delay: 0 },
  { x: 30, y: 68, size: 2, duration: 7, delay: 1 },
  { x: 48, y: 32, size: 4, duration: 8, delay: 2 },
  { x: 65, y: 76, size: 2, duration: 6.5, delay: 0.5 },
  { x: 80, y: 26, size: 3, duration: 7.5, delay: 1.5 },
  { x: 90, y: 62, size: 2, duration: 6, delay: 2.5 },
  { x: 20, y: 86, size: 3, duration: 8, delay: 3 },
  { x: 72, y: 48, size: 2, duration: 7, delay: 0.8 },
];