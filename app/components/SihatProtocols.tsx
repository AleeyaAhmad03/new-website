"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProtocolModal from "@/app/components/ProtocolModal";

export default function SixProtocols() {

const stats = [
  {
    value: "Sihat Cardio",
    description: "Cardiovascular Health",
    image: "/sihatcardio.jpeg",
    title: "Hypertension Management Programme",

    duration: "12 Weeks",

    entryCriteria: [
      "Systolic BP ≥ 130 mmHg on 2 consecutive kiosk readings (72h apart)",
      "Single reading ≥ 160 mmHg - immediate P1 priority triage",
      "Known hypertension history flagged via Sihat Chat onboarding", 
    ],

    clinicalTeam: [
      "GP (teleconsult lead)",
      "Registered Dietitian",
      "Sihat AI Engine", 
    ],

    careJourney: [
      "Kiosk BP flag → auto triage alert",
      "GP teleconsult within 48 hours",
      "Individualised care plan uploaded",
      "Weekly kiosk BP monitoring",
      "Fortnightly Sihat Chat adherence check",
      "Month 1 dietitian session - DASH diet",
      "Month 2 GP review - medication efficacy",
      "Month 3 - 12-week outcome assessment", 
    ],

    escalationPathways: [
      "BP ≥ 160 mmHg → same-day GP consult",
      "BP ≥ 180 mmHg → emergency protocol",
      "No improvement at 8 weeks cardiology referral", 
    ],

    clinicalTarget: [
      "Systolic BP below 130 mmHg ≥ 70% of enrolled cohort at 12-week review", 
    ],

    successMetrics: [
      "BP reduction below 130 mmHg (% at 12-weeks)",
      "Medication adherence rate" 
    ],

    liveEvidence: [
      "84 cases - PDRM Bukit (Feb-Apr 2026)", 
    ],
  },

  {
    value: "Sihat Metro",
    description: "Metabolic and Diabetes Risk",
    image: "/sihatmetro.jpeg",

    title: "Diabetes and Metabolic Management Programme",

    duration: "16 Weeks",

    entryCriteria: [
      "Fasting glucose ≥ 5.6 mmol/L from kiosk blood glucose reading",
      "HbA1c equivalent flag from Sihat AI metabolic risk algorithm",
      "Self-reported pre-diabetes or Type 2 diagnosis via Sihat Chat", 
    ],

    clinicalTeam: [
      "GP with metabolic health experience",
      "Registered Dietitian (diabetes-specific)",
      "Sihat AI Engine",
    ],

    careJourney: [
      "Glucose flag → P2 triage alert",
      "GP teleconsult within 72 hours",
      "Dietitian intake — glycaemic meal plan",
      "Fortnightly kiosk glucose monitoring",
      "Month 1 dietary check-in via Sihat Chat",
      "Month 2 GP review — metabolic trajectory",
      "Month 3 combined GP + dietitian review",
      "Month 4 GP — 16-week final assessment",
    ],

    escalationPathways: [
      "Glucose ≥ 7.0 mmol/L → same-day GP consult",
      "Glucose ≥ 11.1 mmol/L (symptomatic) → immediate escalation",
      "No improvement at 8 weeks → endocrinologist referral",
    ],

    clinicalTarget: [
      "60% of pre-diabetic cohort returning to fasting glucose below 5.6 mmol/L at 16-week review",
    ],

    successMetrics: [
      "% cohort returning to glucose < 5.6 mmol/L",
      "Average glucose reduction (mmol/L)",
    ],

    liveEvidence: [
      "76 cases — PDRM Bukit Aman(Feb–Apr 2026)",
    ],
  },

  {
    value: "Sihat Balance",
    description: "Multi-Factor Metabolic Risk",
    image: "/sihatbalance.jpeg",

    title: "Metabolic Syndrome Management Programme",

    duration: "24 Weeks",

    entryCriteria: [
      "2+ concurrent risk flags: BP, glucose, cholesterol, uric acid, or BMI ≥ 27.5",
      "Single risk factor with co-morbidity history from Sihat Chat onboarding",
      "Known hypertension history flagged via Sihat Chat onboardingAuto-routed from P1 + P2 concurrent entry criteria",
    ],

    clinicalTeam: [
      "GP (multidisciplinary case lead)",
      "Registered Dietitian",
      "Execise Physiologist (where available)",
      "Sihat AI Engine",
    ],

    careJourney: [
      "Compound risk flag → P3 triage",
      "GP intake —all markers documented",
      "Dietitian intake —multi-risk nutrition plan",
      "Month 1 full metabolic kiosk panel",
      "Month 2 GP review + Dietitian check-in",
      "Month 3 combined 12-week review",
      "Month 4 late-programme risk score",
      "Month 5 pre-graduation GP review",
      "Month 6 final combined assessment",
    ],

    escalationPathways: [
      "Any single marker crossing P1/P2 emergency threshold → relevant protocol escalation activated",
      "Compound risk score ≥ 85 → specialist referral",
    ],

    clinicalTarget: [
      "35% reduction in compound Metabolic Risk Score at 24 weeks",
      "50% of cohort with ≥ 1 normalised marker",
    ],

    successMetrics: [
      "% reduction in compound risk score",
      "Number of normalised markers per worker",
    ],

    liveEvidence: [
      "58 cases — PDRM Bukit Aman",
    ],
  },

  {
    value: "Sihat Mind",
    description: "Mental Health and Stress",
    image: "/sihatmind.jpeg",

    title: "Mental Wellness and Burnout Prevention Programme",

    duration: "8 Weeks",

    entryCriteria: [
      "DASS-21 moderate/severe range (Depression ≥ 14, Anxiety ≥ 10, Stress ≥ 19)",
      "WHO-5 Wellbeing Index below 52 via Sihat Chat",
      "Elevated stress index from Sihat Scan (rPPG physiological markers)",
      "Burnout indicators via Sihat Chat: chronic fatigue, disengagement, sleep disruption",
    ],

    clinicalTeam: [
      "Clinical Psychologist (teleconsult lead)",
      "VHEALTH VR Wellness Platform",
      "Sihat Chat (daily check-ins)",
      "Sihat Scan",
    ],

    careJourney: [
      "Mental health flag → private worker notification",
      "Consent obtained via Sihat Chat",
      "Psychologist teleconsult within 48h (P1: same-day)",
      "VHEALTH VR — Focus & Attention Training (Week 1–2)",
      "Daily Sihat Chat mood log activated",
      "VHEALTH VR — Stress Regulation (Week 3–4)",
      "Week 4 mid-programme psychologist review",
      "VHEALTH VR — Cognitive Resetting (Week 5–6)",
      "Week 8 — DASS-21 / WHO-5 reassessment",
    ],

    escalationPathways: [
      "Crisis indicators → immediate psychologist contact + emergency referral",
      "DASS-21 severe at Week 4 → psychiatrist consideration",
      "All P4 data PDPA-protected; employer sees anonymised aggregates only",
    ],

    clinicalTarget: [
      "≥ 30% improvement in WHO-5 score across enrolled cohort at 8 weeks",
      "P1-tier workers: clinical referral completed within 48h of identification",
    ],

    successMetrics: [
      "% WHO-5 improvement at Week 8",
      "DASS-21 score reduction",
    ],

    liveEvidence: [
      "36% vs 12.5% —MOH trials",
    ],
  },

  {
    value: "Sihat Breath",
    description: "Respiratory Health",
    image: "/sihatbreath.jpeg",

    title: "Respiratory and Lung Health Programme",

    duration: "8 Weeks",

    entryCriteria: [
      "SpO₂ below 95% on two consecutive kiosk readings (24h apart)",
      "Elevated respiratory rate > 20 breaths/min at rest from kiosk",
      "SpO₂ below 97% + respiratory symptoms reported via Sihat Chat",
      "Known asthma or COPD history flagged in Sihat Chat onboarding",
    ],

    clinicalTeam: [
      "GP with respiratory competency",
      "Respiratory Physiotherapist (where available)",
      "Sihat AI Engine (SpO₂ trend tracking + field-readiness score)",
    ],

    careJourney: [
      "SpO₂ / respiratory rate flag → triage alert",
      "GP teleconsult within 72h",
      "Respiratory care plan uploaded",
      "Environmental habit guidance via Sihat Chat",
      "Week 2 kiosk SpO₂ and respiratory check",
      "Week 3 symptom diary review",
      "Week 4 GP mid-programme review",
      "Week 6 late-programme kiosk panel",
      "Week 8 GP — field-readiness score + graduation",
    ],

    escalationPathways: [
      "SpO₂ below 92% → same-day GP consult + physical review",
      "No improvement at Week 4 → pulmonologist referral + spirometry",
    ],

    clinicalTarget: [
      "SpO₂ ≥ 97% at rest for all enrolled workers at 8-week assessment",
      "≥ 50% reduction in reported breathlessness frequency",
    ],

    successMetrics: [
      "% cohort achieving SpO₂ ≥ 97% at 8 weeks",
      "Respiratory rate normalisation",
    ],

    liveEvidence: [
      "Continuous kiosk detection",
    ],
  },

  {
    value: "Sihat Lean",
    description: "Weight Management",
    image: "/sihatlean.jpeg",

    title: "Obesity and Weight Management Programme",

    duration: "24 Weeks",

    entryCriteria: [
      "BMI ≥ 27.5 + ≥ 1 metabolic risk indicator (BP, glucose, or cholesterol flag)",
      "BMI ≥ 30.0 (Class I obesity) —automatic enrolment regardless of additional flags",
      "Co-enrolment from P3 where BMI is a contributing risk factor",
    ],

    clinicalTeam: [
      "GP (lifestyle medicine / obesity competency)",
      "Registered Dietitian (clinical weight management)",
      "Exercise Physiologist (where available)",
       "Sihat AI Engine",
    ],

    careJourney: [
      "BMI + metabolic flag → P6 triage",
      "GP intake —obesity classification + co-morbidity review",
      "Dietitian intake —caloric targets + meal plan",
      "Sihat AI progressive weight milestone tracking",
      "Month 1 Sihat Chat dietary check-in + kiosk weigh-in",
      "Month 2 Dietitian review + GP metabolic check",
      "Month 3 combined 12-week midpoint review",
      "Month 4 Dietitian —plateau management",
      "Month 5 GP pre-graduation review",
      "Month 6 final combined clinical assessment",
    ],

    escalationPathways: [
      "Weight gain > 2 kg at any monthly review → unscheduled Dietitian check-in within 7 days",
      "BMI ≥ 35 + metabolic crisis → bariatric referral",
      "No reduction at Month 3 → medication-assisted option discussed",
    ],

    clinicalTarget: [
      "≥ 10% body weight reduction for ≥ 50% of enrolled cohort at 24 weeks",
      "≥ 1 metabolic marker normalised per worker",
    ],

    successMetrics: [
      "% cohort achieving ≥ 10% weight reduction",
      "Average BMI reduction",
    ],

    liveEvidence: [
      "40–50% workforce eligible",
    ],
  },
];

const [selectedProtocol, setSelectedProtocol] =
  useState<(typeof stats)[number] | null>(null);

return (
  <section className="w-full bg-primary-foreground py-24">

  <div className="mx-auto max-w-7xl px-6 text-center">
    <h2 className="mb-8 text-3xl font-semibold tracking-tight text-foreground lg:text-5xl">
      Six Clinical Protocols. One Closed-Loop.
    </h2>

    <p className="mx-auto mb-14 max-w-3xl text-lg leading-relaxed text-foreground/70">
      Each protocol is a structured, time-bound clinical care journey activated automatically when Sihat AI triage identifies a worker at risk.
    </p>

  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
    {stats.map((item, index) => (
      <motion.div
        key={item.value}
        initial={{opacity: 0, y: 50,}}
        whileInView={{opacity: 1, y: 0,}}
        viewport={{once: true,}}
        transition={{delay: index * 0.1, duration: 0.5,}}
          
        className="group flex flex-col rounded-2xl border border-[#2563EB]/20 bg-linear-to-b from-[#2563EB]/10 to-white p-8 transition-all duration-300 
                    hover:-translate-y-2 hover:scale-[1.02] hover:border-[#2563EB] shadow-[0_1px_2px_rgba(0,0,0,0.03),0_18px_36px_-24px_rgba(37,99,235,0.20)] hover:shadow-[0_10px_30px_-12px_rgba(37,99,235,0.35)]"
        >
            
{/* Image */}
  <div className="mx-auto h-28 w-28 overflow-hidden rounded-full">
    <img
      src={item.image}
      alt={item.value}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
    />
  </div>

{/* Title */}
  <div className="mt-8 text-center">
    <h3
      className="text-sm font-semibold uppercase tracking-[0.18em] text-primary transition-colors duration-300 group-hover:text-[#2563EB]"
    >
      {item.value}
    </h3>
  </div>

{/* Description */}
  <p
    className="mt-4 text-center text-base leading-7 text-gray-700"
  >
    {item.description}
  </p>

{/* Divider + Button */}
  <div className="mt-8 border-t border-blue-100 pt-6">
    <button
      onClick={() => setSelectedProtocol(item)}
      className="ml-auto flex items-center gap-2 rounded-full border border-foreground bg-transparent px-5 py-2
                text-sm font-semibold text-foreground transition-all duration-300 hover:border-[#2563EB] hover:text-[#2563EB]"
      >
      Read More

      <span className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </button>
  </div>

    </motion.div>
    ))}
  </div>

  <ProtocolModal
    protocol={selectedProtocol}
    onClose={() => setSelectedProtocol(null)}
  />

    </div>
  </section>
  );
}