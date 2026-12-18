"use client";

import { useEffect, useState } from "react";

export default function ClosedLoopMethodology() {
{/*Loop Data*/}
const stats = [
    {
    value: "Detect",
    description: "Kiosk, facial scan, Sihat Chat",
    image: "/detect.jpeg",
    },
    {
    value: "Triage",
    description: "AI risk engine sorts by urgency",
    image: "/triage.jpeg",
    },
    {
    value: "Intervene",
    description: "1 of 6 care programmes activated",
    image: "/intervene.jpeg",
    },
    {
    value: "Monitor",
    description: "Ongoing tracking over time",
    image: "/monitor.jpeg",
    },
    {
    value: "Measure",
    description: "Results reported back to leadership",
    image: "/measure.jpeg",
    },
];

const [activeStep, setActiveStep] = useState(0);

    useEffect(() => {
    const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % stats.length);
    }, 1500);

    return () => clearInterval(interval);
    }, []);

const size = 700;
const center = size / 2;
const radius = 300;

const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

const loopRadius = isMobile ? radius * 0.78 : radius;

const activeStroke = isMobile ? 5.5 : 7;
const inactiveStroke = isMobile ? 4.5 : 5;

return (
    <section data-navbar-theme="dark" className="w-full bg-[#141B2D] py-24">
    <div className="mx-auto max-w-7xl px-6 text-center">

{/*Title*/}
    <h2 className="mb-10 max-w-7xl text-3xl font-semibold tracking-tight text-[#F4F1EA] lg:text-5xl">
        Closed-Loop Methodology
    </h2>

    <p className="mb-10 max-w-7xl text-lg leading-relaxed text-[#F4F1EA]/75 text-center">
        Most platforms stop after detection. Sihat AI continues guiding users through a continuous health cycle.
    </p>

    </div>

{/*Loop Image and Animation*/}
    <div className="relative mx-auto mt-20 aspect-square w-full max-w-[700px]">

    <svg className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${size} ${size}`}>

    <defs>
        <linearGradient
            id="loopGradient"
            x1="0%" y1="0%" x2="100%" y2="100%" >

        <stop offset="0%" stopColor="#FF5A4E"/>
        <stop offset="100%" stopColor="#F4F1EA" />
        
        </linearGradient>

        <marker
            id="arrow"
            markerWidth="14" markerHeight="14" refX="8" refY="7" orient="auto" markerUnits="userSpaceOnUse">

        <path
            d="M0,0 L14,7 L0,14 Z"
            fill="#FF5A4E"/>

        </marker>
    </defs>

    {stats.map((_, index) => {

    const startAngle = (360 / stats.length) * index - 90;
    const endAngle = (360 / stats.length) * (index + 1) - 90;

    const loopGap = isMobile ? 20 : 24;

    const adjustedStart = startAngle + loopGap;
    const adjustedEnd = endAngle - loopGap;

    const x1 = center + loopRadius * Math.cos((adjustedStart * Math.PI) / 180);
    const y1 = center + loopRadius * Math.sin((adjustedStart * Math.PI) / 180);
    const x2 = center + loopRadius * Math.cos((adjustedEnd * Math.PI) / 180);
    const y2 = center + loopRadius * Math.sin((adjustedEnd * Math.PI) / 180);

    return (
        <path
        key={index}
        d={`M ${x1} ${y1} A ${loopRadius} ${loopRadius} 0 0 1 ${x2} ${y2}`}
        fill="none"
        stroke={activeStep === index ? "url(#loopGradient)" : "#F4F1EA"}
        strokeOpacity={activeStep === index ? 1 : 0.22}
        strokeWidth={activeStep === index ? activeStroke : inactiveStroke}
        strokeLinecap="round"
        strokeDasharray="12 35"
        markerEnd="url(#arrow)"
        className="transition-all duration-700">
        
        {activeStep === index && (
        <animate
            attributeName="stroke-dashoffset"
            from="40" to="0" dur="1s" repeatCount="1"/>
        )}
        </path>
   );
                    })}
    </svg>

{/* Title in the Loop */}
<div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
    <h3 className="text-xl font-bold text-[#F4F1EA] sm:text-3xl md:text-4xl">
        Sihat AI
    </h3>

    <p className="mt-1 bg-gradient-to-r from-[#FF5A4E] to-[#F4F1EA] bg-clip-text text-sm font-bold text-transparent sm:mt-2 sm:text-lg md:text-2xl">
        Closes the Loop
    </p>
</div>


{/*Images around the Loop*/}
    {stats.map((item, index) => {
        const angle = (360 / stats.length) * index - 90;

        const x = center + loopRadius * Math.cos((angle * Math.PI) / 180);
        const y = center + loopRadius * Math.sin((angle * Math.PI) / 180);

        return (
        <div
            key={item.value}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
                left: `${(x / size) * 100}%`,
                top: `${(y / size) * 100}%`,
            }}>
        
        <div className="w-32 sm:w-36 md:w-44 text-center">

        <div className={`mx-auto h-22 w-22 sm:h-24 sm:w-24 md:h-32 md:w-32 overflow-hidden rounded-full border border-[#F4F1EA]/20 bg-[#F4F1EA] transition-all duration-700
            ${activeStep === index ? "scale-110 ring-4 ring-[#FF5A4E] shadow-[0_0_40px_rgba(255,90,78,0.45)]" : "opacity-60 hover:opacity-100 hover:scale-105"}`}
        >
    <img
        src={item.image}
        alt={item.value}
        className="h-full w-full object-cover"/>

    </div>
        <h3 className="mt-2 text-sm sm:text-xl md:text-2xl font-bold text-[#F4F1EA]">
            {item.value}
        </h3>

        <p className="mt-1 text-xs sm:text-sm text-[#F4F1EA]/75">
            {item.description}
        </p>
    </div>
    </div>
    );
})}
    </div>
</section>
);
}