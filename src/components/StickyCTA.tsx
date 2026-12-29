"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/config/site";
import { menuButton } from "@/content/compliance/navigation";
import { track } from "@/lib/analytics";

// Routes where a marketing call/book bar doesn't belong (the CRM app, generated
// reports, and the post-submit thank-you page).
const HIDDEN_PREFIXES = ["/crm", "/report", "/thank-you"];

// A whisper of haptic feedback on the two highest-intent taps. Android fires an
// 8ms tick; iOS Safari has never implemented the Vibration API, so this is a
// silent no-op there (and on desktop) — purely progressive enhancement.
function tapHaptic() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(8);
  }
}

// Persistent bottom action bar for mobile. Local-service traffic is mostly
// mobile and the highest-intent action is a tap-to-call, so we keep both Call
// and the free check reachable without scrolling back to the hero. Hidden on md+ where
// the sticky Nav CTA already covers this. Sits at z-40 — below the ChatWidget
// FAB (z-50), which is nudged up on mobile so the two don't collide.
//
// It waits until the visitor has scrolled past the first screen, because the top
// of each page already has these two buttons and the bar would cover what's under them.
const SHOW_AFTER = 420;
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const pastTop = () => window.scrollY > SHOW_AFTER;

export default function StickyCTA() {
  const pathname = usePathname();
  const shown = useSyncExternalStore(subscribeScroll, pastTop, () => false);
  if (HIDDEN_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return null;
  }
  const button = menuButton(pathname);
  return (
    <div
      role="region"
      aria-label="Call or get started"
      data-phone-bar
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-ink-0 transition-[translate,visibility] duration-200 md:hidden ${
        shown ? "" : "invisible translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-stretch gap-2 px-3 py-2.5">
        <a
          href={PHONE_HREF}
          onClick={() => { tapHaptic(); track("cta_call_phone", { location: "sticky" }); }}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-zinc-500 bg-ink-0 px-4 py-3 text-base font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-copper-bright"
          style={{ fontFamily: "var(--font-heading)" }}
          aria-label={`Call Copper Bay Tech at ${PHONE}`}
        >
          <Phone size={16} className="text-copper-bright" />
          Call
        </a>
        <a
          href={button.href}
          onClick={() => { tapHaptic(); track(button.event, { location: "sticky" }); }}
          className="inline-flex flex-1 items-center justify-center rounded-md bg-copper px-4 py-3 text-base font-semibold outline-none hover:bg-copper-bright focus-visible:ring-2 focus-visible:ring-copper-bright focus-visible:ring-offset-2 focus-visible:ring-offset-ink-0"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {button.label}
        </a>
      </div>
    </div>
  );
}
