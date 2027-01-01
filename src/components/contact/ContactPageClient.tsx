"use client";

import { MapPin, ArrowUpRight } from "lucide-react";
import { useCms } from "@/components/providers/CmsProvider";
import { ContactForm } from "./ContactForm";
import styles from "./ContactPage.module.css";

function getMapUrl(address: string, explicitUrl?: string) {
  if (explicitUrl && explicitUrl.trim()) return explicitUrl.trim();
  if (!address.trim()) return "";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function ContactPageClient() {
  const { cms } = useCms();
  const c = cms.contact_page;

  const locations =
    c.locations && c.locations.length > 0
      ? c.locations
      : [
          {
            id: "head-office",
            label: c.officeLabel || "Office",
            address: c.address,
            mapUrl: getMapUrl(c.address, c.addressMapUrl),
          },
        ];

  return (
    <section
      className={styles.page}
      data-theme="night"
      data-studio="design"
      aria-label="Contact us"
    >
      <div className={styles.inner}>
        <div>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowMark} aria-hidden="true" />
            {c.eyebrow}
          </span>
          <h1 className={styles.title}>{c.title}</h1>
          <p className={styles.lead}>{c.lead}</p>

          <div className={styles.studioMeta}>
            {locations.map((loc, idx) => {
              const href = getMapUrl(loc.address, loc.mapUrl);
              return (
                <div
                  key={`${loc.id || loc.label}-${idx}`}
                  className={styles.metaBlock}
                >
                  <span className={styles.metaLabel}>
                    {loc.label || c.officeLabel}
                  </span>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.metaValue} ${styles.metaMapLink}`}
                    >
                      <MapPin size={14} className={styles.metaMapIcon} aria-hidden="true" />
                      <span>{loc.address}</span>
                      <ArrowUpRight size={13} className={styles.metaMapIcon} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className={styles.metaValue}>{loc.address}</span>
                  )}
                </div>
              );
            })}
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>{c.emailLabel}</span>
              <a
                href={`mailto:${cms.footer_contact.email}`}
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                {cms.footer_contact.email}
              </a>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>{c.phoneLabel}</span>
              <a
                href={`tel:${cms.footer_contact.phone.replace(/[^+\d]/g, "")}`}
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                {cms.footer_contact.phone}
              </a>
            </div>
            {cms.footer_contact.hours ? (
              <div className={styles.metaBlock}>
                <span className={styles.metaLabel}>Opening hours</span>
                <span className={styles.metaValue}>{cms.footer_contact.hours}</span>
              </div>
            ) : null}
          </div>
        </div>

        <div className={styles.formPanel}>
          <ContactForm idPrefix="page-contact" />
        </div>
      </div>
    </section>
  );
}
