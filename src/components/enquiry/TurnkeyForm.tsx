"use client";

import { useState, type FormEvent } from "react";
import { TURNKEY_BUDGETS } from "@/lib/site-data";
import { RollText } from "@/components/ui/RollText";
import type { ConfirmationPayload } from "./DesignForm";

interface TurnkeyFormProps {
  active: boolean;
  about: string;
  onSubmitted: (payload: ConfirmationPayload) => void;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export function TurnkeyForm({
  active,
  about,
  onSubmitted,
}: TurnkeyFormProps) {
  const [budget, setBudget] = useState<string>("1 to 3 crore");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErr: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) nextErr.name = "Your name, please.";
    if (trimmedPhone.replace(/\D/g, "").length < 8) {
      nextErr.phone = "A number we can call or WhatsApp.";
    }
    if (trimmedEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmedEmail)) {
      nextErr.email = "This email looks incomplete.";
    }

    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      return;
    }

    const lines = [
      "Hello KBP Construction,",
      `Rough budget: ${budget}`,
    ];
    if (city.trim()) lines.push(`City: ${city.trim()}`);
    if (about) lines.push(`About: ${about}`);
    lines.push("", `Name: ${trimmedName}`, `Phone: ${trimmedPhone}`);
    if (trimmedEmail) lines.push(`Email: ${trimmedEmail}`);
    lines.push("", "Sent from the KBP Interior website");

    const subject = about
      ? `A turnkey project with KBP Construction (${about})`
      : "A turnkey project with KBP Construction";
    const mailto = `mailto:sales@kbpinterior.com?cc=admin@kbpinterior.com&subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;

    window.open(mailto, "_blank", "noopener");
    onSubmitted({
      firstName: trimmedName.split(" ")[0],
      via: "email",
      destinationLabel: "us",
    });
  };

  return (
    <form
      className="form"
      id="form-turnkey"
      role="tabpanel"
      aria-labelledby="tab-turnkey"
      hidden={!active}
      noValidate
      onSubmit={handleSubmit}
    >
      <fieldset className="chips chips-one">
        <legend className="sr">Rough budget</legend>
        {TURNKEY_BUDGETS.map((item) => (
          <label key={item.value}>
            <input
              type="radio"
              name="budget"
              value={item.value}
              checked={budget === item.value}
              onChange={() => setBudget(item.value)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>

      <div className="fields">
        <label className={`field ${errors.name ? "is-bad" : ""}`}>
          <span className="label">Name</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            enterKeyHint="next"
            required
            value={name}
            aria-invalid={Boolean(errors.name)}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
          />
          {errors.name ? <span className="err">{errors.name}</span> : null}
        </label>

        <label className={`field ${errors.phone ? "is-bad" : ""}`}>
          <span className="label">Phone or WhatsApp</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            enterKeyHint="next"
            required
            value={phone}
            aria-invalid={Boolean(errors.phone)}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            }}
          />
          {errors.phone ? <span className="err">{errors.phone}</span> : null}
        </label>

        <label className="field">
          <span className="label">
            City of the plot <i className="opt">optional</i>
          </span>
          <input
            name="city"
            type="text"
            autoComplete="address-level2"
            autoCapitalize="words"
            enterKeyHint="next"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </label>

        <label className={`field ${errors.email ? "is-bad" : ""}`}>
          <span className="label">
            Email <i className="opt">optional</i>
          </span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            value={email}
            aria-invalid={Boolean(errors.email)}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
          />
          {errors.email ? <span className="err">{errors.email}</span> : null}
        </label>
      </div>

      <div className="form-send">
        <button
          className="btn btn-fill"
          type="submit"
          aria-label="Begin with a conversation"
        >
          <RollText text="Begin with a conversation" />
        </button>
      </div>
    </form>
  );
}
