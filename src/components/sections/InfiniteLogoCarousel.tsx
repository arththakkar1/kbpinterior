"use client";

import styles from "./InfiniteLogoCarousel.module.css";

export interface ClientLogo {
  id: string;
  name: string;
  src: string;
  height: number;
}

export const TOP_CLIENT_LOGOS: ClientLogo[] = [
  { id: "honda", name: "Honda", src: "/assets/logos/clients/honda.svg", height: 52 },
  { id: "hyundai", name: "Hyundai", src: "/assets/logos/clients/hyundai.svg", height: 46 },
  { id: "mahindra", name: "Mahindra", src: "/assets/logos/clients/mahindra.svg", height: 46 },
  { id: "karcher", name: "Kärcher", src: "/assets/logos/clients/karcher.svg", height: 36 },
  { id: "torrent-power", name: "Torrent Power", src: "/assets/logos/clients/torrent-power.svg", height: 40 },
  { id: "torrent-pharma", name: "Torrent Pharma", src: "/assets/logos/clients/torrent-pharma.svg", height: 30 },
  { id: "intas-pharma", name: "Intas Pharmaceuticals", src: "/assets/logos/clients/intas-pharma.svg", height: 42 },
  { id: "eris", name: "Eris Lifesciences", src: "/assets/logos/clients/eris.svg", height: 46 },
  { id: "havmor", name: "Havmor", src: "/assets/logos/clients/havmor.svg", height: 40 },
  { id: "cept-university", name: "CEPT University", src: "/assets/logos/clients/cept-university.svg", height: 40 },
];

interface InfiniteLogoCarouselProps {
  kicker?: string;
  heading?: string;
  logos?: ClientLogo[];
}

export function InfiniteLogoCarousel({
  kicker = "Trusted by",
  heading = "Trusted by leading companies",
  logos = TOP_CLIENT_LOGOS,
}: InfiniteLogoCarouselProps) {
  return (
    <section
      className={styles.section}
      id="trusted-clients"
      data-theme="paper"
      data-studio="design"
      aria-labelledby="trusted-clients-heading"
    >
      <div className={styles.header}>
        <p className={styles.kicker}>{kicker}</p>
        <h2 id="trusted-clients-heading" className={styles.heading}>
          {heading}
        </h2>
        <div className={styles.divider} aria-hidden="true" />
      </div>

      <div className={styles.viewport}>
        <div className={styles.track}>
          <ul className={styles.group}>
            {logos.map((logo) => (
              <li key={logo.id} className={styles.item}>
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
            {logos.map((logo) => (
              <li key={`${logo.id}-clone`} className={styles.item}>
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
