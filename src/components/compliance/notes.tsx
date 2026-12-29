import type { OfficeKind } from "@/content/compliance/offices";
import { responsibilityNotes } from "@/content/compliance/notes";
import { SOURCES, SOURCES_READ, type Source } from "@/content/compliance/sources";
import { BODY, H3, SMALL } from "./styles";
import { SourceList, TextLink } from "./links";

/** Goes on every page that mentions a rule. Not legal advice, not a government office. */
export function ResponsibilityNote({ kind }: { kind: OfficeKind | "all" }) {
  const note = responsibilityNotes[kind];
  return (
    <aside aria-label={note.title} className="rounded-md bg-ink-2 px-5 py-5 sm:px-7 sm:py-6">
      <h3 className={H3}>{note.title}</h3>
      <p className={`${BODY} mt-2`}>{note.body}</p>
    </aside>
  );
}

/**
 * For health pages, beside what we set up. It states the rule and makes no
 * promise. Say "we sign one with you" only once Duke has one ready to sign.
 */
export function AgreementNote({ people }: { people: "patient" | "client" }) {
  return (
    <p className={BODY}>
      If HIPAA covers you and our work could let us see {people} information, HIPAA calls for a signed business associate
      agreement with us first (<TextLink href={SOURCES.hipaaRisk.href}>45 CFR 164.308(b)</TextLink>). It&apos;s a written
      contract that says how an outside company protects that information. Ask us about it before you book.
    </p>
  );
}

/** Where the statements on this page come from, and when we last read them. */
export function SourcesLine({ sources, read = SOURCES_READ }: { sources: readonly Source[]; read?: string }) {
  return (
    <p className={SMALL}>
      Sources, read {read}: <SourceList sources={sources} />.
    </p>
  );
}
