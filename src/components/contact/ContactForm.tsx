"use client";

import { useState, type FormEvent } from "react";
import styles from "./ContactPage.module.css";

const DOMAINS = ["Residential", "Commercial", "Hospitality", "Retail"] as const;

interface ContactFormProps {
  idPrefix?: string;
}

export function ContactForm({ idPrefix = "contact" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [domain, setDomain] = useState<(typeof DOMAINS)[number]>("Residential");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setCity("");
    setDomain("Residential");
    setMessage("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className={styles.successBox} role="status">
        <h3 className={styles.successTitle}>Message received.</h3>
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
            type="tel"
            required
            placeholder="+91 98250 00000"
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
          Domain
        </label>
        <select
          id={`${idPrefix}-domain`}
          name="domain"
          value={domain}
          onChange={(e) =>
            setDomain(e.target.value as (typeof DOMAINS)[number])
          }
          className={styles.select}
        >
          {DOMAINS.map((item) => (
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

      <button type="submit" className={styles.submitBtn}>
        Send Message
      </button>
    </form>
  );
}
