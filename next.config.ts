import type { NextConfig } from "next";
import { redirects } from "./src/config/redirects";
import { HEALTH, MORTGAGE } from "./src/content/compliance/open";

// Baseline security headers applied to every route. Intentionally NOT setting a
// strict Content-Security-Policy yet: the site uses inline styles (style={{…}}),
// inline JSON-LD (dangerouslySetInnerHTML), framer-motion injected styles, and
// Vercel Analytics — a strict CSP would break those without 'unsafe-inline'. Add
// CSP as Content-Security-Policy-Report-Only first (roadmap #91), then enforce.
const securityHeaders = [
  // Force HTTPS for 2 years incl. subdomains (Vercel already serves HTTPS).
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Block MIME-type sniffing.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Disallow being framed by other origins (clickjacking).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Send only the origin on cross-origin requests.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Turn off powerful features the site never uses.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  // CSP in REPORT-ONLY mode (roadmap #91): does NOT block anything — browsers just
  // report violations to /api/csp-report so we can see what a strict policy would
  // break before switching the header to enforcing `Content-Security-Policy`.
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "img-src 'self' data: https:",
      "style-src 'self' 'unsafe-inline'",
      "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://vercel.live",
      "font-src 'self' data:",
      "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
      "report-uri /api/csp-report",
    ].join("; "),
  },
];

// Keep crawlers out of private/utility routes at the HTTP-header level too (some
// non-Google bots only read X-Robots-Tag, not the <meta> noindex).
const noindexHeader = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

// The social image names the offices we work with. /og-image.png itself names all
// of them. While some are held back, the same address serves one that doesn't.
const socialImage = HEALTH ? (MORTGAGE ? null : "/og/tax-health.png") : MORTGAGE ? "/og/tax-mortgage.png" : "/og/tax.png";

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/crm/:path*", headers: noindexHeader },
      { source: "/report/:path*", headers: noindexHeader },
    ];
  },
  async redirects() {
    return redirects;
  },
  async rewrites() {
    return {
      beforeFiles: socialImage ? [{ source: "/og-image.png", destination: socialImage }] : [],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
