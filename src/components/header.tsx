"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { SITE_NAME, SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from "@/lib/site";

const navItems = [
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="dispatch-bar">
        <div className="container dispatch-bar-inner">
          <span className="dispatch-status">
            <span className="dispatch-dot" aria-hidden="true" />
            Concept HVAC site — no live dispatch connected
          </span>
          <a href={SITE_PHONE_HREF} className="dispatch-phone">
            Service Line (placeholder): {SITE_PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
            <span className="brand-mark" aria-hidden="true">
              EM
            </span>
            <span className="brand-text">
              <strong>Emberline</strong>
              <span>Mechanical · HVAC</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Primary navigation">
            {navItems.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <a href={SITE_PHONE_HREF} className="btn btn-outline btn-sm">
              <Phone size={14} aria-hidden="true" />
              <span>{SITE_PHONE_DISPLAY}</span>
            </a>
            <Link href="/contact" className="btn btn-amber btn-sm">
              Request Estimate
            </Link>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-nav ${open ? "is-open" : ""}`}>
          <div className="container mobile-nav-links">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <a href={SITE_PHONE_HREF} className="btn btn-outline btn-sm">
              <Phone size={14} aria-hidden="true" />
              <span>Call {SITE_PHONE_DISPLAY}</span>
            </a>
            <Link
              href="/contact"
              className="btn btn-amber btn-sm"
              onClick={() => setOpen(false)}
            >
              Request Estimate
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
