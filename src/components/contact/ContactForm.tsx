"use client";

import { useState, type FormEvent } from "react";
import { inquiryError } from "@/lib/inquiry-validation";
import { submitInquiry } from "@/lib/submit-inquiry";
import styles from "./ContactPage.module.css";

const DOMAINS = ["Residential", "Commercial", "Hospitality", "Retail & Showroom"] as const;

interface ContactFormProps {
  idPrefix?: string;
}

export function ContactForm({ idPrefix = "contact" }: ContactFormProps) {
  const domains = DOMAINS;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [domain, setDomain] = useState<string>("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const error = inquiryError(name, email, phone);
    if (error) {
      setSubmitError(error);
      const target = name.trim().length < 2 ? "name"
        : !phone.trim() || (email.trim() && inquiryError(name, email, "")) ? "email" : "phone";
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${target}"]`)?.focus();
      return;
    }
    if (!domain) {
      setSubmitError("Please select a project type.");
      e.currentTarget.querySelector<HTMLSelectElement>('[name="domain"]')?.focus();
      return;
    }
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
    setDomain("");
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
          enquiry{city.trim() ? ` for ${city.trim()}` : ""} and reach out shortly.
        </p>
        <button type="button" className={styles.resetBtn} onClick={handleReset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <p className={styles.note}>Enter your name and either an email address or a phone number.</p>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor={`${idPrefix}-name`} className={styles.label}>
            Name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            required
            minLength={2}
            autoComplete="name"
            type="text"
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
            placeholder="+91 00000 00000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor={`${idPrefix}-city`} className={styles.label}>
            City (optional)
          </label>
          <input
            id={`${idPrefix}-city`}
            name="city"
            autoComplete="address-level2"
            type="text"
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
          required
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className={styles.select}
        >
          <option value="" disabled>
            Select a project
          </option>
          {domains.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${idPrefix}-message`} className={styles.label}>
          Message (optional)
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          placeholder="Tell us about your project..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={styles.textarea}
        />
      </div>

      <p className={styles.note}>KBP stores your details to respond to this enquiry. Please leave out sensitive information.</p>
      {submitError ? (
        <p role="alert" ref={(el) => { el?.scrollIntoView({ block: "nearest" }); }} className={styles.error}>
          {submitError}
        </p>
      ) : null}

      <button type="submit" disabled={submitting} className={styles.submitBtn}>
        {submitting ? "Sending..." : "Send enquiry"}
      </button>
    </form>
  );
}
