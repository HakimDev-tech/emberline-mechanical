import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "About & Standards",
  description:
    "How Emberline Mechanical structures diagnostics, equipment sizing, and commissioning quality.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 960 }}>
        <span className="eyebrow">About Emberline Mechanical</span>
        <h1 className="display-xl" style={{ marginTop: 10, marginBottom: 16 }}>
          Built for disciplined fieldwork, not shortcuts.
        </h1>
        <p className="lede" style={{ marginBottom: 36 }}>
          Emberline Mechanical is a fictional HVAC concept brand built by HK
          Labs to demonstrate how a trades business can earn trust immediately
          through technical clarity, honest disclosures, and frictionless
          service requests.
        </p>

        <div className="grid-2" style={{ marginBottom: 36 }}>
          <div className="card">
            <span className="eyebrow eyebrow-blue">Commissioning checklist</span>
            <h2 className="display-md">What every install verifies</h2>
            <ul className="check-list">
              {[
                "Static pressure & airflow balance measurement",
                "Refrigerant subcooling / superheat logging",
                "Safe condensate trap & overflow switch test",
                "Clear thermostat walkthrough & filter size label",
              ].map((item) => (
                <li key={item}>
                  <Check size={16} color="var(--blue)" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <span className="eyebrow">Pre-launch placeholders</span>
            <h2 className="display-md">Replace before going live</h2>
            <ul className="check-list">
              {[
                "State/regional mechanical license & EPA IDs",
                "Verified business address & real dispatch phone",
                "Authorized equipment brand badges (if held)",
                "Written workmanship & parts warranty terms",
              ].map((item) => (
                <li key={item}>
                  <Check size={16} color="var(--amber)" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Link href="/contact" className="btn btn-amber">
          <span>Preview Estimate Request Flow</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
