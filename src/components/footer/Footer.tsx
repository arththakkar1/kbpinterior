"use client";

import { whatsappLink } from "@/lib/cms-defaults";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MapPin, ArrowUpRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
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
      icon: <FaInstagram size={19} aria-hidden="true" />,
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      url: fc.linkedinUrl?.trim(),
      icon: <FaLinkedinIn size={18} aria-hidden="true" />,
    },
    {
      key: "facebook",
      label: "Facebook",
      url: fc.facebookUrl?.trim(),
      icon: <FaFacebookF size={17} aria-hidden="true" />,
    },
    {
      key: "youtube",
      label: "YouTube",
      url: fc.youtubeUrl?.trim(),
      icon: <FaYoutube size={19} aria-hidden="true" />,
    },
    {
      key: "x",
      label: "X (Twitter)",
      url: fc.xUrl?.trim(),
      icon: <FaXTwitter size={17} aria-hidden="true" />,
    },
    {
      key: "pinterest",
      label: "Pinterest",
      url: fc.pinterestUrl?.trim(),
      icon: <FaPinterestP size={18} aria-hidden="true" />,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      url: whatsappLink(fc),
      icon: <FaWhatsapp size={20} aria-hidden="true" />,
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
      if (url.pathname === "/projects" && url.hash === "#archive") {
        const sector = url.searchParams.get("sector") || "all";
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
                        <MapPin size={14} aria-hidden="true" />
                        <span>{loc.label}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                      <span className={styles.locationAddr}>{loc.address}</span>
                    </a>
                  ) : (
                    <div
                      key={`${loc.id || loc.label}-${idx}`}
                      className={styles.locationLink}
                    >
                      <span className={styles.locationLabelRow}>
                        <MapPin size={14} aria-hidden="true" />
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
