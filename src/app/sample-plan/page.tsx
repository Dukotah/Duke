import type { Metadata } from "next";
import { breadcrumbSchema } from "@/components/JsonLd";
import {
  ButtonLink,
  CallToAction,
  CompliancePage,
  PageHeader,
  PlainList,
  ResponsibilityNote,
  Section,
  SourcesLine,
  TextLink,
  styles,
} from "@/components/compliance";
import { PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { HEALTH, MORTGAGE, TAX_ONLY } from "@/content/compliance/open";
import { SOURCES, type Source } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";
import {
  changeLog,
  checklist,
  closedItems,
  countOf,
  coverFacts,
  inCharge,
  monthlyChecks,
  monthlyFacts,
  openItems,
  places,
  quarterlyChecks,
  RECORD_DATE,
  risks,
  staffRules,
  training,
} from "./content";
import { Facts, Part, RecordTable, Sheet } from "./Sheet";
import PrintButton from "./PrintButton";
import "./print.css";

const URL = `${SITE_URL}/sample-plan`;
const TITLE = "Sample Security Plan for a Small Office | Copper Bay Tech";
const DESCRIPTION =
  "See what an office keeps when the work is done: parts of a written security plan, the list of open items and one monthly record. For a made-up tax office.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Copper Bay Tech",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const otherOffices = TAX_ONLY
  ? ""
  : HEALTH
    ? ` A dental, therapy${MORTGAGE ? ", chiropractic or mortgage" : " or chiropractic"} office keeps the same kinds of records, but its list follows a different rule and isn't these 15 items.`
    : " A mortgage office keeps the same kinds of records, but its list isn't these 15 items.";

const PLAN = "Written security plan";
const LIST = "What's in place and what's open";
const MONTH = "Monthly record, December 2026";

const taxPrivacyRule: Source = {
  label: "26 CFR 301.7216-3",
  href: "https://www.ecfr.gov/current/title-26/section-301.7216-3",
};

/** One of the three records: a note on the left, its sheets on the right. */
function Record({ id, title, note, children }: { id: string; title: string; note: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="print:contents">
      <div className={`${styles.WIDTH} grid gap-x-12 gap-y-8 py-12 sm:py-16 lg:grid-cols-[15rem_minmax(0,1fr)] print:block print:max-w-none print:p-0`}>
        <div className="print:hidden">
          <div className="lg:sticky lg:top-24">
            <h2 className="font-[family-name:var(--font-body)] text-2xl font-medium leading-tight text-white">{title}</h2>
            <div className="mt-3 max-w-[62ch] space-y-3 leading-relaxed text-zinc-300">{note}</div>
          </div>
        </div>
        <div className="min-w-0 space-y-8 print:space-y-0">{children}</div>
      </div>
    </section>
  );
}

export default function SamplePlanPage() {
  return (
    <CompliancePage schema={[breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "Sample plan" }])]}>
      <PageHeader
        title="A sample of what your office keeps"
        lead="These are sample records for a made-up tax office with three people. They show how plain the plan is, and that it says what isn't done yet."
        actions={
          <>
            <PrintButton />
            <ButtonLink href={PHONE_HREF} look="second">Call {PHONE}</ButtonLink>
          </>
        }
        note="Seven sheets. Print them, or save them as a PDF from the print window."
      />

      <Section title="What's here">
        <ol className="divide-y divide-hairline border-y border-hairline">
          {[
            { href: "#plan", name: PLAN, body: "Four sheets from the plan: who's in charge, where client information is kept, what could go wrong, and the rules staff follow." },
            { href: "#open-items", name: LIST, body: "The 15 items we go through with a tax office. Each one has a date, and where to find the proof." },
            { href: "#monthly", name: "Monthly record", body: "One month's check, with what we looked at and what we found." },
          ].map((r) => (
            <li key={r.href} className="grid gap-x-8 gap-y-1.5 py-5 sm:grid-cols-[13rem_minmax(0,1fr)]">
              <p className={styles.H3}><TextLink href={r.href}>{r.name}</TextLink></p>
              <p className={styles.BODY}>{r.body}</p>
            </li>
          ))}
        </ol>
        <p className={styles.BODY}>
          Please don&apos;t copy it as your own plan. A plan only helps if it&apos;s true of your office. For
          wording you can change to fit, read{" "}
          <TextLink href="/blog/wisp-example-office-with-employees">a finished plan for an office with employees</TextLink>. For a
          blank one to fill in, <TextLink href={SOURCES.irsTemplate.href}>IRS Publication 5708</TextLink> is free and
          made for tax offices.
        </p>
      </Section>

      <div data-sample-plan className="divide-y divide-hairline border-b border-hairline bg-ink-2">
        <Record
          id="plan"
          title={PLAN}
          note={
            <>
              <p>Short sentences, a name beside each job and no legal wording, so staff can use it.</p>
              <p>Sheet 3 says a seasonal login was left on. A plan that hides that kind of thing isn&apos;t much use.</p>
            </>
          }
        >
          <Sheet n={1} record={PLAN} title="About this plan">
            <Facts items={coverFacts} />
            <Part title="Who is in charge">
              <PlainList items={inCharge} />
            </Part>
            <Part title="Changes to this plan">
              <RecordTable table={changeLog} cols="sm:[&_th:first-child]:w-44 sm:[&_th:last-child]:w-32" />
            </Part>
            <p className="border-t border-zinc-500 pt-2 text-sm text-zinc-400 sm:max-w-sm">
              Signature of the person in charge, and date. Left blank because this is a sample.
            </p>
          </Sheet>

          <Sheet n={2} record={PLAN} title="Where client information is kept">
            <RecordTable table={places} cols="sm:[&_th:first-child]:w-[22%]" />
          </Sheet>

          <Sheet n={3} record={PLAN} title="What could go wrong, and what we do about it">
            <RecordTable table={risks} cols="sm:[&_th:first-child]:w-[28%] sm:[&_th:nth-child(2)]:w-[20%]" />
            <p className="max-w-[65ch] text-[0.9375rem] leading-relaxed text-zinc-300">
              We hold information on fewer than 5,000 people, so the FTC rule doesn&apos;t make us write up a formal risk
              assessment. We still have to think our risks through. This sheet is how we do it.
            </p>
          </Sheet>

          <Sheet n={4} record={PLAN} title="Rules everyone follows">
            <PlainList items={staffRules} />
            <Part title="Training sign-offs">
              <RecordTable table={training} cols="sm:[&_th:first-child]:w-[20%] sm:[&_th:last-child]:w-[12%]" />
            </Part>
          </Sheet>
        </Record>

        <Record
          id="open-items"
          title={LIST}
          note={
            <>
              <p>The first sheet is the whole list. The second is what&apos;s still open, who has it, and what the office does until it&apos;s closed.</p>
              <p>
                The list says where proof is kept. It never holds a password or a client&apos;s name. For the questions
                behind it, <TextLink href="/tools/wisp">take the free check</TextLink>.
              </p>
            </>
          }
        >
          <Sheet n={5} record={LIST} title={`The 15 items, as of ${RECORD_DATE}`}>
            <p className="text-lg text-zinc-300">
              <strong className="font-semibold text-white">{countOf("In place")} in place. {countOf("Not yet")} not yet.</strong>{" "}
              {countOf("Optional")} optional for an office this size.
            </p>
            <RecordTable
              cols="sm:[&_th:first-child]:w-[40%] sm:[&_th:nth-child(2)]:w-[12%] sm:[&_th:nth-child(3)]:w-[20%]"
              table={{
                caption: "The 15 items",
                head: ["Item and rule", "Status", "Checked", "Proof, or why not"],
                rows: checklist.map((c, i) => [
                  <span key="t">
                    {i + 1}. {c.title}
                    <span className="block text-sm font-normal text-zinc-400">{c.rule}</span>
                  </span>,
                  <span key="s" className={c.status === "Not yet" ? "font-semibold text-copper-bright" : c.status === "In place" ? "font-medium text-white" : ""}>
                    {c.status}
                  </span>,
                  c.date,
                  c.proof,
                ]),
              }}
            />
          </Sheet>

          <Sheet n={6} record={LIST} title="Open items">
            {openItems.map((o) => (
              <Part key={o.title} title={o.title}>
                <Facts items={o.facts} />
              </Part>
            ))}
            <Part title="Closed since the plan was written">
              <RecordTable table={closedItems} cols="sm:[&_th:first-child]:w-[32%] sm:[&_th:nth-child(2)]:w-[21%] sm:[&_th:nth-child(3)]:w-[21%]" />
            </Part>
          </Sheet>
        </Record>

        <Record
          id="monthly"
          title="Monthly record"
          note={
            <>
              <p>Offices on Upkeep get one of these each month. It says what we saw that day, and no more than that.</p>
              <p>Every third month we also bring a file back from the backup, and go through logins and outside companies with you.</p>
            </>
          }
        >
          <Sheet n={7} record={MONTH} title={`Check on ${RECORD_DATE}`}>
            <Facts items={monthlyFacts} />
            <Part title="Checked every month">
              <RecordTable table={monthlyChecks} cols="sm:[&_th:first-child]:w-[22%] sm:[&_th:last-child]:w-[26%]" />
            </Part>
            <Part title="Checked every third month">
              <RecordTable table={quarterlyChecks} cols="sm:[&_th:first-child]:w-[22%] sm:[&_th:last-child]:w-[26%]" />
            </Part>
            <p className="max-w-[65ch] text-[0.9375rem] leading-relaxed text-zinc-300">
              This record stays with the plan at the office. The email about it said only that the check was done and
              there was one thing to go over by phone.
            </p>
          </Sheet>
        </Record>
      </div>

      <Section
        title="What yours would look like"
        lead={`Yours has your people, your computers and your open items.${
          otherOffices
        }`}
      >
        <ResponsibilityNote kind="tax" />
        <SourcesLine sources={[SOURCES.safeguardsRule, SOURCES.irsTemplate, SOURCES.caBreachLaw, taxPrivacyRule]} />
      </Section>

      <CallToAction
        check="phone"
        title="Want one that describes your office?"
        body="Call and we'll go through what you have now. It's free, and you keep the list. Please don't tell us any passwords, or anything about a client or patient."
      />
    </CompliancePage>
  );
}
