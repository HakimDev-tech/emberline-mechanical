import Link from "next/link";
import { hvacServices } from "@/lib/data";
import { SITE_NAME, SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="brand" style={{ marginBottom: 14 }}>
              <span className="brand-mark" aria-hidden="true">
                EM
              </span>
              <span className="brand-text">
                <strong>Emberline</strong>
                <span>Mechanical · HVAC</span>
              </span>
            </div>
            <p style={{ color: "var(--ink-secondary)", fontSize: "0.9rem", maxWidth: "34ch" }}>
              Heating, cooling, and preventive ventilation care presented as an
              independent concept website by HK Labs.
            </p>
          </div>

          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              {hvacServices.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3>Company</h3>
            <ul>
              <li>
                <Link href="/about">About &amp; Standards</Link>
              </li>
              <li>
                <Link href="/service-areas">Service Areas</Link>
              </li>
              <li>
                <Link href="/contact">Request an Estimate</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Contact (Placeholder)</h3>
            <ul>
              <li>
                <a href={SITE_PHONE_HREF}>{SITE_PHONE_DISPLAY}</a>
              </li>
              <li style={{ color: "var(--ink-muted)", fontSize: "0.86rem" }}>
                Fictional territory &amp; demo phone line
              </li>
              <li style={{ color: "var(--ink-muted)", fontSize: "0.86rem" }}>
                No backend form delivery connected
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{SITE_NAME} — Fictional commercial concept by HK Labs</span>
          <span>
            Portfolio showcase:{" "}
            <a href="https://hk-labs.vercel.app" style={{ color: "var(--ink-secondary)" }}>
              hk-labs.vercel.app
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
