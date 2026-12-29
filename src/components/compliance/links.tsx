import Link from "next/link";
import { linkIsUp } from "@/app/blog/_guides/posting";
import type { Source } from "@/content/compliance/sources";
import { LINK } from "./styles";

const isOutside = (href: string) => /^https?:/.test(href);
const isPlain = (href: string) => /^(https?:|tel:|mailto:|#)/.test(href);

/** A link in running text. Works for pages, tel:, mailto: and outside sites. */
export function TextLink({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) {
  // A guide that isn't up yet is named without a link.
  if (!linkIsUp(href)) return <>{children}</>;
  const cls = `${LINK} ${className}`;
  if (!isPlain(href)) return <Link href={href} className={cls}>{children}</Link>;
  return (
    <a href={href} className={cls} {...(isOutside(href) ? { rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

/** "16 CFR Part 314", "16 CFR Part 314 and Form W-12", and so on, each one linked. */
export function SourceList({ sources }: { sources: readonly Source[] }) {
  return sources.map((s, i) => (
    <span key={s.href}>
      {i > 0 && (i === sources.length - 1 ? " and " : ", ")}
      <TextLink href={s.href}>{s.label}</TextLink>
    </span>
  ));
}

const button =
  "inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 text-base font-semibold text-center transition-colors";
const looks = {
  main: `${button} bg-copper hover:bg-copper-bright`,
  second: `${button} border border-zinc-500 text-white hover:border-copper-bright hover:text-copper-bright`,
};

/** One `main` button to a group. The rest are `second`. */
export function ButtonLink({ href, look = "main", children }: { href: string; look?: keyof typeof looks; children: React.ReactNode }) {
  return isPlain(href) ? (
    <a href={href} className={looks[look]}>{children}</a>
  ) : (
    <Link href={href} className={looks[look]}>{children}</Link>
  );
}

export function ButtonRow({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>;
}
