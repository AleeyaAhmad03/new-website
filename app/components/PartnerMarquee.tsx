import { Marquee } from '@/app/marquee';
import { PartnerLogoCard } from "@/app/components/PartnerLogoCard";
import { PARTNERS_ROW_A} from '@/app/components/PartnersData';
/** import { PARTNERS_ROW_A, PARTNERS_ROW_B } from './data'; */

const FADE_MASK =
  '[mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]';

export function PartnerMarquee() {
  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* Row 1 — scrolls left (right to left) */}
      <Marquee
        pauseOnHover
        className={`${FADE_MASK} [--duration:35s] [--gap:1rem] sm:[--duration:50s] sm:[--gap:1.5rem]`}
      >
        {PARTNERS_ROW_A.map((partner) => (
          <PartnerLogoCard key={partner.name} partner={partner} />
        ))}
      </Marquee>

      {/* Row 2 — scrolls right (reversed); hidden on mobile for a single row 
      <Marquee
        reverse
        pauseOnHover
        className={`${FADE_MASK} [--duration:56s] [--gap:1.5rem] hidden sm:flex`}
      >
        {PARTNERS_ROW_B.map((partner) => (
          <PartnerLogoCard key={partner.name} partner={partner} />
        ))}
      </Marquee> */}
    </div>
  );
}