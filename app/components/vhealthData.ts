import type { LucideIcon } from "lucide-react";
import { AudioLines, Brain, Presentation } from "lucide-react";

export type WellnessMode = "mindfulness" | "stress" | "performance";

export type VHealthEnvironment = {
  id: string;
  mode: WellnessMode;
  title: string;
  shortLabel: string;
  description: string;
  image: string;
};

export type WellnessProgramme = {
  id: WellnessMode;
  title: string;
  shortTitle?: string;
  description: string;
  icon: LucideIcon;
};

export const VHEALTH_PROGRAMMES: WellnessProgramme[] = [
  {
    id: "mindfulness",
    title: "Mindfulness & Relaxation",
    shortTitle: "Mindfulness",
    description:
      "Guided immersive sessions focused on breathing, body awareness and sustained attention.",
    icon: Brain,
  },
  {
    id: "stress",
    title: "Stress Distraction",
    shortTitle: "Stress Distraction",
    description:
      "Calm sensory environments designed to redirect attention during periods of cognitive overload.",
    icon: AudioLines,
  },
  {
    id: "performance",
    title: "Phobia & Performance",
    shortTitle: "Phobia & Performance",
    description:
      "Structured scenarios for progressive exposure, rehearsal and performance preparation.",
    icon: Presentation,
  },
];

export const VHEALTH_ENVIRONMENTS: VHealthEnvironment[] = [
  {
    id: "forest-stream",
    mode: "mindfulness",
    title: "Forest Stream",
    shortLabel: "Forest",
    description:
      "A guided nature setting for paced breathing, body awareness and quiet focused attention.",
    image: "/vhealth-forest-stream.webp",
  },
  {
    id: "quiet-beach",
    mode: "mindfulness",
    title: "Quiet Beach",
    shortLabel: "Beach",
    description:
      "A slow coastal rhythm that supports relaxation and a gentle reset between demanding moments.",
    image: "/vhealth-quiet-beach.webp",
  },
  {
    id: "night-lake",
    mode: "stress",
    title: "Night Lake",
    shortLabel: "Night lake",
    description:
      "A low-stimulation environment designed to offer a calming break from cognitive overload.",
    image: "/vhealth-night-lake.webp",
  },
  {
    id: "guided-space",
    mode: "stress",
    title: "Guided Abstract Space",
    shortLabel: "Guided space",
    description:
      "A controlled sensory room that uses light, sound cues and structured attention exercises.",
    image: "/vhealth-guided-space.webp",
  },
  {
    id: "auditorium",
    mode: "performance",
    title: "Public Speaking Auditorium",
    shortLabel: "Auditorium",
    description:
      "A realistic rehearsal setting for progressive exposure and confident performance preparation.",
    image: "/vhealth-auditorium.webp",
  },
];

export const VHEALTH_EVIDENCE_METRICS = [
  {
    value: 36,
    suffix: "%",
    places: [10, 1] as const,
    label: "Anxiety-score outcome",
  },
  {
    value: 32.3,
    suffix: "%",
    places: [10, 1, ".", 0.1] as const,
    label: "General-wellbeing outcome",
  },
  {
    value: 5,
    suffix: "",
    places: [1] as const,
    label: "Trial-site marker",
  },
] as const;
