"use client";

import { useCms } from "@/components/providers/CmsProvider";
import { ContactForm } from "./ContactForm";
import styles from "./ContactPage.module.css";

export function ContactPageClient() {
  const { cms } = useCms();
  const c = cms.contact_page;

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
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>{c.officeLabel}</span>
              <span className={styles.metaValue}>{c.address}</span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>{c.emailLabel}</span>
              <a
                href={`mailto:${c.email}`}
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                {c.email}
              </a>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>{c.phoneLabel}</span>
              <a
                href={`tel:${c.phone.replace(/[^+\d]/g, "")}`}
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                {c.phone}
              </a>
            </div>
            {c.hours ? (
              <div className={styles.metaBlock}>
                <span className={styles.metaLabel}>Hours</span>
                <span className={styles.metaValue}>{c.hours}</span>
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
