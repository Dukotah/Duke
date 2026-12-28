import { H1 } from "@/components/compliance/styles";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { TextLink } from "@/components/compliance/links";
import { BUILDER_URL } from "@/content/compliance/contact";
import { remindersEnabled } from "@/lib/handoff";
import { SOURCES } from "@/lib/wisp/questions";
import WispCheck from "./WispCheck";
import "./wisp.css";

const title = "Free WISP Check for Tax Offices | Copper Bay Tech";
const description =
  "15 plain questions about your tax office's written security plan. See what is in place, what to fix first and what you can skip. No email needed.";
const images = [{ url: "/og-image.png", width: 1200, height: 630, alt: "Copper Bay Tech" }];

export const metadata: Metadata = {
  title,
  description,
  keywords: "WISP check, written information security plan, tax office security, FTC Safeguards Rule, IRS Publication 5708",
  alternates: { canonical: "/tools/wisp" },
  openGraph: {
    title,
    description,
    url: "https://copperbaytech.com/tools/wisp",
    siteName: "Copper Bay Tech",
    type: "website",
    images,
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function WispCheckPage() {
  return (
    <div data-wisp="public" className="theme-dark min-h-screen bg-ink-0 text-white" style={{ fontFamily: "var(--font-heading)" }}>
      <div className="print:hidden">
        <Nav />
      </div>
      <main className="pt-16 print:pt-0">
        <section className="px-5 pt-14 pb-10 sm:px-8 sm:pt-20 print:hidden">
          <div className="mx-auto max-w-3xl">
            <h1 className={H1}>
              Where does your tax office&apos;s security plan stand?
            </h1>
            <p className="mt-5 text-lg text-zinc-300">
              Answer 15 plain questions. See what is in place, what to fix first and what you can skip. It takes a few
              minutes, and you don&apos;t need to give an email.
            </p>
            <p className="mt-4 text-zinc-300">
              A WISP is a written information security plan. If you prepare income tax returns for pay, the FTC Safeguards Rule
              says you need one, whatever your size.
            </p>
            <p className="mt-4 text-zinc-300">
              Ready to write yours? <TextLink href={BUILDER_URL}>The free plan builder</TextLink> can use your answers and
              gives you a draft in Word.
            </p>
            <div className="mt-6 rounded-md border border-hairline p-5 text-zinc-300">
              <h2 className="font-semibold text-white">Your answers stay in this browser</h2>
              <p className="mt-1">
                We don&apos;t see them. They survive a refresh. Your browser may also bring them back if it reopens this
                tab. Press &ldquo;Clear answers&rdquo; when you&apos;re done, especially on a shared computer.
              </p>
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8 print:p-0">
          <div className="mx-auto max-w-3xl">
            <p className="mb-6 hidden text-sm print:block">
              WISP Check by Copper Bay Tech. Keep this page somewhere safe.
            </p>
            <noscript>
              <p className="mb-6 font-semibold text-copper-bright">This check runs in your browser and needs JavaScript.</p>
            </noscript>
            <WispCheck mode="public" reminders={remindersEnabled()} />
          </div>
        </section>

        <section className="px-5 pb-24 sm:px-8 print:p-0 print:pt-6">
          <div className="mx-auto max-w-3xl border-t border-hairline pt-8 text-sm leading-relaxed text-zinc-300">
            <h2 className="text-base font-semibold text-white">Where the questions come from</h2>
            <p className="mt-2">
              We read these on December 22, 2026. The questions are our plain-words version. This is not legal advice, and
              no government agency has reviewed this tool. Your firm stays responsible for its own plan.
            </p>
            <ul className="mt-3 space-y-1">
              {SOURCES.map((s) => (
                <li key={s.href}>
                  <a href={s.href} rel="noopener" className="inline-block py-1 text-copper-bright underline">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
