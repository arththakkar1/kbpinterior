"use client";

import { useCms } from "@/components/providers/CmsProvider";
import styles from "./InfiniteLogoCarousel.module.css";

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  height: number;
}

export const TOP_CLIENT_LOGOS: ClientLogo[] = [
  { id: "honda", name: "Honda", src: "/images/logos/clients/honda.svg", height: 52 },
  { id: "hyundai", name: "Hyundai", src: "/images/logos/clients/hyundai.svg", height: 46 },
  { id: "mahindra", name: "Mahindra", src: "/images/logos/clients/mahindra.svg", height: 46 },
  { id: "karcher", name: "Kärcher", src: "/images/logos/clients/karcher.svg", height: 36 },
  { id: "torrent-power", name: "Torrent Power", src: "/images/logos/clients/torrent-power.svg", height: 40 },
  { id: "torrent-pharma", name: "Torrent Pharma", src: "/images/logos/clients/torrent-pharma.svg", height: 30 },
  { id: "intas-pharma", name: "Intas Pharmaceuticals", src: "/images/logos/clients/intas-pharma.svg", height: 42 },
  { id: "eris", name: "Eris Lifesciences", src: "/images/logos/clients/eris.svg", height: 46 },
  { id: "havmor", name: "Havmor", src: "/images/logos/clients/havmor.svg", height: 40 },
  { id: "cept-university", name: "CEPT University", src: "/images/logos/clients/cept-university.svg", height: 40 },
];

interface InfiniteLogoCarouselProps {
  kicker?: string;
  heading?: string;
  logos?: ClientLogo[];
}

export function InfiniteLogoCarousel({
  kicker,
  heading,
  logos,
}: InfiniteLogoCarouselProps) {
  const { cms } = useCms();
  const resolvedKicker = kicker ?? cms.about_page.trustedCompanies.kicker;
  const resolvedHeading = heading ?? cms.about_page.trustedCompanies.heading;
  const resolvedLogos = (logos ?? cms.home_clients.logos ?? TOP_CLIENT_LOGOS).filter(
    (logo) => Boolean(logo.src)
  );
  if (resolvedLogos.length === 0) return null;

  return (
    <section
      className={styles.section}
      id="trusted-clients"
      data-theme="paper"
      data-studio="design"
      aria-labelledby="trusted-clients-heading"
    >
      <div className={styles.header}>
        <p className={styles.kicker}>{resolvedKicker}</p>
        <h2 id="trusted-clients-heading" className={styles.heading}>
          {resolvedHeading}
        </h2>
        <div className={styles.divider} aria-hidden="true" />
      </div>

      <div className={styles.viewport}>
        <div className={styles.track}>
          <ul className={styles.group}>
            {resolvedLogos.map((logo, idx) => (
              <li key={`${logo.id}-${idx}`} className={styles.item}>
                <img
                  src={logo.src}
                  alt={logo.name}
                  className={styles.logo}
                  style={{ height: `${logo.height}px` }}
                  loading="eager"
                  decoding="async"
                />
              </li>
            ))}
          </ul>

          <ul className={styles.group} aria-hidden="true">
            {resolvedLogos.map((logo, idx) => (
              <li key={`${logo.id}-clone-${idx}`} className={styles.item}>
                <img
                  src={logo.src}
                  alt=""
                  className={styles.logo}
                  style={{ height: `${logo.height}px` }}
                  loading="eager"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.fadeLeft} aria-hidden="true" />
        <div className={styles.fadeRight} aria-hidden="true" />
      </div>
    </section>
  );
}
