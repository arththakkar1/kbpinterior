"use client";

import { useEffect, useState, type FormEvent } from "react";
import { DESIGN_SCOPES } from "@/lib/site-data";
import { submitInquiry } from "@/lib/submit-inquiry";
import { RollText } from "@/components/ui/RollText";

export interface ConfirmationPayload {
  firstName: string;
  via: "email" | "whatsapp";
  destinationLabel: string;
}

interface DesignFormProps {
  active: boolean;
  initialScope: string;
  about: string;
  onSubmitted: (payload: ConfirmationPayload) => void;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export function DesignForm({
  active,
  initialScope,
  about,
  onSubmitted,
}: DesignFormProps) {
  const [scopes, setScopes] = useState<string[]>([
    initialScope || "Design Analysis & Planning",
  ]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (initialScope) {
      const matched = DESIGN_SCOPES.find((s) =>
        s.value.toLowerCase().startsWith(initialScope.toLowerCase())
      );
      if (matched) setScopes([matched.value]);
    }
  }, [initialScope]);

  const toggleScope = (value: string) => {
    setScopes((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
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

    setSubmitting(true);
    setSubmitError("");
    try {
      const subject = about
        ? `Project Enquiry (${about})`
        : scopes.length
          ? scopes.join(", ")
          : "Project Enquiry";
      await submitInquiry({
        formType: "design",
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail,
        city: city.trim(),
        subject,
        message: message.trim(),
        details: {
          scopes,
          about: about || "",
        },
      });
      onSubmitted({
        firstName: trimmedName.split(" ")[0],
        via: "email",
        destinationLabel: "us",
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Could not send enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      className="form tf"
      id="form-design"
      role="tabpanel"
      aria-labelledby="tab-design"
      hidden={!active}
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="tf-section">
        <div className="tf-head-row">
          <span className="label tf-label">01 / Disciplines</span>
          <span className="label tf-count">
            {String(scopes.length).padStart(2, "0")} selected
          </span>
        </div>
        <fieldset className="tf-matrix">
          <legend className="sr">I am thinking about</legend>
          {DESIGN_SCOPES.map((scope, idx) => {
            const checked = scopes.includes(scope.value);
            return (
              <label
                key={scope.value}
                className={`tf-cell ${checked ? "is-on" : ""}`}
              >
                <input
                  type="checkbox"
                  name="scope"
                  value={scope.value}
                  checked={checked}
                  onChange={() => toggleScope(scope.value)}
                />
                <span className="tf-cell-num label">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="tf-cell-name">{scope.label}</span>
                <span className="tf-cell-mark" aria-hidden="true" />
              </label>
            );
          })}
        </fieldset>
      </div>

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
            City <i className="opt">optional</i>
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

        <label className="field field-wide">
          <span className="label">
            A few words <i className="opt">optional</i>
          </span>
          <textarea
            name="message"
            rows={2}
            autoCapitalize="sentences"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
      </div>

      {submitError ? (
        <p className="err" role="alert" style={{ marginBottom: "12px" }}>
          {submitError}
        </p>
      ) : null}

      <div className="form-send">
        <button
          className="btn btn-fill tf-submit"
          type="submit"
          disabled={submitting}
          aria-label="Send enquiry"
        >
          <RollText text={submitting ? "Sending..." : "Send enquiry"} />
        </button>
      </div>
    </form>
  );
}
