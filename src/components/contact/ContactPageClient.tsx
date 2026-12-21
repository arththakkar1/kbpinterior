"use client";

import { ContactForm } from "./ContactForm";
import styles from "./ContactPage.module.css";

export function ContactPageClient() {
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
            Contact Us
          </span>
          <h1 className={styles.title}>Begin a conversation.</h1>
          <p className={styles.lead}>
            Share your project brief and sector below. A senior director from
            our project team will respond directly.
          </p>

          <div className={styles.studioMeta}>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Office</span>
              <span className={styles.metaValue}>
                Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd,
                Thaltej, Ahmedabad — 380058
              </span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Email</span>
              {/* TODO: Migrate to a custom domain email (e.g., info@ or projects@kbpinterior.com) */}
              <a
                href="mailto:kbpinteriorprojects@gmail.com"
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                kbpinteriorprojects@gmail.com
              </a>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Phone</span>
              {/* TODO: Replace dummy placeholder with verified business phone number */}
              <a
                href="tel:+919825000000"
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                +91 98250 00000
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
