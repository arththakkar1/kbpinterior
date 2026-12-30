"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MapPin, ArrowUpRight } from "lucide-react";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import styles from "./Footer.module.css";

function getMapUrl(address: string, explicitUrl?: string) {
  if (explicitUrl && explicitUrl.trim()) return explicitUrl.trim();
  if (!address.trim()) return "";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { cms } = useCms();
  const fc = cms.footer_contact;
  const nav = cms.site_navigation;
  const { openEnquiry, scrollToTarget, scrollToTop, showToast } = useHpad();

  const socialLinks = [
    {
      key: "instagram",
      label: "Instagram",
      url: fc.instagramUrl?.trim(),
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      url: fc.linkedinUrl?.trim(),
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      key: "facebook",
      label: "Facebook",
      url: fc.facebookUrl?.trim(),
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      ),
    },
    {
      key: "youtube",
      label: "YouTube",
      url: fc.youtubeUrl?.trim(),
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      key: "x",
      label: "X (Twitter)",
      url: fc.xUrl?.trim(),
      icon: (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      key: "pinterest",
      label: "Pinterest",
      url: fc.pinterestUrl?.trim(),
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 20l4-9" />
          <path d="M10.7 14c.437 1.263 1.43 2 2.55 2 2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
        </svg>
      ),
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      url: fc.whatsappUrl?.trim(),
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      ),
    },
  ].filter((item) => Boolean(item.url));

  const locations =
    fc.locations && fc.locations.length > 0
      ? fc.locations
      : [
          {
            id: "head-office",
            label: "Head Office",
            address: fc.address,
            mapUrl: getMapUrl(fc.address, fc.addressMapUrl),
          },
        ];

  const handleShare = () => {
    const shareData = {
      title: document.title,
      text: "KBP Interior Projects. From approved drawings to final handover.",
      url: window.location.href.split("#")[0],
    };
    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
      return;
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareData.url).then(
        () => showToast("Link copied"),
        () => showToast(shareData.url)
      );
    } else {
      showToast(shareData.url);
    }
  };

  const navigateRoute = (href: string) => {
    try {
      sessionStorage.removeItem("kbp-project-return-target");
      sessionStorage.removeItem("kbp-projects-archive-scroll");
      sessionStorage.removeItem("kbp-selected-projects-scroll");
    } catch {
      // ignore
    }

    const url = new URL(href, window.location.origin);
    const samePath = url.pathname === pathname;

    if (samePath) {
      if (url.pathname === "/projects" && url.searchParams.has("sector")) {
        const sector = url.searchParams.get("sector");
        window.history.replaceState(null, "", href);
        window.dispatchEvent(
          new CustomEvent("kbp:projects-sector", { detail: sector })
        );
      }
      if (url.hash) {
        scrollToTarget(url.hash);
      } else {
        scrollToTop(true);
      }
      return;
    }

    router.push(href, { scroll: !url.hash });
  };

  return (
    <footer className={styles.footer} data-theme="night" data-studio="design">
      <div className={styles.inner}>
        {/* Top Brand & Primary CTA */}
        <div className={styles.topBand}>
          <div className={styles.brandCol}>
            <img
              className={styles.brandLogo}
              src={nav.footerLogo || "/images/logos/kbp-red-white.png"}
              alt={nav.brandText || "KBP Interior Projects"}
              width={132}
              height={142}
            />
            <div>
              <p className={styles.brandKicker}>{fc.brandKicker}</p>
              <p className={styles.brandHeadline}>{fc.tagline}</p>
              {socialLinks.length > 0 ? (
                <div className={styles.socialRow} aria-label="Social media links">
                  {socialLinks.map((social) => (
                    <a
                      key={social.key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.socialBtn}
                      aria-label={social.label}
                      title={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className={styles.ctaGroup}>
            <button
              type="button"
              className={styles.ctaPrimary}
              aria-label={fc.ctaLabel}
              onClick={() => openEnquiry("turnkey")}
            >
              <RollText text={fc.ctaLabel} />
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        {/* Multi-column Sitemap Grid */}
        <div className={styles.grid}>
          <div>
            <h2 className={styles.colHeading}>{nav.footerNavHeading || "01 · Navigation"}</h2>
            <ul className={styles.linkList}>
              {(nav.footerLinks || []).map((item, idx) => (
                <li key={`${item.label}-${idx}`}>
                  <a
                    href={item.href}
                    className={styles.navLink}
                    aria-label={item.label}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateRoute(item.href);
                    }}
                  >
                    <RollText text={item.label} />
                    <span className={styles.navArrow} aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>{nav.footerSectorsHeading || "02 · Sectors"}</h2>
            <ul className={styles.linkList}>
              {(nav.footerSectorLinks || []).map((item, idx) => (
                <li key={`${item.label}-${idx}`}>
                  <a
                    href={item.href}
                    className={styles.navLink}
                    aria-label={item.label}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateRoute(item.href);
                    }}
                  >
                    <RollText text={item.label} />
                    <span className={styles.navArrow} aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>
              {nav.footerCapabilitiesHeading || "03 · Capabilities"}
            </h2>
            <ul className={styles.linkList}>
              {(nav.footerPracticeLinks || []).map((item, idx) => (
                <li key={`${item.label}-${idx}`}>
                  <a
                    href={item.href}
                    className={styles.navLink}
                    aria-label={item.label}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateRoute(item.href);
                    }}
                  >
                    <RollText text={item.label} />
                    <span className={styles.navArrow} aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>
              {nav.footerOfficeHeading || "04 · Office & Workshops"}
            </h2>
            <div className={styles.studioStack}>
              <div className={styles.locationList}>
                {locations.map((loc, idx) => {
                  const href = getMapUrl(loc.address, loc.mapUrl);
                  return href ? (
                    <a
                      key={`${loc.id || loc.label}-${idx}`}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.locationLink}
                    >
                      <span className={styles.locationLabelRow}>
                        <MapPin size={12} aria-hidden="true" />
                        <span>{loc.label}</span>
                        <ArrowUpRight size={11} aria-hidden="true" />
                      </span>
                      <span className={styles.locationAddr}>{loc.address}</span>
                    </a>
                  ) : (
                    <div
                      key={`${loc.id || loc.label}-${idx}`}
                      className={styles.locationLink}
                    >
                      <span className={styles.locationLabelRow}>
                        <MapPin size={12} aria-hidden="true" />
                        <span>{loc.label}</span>
                      </span>
                      <span className={styles.locationAddr}>{loc.address}</span>
                    </div>
                  );
                })}
              </div>
              <div className={styles.studioDirect}>
                <a
                  href={`mailto:${fc.email}`}
                  className={styles.directLink}
                >
                  {fc.email}
                </a>
                <a
                  href={`tel:${fc.phone.replace(/[^+\d]/g, "")}`}
                  className={styles.directLink}
                >
                  {fc.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Base Row */}
        <div className={styles.baseBar}>
          <p className="label">{fc.copyright}</p>

          <div className={styles.baseActions}>
            <a className={styles.baseAction} href={`mailto:${fc.email}`}>
              {fc.email}
            </a>
            <button
              className={styles.baseAction}
              type="button"
              aria-label={nav.footerShareLabel || "Share"}
              onClick={handleShare}
            >
              <RollText text={nav.footerShareLabel || "Share"} />
            </button>
            <a
              className={`${styles.baseAction} ${styles.topBtn}`}
              href="#main"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop(true);
              }}
            >
              {nav.footerBackToTopLabel || "Back to top ↑"}
            </a>
            <Link
              className={styles.baseAction}
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                navigateRoute("/projects");
              }}
            >
              {nav.footerPortfolioLabel || "KBP Interior Projects Portfolio"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
