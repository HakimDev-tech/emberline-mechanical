import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Phone } from "lucide-react";
import { getServiceBySlug, hvacServices } from "@/lib/data";
import { SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site";

export function generateStaticParams() {
  return hvacServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <section className="hero">
        <div className="container">
          <Link
            href="/services"
            className="eyebrow"
            style={{ marginBottom: 20, color: "var(--ink-secondary)" }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to all services</span>
          </Link>
          <div style={{ maxWidth: 820, display: "flex", flexDirection: "column", gap: 18 }}>
            <span className={`tag ${service.accent === "amber" ? "tag-amber" : "tag-blue"}`} style={{ width: "fit-content" }}>
              {service.code} · {service.shortTitle}
            </span>
            <h1 className="display-xl">{service.title}</h1>
            <p className="lede">{service.heroCopy}</p>
            <div className="hero-actions">
              <Link href={`/contact?service=${service.slug}`} className="btn btn-amber">
                <span>Request {service.shortTitle} Quote</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href={SITE_PHONE_HREF} className="btn btn-outline">
                <Phone size={16} aria-hidden="true" />
                <span>Call {SITE_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container grid-2">
          <div className="card">
            <span className="eyebrow">When to schedule</span>
            <h2 className="display-md">Common warning signs</h2>
            <ul className="check-list">
              {service.symptoms.map((item) => (
                <li key={item}>
                  <Check size={16} color="var(--amber)" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <span className="eyebrow eyebrow-blue">Scope checklist</span>
            <h2 className="display-md">What is included</h2>
            <ul className="check-list">
              {service.included.map((item) => (
                <li key={item}>
                  <Check size={16} color="var(--blue)" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 820 }}>
          <span className="eyebrow">Technical note</span>
          <p className="lede" style={{ marginTop: 10, marginBottom: 36 }}>
            {service.equipmentNote}
          </p>

          <h2 className="display-md" style={{ marginBottom: 18 }}>
            Frequently asked questions
          </h2>
          <div style={{ display: "grid", gap: 14 }}>
            {service.faqs.map((faq) => (
              <article className="card" key={faq.q}>
                <h3 style={{ fontSize: "1.02rem" }}>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
