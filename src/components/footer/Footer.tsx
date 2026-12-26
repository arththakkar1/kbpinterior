"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCms } from "@/components/providers/CmsProvider";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import styles from "./Footer.module.css";

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { cms } = useCms();
  const fc = cms.footer_contact;
  const nav = cms.site_navigation;
  const { openEnquiry, scrollToTarget, scrollToTop, showToast } = useHpad();

  const handleShare = () => {
    const shareData = {
      title: document.title,
      text: "KBP Interior Projects. Your issued drawings. Built to endure.",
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
              <p className={styles.studioLine}>{fc.address}</p>
              <p className={styles.studioLine}>{fc.workshopsLine}</p>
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
