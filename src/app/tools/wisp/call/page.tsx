import type { Metadata } from "next";
import WispCheck from "../WispCheck";
import "../wisp.css";

const title = "WISP Check, call version | Copper Bay Tech";
const description = "The short version of the WISP Check, for running it with an office by phone.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  alternates: { canonical: "/tools/wisp/call" },
  openGraph: { title, description },
  twitter: { title, description },
};

export default function WispCallPage() {
  return (
    <div data-wisp="call" className="theme-dark min-h-screen bg-ink-0 text-white" style={{ fontFamily: "var(--font-heading)" }}>
      <main className="mx-auto max-w-2xl px-3 py-5 sm:px-6 print:p-0">
        <div className="mb-5 print:hidden">
          <h1 className="text-xl font-bold">WISP Check: call version</h1>
          <p className="mt-1 text-sm text-zinc-300">
            {/* /security makes the same promise. Change both together. */}
            Say this first: &ldquo;I&apos;ll ask 15 short questions. Your answers stay on my screen, and I&apos;ll clear them when
            we&apos;re done.&rdquo; Then clear them before the next office.
          </p>
        </div>
        <WispCheck mode="call" />
      </main>
    </div>
  );
}
