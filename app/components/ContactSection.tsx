'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { ContactForm } from './ContactForm';

type ContactInfo = {
  Icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
};

function ContactInfoCard({ info, index }: { info: ContactInfo; index: number }) {
  const { Icon, label, value, href } = info;
  const cardContent = (
    <div className="rounded-2xl border border-slate-800/70 bg-white/5 p-4 text-slate-200 transition hover:border-sky-400/40 hover:bg-white/10 sm:rounded-3xl sm:p-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300 sm:h-11 sm:w-11 sm:rounded-2xl">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-100">{label}</p>
          <p className="mt-1 break-words text-sm text-slate-400">{value}</p>
        </div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer" data-index={index} className="block">
      {cardContent}
    </a>
  ) : (
    <div data-index={index}>{cardContent}</div>
  );
}

const easeOut = [0.16, 1, 0.3, 1] as const;

const SIHAT_ADDRESS =
  'No.16A, Jalan PS 9/1, Taman Prima Selayang KM15 off Jalan Ipoh 68100 Batu Caves Selangor, Malaysia';

const CONTACT_INFO: ContactInfo[] = [
  { Icon: Mail, label: 'Email', value: 'info@sihat-ai.com', href: 'mailto:info@sihat-ai.com' },
  { Icon: Phone, label: 'Phone', value: '+6011-7513 0131', href: 'tel:+601175130131' },
  {
    Icon: MapPin,
    label: 'Address',
    value: SIHAT_ADDRESS,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SIHAT_ADDRESS)}`,
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      data-navbar-theme="dark"
      className="relative overflow-hidden bg-[#020617] py-16 sm:py-24 lg:py-32"
    >
      {/* Seamless continuation of the Medical Blue + Black theme */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="bg-grid-dark absolute inset-0 opacity-[0.12]"
          style={{
            maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          }}
        />

        <motion.div
          className="absolute -right-40 top-0 h-[320px] w-[320px] rounded-full bg-[#2563EB] opacity-18 blur-[120px] sm:h-[420px] sm:w-[420px] sm:blur-[140px] lg:h-[520px] lg:w-[520px] lg:blur-[160px]"
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -left-40 bottom-0 h-[300px] w-[300px] rounded-full bg-[#06142B] opacity-55 blur-[120px] sm:h-[400px] sm:w-[400px] sm:blur-[140px] lg:h-[480px] lg:w-[480px] lg:blur-[160px]"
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

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Transform{' '}
              <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                Preventive Healthcare?
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400 sm:mt-5 sm:text-lg">
              Whether you&apos;re a healthcare provider, employer, university, government agency, or
              technology partner, we&apos;d love to explore how Sihat AI can help improve health outcomes
              through AI-powered preventive healthcare.
            </p>

            {/* Quick contact info cards */}
            <div className="mt-8 grid w-full gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4">
              {CONTACT_INFO.map((info, i) => (
                <ContactInfoCard key={info.label} info={info} index={i} />
              ))}

{/* Start your healthier journey — links out to the user portal */}
              <a
                href="https://user.sihat-ai.com"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-sky-400/30 bg-gradient-to-br from-sky-500/10 to-indigo-500/10 p-4 text-slate-200 transition hover:border-sky-400/50 hover:from-sky-500/15 hover:to-indigo-500/15 sm:rounded-3xl sm:p-5"
              >
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 sm:h-16 sm:w-16">
                  <Image
                    src="/qr-user-portal.svg"
                    alt="QR code to user.sihat-ai.com"
                    width={56}
                    height={56}
                    className="h-full w-full"
                  />
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1 text-sm font-semibold text-slate-100">
                    Start your healthier journey here
                    <ArrowUpRight className="h-3.5 w-3.5 flex-shrink-0 text-sky-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                  <p className="mt-1 text-sm text-sky-300">Scan or visit user.sihat-ai.com</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right column — form */}
          <div className="mx-auto w-full max-w-lg lg:ml-auto lg:mr-0">
            <ContactForm />
          </div>
        </div>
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