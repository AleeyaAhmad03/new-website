import { Inter } from "next/font/google";
import Navbar from "./navbar";
import Footer from "./footer";
import SihatAIEcosystem from "./pillar";
import { Hero } from "./components/Hero";
/**
 * Colour system (2 + 1 odd):
 *   Ink Navy       #141B2D  -> primary (text, dark surfaces)
 *   Pearl White    #F4F1EA  -> secondary (backgrounds, cards)
 *   Electric Coral #FF5A4E  -> the odd colour (accents, CTAs, highlights)
 */

const display = Inter({
  weight: "600",
  subsets: ["latin"],
  display: "swap",
});

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#F4F1EA]">
      <style>{`
        @keyframes floatA { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.12); } }
        @keyframes floatB { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-50px,30px) scale(1.08); } }
        @keyframes riseIn { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes pulseRing { 0% { transform: scale(.9); opacity: .55; } 100% { transform: scale(1.35); opacity: 0; } }
        @keyframes ecg { to { stroke-dashoffset: 0; } }
        .blob-a { animation: floatA 12s ease-in-out infinite; }
        .blob-b { animation: floatB 14s ease-in-out infinite; }
        .bob { animation: bob 6s ease-in-out infinite; }
        .ring { animation: pulseRing 3.2s ease-out infinite; }
        .ring2 { animation-delay: 1.6s; }
        .ecg-line { stroke-dasharray: 600; stroke-dashoffset: 600; animation: ecg 2.4s ease-out .8s forwards; }
        .rise { opacity: 0; animation: riseIn .8s cubic-bezier(.2,.7,.2,1) forwards; }
        .d1 { animation-delay: .1s; } .d2 { animation-delay: .25s; } .d3 { animation-delay: .4s; } .d4 { animation-delay: .55s; } .d5 { animation-delay: .7s; }
        @media (prefers-reduced-motion: reduce) {
          .blob-a,.blob-b,.bob,.ring,.rise { animation: none; opacity: 1; }
          .ecg-line { animation: none; stroke-dashoffset: 0; }
        }
      `}</style>

      {/* Sticky Navbar */}
      <div className="sticky top-0 z-50 w-full">
        <Navbar />
      </div>

      {/* Hero */}
      <section
        id="platform"
        className="relative z-10 flex min-h-[calc(100vh-80px)] scroll-mt-24 items-center overflow-hidden bg-[#F4F1EA] px-5 sm:px-8 lg:px-[60px]"
      >
        {/* Background layers */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src="/project_animation.gif"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-[#F4F1EA]/80" />

          {/* Floating colour blobs */}
          <div className="blob-a absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[#FF5A4E]/20 blur-[110px]" />
          <div className="blob-b absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-[#141B2D]/15 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:py-24">
          {/* Left: copy */}
          <div className="flex flex-col items-start text-left">

            {/* Headline */}
            <h1
              className={`${display.className} rise d2 mt-6 text-[clamp(2.8rem,7.5vw,6.5rem)] uppercase leading-[0.95] tracking-[-0.03em] text-[#141B2D]`}
            >
              AI Health Tech
              <br />
              <span className="relative inline-block">
                Solution
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 h-[0.14em] w-full text-[#FF5A4E]"
                >
                  <path
                    d="M2 9 C 60 1, 120 1, 150 6 S 250 12, 298 3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="rise d3 mt-8 max-w-[560px] text-base leading-relaxed text-[#141B2D]/80 sm:text-lg">
              A Malaysian technology company advancing AI, Extended Reality
              (XR) and Digital Transformation, building AI-powered healthtech
              solutions that enhance healthcare, preventive wellness, and
              digital experiences.
            </p>

            {/* CTAs */}
            <div className="rise d4 mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#video"
                className="group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#FF5A4E] bg-[#FF5A4E] px-8 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_10px_30px_-10px_rgba(255,90,78,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#141B2D] hover:bg-[#141B2D] hover:text-white sm:text-base"
              >
                Learn More
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#ecosystem"
                className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-[#141B2D] bg-transparent px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#141B2D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#141B2D] hover:text-white sm:text-base"
              >
                Explore ecosystem
              </a>
            </div>
          </div>

          {/* Right: hero visual */}
          <div className="rise d3 relative mx-auto flex w-full max-w-[520px] items-center justify-center">
            {/* Pulse rings */}
            <span className="ring absolute h-[78%] w-[78%] rounded-full border border-[#FF5A4E]/50" />
            <span className="ring ring2 absolute h-[78%] w-[78%] rounded-full border border-[#FF5A4E]/40" />

            <svg
              viewBox="0 0 400 480"
              role="img"
              aria-label="Glass droplet with a heartbeat line"
              className="bob relative h-auto w-full drop-shadow-[0_40px_50px_rgba(20,27,45,0.25)]"
            >
              <defs>
                <linearGradient id="dropBody" x1="0.2" y1="0" x2="0.8" y2="1">
                  <stop offset="0%" stopColor="#2A3350" />
                  <stop offset="55%" stopColor="#141B2D" />
                  <stop offset="100%" stopColor="#FF5A4E" />
                </linearGradient>
                <radialGradient id="dropGlow" cx="0.5" cy="1" r="0.7">
                  <stop offset="0%" stopColor="#FF5A4E" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FF5A4E" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <clipPath id="dropClip">
                  <path d="M200 30 C 200 30, 70 190, 70 305 C 70 385, 128 440, 200 440 C 272 440, 330 385, 330 305 C 330 190, 200 30, 200 30 Z" />
                </clipPath>
              </defs>

              {/* Drop body */}
              <path
                d="M200 30 C 200 30, 70 190, 70 305 C 70 385, 128 440, 200 440 C 272 440, 330 385, 330 305 C 330 190, 200 30, 200 30 Z"
                fill="url(#dropBody)"
              />
              <g clipPath="url(#dropClip)">
                <ellipse cx="200" cy="450" rx="170" ry="120" fill="url(#dropGlow)" />
                {/* Heartbeat line */}
                <path
                  className="ecg-line"
                  d="M60 320 H140 L160 270 L190 380 L215 240 L238 335 L252 320 H340"
                  fill="none"
                  stroke="#F4F1EA"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Glass highlights */}
              <path
                d="M122 250 C 112 290, 112 330, 128 366"
                fill="none"
                stroke="url(#shine)"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <ellipse cx="228" cy="150" rx="10" ry="26" transform="rotate(25 228 150)" fill="#fff" opacity="0.35" />
              <path
                d="M200 30 C 200 30, 70 190, 70 305 C 70 385, 128 440, 200 440 C 272 440, 330 385, 330 305 C 330 190, 200 30, 200 30 Z"
                fill="none"
                stroke="#F4F1EA"
                strokeOpacity="0.35"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Scroll target for the "Explore ecosystem" button */}
      <div id="ecosystem" className="scroll-mt-24">
        <SihatAIEcosystem />
      </div>
<Hero />
      {/* Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}