import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AreaDirectory } from "@/components/area-directory";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Illustrative regional HVAC dispatch territories for residential and light-commercial properties.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <section className="section">
      <div className="container">
        <span className="eyebrow eyebrow-blue">Regional Coverage</span>
        <h1 className="display-xl" style={{ marginTop: 10, marginBottom: 14 }}>
          Service areas &amp; dispatch zones.
        </h1>
        <p className="lede" style={{ marginBottom: 32 }}>
          Filter the sample territories below by property type. Replace these
          placeholder ZIP bands with real service boundaries before launch.
        </p>

        <AreaDirectory />

        <div className="card" style={{ marginTop: 32, flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div>
            <h2 className="display-md">Unsure if your site is in range?</h2>
            <p>Include your ZIP/postal code in the estimate brief for confirmation.</p>
          </div>
          <Link href="/contact" className="btn btn-amber btn-sm">
            <span>Check via request form</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
