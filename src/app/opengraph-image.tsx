import { ImageResponse } from "next/og";
import { SITE_HOSTNAME, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — Heating, Cooling & Preventive Maintenance`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#090D14",
          backgroundImage:
            "radial-gradient(circle at 84% 25%, rgba(56,189,248,0.22) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(245,158,11,0.24) 0%, transparent 45%)",
          color: "#F1F5F9",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "Helvetica, Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 700 }}>
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 8,
                background: "#141D2B",
                border: "2px solid #F59E0B",
                color: "#F59E0B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
              }}
            >
              EM
            </div>
            <span>EMBERLINE MECHANICAL</span>
          </div>
          <span style={{ fontSize: 14, color: "#38BDF8", letterSpacing: 2 }}>
            HVAC CONCEPT SITE
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 16, color: "#F59E0B", letterSpacing: 3, fontWeight: 700 }}>
            HEATING · COOLING · MAINTENANCE · DISPATCH
          </span>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.02 }}>
            Comfort engineered for demanding climates.
          </div>
          <div style={{ fontSize: 24, color: "#94A3B8" }}>
            Residential &amp; light-commercial climate systems with clear service paths.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, color: "#64748B", borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 22 }}>
          <span>{SITE_HOSTNAME.toUpperCase()}</span>
          <span>CONCEPT BY HK LABS</span>
        </div>
      </div>
    ),
    size
  );
}
