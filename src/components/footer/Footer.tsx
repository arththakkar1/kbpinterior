"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FOOTER_LINKS } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";
import styles from "./Footer.module.css";

const SECTOR_LINKS = [
  { label: "All Projects", href: "/projects#archive" },
  { label: "Residential", href: "/projects?sector=residential#archive" },
  { label: "Commercial", href: "/projects?sector=commercial#archive" },
  { label: "Hospitality", href: "/projects?sector=hospitality#archive" },
  { label: "Retail", href: "/projects?sector=retail#archive" },
];

const PRACTICE_LINKS = [
  { label: "Turnkey Disciplines (01–07)", href: "/#turnkey-scope" },
  { label: "Before & After Transformations", href: "/#construction" },
  { label: "Leadership & Legacy (1971)", href: "/about#founder" },
  { label: "Six-Stage Delivery Methodology", href: "/about#methodology" },
  { label: "In-House Ahmedabad Factories", href: "/about#factories" },
];

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { openEnquiry, scrollToTarget, scrollToTop, showToast } = useHpad();

  const handleShare = () => {
    const shareData = {
      title: document.title,
      text: "KBP Interior. Your approved plans. Built to endure.",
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
              src="/assets/logos/kbp-red-white.png"
              alt="KBP Interior"
              width={132}
              height={142}
            />
            <div>
              <p className={styles.brandKicker}>
                KBP Interior Projects · Est. 1971 · Ahmedabad &amp; India
              </p>
              <p className={styles.brandHeadline}>
                Your approved plans. Built to endure.
              </p>
            </div>
          </div>

          <div className={styles.ctaGroup}>
            <button
              type="button"
              className={styles.ctaPrimary}
              aria-label="Request a BOQ Review"
              onClick={() => openEnquiry("turnkey")}
            >
              <RollText text="Request a BOQ Review" />
              <span aria-hidden="true">↗</span>
            </button>
            <Link
              href="/contact"
              className={styles.ctaSecondary}
              aria-label="Contact Us"
              onClick={(e) => {
                e.preventDefault();
                navigateRoute("/contact");
              }}
            >
              <RollText text="Contact Us" />
            </Link>
          </div>
        </div>

        {/* Multi-column Sitemap Grid */}
        <div className={styles.grid}>
          <div>
            <h2 className={styles.colHeading}>01 · Navigation</h2>
            <ul className={styles.linkList}>
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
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
              <li>
                <a
                  href="/#work"
                  className={styles.navLink}
                  aria-label="Selected Projects"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateRoute("/#work");
                  }}
                >
                  <RollText text="Selected Projects" />
                  <span className={styles.navArrow} aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="/about#sectors"
                  className={styles.navLink}
                  aria-label="Core Sectors"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateRoute("/about#sectors");
                  }}
                >
                  <RollText text="Core Sectors" />
                  <span className={styles.navArrow} aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>02 · Sectors</h2>
            <ul className={styles.linkList}>
              {SECTOR_LINKS.map((item) => (
                <li key={item.label}>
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
            <h2 className={styles.colHeading}>03 · Capabilities</h2>
            <ul className={styles.linkList}>
              {PRACTICE_LINKS.map((item) => (
                <li key={item.label}>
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
            <h2 className={styles.colHeading}>04 · Office &amp; Workshops</h2>
            <div className={styles.studioStack}>
              <p className={styles.studioLine}>
                Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd,
                Thaltej, Ahmedabad — 380058
              </p>
              <p className={styles.studioLine}>
                Manufacturing Units: Shilaj Flagship Workshop &amp; Gota Meldi
                Estate
              </p>
              <div className={styles.studioDirect}>
                {/* TODO: Migrate to a custom domain email (e.g., info@ or projects@kbpinterior.com) */}
                <a
                  href="mailto:kbpinteriorprojects@gmail.com"
                  className={styles.directLink}
                >
                  kbpinteriorprojects@gmail.com
                </a>
                {/* TODO: Replace dummy placeholder with verified business phone number */}
                <a href="tel:+919825000000" className={styles.directLink}>
                  +91 98250 00000
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Base Row */}
        <div className={styles.baseBar}>
          <p className="label">© 2026 KBP Interior Projects</p>

          <div className={styles.baseActions}>
            <a className={styles.baseAction} href="mailto:kbpinteriorprojects@gmail.com">
              kbpinteriorprojects@gmail.com
            </a>
            <button
              className={styles.baseAction}
              type="button"
              aria-label="Share"
              onClick={handleShare}
            >
              <RollText text="Share" />
            </button>
            <a
              className={`${styles.baseAction} ${styles.topBtn}`}
              href="#main"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop(true);
              }}
            >
              Back to top ↑
            </a>
            <Link
              className={styles.baseAction}
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                navigateRoute("/projects");
              }}
            >
              KBP Interior Portfolio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
