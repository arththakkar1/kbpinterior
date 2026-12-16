"use client";

import { useHpad } from "@/components/providers/HpadProvider";
import { ContactForm } from "./ContactForm";
import styles from "./ContactPage.module.css";

export function ContactPageClient() {
  const { cms } = useHpad();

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
            {cms.contactPage.eyebrow}
          </span>
          <h1 className={styles.title}>{cms.contactPage.title}</h1>
          <p className={styles.lead}>{cms.contactPage.lead}</p>

          <div className={styles.studioMeta}>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Studio</span>
              <span className={styles.metaValue}>
                {cms.contactPage.studioAddress}
              </span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Email</span>
              <a
                href={`mailto:${cms.contactPage.email}`}
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                {cms.contactPage.email}
              </a>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Phone</span>
              <a
                href={`tel:${cms.contactPage.phone.replace(/[^+\d]/g, "")}`}
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                {cms.contactPage.phone}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.formPanel}>
          <ContactForm idPrefix="page-contact" />
        </div>
      </div>
    </section>
  );
}
