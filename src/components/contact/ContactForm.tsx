"use client";

import { useState, type FormEvent } from "react";
import { submitInquiry } from "@/lib/submit-inquiry";
import styles from "./ContactPage.module.css";

const DOMAINS = ["Residential", "Commercial", "Hospitality", "Retail"] as const;

interface ContactFormProps {
  idPrefix?: string;
}

export function ContactForm({ idPrefix = "contact" }: ContactFormProps) {
  const domains = DOMAINS;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [domain, setDomain] = useState<string>(domains[0]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      await submitInquiry({
        formType: "contact",
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        subject: `${domain} enquiry`,
        message: message.trim(),
        details: { domain },
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Could not send message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setCity("");
    setDomain(domains[0]);
    setMessage("");
    setSubmitError("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className={styles.successBox} role="status">
        <h3 className={styles.successTitle}>Enquiry received.</h3>
        <p className={styles.successCopy}>
          Thank you, {name}. Our team will review your {domain.toLowerCase()}{" "}
          enquiry for {city} and reach out shortly.
        </p>
        <button type="button" className={styles.resetBtn} onClick={handleReset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor={`${idPrefix}-name`} className={styles.label}>
            Name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            autoComplete="name"
            type="text"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor={`${idPrefix}-email`} className={styles.label}>
            Email
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            autoComplete="email"
            type="email"
            required
            placeholder="you@domain.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor={`${idPrefix}-phone`} className={styles.label}>
            Phone number
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            autoComplete="tel"
            type="tel"
            required
            placeholder="+91 98980 87683"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor={`${idPrefix}-city`} className={styles.label}>
            City
          </label>
          <input
            id={`${idPrefix}-city`}
            name="city"
            autoComplete="address-level2"
            type="text"
            required
            placeholder="Ahmedabad"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${idPrefix}-domain`} className={styles.label}>
          Project type
        </label>
        <select
          id={`${idPrefix}-domain`}
          name="domain"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className={styles.select}
        >
          {domains.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${idPrefix}-message`} className={styles.label}>
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          required
          placeholder="Tell us about your project..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={styles.textarea}
        />
      </div>

      {submitError ? (
        <p role="alert" style={{ color: "#b91c1c", fontSize: "0.85rem", margin: 0 }}>
          {submitError}
        </p>
      ) : null}

      <button type="submit" disabled={submitting} className={styles.submitBtn}>
        {submitting ? "Sending..." : "Send enquiry"}
      </button>
    </form>
  );
}
