import Link from "next/link";
import {
  ArrowRight,
  Check,
  Flame,
  Phone,
  ShieldCheck,
  Snowflake,
  Wrench,
} from "lucide-react";
import { hvacServices, maintenancePlans, serviceAreas } from "@/lib/data";
import { SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site";

const serviceIcons = {
  "ac-installation": Snowflake,
  "heating-repair": Flame,
  "hvac-maintenance": Wrench,
  "emergency-services": ShieldCheck,
} as const;

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Heating · Cooling · Preventive Care</span>
            <h1 className="display-xl">
              Comfort engineered to hold steady in every season.
            </h1>
            <p className="lede">
              Emberline Mechanical helps homeowners and light-commercial teams
              replace aging equipment, diagnose heating faults accurately, and
              keep air-conditioning systems running efficiently without sales
              pressure.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-amber">
                <span>Request Structured Estimate</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href={SITE_PHONE_HREF} className="btn btn-outline">
                <Phone size={16} aria-hidden="true" />
                <span>Call {SITE_PHONE_DISPLAY}</span>
              </a>
            </div>
            <p className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
              Concept site by HK Labs · Fictional HVAC brand &amp; placeholder phone line
            </p>
          </div>

          <aside className="hero-panel" aria-label="Service overview snapshot">
            <div className="hero-panel-head">
              <span>Service Index</span>
              <span style={{ color: "var(--amber)" }}>Residential &amp; Commercial</span>
            </div>
            <div className="hero-spec-list">
              <div className="hero-spec-row is-blue">
                <span>Cooling &amp; Heat Pumps</span>
                <strong>Load-sized</strong>
              </div>
              <div className="hero-spec-row is-amber">
                <span>Furnace &amp; Heat Repair</span>
                <strong>Root-cause</strong>
              </div>
              <div className="hero-spec-row is-blue">
                <span>Seasonal Maintenance</span>
                <strong>2x / Year Plan</strong>
              </div>
              <div className="hero-spec-row is-amber">
                <span>Urgent Service Triage</span>
                <strong>Direct Brief</strong>
              </div>
            </div>
            <Link href="/services" className="btn btn-ghost btn-sm">
              <span>Browse all HVAC services</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">01 / Core Capabilities</span>
              <h2 className="display-lg" style={{ marginTop: 8 }}>
                Four services built around uptime.
              </h2>
            </div>
            <p>
              Clear scope, documented diagnostics, and practical equipment
              guidance across heating, cooling, and commercial rooftop units.
            </p>
          </div>

          <div className="grid-2">
            {hvacServices.map((service) => {
              const Icon = serviceIcons[service.slug];
              return (
                <article className="card" key={service.slug}>
                  <div className="card-meta">
                    <span
                      className={`tag ${service.accent === "amber" ? "tag-amber" : "tag-blue"}`}
                    >
                      {service.code}
                    </span>
                    <Icon
                      size={20}
                      color={service.accent === "amber" ? "var(--amber)" : "var(--blue)"}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="display-md">{service.title}</h3>
                  <p>{service.summary}</p>
                  <div style={{ marginTop: "auto", paddingTop: 8, display: "flex", gap: 10, flexWrap: "wrap" }}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="btn btn-ghost btn-sm"
                    >
                      <span>Service details</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="btn btn-outline btn-sm"
                    >
                      Request quote
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow eyebrow-blue">02 / Preventive Agreements</span>
              <h2 className="display-lg" style={{ marginTop: 8 }}>
                Maintenance tiers without hidden fluff.
              </h2>
            </div>
            <p>
              Illustrative plan structure showing how recurring HVAC care is
              organized for homeowners and facility managers.
            </p>
          </div>

          <div className="grid-3">
            {maintenancePlans.map((plan) => (
              <article
                key={plan.name}
                className={`card ${plan.highlight ? "card-highlight" : ""}`}
              >
                <div className="card-meta">
                  <span className={plan.highlight ? "tag tag-amber" : "tag"}>
                    {plan.highlight ? "Most selected pattern" : "Service tier"}
                  </span>
                </div>
                <h3 className="display-md">{plan.name}</h3>
                <p className="mono" style={{ fontSize: "0.78rem", color: "var(--blue)" }}>
                  {plan.cadence}
                </p>
                <p>{plan.description}</p>
                <ul className="check-list">
                  {plan.points.map((point) => (
                    <li key={point}>
                      <Check
                        size={16}
                        color={plan.highlight ? "var(--amber)" : "var(--blue)"}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: "auto", paddingTop: 10 }}>
                  <Link
                    href="/contact?service=hvac-maintenance"
                    className={`btn btn-sm ${plan.highlight ? "btn-amber" : "btn-outline"}`}
                    style={{ width: "100%" }}
                  >
                    Ask about {plan.name}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">03 / Operating Standards</span>
              <h2 className="display-lg" style={{ marginTop: 8 }}>
                Accountability before we leave the driveway.
              </h2>
            </div>
            <p>
              Example trust blocks ready to be replaced with verified contractor
              licenses, insurance certificates, and manufacturer programs before
              production launch.
            </p>
          </div>

          <div className="grid-4">
            {[
              ["STD-01", "Written Diagnostics", "Clear fault explanation and options documented before repair authorization."],
              ["STD-02", "Load-Verified Sizing", "New installs sized around actual heat gain/loss rather than rule-of-thumb swaps."],
              ["STD-03", "License Placeholder", "Insert verified state/regional mechanical contractor license ID prior to launch."],
              ["STD-04", "Warranty Placeholder", "Insert confirmed parts & workmanship coverage terms prior to launch."],
            ].map(([code, title, desc]) => (
              <div className="card" key={code}>
                <span className="mono" style={{ fontSize: "0.72rem", color: "var(--amber)" }}>
                  {code}
                </span>
                <h3 className="display-md" style={{ fontSize: "1.2rem" }}>
                  {title}
                </h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow eyebrow-blue">04 / Coverage (Sample)</span>
              <h2 className="display-lg" style={{ marginTop: 8 }}>
                Regional dispatch territories.
              </h2>
            </div>
            <Link href="/service-areas" className="btn btn-outline btn-sm">
              <span>View territory filter</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-2">
            {serviceAreas.slice(0, 2).map((area) => (
              <div className="card" key={area.id}>
                <div className="card-meta">
                  <span className="tag tag-blue">{area.focus}</span>
                  <span>Illustrative zone</span>
                </div>
                <h3 className="display-md">{area.region}</h3>
                <p>{area.zones}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">Ready to plan your visit?</span>
            <h2 className="display-lg" style={{ marginTop: 8 }}>
              Start with a clear service brief.
            </h2>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/contact" className="btn btn-amber">
              <span>Open Estimate Form</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a href={SITE_PHONE_HREF} className="btn btn-outline">
              <Phone size={16} aria-hidden="true" />
              <span>{SITE_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
