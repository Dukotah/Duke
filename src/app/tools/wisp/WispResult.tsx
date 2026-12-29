"use client";

import { linkIsUp } from "@/app/blog/_guides/posting";
import type { RefObject } from "react";
import { CAN_SKIP, QUESTIONS, type Question } from "@/lib/wisp/questions";
import { score, type Answer, type CheckState, type Size } from "@/lib/wisp/score";
import {
  OWN_HOURS_WHEN_HIRING,
  TOSS_UP_SHARE,
  compareCosts,
  dollars,
  hoursText,
  itemHours,
  itemTime,
  offerFor,
  optionalHours,
  parseHourly,
  totalHours,
} from "@/lib/wisp/compare";
import { TextLink } from "@/components/compliance/links";
import { BUILDER_URL } from "@/content/compliance/contact";
import { GUIDE_FOR } from "@/lib/wisp/guides";
import WispHandoff from "./WispHandoff";
import WispReminders from "./WispReminders";
import { CARD, FIELD, GHOST_BUTTON, HEADING, MAIN_BUTTON } from "./styles";

const STATUS: Record<Answer, string> = {
  yes: "In place",
  partly: "Partly in place",
  no: "Not yet",
  unsure: "Not sure yet",
};

function Steps({ q }: { q: Question }) {
  return (
    <>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-zinc-300">
        {q.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p className="mt-3 text-zinc-300">
        <strong className="font-semibold text-white">Proof to save:</strong> {q.proof}
      </p>
      {q.extra && <p className="mt-2 text-sm text-zinc-300">{q.extra}</p>}
      {GUIDE_FOR[q.id] && linkIsUp(`/blog/${GUIDE_FOR[q.id]!.slug}`) && (
        <p className="mt-2 text-zinc-300 print:hidden">
          Guide: <TextLink href={`/blog/${GUIDE_FOR[q.id]!.slug}`}>{GUIDE_FOR[q.id]!.title}</TextLink>
        </p>
      )}
      <p className="mt-2 text-sm text-zinc-400">Rule: {q.rule}</p>
    </>
  );
}

function ItemMeta({ q, state, size }: { q: Question; state: CheckState; size: Size }) {
  const hours = itemHours(q, size, state.answers[q.id]);
  return (
    <p className="mt-1 text-sm text-copper-bright">
      {STATUS[state.answers[q.id] ?? "no"]}
      {hours !== null && `. Estimate: ${itemTime(hours)}`}
    </p>
  );
}

const VERDICT_TITLE = { diy: "Do it yourself", "toss-up": "It's a toss-up", hire: "Hiring costs less" } as const;

function Compare({
  state,
  size,
  open,
  onHourly,
}: {
  state: CheckState;
  size: Size;
  open: Question[];
  onHourly: (v: string) => void;
}) {
  const hasPlan = state.answers.plan === "yes" || state.answers.plan === "partly";
  const offer = offerFor(size, open.length, hasPlan);
  const hours = totalHours(open, size, state.answers);

  if (offer.kind === "none") {
    return <p className="mt-3 text-zinc-300">Nothing is open, so there is nothing to hire out. Keep your proof and look again when things change.</p>;
  }
  if (offer.kind === "talk" || hours === null) {
    return (
      <p className="mt-3 text-zinc-300">
        Our time estimates and prices only cover offices of up to 10 people. We won&apos;t guess at yours. If you want a
        price, ask and we&apos;ll quote it.
      </p>
    );
  }

  const hourly = parseHourly(state.hourly);
  const maybeOptional = state.under5k === "unsure" ? open.filter((q) => q.optionalUnder5k) : [];
  const maybeHours = optionalHours(maybeOptional, size, state.answers) ?? 0;
  const smallerOffer = offerFor(size, open.length - maybeOptional.length, hasPlan);
  const priceMayChange = smallerOffer.kind !== "price" || smallerOffer.price !== offer.price;
  const typed = state.hourly.trim() !== "";
  const c = hourly === null ? null : compareCosts({ hours, hourly, price: offer.price });

  return (
    <>
      <p className="mt-3 text-zinc-300">
        We estimate {hoursText(hours)} of your office&apos;s time to close{" "}
        {open.length === 1 ? "the open item" : `all ${open.length} open items`}.
      </p>
      {maybeOptional.length > 0 && (
        <p className="mt-2 font-semibold text-copper-bright">
          This includes {hoursText(maybeHours)} for {maybeOptional.length === 1 ? "an item that is" : "items that are"}{" "}
          optional under 5,000 people. Settle that count before you decide. It can change the hours
          {priceMayChange && ", our price"} and the answer below.
        </p>
      )}
      <div className="mt-4 print:hidden">
        <label htmlFor="wisp-hourly" className="block font-semibold text-white">
          What is an hour of your time worth, in dollars?
        </label>
        <p id="wisp-hourly-hint" className="mt-1 text-sm text-zinc-300">
          Use what you bill, or what you&apos;d earn in that hour.
        </p>
        <input
          id="wisp-hourly"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          maxLength={12}
          value={state.hourly}
          onChange={(e) => onHourly(e.target.value)}
          aria-describedby={`wisp-hourly-hint${typed && !c ? " wisp-hourly-error" : ""}`}
          aria-invalid={typed && !c}
          className={`${FIELD} mt-2 max-w-48`}
        />
        {typed && !c && (
          <p id="wisp-hourly-error" className="mt-2 text-sm font-semibold text-copper-bright">
            Enter a dollar amount from 1 to 5,000, like 150.
          </p>
        )}
      </div>

      {c && hourly !== null && (
        <div className="mt-6">
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-hairline p-4">
              <dt className="font-semibold text-white">Do it yourself</dt>
              <dd className="mt-1 text-3xl font-bold tabular-nums text-white">{dollars(c.diyCost)}</dd>
              <dd className="mt-2 text-sm text-zinc-300">
                {hoursText(hours)} at {dollars(hourly)} an hour
              </dd>
            </div>
            <div className="rounded-md border border-hairline p-4">
              <dt className="font-semibold text-white">Hire Copper Bay Tech</dt>
              <dd className="mt-1 text-3xl font-bold tabular-nums text-white">{dollars(c.hireCost)}</dd>
              <dd className="mt-2 text-sm text-zinc-300">
                {offer.name}, one time: {dollars(c.price)}
              </dd>
              <dd className="text-sm text-zinc-300">
                {OWN_HOURS_WHEN_HIRING} hours of your time for intake and training: {dollars(c.ownTimeCost)}
              </dd>
            </div>
          </dl>
          <div role="status" className="mt-5">
            <p className="text-xl font-bold text-copper-bright">{VERDICT_TITLE[c.verdict]}</p>
            <p className="mt-1 text-zinc-300">
              {c.verdict === "diy" &&
                `Doing it yourself comes out about ${dollars(c.difference)} lower. Use the steps on this page.`}
              {c.verdict === "hire" && `Hiring comes out about ${dollars(c.difference)} lower.`}
              {c.verdict === "toss-up" &&
                `The two are ${dollars(c.difference)} apart. That is too close to call, so pick the one you'd rather live with.`}
            </p>
          </div>
        </div>
      )}
      <p className="mt-4 text-sm text-zinc-400">
        The hours are our estimates, not measured. {size === "small" && "We only have figures for one person and for five, so we used the one-person figure. Yours may take longer. "}
        {size === "mid" && "They assume about five people. "}
        &ldquo;Partly&rdquo; counts as half the time. The total is rounded to the nearest quarter hour. Anything within {TOSS_UP_SHARE * 100}% is a toss-up.
        {open.some((q) => q.id === "outside_testing") && " An outside testing provider's fee is extra either way."}
      </p>
    </>
  );
}

export default function WispResult({
  state,
  mode,
  reminders = false,
  headingRef,
  onHourly,
  onBack,
  onClear,
}: {
  state: CheckState;
  mode: "public" | "call";
  /** Show the reminder box. Never on the call page: people must tick it themselves. */
  reminders?: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onHourly: (v: string) => void;
  onBack: () => void;
  onClear: () => void;
}) {
  const s = score(state);
  const size = state.size ?? "solo";
  const first = s.open.slice(0, 3);
  const rest = s.open.slice(3);
  const card = `${CARD} ${mode === "call" ? "pt-5" : "pt-8"} print:border-0 print:p-0`;

  return (
    <div className={mode === "call" ? "space-y-6" : "space-y-10"}>
      <section>
        <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-6 font-[family-name:var(--font-body)] text-4xl font-medium text-white outline-none sm:text-5xl">
          {s.applicableInPlace} of {s.applicable} in place
        </h2>
        <div aria-hidden="true" className="mt-5 flex max-w-xl gap-1">
          {Array.from({ length: s.applicable }, (_, i) => (
            <span key={i} className={`h-2.5 flex-1 rounded-[2px] ${i < s.applicableInPlace ? "bg-copper" : "border border-zinc-500"}`} />
          ))}
        </div>
        <p className="mt-4 text-lg text-zinc-300">
          {s.exempt
            ? `That's out of the ${s.applicable} items that apply to your office. The other ${s.total - s.applicable} are optional for you, and you have ${s.inPlace - s.applicableInPlace || "none"} of those in place.`
            : state.under5k === "unsure"
              ? `We counted all ${s.total} because you weren't sure about the 5,000 line. If you are under it, ${QUESTIONS.filter((q) => q.optionalUnder5k).length} of these are optional.`
              : `All ${s.total} apply to your office.`}
        </p>
        <p className="mt-2 text-sm text-zinc-400">This is based only on your answers. It is not a legal opinion.</p>
        <div className="mt-5 flex flex-wrap gap-3 print:hidden">
          <button type="button" onClick={() => window.print()} className={MAIN_BUTTON}>
            Print or save as PDF
          </button>
          <button type="button" onClick={onBack} className={GHOST_BUTTON}>
            Change answers
          </button>
          <button type="button" onClick={onClear} className={GHOST_BUTTON}>
            Clear answers
          </button>
        </div>
        {s.open.length > 0 && (
          <p className="mt-4 text-sm text-zinc-300 print:hidden">
            This page lists your weak spots. If you print it, keep it somewhere safe.
          </p>
        )}
      </section>

      <section className={card}>
        <h2 className={HEADING}>
          {first.length === 0
            ? "Nothing to fix right now"
            : first.length === 1
              ? "The one to fix"
              : `The first ${first.length === 2 ? "two" : "three"} to fix`}
        </h2>
        {first.length === 0 ? (
          <p className="mt-3 text-zinc-300">
            You said everything that applies to you is in place. Save dated proof of each one, and check again when
            something changes.
          </p>
        ) : (
          <>
            <p className="mt-2 text-zinc-300">This order is our suggestion. The rule doesn&apos;t set one.</p>
            <ol className="mt-5 space-y-6">
              {first.map((q, i) => (
                <li key={q.id} className="border-t border-hairline pt-5">
                  <h3 className="text-lg font-semibold text-white">
                    {i + 1}. {q.title}
                  </h3>
                  <ItemMeta q={q} state={state} size={size} />
                  <Steps q={q} />
                </li>
              ))}
            </ol>
          </>
        )}
        {rest.length > 0 && (
          <>
            <h3 className="mt-8 text-lg font-semibold text-white">After those</h3>
            <ul className="mt-3 space-y-4">
              {rest.map((q) => (
                <li key={q.id} className="border-t border-hairline pt-4">
                  <p className="font-semibold text-white">{q.title}</p>
                  <ItemMeta q={q} state={state} size={size} />
                  <details className="mt-1 print:hidden">
                    <summary className="cursor-pointer py-2 text-sm font-semibold text-zinc-300 hover:text-white">
                      Show the steps<span className="sr-only"> for {q.title}</span>
                    </summary>
                    <Steps q={q} />
                  </details>
                  <div className="hidden print:block">
                    <Steps q={q} />
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className={card}>
        <h2 className={HEADING}>What you can skip</h2>
        {s.exempt ? (
          <>
            <p className="mt-2 text-zinc-300">
              You hold information on fewer than 5,000 people. So the FTC rule makes these four things optional. Everything else
              still applies, including a written security plan.
            </p>
            <ul className="mt-4 space-y-4">
              {CAN_SKIP.map((c) => (
                <li key={c.rule} className="border-t border-hairline pt-4">
                  <p className="font-semibold text-white">{c.skip}</p>
                  <p className="mt-1 text-zinc-300">{c.still}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-zinc-300">
              An insurer, a contract or state law may still ask for them. The four are lifted by 16 CFR 314.6.
            </p>
          </>
        ) : state.under5k === "unsure" ? (
          <p className="mt-2 text-zinc-300">
            Maybe four things: the last three questions, and a yearly written report this check doesn&apos;t score. Count the people in every client file you still hold, current and former. If the total is
            fewer than 5,000, come back and change that answer. Until you know, treat nothing as optional.
          </p>
        ) : (
          <p className="mt-2 text-zinc-300">
            Nothing, at 5,000 people or more. There is also one duty this check doesn&apos;t score: the person in charge must report to
            your board, or to a senior officer, in writing at least once a year. If safely clearing old files brings you
            under 5,000, four requirements become optional.
          </p>
        )}
      </section>

      <section className={card}>
        <h2 className={HEADING}>Do it yourself, or hire it out?</h2>
        <Compare state={state} size={size} open={s.open} onHourly={onHourly} />
      </section>

      <section className={`${card} print:hidden`}>
        <h2 className={HEADING}>Write the plan yourself</h2>
        <p className="mt-3 text-zinc-300">
          Our free builder turns these answers into a draft written plan as a Word file, with a dated list
          of what isn&apos;t done yet. It asks if you want to use them, and you don&apos;t need to give an email there either.
        </p>
        <p className="mt-3"><TextLink href={BUILDER_URL}>Build my written plan</TextLink></p>
      </section>

      {s.open.length > 0 && <WispHandoff openItems={s.open.length} mode={mode} />}
      {reminders && mode === "public" && <WispReminders openItems={s.open.length} />}
    </div>
  );
}
