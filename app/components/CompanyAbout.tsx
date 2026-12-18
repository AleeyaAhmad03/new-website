import Image from "next/image";

const focusItems = [
  { title: "AI & Data", description: "Turning data into meaningful health insights.", icon: (<Image src="/ai-data.png" alt="AI & Data" width={50} height={35} className="object-contain" />), },
  { title: "Preventive Care", description: "Enabling early detection for healthier tomorrows.", icon: (<Image src="/prevent-care.png" alt="Preventive Care" width={50} height={35} className="object-contain" />), },
  { title: "Better Lives", description: "Building healthier people and stronger communities.", icon: (<Image src="/better-lives.png" alt="Better Lives" width={50} height={35} className="object-contain" />), },
];

export default function AboutLogo() {
  return (
    <main className="min-h-screen overflow-hidden bg-primary-foreground text-[#102d4d]">
      <section className="relative overflow-hidden">
        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col px-6 py-12 sm:py-14 lg:min-h-screen lg:px-12 lg:py-20">

          <div className="grid grid-cols-1 gap-10 lg:flex-1 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-10">

            {/* Left Content */}
            <div className="relative z-10 min-w-0 max-w-xl">

              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#58a6ff]">
                <span className="h-px w-8 bg-[#58a6ff]/70" /> Who We Are
              </div>

              <h1 className="mt-7 w-full text-[clamp(2.2rem,8vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-foreground lg:text-[clamp(2.75rem,4.8vw,4.75rem)] lg:leading-[0.98]">
                <span className="block">The Minds Behind Sihat AI </span>
              </h1>

              <h2 className="mt-5 text-left text-lg font-medium leading-relaxed text-[#24486c] sm:text-xl"> Sihat Tech - Healthcare & Preventive Wellness </h2>

              <p className="mt-8 text-sm font-bold tracking-[0.25em] text-[#58a6ff] sm:text-[13px] sm:tracking-[0.32em]"> HEALTHIER TODAY. SMARTER TOMORROW. </p>

          {/* Description */}
          <div className="mt-8 text-justify w-full space-y-5 text-sm leading-7 text-neutral-500 sm:text-base">
            <p>Sihat Tech Sdn Bhd is a wholly owned subsidiary of COEXRT AI, dedicated entirely to the future of preventive health technology. </p>
            <p>COEXRT AI: A Malaysian technology leader building the nation&apos;s next generation AI, Extended Reality (XR), and digital transformation ecosystems to empower governments, industries, and communities. </p>
            <p>Sihat Tech Sdn Bhd: Carrying COEXRT&apos;s full enterprise capability into health by turning periodic screening into continuous, data-driven care. </p>
          </div>
        </div>

            {/* Right Content */}
            <div className="relative flex flex-col items-center justify-center lg:order-2 lg:min-h-[680px]">

              {/* Background Glow */}
              <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-cyan-200/20 blur-[120px]" />
              <div className="relative w-full max-w-[700px]">

                <div className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#58a6ff]">
                  <div className="h-px w-8 bg-[#58a6ff]/70" />
                  <span> Our Connection </span>
                </div>

                {/* COEXRT AI */}
                <div className="relative flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-5">

                  <div className="relative z-10 flex h-[125px] w-full shrink-0 items-center justify-center rounded-[28px] border border-[#58a6ff]/30 bg-white shadow-[0_10px_30px_rgba(88,166,255,0.12)] sm:w-[180px]">
                    <Image src="/coexrt.png" alt="COEXRT AI" width={110} height={110} className="h-[95px] w-[95px] object-contain" />
                  </div>

                  <div className="flex min-h-[125px] flex-1 items-center rounded-[24px] border border-[#58a6ff]/20 bg-gradient-to-r from-white via-white/90 to-[#f4faff] px-5 py-5 shadow-[0_10px_30px_rgba(30,100,160,0.06)] sm:h-[125px] sm:px-7">
                    <div className="flex flex-col">
                      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                        <h3 className="text-lg font-semibold tracking-tight text-[#123d62]"> COEXRT AI </h3>

                        <span className="rounded-full border border-[#58a6ff]/20 bg-[#58a6ff]/5 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#428edb]"> Parent Company </span>
                      </div>
                      <p className="mt-2 sm:text-base leading-6 text-neutral-500"> AI, XR & Digital Transformation </p>
                    </div>
                  </div>
                </div>

                {/* Middle Connection */}
                <div className="relative flex h-12 w-full items-center justify-center sm:h-12 sm:justify-start">

                  {/* Desktop connection */}
                  <div className="hidden h-full w-[180px] items-center justify-center sm:flex">
                    <div className="flex h-full flex-col items-center">
                      <div className="h-4 w-px bg-gradient-to-b from-[#58a6ff]/50 to-[#58a6ff]/20" />

                      <div className="h-4 w-4 rounded-full border border-[#58a6ff]/50 bg-white shadow-[0_3px_10px_rgba(88,166,255,0.12)]" />

                      <div className="h-4 w-px bg-gradient-to-b from-[#58a6ff]/20 to-[#58a6ff]/50" />
                    </div>
                  </div>

                  {/* Mobile connection */}
                  <div className="flex h-full flex-col items-center sm:hidden">
                    <div className="h-4 w-px bg-gradient-to-b from-[#58a6ff]/50 to-[#58a6ff]/20" />

                    <div className="h-4 w-4 rounded-full border border-[#58a6ff]/50 bg-white shadow-[0_3px_10px_rgba(88,166,255,0.12)]" />

                    <div className="h-4 w-px bg-gradient-to-b from-[#58a6ff]/20 to-[#58a6ff]/50" />
                  </div>

                </div>

                {/* SIHAT TECH */}
                <div className="relative flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-5">

                  <div className="relative z-10 flex h-[125px] w-full shrink-0 items-center justify-center rounded-[28px] border border-[#58a6ff]/30 bg-white shadow-[0_10px_30px_rgba(88,166,255,0.12)] sm:w-[180px]">
                    <Image src="/sihattech.png" alt="Sihat Tech" width={110} height={110} className="h-[95px] w-[95px] object-contain" />
                  </div>

                  <div className="flex min-h-[125px] flex-1 items-center rounded-[24px] border border-[#58a6ff]/20 bg-gradient-to-r from-white via-white/90 to-[#f4faff] px-5 py-5 shadow-[0_10px_30px_rgba(30,100,160,0.06)] sm:h-[125px] sm:px-7">
                    <div className="flex flex-col">
                      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                        <h3 className="text-lg font-semibold tracking-tight text-[#123d62]"> Sihat Tech Sdn. Bhd. </h3>

                        <span className="rounded-full border border-[#58a6ff]/20 bg-[#58a6ff]/5 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#428edb]"> Subsidiary Company </span>
                      </div>

                      <p className="mt-2 sm:text-base leading-6 text-neutral-500"> Preventive Care </p>
                    </div>
                  </div>
                </div>

                {/* Sihat AI Connection */}
                <div className="mt-6 border-l-2 border-[#58a6ff]/30 pl-4 sm:mt-7">
                  <p className="font-semibold leading-7 text-[#24486c] sm:text-base">
                    Sihat Tech builds the technology.
                  </p>

                  <p className="mt-2 max-w-[520px] leading-7 text-neutral-500 sm:text-base">
                    Sihat AI brings smarter preventive care to life.
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* WHAT WE OFFER */}
          <div className="col-span-full mt-8 w-full max-w-[1100px] lg:mr-auto">

            <div className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#58a6ff]">
              <div className="h-px w-8 bg-[#58a6ff]/70" />
              <span>What We Offer</span>
            </div>

            {/* Responsive Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {focusItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[22px] border border-[#58a6ff]/20 bg-white/70 p-5 text-center shadow-[0_10px_30px_rgba(30,100,160,0.06)] backdrop-blur-xl"
                >

                  <div className="mb-4 flex justify-center"> {item.icon} </div>

                  <h3 className="text-base font-semibold tracking-tight text-[#123d62]"> {item.title} </h3>

                  <p className="mt-2 leading-7 text-neutral-500 sm:text-base"> {item.description} </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}