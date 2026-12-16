"use client";

import { usePathname, useRouter } from "next/navigation";
import { FOOTER_LINKS } from "@/lib/site-data";
import { useHpad } from "@/components/providers/HpadProvider";
import { RollText } from "@/components/ui/RollText";

export function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { openEnquiry, scrollToTarget, scrollToTop, showToast } = useHpad();

  const handleShare = () => {
    const shareData = {
      title: document.title,
      text: "KBP Interior. First, a drawing. Then, a place to live.",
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

  return (
    <footer className="ft" data-theme="paper" data-studio="design">
      <figure className="ft-art">
        <img
          src="/assets/img/watercolour-1080.webp"
          srcSet="/assets/img/watercolour-1080.webp 1080w, /assets/img/watercolour-1600.webp 1600w"
          sizes="(max-width: 699px) 360px, 100vw"
          width={1080}
          height={525}
          alt="Hiren Patel's watercolour of a lake, hills, trees and a red-roofed house, 2019."
          decoding="async"
          loading="lazy"
        />
      </figure>

      <div className="wrap ft-row">
        <img
          className="ft-mark"
          src="/assets/logos/kbp-original.png"
          alt="KBP Interior"
          width={132}
          height={142}
        />

        <nav className="ft-links label" aria-label="Pages">
          {FOOTER_LINKS.map((item) => {
            const isHash = item.href.startsWith("#");
            const isInternal = item.href.startsWith("/");
            return (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                target={isHash || isInternal ? undefined : "_blank"}
                rel={isHash || isInternal ? undefined : "noopener noreferrer"}
                onClick={
                  item.enquiryTab
                    ? (e) => {
                        e.preventDefault();
                        openEnquiry(item.enquiryTab);
                      }
                    : isHash
                      ? (e) => {
                          e.preventDefault();
                          scrollToTarget(item.href);
                        }
                      : isInternal
                        ? (e) => {
                            e.preventDefault();
                            if (item.href === "/" && pathname === "/") scrollToTop();
                            else router.push(item.href);
                          }
                        : undefined
                }
              >
                <RollText text={item.label} />
              </a>
            );
          })}
        </nav>

        <ul className="ft-family" aria-label="KBP Interior divisions">
          <li>
            <a
              href="#realty"
              aria-label="KBP Realty"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#realty");
              }}
            >
              <span className="ft-division">KBP Realty</span>
            </a>
          </li>
          <li>
            <a
              href="#construction"
              aria-label="KBP Construction"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#construction");
              }}
            >
              <span className="ft-division">KBP Construction</span>
            </a>
          </li>
          <li>
            <a
              href="#monkey-forest"
              aria-label="Monkey Forest"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#monkey-forest");
              }}
            >
              <svg className="fam fam-mf">
                <use href="#m-mf" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href="#a-note-of-zen"
              aria-label="A Note of Zen"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#a-note-of-zen");
              }}
            >
              <svg className="fam fam-zen">
                <use href="#m-zen" />
              </svg>
            </a>
          </li>
          <li>
            <a
              href="#museum-of-dreams"
              aria-label="Museum of Dreams"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("#museum-of-dreams");
              }}
            >
              <svg className="fam fam-mod">
                <use href="#m-mod" />
              </svg>
            </a>
          </li>
        </ul>
      </div>

      <div className="wrap ft-base">
        <p className="label">© 2026 KBP Interior</p>
        <a className="label" href="mailto:marketing@kbpinterior.com">
          Media: marketing@kbpinterior.com
        </a>
        <button
          className="label ft-share"
          type="button"
          aria-label="Share"
          onClick={handleShare}
        >
          <RollText text="Share" />
        </button>
        <a
          className="label ft-top"
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
        >
          Back to top
        </a>
        <a
          className="label ft-credit"
          href="https://hpad.co.in/visions/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built by KBP Interior
        </a>
      </div>
    </footer>
  );
}
