import type { NextConfig } from "next";

/**
 * Content-Security-Policy: what the browser may load on our pages.
 * Everything comes from our own site (fonts are self-hosted by next/font).
 * - 'unsafe-inline': Next.js and the theme script put small inline scripts in each
 *   page; blocking them would need per-request nonces, which stops static pages.
 * - 'unsafe-eval' only in dev, where React's fast refresh needs it.
 * - frame-ancestors 'none': other sites can't show NovaCV inside their own page
 *   (stops "clickjacking": tricking people into clicking a hidden page).
 */
const isDev = process.env.NODE_ENV === "development";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  // Older browsers that don't know frame-ancestors
  { key: "X-Frame-Options", value: "DENY" },
  // Don't let the browser guess a file's type
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The app never needs the camera, microphone or location
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Don't advertise "X-Powered-By: Next.js" on every response.
  poweredByHeader: false,

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
