import type { Metadata, Viewport } from "next";
import { DM_Sans, Lora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import StickyCTA from "@/components/StickyCTA";
import AttributionTracker from "@/components/AttributionTracker";
import { ToolThemeToggle } from "@/components/ThemeToggle";
import { HEALTH, OFFICE_KINDS, OFFICE_NAMES, listOpen, MORTGAGE } from "@/content/compliance/open";
import { DEFAULT_THEME, THEME_CSS, THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

const dmSans = DM_Sans({
    variable: "--font-heading",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const lora = Lora({
    variable: "--font-body",
    subsets: ["latin"],
    weight: ["400", "500"],
});

// viewport-fit=cover is the keystone that makes every existing
// env(safe-area-inset-*) (StickyCTA, Nav, drawer) actually resolve to a
// non-zero value on notched phones — without it those insets are silently 0.
// Inert on desktop/non-notched devices (insets are 0 there), so this changes
// nothing on desktop. Pinch-zoom is left enabled for accessibility.
export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
};

// Short enough for search results, so it names two kinds of office at most.
const TITLE = HEALTH
    ? "Security Plans for Small Tax and Health Offices | Copper Bay Tech"
    : `Written Security Plans for Small ${listOpen("Tax", MORTGAGE && "Mortgage")} Offices | Copper Bay Tech`;
const DESCRIPTION =
    `We write your office's security plan with you, then set up what's in it. For small ${OFFICE_NAMES} offices in Sonoma and Marin.`;

export const metadata: Metadata = {
    metadataBase: new URL("https://copperbaytech.com"),
    // Per-route titles already include the "| Copper Bay Tech" suffix, so we
    // intentionally avoid a global `title.template` here to prevent a doubled
    // brand suffix. New routes follow the same full-title convention.
    title: TITLE,
    description: DESCRIPTION,
    applicationName: "Copper Bay Tech",
    authors: [{ name: "Copper Bay Tech" }],
    creator: "Copper Bay Tech",
    publisher: "Copper Bay Tech",
    manifest: "/manifest.webmanifest",
    // File-based icon conventions (src/app/favicon.ico, icon.png, apple-icon.png)
    // are auto-served by Next.js and generate their own <link> tags without
    // explicit metadata. The entry below adds only the SVG favicon from /public
    // (SVG is supported by all modern browsers and has no file-size constraints).
    icons: {
          icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    },
    // NOTE: no global `alternates.canonical` here. A site-wide canonical of "/"
    // is inherited by every route that doesn't override it, telling Google every
    // page is a duplicate of the home page. Each route sets its own canonical;
    // the home page sets its canonical in app/page.tsx.
    openGraph: {
          title: TITLE,
          description: DESCRIPTION,
          url: "https://copperbaytech.com",
          siteName: "Copper Bay Tech",
          locale: "en_US",
          type: "website",
          images: [
            {
                      url: "/og-image.png",
                      width: 1200,
                      height: 630,
                      alt: `Copper Bay Tech. Written security plans for small ${OFFICE_KINDS} offices.`,
            },
                ],
    },
    twitter: {
          card: "summary_large_image",
          title: TITLE,
          description: DESCRIPTION,
          images: ["/og-image.png"],
    },
    robots: {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
    },
    // INTENTIONAL pentest marker for our own authorized self-scan (tyto engagement
    // CBT-SELF-001). This is NOT a real credential — the value is a benign string
    // shaped like an AWS access-key ID so our secret-scanner has a known "flag" to
    // find on a live run, proving end-to-end scanning works. Spells TYTO-LIVE-SCAN-FLAG.
    // Safe to remove once the scanner is validated. Renders an invisible <meta> tag.
    other: {
          "x-tyto-authorized-scan-flag": "AKIATYTOLIVESCANFLAG",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
          // The script below may change data-theme before React starts, on purpose.
          <html lang="en" data-theme={DEFAULT_THEME} suppressHydrationWarning className={`${dmSans.variable} ${lora.variable} h-full antialiased`}>
                  <head>
            {/* The two looks, and the visitor's saved choice. See src/lib/theme.ts. */}
            <style dangerouslySetInnerHTML={{ __html: THEME_CSS }} />
            <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
                  </head>
                  <body className="min-h-full flex flex-col">
          {/* WCAG 2.4.1 — skip link: first focusable element, hidden until focused */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#18181B] focus:text-white focus:font-semibold focus:px-4 focus:py-2 focus:rounded-lg focus:shadow-lg focus:outline focus:outline-2 focus:outline-[#F97316]"
          >
            Skip to main content
          </a>
          {/* Content wrapper — skip-link target. Pages supply their own <main>;
              this div avoids double-nesting a second <main> in the layout while
              still giving keyboard users a landmark to jump to. */}
          <div id="main-content" className="flex flex-col flex-1">
            {children}
          </div>
          {/* Shared mobile bottom spacer so the fixed StickyCTA never covers footer content. */}
          <div className="h-16 md:hidden" aria-hidden="true" />
          {/* One-tap call/book bar on mobile — site-wide, hidden on /crm + utility routes. */}
          <StickyCTA />
          {/* Light and dark button for the CRM and reports. The public one is in the footer. */}
          <ToolThemeToggle />
          {/* Records first-touch lead source (UTM/referrer/landing) per session. */}
          <AttributionTracker />
          {/* Privacy-friendly, cookieless analytics. Pageviews flow
              automatically once Web Analytics is enabled in the Vercel project
              dashboard; custom funnel events are forwarded via src/lib/analytics.ts. */}
          <Analytics />
        </body>
          </html>
        );
}
