"use client";

import { useState } from "react";
import { AlertTriangle, Check, Copy } from "lucide-react";
import { hvacServices } from "@/lib/data";

export function EstimateForm({ initialService }: { initialService?: string }) {
  const [service, setService] = useState(
    hvacServices.some((s) => s.slug === initialService)
      ? initialService!
      : "ac-installation"
  );
  const [urgency, setUrgency] = useState("Standard (next few days)");
  const [propertyType, setPropertyType] = useState("Single-family home");
  const [systemAge, setSystemAge] = useState("8–12 years");
  const [postalCode, setPostalCode] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedLabel =
    hvacServices.find((s) => s.slug === service)?.title ?? service;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = [
      "EMBERLINE MECHANICAL — LOCAL REQUEST BRIEF (NOT SENT)",
      `Service: ${selectedLabel}`,
      `Urgency: ${urgency}`,
      `Property: ${propertyType}`,
      `System age: ${systemAge}`,
      `ZIP / Postal code: ${postalCode || "Not provided"}`,
      `Contact: ${name || "Not provided"} | ${email || "No email"} | ${phone || "No phone"}`,
      `Notes: ${notes.trim() || "None"}`,
    ];
    setPreview(lines.join("\n"));
    setCopied(false);
  }

  async function handleCopy() {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div className="notice-box" role="note">
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
        <div>
          <strong>Demo form — nothing is transmitted:</strong> No backend email
          or CRM provider is connected to this concept site. Submitting formats
          a local, copyable estimate brief so you can preview the intake flow.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="card" noValidate={false}>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="em-service">Service needed</label>
            <select
              id="em-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {hvacServices.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="em-urgency">Urgency</label>
            <select
              id="em-urgency"
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
            >
              <option>Standard (next few days)</option>
              <option>Priority (cooling/heating degraded)</option>
              <option>Urgent (no heat / no cooling)</option>
              <option>Planning / replacement quote</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="em-property">Property type</label>
            <select
              id="em-property"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option>Single-family home</option>
              <option>Townhome / Condo</option>
              <option>Small office / Retail</option>
              <option>Multi-unit / Commercial RTU</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="em-age">Equipment age (approx.)</label>
            <select
              id="em-age"
              value={systemAge}
              onChange={(e) => setSystemAge(e.target.value)}
            >
              <option>Under 5 years</option>
              <option>5–8 years</option>
              <option>8–12 years</option>
              <option>12+ years</option>
              <option>Not sure</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="em-name">Your name</label>
            <input
              id="em-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Alex Morgan"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="em-zip">ZIP / Postal code</label>
            <input
              id="em-zip"
              type="text"
              required
              autoComplete="postal-code"
              placeholder="e.g. 00120"
              value={postalCode}
              onChange={(e) => setPostalCode(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="em-email">Email</label>
            <input
              id="em-email"
              type="email"
              required
              autoComplete="email"
              placeholder="alex@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="em-phone">Phone (optional)</label>
            <input
              id="em-phone"
              type="tel"
              autoComplete="tel"
              placeholder="(555) 010-0199"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="field field-full">
            <label htmlFor="em-notes">Symptoms or project notes</label>
            <textarea
              id="em-notes"
              placeholder="Describe thermostat codes, airflow issues, or equipment you are considering replacing..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
          <button type="submit" className="btn btn-amber">
            Preview Estimate Brief (Local Only)
          </button>
          <span style={{ fontSize: "0.84rem", color: "var(--ink-muted)", alignSelf: "center" }}>
            No message is sent or stored.
          </span>
        </div>
      </form>

      {preview && (
        <div className="brief-preview" role="region" aria-label="Local estimate brief preview">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <strong className="mono" style={{ fontSize: "0.8rem", color: "var(--blue)" }}>
              LOCAL BRIEF GENERATED — NOT TRANSMITTED
            </strong>
            <button type="button" className="btn btn-ghost btn-sm" onClick={handleCopy}>
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy brief"}</span>
            </button>
          </div>
          <pre>{preview}</pre>
        </div>
      )}
    </div>
  );
}
