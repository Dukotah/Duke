import Link from "next/link";
import Image from "next/image";
import { SOCIAL } from "@/config/site";
import JsonLd, { localBusinessSchema } from "@/components/JsonLd";
import ThemeToggle from "@/components/ThemeToggle";
import { BOOKING_URL, CHECK_URL, EMAIL, HOME_BASE, HOURS, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { OFFICE_KINDS } from "@/content/compliance/open";
import { currentClientLinks, fitLink, mainLinks, whoWeHelp, type NavLink } from "@/content/compliance/navigation";

const socials: NavLink[] = [
  { label: "LinkedIn", href: SOCIAL.linkedin },
  { label: "Facebook", href: SOCIAL.facebook },
  { label: "Instagram", href: SOCIAL.instagram },
  { label: "X", href: SOCIAL.x },
].filter((s) => s.href);

const link = "inline-flex min-h-8 items-center text-[0.9375rem] text-warm-2 hover:text-warm hover:underline underline-offset-4";

function Column({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="mb-3 text-[0.9375rem] font-semibold text-warm">{title}</h2>
      <ul className="space-y-1.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={link}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="ink-band border-t border-hairline bg-ink-1 font-[family-name:var(--font-heading)] text-warm">
      <JsonLd schema={localBusinessSchema()} />
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-14 sm:px-8">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 text-xl font-bold tracking-tight">
              <Image src="/logos/logo-icon.png" alt="" width={36} height={36} className="h-9 w-9 rounded-md" />
              <span>
                Copper Bay <span className="text-copper-bright">Tech</span>
              </span>
            </Link>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-warm-2">
              Written security plans and setup for small {OFFICE_KINDS}{" "}offices.
            </p>
            <address className="mt-5 space-y-1 text-[0.9375rem] not-italic leading-relaxed text-warm-2">
              <a href={PHONE_HREF} className="inline-flex min-h-8 items-center text-lg font-semibold tabular-nums text-warm hover:underline underline-offset-4">
                {PHONE}
              </a>
              <br />
              <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a>
              <p>{HOME_BASE}</p>
              <p>{HOURS}</p>
            </address>
          </div>

          <Column title="Who we help" links={[...whoWeHelp, fitLink]} />
          <Column title="Copper Bay Tech" links={[...mainLinks, { label: "Questions", href: "/faq" }, { label: "Where we visit", href: "/locations" }, { label: "Contact", href: "/#contact" }]} />
          <div className="space-y-8">
            <Column
              title="Start here"
              links={[
                { label: "Free check for tax offices", href: CHECK_URL },
                { label: "Book a call", href: BOOKING_URL },
                { label: "Free tools", href: "/tools" },
              ]}
            />
            <Column title="Current clients" links={currentClientLinks} />
          </div>
        </div>

        <p className="mt-12 max-w-[75ch] border-t border-hairline pt-6 text-sm leading-relaxed text-warm-3">
          Copper Bay Tech is a private business. We are not a law firm or a government agency, and we don&apos;t give
          legal advice. Your office stays responsible for its own security.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-warm-3">
          <p>&copy; {new Date().getFullYear()} Copper Bay Tech</p>
          {[{ label: "How we protect your information", href: "/security" }, { label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }].map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-8 items-center hover:text-warm hover:underline underline-offset-4">
              {l.label}
            </Link>
          ))}
          {socials.map((s) => (
            <a key={s.href} href={s.href} rel="noopener noreferrer" className="inline-flex min-h-8 items-center hover:text-warm hover:underline underline-offset-4">
              {s.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </footer>
  );
}
