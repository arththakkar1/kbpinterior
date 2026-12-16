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
          <h1 className={styles.title}>Start a conversation.</h1>
          <p className={styles.lead}>
            Share your details and project domain below. Our studio team will
            connect with you directly.
          </p>

          <div className={styles.studioMeta}>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Studio</span>
              <span className={styles.metaValue}>
                Office 103, Swati Clover, Shilaj Circle, Sardar Patel Ring Rd,
                Thaltej, Ahmedabad — 380058
              </span>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Email</span>
              <a
                href="mailto:studio@kbpinterior.com"
                className={`${styles.metaValue} ${styles.metaLink}`}
              >
                studio@kbpinterior.com
              </a>
            </div>
            <div className={styles.metaBlock}>
              <span className={styles.metaLabel}>Phone</span>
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
