export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://emberline-mechanical.vercel.app";
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
export const SITE_NAME = "Emberline Mechanical";
export const SITE_PHONE_DISPLAY = "(555) 010-2400";
export const SITE_PHONE_HREF = "tel:+15550102400";
export const SITE_DESCRIPTION =
  "Residential and light-commercial HVAC installations, heating repair, seasonal maintenance, and urgent service requests built for clarity and fast response.";

export function buildCanonicalUrl(path = ""): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
