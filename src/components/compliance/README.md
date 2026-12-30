# Building a page

Import pieces from `@/components/compliance` and words, prices and links from `@/content/compliance/*`. `/tax-security` is the model for an office page. The home page is the model for a general one. `/tax` is the front page for security plans.

## Skeleton

```tsx
import type { Metadata } from "next";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/components/JsonLd";
import {
  ButtonLink, CallToAction, CompliancePage, PageHeader, PriceTable,
  QuestionList, ResponsibilityNote, RuleList, Section, SourcesLine,
} from "@/components/compliance";
import { BOOKING_URL, PHONE, PHONE_HREF } from "@/content/compliance/contact";
import { ONE_TIME_RANGE, healthPrices } from "@/content/compliance/prices";
import { sharedQuestions } from "@/content/compliance/questions";
import { SOURCES, cfr } from "@/content/compliance/sources";
import { SITE_URL } from "@/config/site";

const URL = `${SITE_URL}/dental-security`;
const TITLE = "... | Copper Bay Tech"; // the suffix is not added for you
const DESCRIPTION = "...";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE, description: DESCRIPTION, url: URL, siteName: "Copper Bay Tech",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const questions = [/* { q, a } for this office */ sharedQuestions.itPerson];

export default function Page() {
  return (
    <CompliancePage
      schema={[
        serviceSchema({ name: "...", description: DESCRIPTION, url: URL, areaServed: "California", offer: ONE_TIME_RANGE }),
        faqSchema(questions),
        breadcrumbSchema([{ name: "Home", url: SITE_URL }, { name: "..." }]),
      ]}
    >
      <PageHeader
        title="..."
        lead="..."
        actions={<>
          <ButtonLink href={PHONE_HREF}>Call {PHONE}</ButtonLink>
          <ButtonLink href={BOOKING_URL} look="second">Book a call</ButtonLink>
        </>}
      />
      <Section title="What the rule asks for" lead="...">
        <RuleList items={[{ title: "...", body: "...", cite: "164.308(a)(1)", href: cfr(45, "164.308") }]} />
      </Section>
      <Section title="Prices" tint>
        <PriceTable rows={healthPrices} caption="Prices for dental offices" />
        <ResponsibilityNote kind="health" />
      </Section>
      <Section title="Common questions">
        <QuestionList items={questions} />
        <SourcesLine sources={[SOURCES.hipaaWho, SOURCES.hipaaRisk]} />
      </Section>
      <CallToAction check="phone" />
    </CompliancePage>
  );
}
```

`CompliancePage` adds the menu, `<main>` and footer. Don't add them again.

## Pieces

| Piece | Use it for |
|---|---|
| `PageHeader` | The top of the page, and its only h1. `note` is one small line under the buttons. `aside` sits beside it on wide screens |
| `Section`, `SubSection` | Every part after the header. `tint` groups a part. Don't use it on two in a row. `wide` puts the heading on top, for things read side by side |
| `FactStrip` | Four short facts under the header on the home page and `/tax` |
| `JumpLinks` | Links to the parts of a long page, right under its header |
| `RuleList` | What a rule asks for. Each item needs `cite` and `href`, a link to the rule itself |
| `FactTable` | Two columns: a situation, and what it means. Each row can carry its source |
| `NamedList` | A name and a sentence: services, what we don't do |
| `Prose` | Paragraphs inside a `Section`, on legal pages and longer explanations |
| `KeepList` | What the office has when the work is done (`keeps`) |
| `PlainList` | Short items in no order |
| `Steps` | Things that happen in order, and nothing else |
| `StepsAcross` | `Steps` side by side on wide screens, in a `wide` section |
| `QuestionFold` | Questions that open one at a time. The home page and `/tax` only |
| `QuestionList` | Questions. Pass the same list to `faqSchema`. Add `sources` to an item that states a rule |
| `PriceTable` | Prices. `officePrices` for tax and mortgage, `healthPrices` for health, `allPrices` for general pages |
| `PriceCards` | Each service once, with what it is and its prices |
| `PriceLine` | One service's prices, large, in the part about it |
| `OfficeList` | Links to the five office pages |
| `PlanSheet` | The example plan. `/tax` only, or once on `/services` |
| `ResponsibilityNote` | Once on every page that mentions a rule. `kind` is `tax`, `mortgage`, `health` or `all` |
| `AgreementNote` | The business associate agreement, on health pages, beside what we set up |
| `SourcesLine` | Sources and the date they were read. Pass `read` if yours were read on another day |
| `CallToAction` | The end of the page. `check="online"` on tax pages only, because the online check asks tax questions |
| `TextLink`, `ButtonLink`, `ButtonRow`, `SourceList` | Links. One main button to a group |

`Contact` (`@/components/Contact`) is a whole section with the form. It takes `title` and `lead`. Use it or `CallToAction`, not both.

Need a new piece? Keep it in your own page folder unless two pages use it.

## Shared words

| File in `src/content/compliance/` | Holds |
|---|---|
| `prices.ts` | Every price. The WISP Check uses it too. Never type a price into a page |
| `services.ts` | Services, the five stages, what the plan covers, what you keep, what we don't do |
| `open.ts` | Which offices the site is open to. Health and mortgage are held until their setting is "on" |
| `offices.ts` | The five office types, with their rule and sources. `offices` lists the open ones |
| `llms.ts` | What `/llms.txt` and `/llms-full.txt` say |
| `questions.ts` | Questions that fit any office |
| `sources.ts` | Links to rules. `cfr(45, "164.308")` makes one |
| `notes.ts` | The "stays responsible" notes |
| `contact.ts` | Phone, email, hours, the check and booking links |
| `navigation.ts` | The menu and footer links. General pages and security plan pages have their own menus: `GENERAL_PAGES` decides which |
| `../general.ts` | Words for the home page and general tech help |
| `copyRules.ts` | `findCopyProblems(html)`, for tests |

## Opening health or mortgage

Both are held by default, so the site speaks to tax offices only. Their pages redirect to `/industries` for now, and nothing links to them.

- `NEXT_PUBLIC_HEALTH_OFFICES=on` opens dental, therapy, chiropractic and the health guides.
- `NEXT_PUBLIC_MORTGAGE_OFFICES=on` opens mortgage.

Set it where the site is built, then redeploy. Any other value means held. When you write words that offer work to, or state a rule for, a held kind of office, put them behind `HEALTH` or `MORTGAGE` from `open.ts`. Warnings such as "please don't send anything about a client or patient" stay either way. `src/__tests__/heldOffices.test.ts` checks all four combinations. A social image for each is in `public/og`, served by `next.config.ts`.

## Look

- Use the color classes the pieces use: `text-white` (main text), `text-zinc-300` (body), `text-zinc-400` (small), `text-copper-bright` (links), `bg-ink-0` to `bg-ink-3` (page to pressed), `border-hairline`. They change with the light and dark looks, so `text-white` is dark ink in light mode. Never write a hex color.
- On `bg-copper`, don't set a text color. It is handled.
- Class strings for headings and text are in `styles.ts`.
- No icon cards in rows, gradients, glow, moving parts, or small labels above headings.
- To change the default look, edit `DEFAULT_THEME` in `src/lib/theme.ts`.
- Check at 320, 390, 768 and 1280 pixels, in both looks.

## Copy rules

- Plain, short sentences that an office manager gets on the first read. No em or en dashes.
- Say "we," and be open that it is one person.
- Never promise "compliant," "certified," "guaranteed" or "audit-proof." No fear, and no PTIN scare.
- No invented clients, quotes, results, credentials, years in business, partners or numbers. If only Duke knows it, leave it out and ask him.
- A statement about a rule needs a link to the rule: eCFR, FTC, IRS or HHS. State law links to the state's own site.
- The office stays responsible, and this is not legal advice.
- Nothing that looks like a government site, seal or badge. Never hint that an agency approved or sent us.
- This repo is public. No notes to self, client details, or prices still being discussed.

## Adding, moving or removing a page

- A new page goes in `src/app/sitemap.ts` and `src/content/compliance/llms.ts`, and something on the site links to it.
- A page that moves goes in `src/config/redirects.ts`, pointing straight at the final page. Delete its files.
- A page with no close match just goes. Its address returns "not found."
- For a page people can open by address but not find, use `unlistedMetadata` and add it to the list in `src/__tests__/siteMap.test.ts`. That test checks all of this.

## Test

```ts
import { findCopyProblems } from "@/content/compliance/copyRules";

expect(findCopyProblems(renderToStaticMarkup(createElement(Page)))).toEqual([]);
```

`src/app/tax-security/taxSecurity.test.ts` shows the rest, including how to stand in for the menu and footer.

The build can drop the space after a link or a `{value}` when the text that follows runs over more than one line. The unit tests don't see it. Write `{" "}` after it in that case.
