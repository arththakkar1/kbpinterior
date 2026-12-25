"use client";

import { useEffect, useState, type FormEvent } from "react";
import { VISIT_PLACES, type VisitPlaceId } from "@/lib/site-data";
import { submitInquiry } from "@/lib/submit-inquiry";
import { RollText } from "@/components/ui/RollText";
import type { ConfirmationPayload } from "./DesignForm";

interface VisitFormProps {
  active: boolean;
  initialPlace: VisitPlaceId;
  about: string;
  onSubmitted: (payload: ConfirmationPayload) => void;
}

interface FieldErrors {
  name?: string;
  phone?: string;
}

export function VisitForm({
  active,
  initialPlace,
  about,
  onSubmitted,
}: VisitFormProps) {
  const [place, setPlace] = useState<VisitPlaceId>(initialPlace || "studio");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("2");
  const [minDate, setMinDate] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    setPlace(initialPlace || "studio");
  }, [initialPlace]);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setMinDate(tomorrow.toISOString().slice(0, 10));
  }, []);

  const selectedPlace =
    VISIT_PLACES.find((p) => p.value === place) ?? VISIT_PLACES[0];

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as
      | HTMLButtonElement
      | null;
    const via =
      (submitter?.getAttribute("data-via") as "whatsapp" | "email" | null) ||
      "email";
    const waNumber =
      submitter?.getAttribute("data-to") || selectedPlace.whatsapp || "";

    const nextErr: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) nextErr.name = "Your name, please.";
    if (trimmedPhone.replace(/\D/g, "").length < 8) {
      nextErr.phone = "A number we can call or WhatsApp.";
    }

    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      await submitInquiry({
        formType: "visit",
        name: trimmedName,
        phone: trimmedPhone,
        subject: `Visit request · ${selectedPlace.name}`,
        message: `Preferred day: ${date || "flexible"} · Guests: ${guests || "2"}`,
        details: {
          place: selectedPlace.name,
          placeId: place,
          date: date || "flexible",
          guests: guests || "2",
          via,
          about: about || "",
        },
      });

      if (via === "whatsapp" && waNumber) {
        const lines = [
          `Hello, I would like to visit ${selectedPlace.name}.`,
          `Preferred day: ${date || "flexible"}`,
          `Guests: ${guests || "2"}`,
        ];
        if (about) lines.push(`About: ${about}`);
        lines.push("", `Name: ${trimmedName}`, `Phone: ${trimmedPhone}`, "", "Sent from the KBP Interior website");
        window.open(
          `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`,
          "_blank",
          "noopener"
        );
        onSubmitted({
          firstName: trimmedName.split(" ")[0],
          via: "whatsapp",
          destinationLabel: selectedPlace.name,
        });
      } else {
        onSubmitted({
          firstName: trimmedName.split(" ")[0],
          via: "email",
          destinationLabel: "us",
        });
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Could not send visit request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      className="form"
      id="form-visit"
      role="tabpanel"
      aria-labelledby="tab-visit"
      hidden={!active}
      noValidate
      onSubmit={handleSubmit}
    >
      <fieldset className="chips chips-one chips-place">
        <legend className="sr">Which place?</legend>
        {VISIT_PLACES.map((item) => (
          <label key={item.value} className={item.chipClass}>
            <input
              type="radio"
              name="place"
              value={item.value}
              checked={place === item.value}
              onChange={() => setPlace(item.value)}
            />
            <span>{item.label}</span>
          </label>
        ))}
      </fieldset>

      {place === "studio" ? (
        <p className="visit-note label" style={{ display: "block" }}>
          Design Saturdays: the studio opens every Saturday, at Oxygen, Telav.{" "}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Oxygen%2C%20Sanand-Sanathal%20Highway%2C%20Telav%2C%20Ahmedabad%20382210"
            target="_blank"
            rel="noopener noreferrer"
          >
            Directions
          </a>
        </p>
      ) : null}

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
            Preferred day <i className="opt">optional</i>
          </span>
          <input
            name="date"
            type="date"
            autoComplete="off"
            min={minDate}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>

        <label className="field">
          <span className="label">
            Guests <i className="opt">optional</i>
          </span>
          <input
            name="guests"
            type="number"
            min={1}
            max={20}
            inputMode="numeric"
            autoComplete="off"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          />
        </label>
      </div>

      {submitError ? (
        <p className="err" role="alert" style={{ marginBottom: "12px" }}>
          {submitError}
        </p>
      ) : null}

      <div className="form-send">
        {place !== "studio" ? (
          <>
            <button
              className="btn btn-fill"
              type="submit"
              disabled={submitting}
              data-via="whatsapp"
              data-to="919537418264"
              aria-label="WhatsApp KBP Interior"
            >
              <RollText text={submitting ? "Saving..." : "WhatsApp KBP"} />
            </button>
            <button
              className="btn btn-fill"
              type="submit"
              disabled={submitting}
              data-via="whatsapp"
              data-to="917984611030"
              aria-label="WhatsApp Nirav"
            >
              <RollText text={submitting ? "Saving..." : "WhatsApp Nirav"} />
            </button>
          </>
        ) : null}

        <button
          className={`btn ${place === "studio" ? "btn-fill" : "btn-line"}`}
          type="submit"
          disabled={submitting}
          data-via="email"
          aria-label="Book visit"
        >
          <RollText text={submitting ? "Saving..." : place === "studio" ? "Request Visit" : "Submit"} />
        </button>
      </div>
    </form>
  );
}
