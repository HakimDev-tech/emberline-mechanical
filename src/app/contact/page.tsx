import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { EstimateForm } from "@/components/estimate-form";
import { SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Estimate",
  description:
    "Prepare a structured HVAC service or replacement estimate brief for Emberline Mechanical.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 900 }}>
        <span className="eyebrow">Contact &amp; Estimates</span>
        <h1 className="display-xl" style={{ marginTop: 10, marginBottom: 14 }}>
          Request a service or estimate.
        </h1>
        <p className="lede" style={{ marginBottom: 24 }}>
          Share equipment age, urgency, and property details to generate a clean
          service brief. For urgent no-heat or no-cooling demos, use the
          placeholder phone link below.
        </p>

        <div style={{ marginBottom: 28 }}>
          <a href={SITE_PHONE_HREF} className="btn btn-outline">
            <Phone size={16} aria-hidden="true" />
            <span>Placeholder Service Line: {SITE_PHONE_DISPLAY}</span>
          </a>
        </div>

        <EstimateForm initialService={service} />
      </div>
    </section>
  );
}
