import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { hvacServices } from "@/lib/data";

export const metadata: Metadata = {
  title: "HVAC Services",
  description:
    "Explore AC & heat pump installation, heating repair, preventive maintenance, and urgent service triage.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow">Services Directory</span>
        <h1 className="display-xl" style={{ marginTop: 10, marginBottom: 16 }}>
          Heating, cooling &amp; system care.
        </h1>
        <p className="lede" style={{ marginBottom: 44 }}>
          Every service page outlines common symptoms, what a technician checks,
          and a direct path to prepare an accurate service brief.
        </p>

        <div className="grid-2">
          {hvacServices.map((service) => (
            <article className="card" key={service.slug}>
              <div className="card-meta">
                <span className={`tag ${service.accent === "amber" ? "tag-amber" : "tag-blue"}`}>
                  {service.code}
                </span>
                <span>{service.shortTitle}</span>
              </div>
              <h2 className="display-md">{service.title}</h2>
              <p>{service.summary}</p>
              <ul className="check-list">
                {service.included.slice(0, 3).map((item) => (
                  <li key={item}>
                    <Check size={16} color="var(--amber)" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: "auto", paddingTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link href={`/services/${service.slug}`} className="btn btn-amber btn-sm">
                  <span>View full scope</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <Link href={`/contact?service=${service.slug}`} className="btn btn-outline btn-sm">
                  Request estimate
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
