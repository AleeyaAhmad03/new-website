import {
  Landmark,
  Building2,
  GraduationCap,
  Briefcase,
  HeartPulse,
  Cpu,
  ShieldPlus,
  Microscope,
  Stethoscope,
  FlaskConical,
  Activity,
  Cross,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type PartnerCategory =
  | 'Government'
  | 'Healthcare'
  | 'University'
  | 'Corporate'
  | 'Technology'
  | 'Wellness';

export interface Partner {
  name: string;
  category: PartnerCategory;
  /**
   * Optional real logo image (SVG / PNG / JPG / WebP).
   * When provided, it renders with `object-contain` so the original aspect
   * ratio is preserved. Omit to fall back to the placeholder icon below.
   */
  imageSrc?: string;
  /** Placeholder icon used when `imageSrc` is absent. */
  Icon?: LucideIcon;
}

/**
 * Single source of truth for partner logos.
 * Replace or extend these arrays to update the marquee.
 * Row A scrolls right→left, Row B scrolls left→right.
 *
 * To use a real logo, add `imageSrc: '/logos/partner.svg'` and drop `Icon`.
 */
export const PARTNERS_ROW_A: Partner[] = [
  { name: 'Polis Di Raja Malaysia (PDRM)', imageSrc: '/pdrm.png', category: 'Government' },
  { name: 'Digital Perak', imageSrc: '/digitalperak.png', category: 'Technology' },
  { name: 'Perbadanan Kemajuan Negeri Perak (PKNPk)', imageSrc: '/pknp.png', category: 'Government' },
  { name: 'Malaysian Institute of Microelectronic Systems (MIMOS)', imageSrc: '/mimos.png', category: 'Healthcare' },
  { name: 'National Institute of Occupational Safety and Health (NIOSH)', imageSrc: '/niosh.png', category: 'Government' },
  { name: 'Malaysia East Asia Satellite (MEASAT)', imageSrc: '/measat.png', category: 'Technology' },
  { name: 'Koperasi Persatuan Perubatan Malaysia Berhad (KOOPMMA)', imageSrc: '/koopMMA.png', category: 'Healthcare' },
];

/** export const PARTNERS_ROW_B: Partner[] = [
  { name: 'Prince Court Medical', Icon: Building2, category: 'Healthcare' },
  { name: 'Universiti Sains Malaysia', Icon: GraduationCap, category: 'University' },
  { name: 'Tenaga Nasional', Icon: Briefcase, category: 'Corporate' },
  { name: 'IJN', Icon: HeartPulse, category: 'Healthcare' },
  { name: 'IMU', Icon: Microscope, category: 'University' },
  { name: 'Maybank', Icon: Briefcase, category: 'Corporate' },
  { name: 'Axiata', Icon: Cpu, category: 'Technology' },
  { name: 'UKM Medical Centre', Icon: Stethoscope, category: 'Healthcare' },
  { name: 'Red Crescent Malaysia', Icon: Cross, category: 'Wellness' },
  { name: 'Active Wellness', Icon: Activity, category: 'Wellness' },
]; */