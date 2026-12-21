"use client";

import { useEffect, useState, type FormEvent } from "react";
import { TURNKEY_BUDGETS, TURNKEY_SCOPES } from "@/lib/site-data";
import { RollText } from "@/components/ui/RollText";
import type { ConfirmationPayload } from "./DesignForm";

interface TurnkeyFormProps {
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

const DISCIPLINE_SCOPES = TURNKEY_SCOPES.filter(
  (item) => item.value !== "Full Turnkey Package"
);

const VALID_DISCIPLINE_VALUES = new Set<string>(
  DISCIPLINE_SCOPES.map((item) => item.value)
);

function parseCustomScopes(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => VALID_DISCIPLINE_VALUES.has(s));
}

export function TurnkeyForm({
  active,
  initialScope,
  about,
  onSubmitted,
}: TurnkeyFormProps) {
  const [scopeMode, setScopeMode] = useState<"full" | "custom">(() =>
    parseCustomScopes(initialScope).length > 0 ? "custom" : "full"
  );
  const [customScopes, setCustomScopes] = useState<string[]>(() =>
    parseCustomScopes(initialScope)
  );
  const [budget, setBudget] = useState<string>("1 to 3 crore");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    const parsed = parseCustomScopes(initialScope);
    if (parsed.length > 0 && parsed.length < DISCIPLINE_SCOPES.length) {
      setScopeMode("custom");
      setCustomScopes(parsed);
    } else {
      setScopeMode("full");
      setCustomScopes([]);
    }
  }, [initialScope]);

  const toggleCustomScope = (value: string) => {
    setCustomScopes((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const resolvedScopes =
    scopeMode === "full" || customScopes.length === 0
      ? ["Full Turnkey Package (01–08)"]
      : customScopes;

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
      `Turnkey scope: ${resolvedScopes.join(", ")}`,
      `Estimated outlay: ${budget}`,
    ];
    if (city.trim()) lines.push(`City: ${city.trim()}`);
    if (about) lines.push(`About: ${about}`);
    lines.push("", `Name: ${trimmedName}`, `Phone: ${trimmedPhone}`);
    if (trimmedEmail) lines.push(`Email: ${trimmedEmail}`);
    if (notes.trim()) lines.push("", `Brief: ${notes.trim()}`);
    lines.push("", "Sent from the KBP Interior website");

    const subject = about
      ? `Turnkey Brief — KBP Interior (${about})`
      : "Turnkey Brief — KBP Interior";
    const mailto = `mailto:kbpinteriorprojects@gmail.com?subject=${encodeURIComponent(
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
      className="form tf"
      id="form-turnkey"
      role="tabpanel"
      aria-labelledby="tab-turnkey"
      hidden={!active}
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="tf-section">
        <div className="tf-head-row">
          <span className="label tf-label">01 / Scope of Execution</span>
          <span className="label tf-count">
            {scopeMode === "full" || customScopes.length === 0
              ? "All 08 stages"
              : `${String(customScopes.length).padStart(2, "0")} selected`}
          </span>
        </div>

        <div className="tf-mode" role="group" aria-label="Turnkey package mode">
          <button
            type="button"
            className={scopeMode === "full" ? "is-on" : ""}
            aria-pressed={scopeMode === "full"}
            onClick={() => setScopeMode("full")}
          >
            <span className="label">Full Turnkey (01–08)</span>
          </button>
          <button
            type="button"
            className={scopeMode === "custom" ? "is-on" : ""}
            aria-pressed={scopeMode === "custom"}
            onClick={() => setScopeMode("custom")}
          >
            <span className="label">Select Disciplines</span>
          </button>
        </div>

        {scopeMode === "full" ? (
          <p className="tf-note">
            Single-source delivery covering Pre-Construction &amp; Material
            Curation, Civil &amp; Structural Works, MEP, Workshop Millwork,
            Surface Finishes, Furniture &amp; Furnishings, Hardware &amp; Decor,
            and Final Handover.
          </p>
        ) : (
          <fieldset className="tf-matrix">
            <legend className="sr">Select turnkey disciplines</legend>
            {DISCIPLINE_SCOPES.map((item, idx) => {
              const checked = customScopes.includes(item.value);
              return (
                <label
                  key={item.value}
                  className={`tf-cell ${checked ? "is-on" : ""}`}
                >
                  <input
                    type="checkbox"
                    name="turnkeyScope"
                    value={item.value}
                    checked={checked}
                    onChange={() => toggleCustomScope(item.value)}
                  />
                  <span className="tf-cell-num label">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="tf-cell-name">{item.label}</span>
                  <span className="tf-cell-mark" aria-hidden="true" />
                </label>
              );
            })}
          </fieldset>
        )}
      </div>

      <div className="tf-section">
        <div className="tf-head-row">
          <span className="label tf-label">02 / Estimated Outlay</span>
          <span className="label tf-count">{budget}</span>
        </div>
        <fieldset className="tf-scale">
          <legend className="sr">Rough budget</legend>
          {TURNKEY_BUDGETS.map((item) => {
            const activeBudget = budget === item.value;
            return (
              <label
                key={item.value}
                className={`tf-scale-item ${activeBudget ? "is-on" : ""}`}
              >
                <input
                  type="radio"
                  name="budget"
                  value={item.value}
                  checked={activeBudget}
                  onChange={() => setBudget(item.value)}
                />
                <span className="label">{item.label}</span>
              </label>
            );
          })}
        </fieldset>
      </div>

      <div className="tf-section">
        <div className="tf-head-row">
          <span className="label tf-label">03 / Site &amp; Contact</span>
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
              City / Site location <i className="opt">optional</i>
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
              Area, architect &amp; timeline <i className="opt">optional</i>
            </span>
            <textarea
              name="notes"
              rows={2}
              autoCapitalize="sentences"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="form-send">
        <button
          className="btn btn-fill tf-submit"
          type="submit"
          aria-label="Send turnkey brief"
        >
          <RollText text="Send turnkey brief" />
        </button>
      </div>
    </form>
  );
}
