"use client";

import { TextLink } from "@/components/compliance/links";
import { GHOST_BUTTON } from "@/app/tools/wisp/styles";
import {
  countClash, gapsIn, isSolo, needOf, nextStep, openItems, phoneContacts, recordOf, riskOf, sizeOf, standing, suggestDates, type OpenItem,
} from "@/lib/plan-builder/answers";
import { MAX_ROWS } from "@/lib/plan-builder/file";
import { STATUS_WORDS } from "@/lib/plan-builder/plan";
import type { Answers, BuilderContent, Choice, CompanyRow, DeviceRow, FieldId, PlaceRow, Rec, RiskAnswer, Safeguard } from "@/lib/plan-builder/types";
import { listed, plain, say } from "@/lib/plan-builder/words";
import { BLOCK, Pick, RowPicker, Select, TextField, Ticks } from "./fields";

export type StepProps = {
  c: BuilderContent;
  a: Answers;
  change: (edit: (a: Answers) => Answers) => void;
  today: string;
  /** Turns {part.x} and names into words. */
  tell: (s: string) => string;
};

const ANSWERS: Choice[] = [{ id: "yes", label: "Yes" }, { id: "partly", label: "Partly" }, { id: "no", label: "Not yet" }, { id: "unsure", label: "Don't know" }];
const YES_NO: Choice[] = [{ id: "yes", label: "Yes" }, { id: "no", label: "Not yet" }, { id: "unsure", label: "Don't know" }];
const NAMES = "plan-names";
const JOBS = "plan-jobs";
const NOTE = "mt-3 border-l-4 border-copper pl-4 text-[0.9375rem] leading-relaxed text-white";

const words = (c: BuilderContent, a: Answers) => (id: FieldId) => {
  const f = c.fields[id];
  return { label: say(f.ask, isSolo(a)), why: say(f.why, isSolo(a)), example: f.example };
};

/** Open items with no name go to the person in charge, so say so. */
const blankMeans = (a: Answers) => (a.office.lead.trim() ? `Blank means ${a.office.lead.trim()}` : undefined);

/** A link that opens beside the tool, so nobody loses their place. */
function GuideLink({ guide }: { guide: { slug: string; title: string } }) {
  return (
    <a href={`/blog/${guide.slug}`} target="_blank" rel="noopener" className="inline-block py-1.5 text-copper-bright underline decoration-1 underline-offset-4 hover:decoration-2">
      {guide.title}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Help({ item }: { item: Partial<OpenItem> }) {
  if (!item.guide && !item.hard) return null;
  return (
    <p className="mt-1 flex flex-wrap items-baseline gap-x-6 text-[0.9375rem] leading-relaxed text-zinc-300">
      {item.guide && <span>How to do it: <GuideLink guide={item.guide} /></span>}
      {item.hard && (
          <a href="/schedule" target="_blank" rel="noopener" className="inline-block py-1.5 text-zinc-300 underline decoration-1 underline-offset-4 hover:text-copper-bright">
            Have us do it<span className="sr-only">: book a call (opens in a new tab)</span>
          </a>
      )}
    </p>
  );
}

export function Names({ c, a }: { c: BuilderContent; a: Answers }) {
  const names = [...new Set([a.office.lead, a.office.backup, ...a.people.map((p) => p.name)].map((n) => n.trim()).filter(Boolean))];
  return (
    <>
      <datalist id={NAMES}>{names.map((n) => <option key={n} value={n} />)}</datalist>
      <datalist id={JOBS}>{c.jobs.map((n) => <option key={n} value={n} />)}</datalist>
    </>
  );
}

export function OfficeStep({ c, a, change, today }: StepProps) {
  const w = words(c, a);
  const solo = isSolo(a);
  const office = (patch: Partial<Answers["office"]>) => change((x) => ({ ...x, office: { ...x.office, ...patch } }));
  const count = (patch: Partial<Answers["count"]>) => change((x) => ({ ...x, count: { ...x.count, ...patch } }));
  const person = (i: number, patch: Partial<Answers["people"][number]>) =>
    change((x) => ({ ...x, people: x.people.map((p, n) => (n === i ? { ...p, ...patch } : p)) }));
  const size = sizeOf(c, a);
  return (
    <>
      <Pick
        {...w("size")}
        options={c.sizes}
        value={a.office.size}
        onChange={(v) => office({ size: v as Answers["office"]["size"] })}
        note={a.office.size === "large" && <p className={NOTE}>This tool is made for offices of up to 10 people. You can still use it, but a bigger office usually needs more than this plan covers.</p>}
      />
      <div className={BLOCK}><TextField {...w("officeName")} value={a.office.name} onChange={(name) => office({ name })} /></div>
      <div className={BLOCK}><TextField {...w("address")} value={a.office.address} onChange={(address) => office({ address })} /></div>
      <div className={`${BLOCK} space-y-6`}>
        <TextField {...w("lead")} value={a.office.lead} onChange={(lead) => office({ lead })} />
        {!solo && (
          <>
            <Pick {...w("outside")} columns={2} options={[{ id: "no", label: "Yes" }, { id: "yes", label: "No, they're from outside" }]} value={a.office.outside} onChange={(v) => office({ outside: v as "yes" | "no" | "" })} />
            {a.office.outside === "yes" && <TextField {...w("senior")} value={a.office.senior} onChange={(senior) => office({ senior })} />}
            <TextField {...w("backup")} value={a.office.backup} onChange={(backup) => office({ backup })} suggest={NAMES} />
          </>
        )}
      </div>
      {!solo && (
        <fieldset className={`${BLOCK} min-w-0`}>
          <legend className="float-left w-full text-lg font-semibold leading-snug text-white">{w("people").label}</legend>
          <div className="clear-both">
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">{w("people").why}</p>
            <div className="mt-3 max-w-sm">
              <Select label={`What can ${a.office.lead.trim() || "the person in charge"} open?`} options={c.access} value={a.office.opens} onChange={(opens) => office({ opens })} />
            </div>
            <ul className="mt-4 space-y-3">
              {a.people.map((p, i) => (
                <li key={i} className="rounded-md border border-hairline bg-ink-1 px-4 pb-3 pt-4">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <TextField small label="Name" value={p.name} onChange={(name) => person(i, { name })} />
                    <TextField small label="Job" value={p.job} onChange={(job) => person(i, { job })} suggest={JOBS} />
                    <Select label="What can they open?" options={c.access} value={p.opens} onChange={(opens) => person(i, { opens })} />
                  </div>
                  <button type="button" onClick={() => change((x) => ({ ...x, people: x.people.filter((_, n) => n !== i) }))} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-copper-bright underline underline-offset-4">
                    Remove<span className="sr-only"> {p.name || `person ${i + 1}`}</span>
                  </button>
                </li>
              ))}
            </ul>
            {a.people.length < MAX_ROWS && (
              <button type="button" onClick={() => change((x) => ({ ...x, people: [...x.people, { name: "", job: "", opens: "" }] }))} className={`${GHOST_BUTTON} mt-3`}>
                {a.people.length ? "Add another person" : "Add a person"}
              </button>
            )}
          </div>
        </fieldset>
      )}
      <div className={`${BLOCK} space-y-6`}>
        <Pick
          {...w("under")}
          columns={3}
          options={[{ id: "yes", label: "Yes, fewer" }, { id: "no", label: `No, ${c.sizeLine.toLocaleString("en-US")} or more` }, { id: "unsure", label: "Don't know" }]}
          value={a.count.under}
          onChange={(under) => count({ under: under as Answers["count"]["under"] })}
        />
        {a.count.under && a.count.under !== "unsure" && (
          <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
            <TextField {...w("number")} value={a.count.number} onChange={(number) => count({ number })} inputMode="numeric" />
            <TextField {...w("counted")} type="date" max={today} value={a.count.date} onChange={(date) => count({ date })} />
          </div>
        )}
        <div role="status">
          {countClash(c, a) && <p className={NOTE}>Your number and your answer don&apos;t match. Check which one is right. Until they agree, we treat nothing as optional.</p>}
          {!countClash(c, a) && size === "under" && (
            <div className="rounded-md bg-ink-2 px-5 py-4 text-[0.9375rem] leading-relaxed text-zinc-300">
              <p className="font-semibold text-white">These four are optional for you</p>
              <ul className="mt-2 space-y-2">
                {c.optionalParts.map((o) => <li key={o.rule}><span className="text-white">{o.skip}.</span> {o.still}</li>)}
              </ul>
              <p className="mt-2">Everything else still applies. An insurer, a contract or state law may ask for more.</p>
            </div>
          )}
          {!countClash(c, a) && size === "over" && <p className={NOTE}>Nothing is optional because of size. Your plan will include every part.</p>}
          {a.count.under === "unsure" && (
            <div className={NOTE}>
              <p>That&apos;s fine. Until you&apos;ve counted, we treat nothing as optional, and counting goes on your “not yet” list.</p>
              <Help item={{ guide: c.setup.count.guide }} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export function InformationStep({ c, a, change }: StepProps) {
  const w = words(c, a);
  const solo = isSolo(a);
  return (
    <>
      <Ticks {...w("kinds")} options={c.kinds} value={a.kinds} onChange={(kinds) => change((x) => ({ ...x, kinds }))} />
      <TextField small label="Anything else?" value={a.otherKinds} onChange={(otherKinds) => change((x) => ({ ...x, otherKinds }))} />
      <div className={BLOCK}>
        <RowPicker<PlaceRow>
          {...w("places")}
          options={c.places}
          rows={a.places}
          empty={(id) => ({ id, name: "", who: "" })}
          onChange={(places) => change((x) => ({ ...x, places }))}
        >
          {(row, edit, own) => (
            <div className={`grid gap-3 ${solo ? "" : "sm:grid-cols-2"}`}>
              <TextField small label={own ? "What is it?" : "Which one, or where?"} value={row.name} onChange={(name) => edit({ name })} />
              {!solo && <TextField small label="Who can open it?" value={row.who} onChange={(who) => edit({ who })} suggest={NAMES} />}
            </div>
          )}
        </RowPicker>
      </div>
      <div className={BLOCK}><TextField {...w("keepFor")} value={a.keepFor} onChange={(keepFor) => change((x) => ({ ...x, keepFor }))} /></div>
    </>
  );
}

export function EquipmentStep({ c, a, change }: StepProps) {
  const w = words(c, a);
  return (
    <>
      <RowPicker<DeviceRow>
        {...w("devices")}
        options={c.devices}
        rows={a.devices}
        empty={(id) => ({ id, name: "", encrypted: "" })}
        onChange={(devices) => change((x) => ({ ...x, devices }))}
      >
        {(row, edit, own) => {
          const plainOne = c.devices.find((d) => d.id === row.id)?.plain;
          return (
            <div className={`grid gap-3 ${plainOne ? "" : "sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"}`}>
              <TextField small label={own ? "What is it?" : plainOne ? "Which one, or where?" : isSolo(a) ? "Which one?" : "Which one, and who uses it?"} value={row.name} onChange={(name) => edit({ name })} />
              {!plainOne && <Select label="Is it encrypted?" options={YES_NO} value={row.encrypted} onChange={(v) => edit({ encrypted: v as DeviceRow["encrypted"] })} />}
            </div>
          );
        }}
      </RowPicker>
      <div className={BLOCK}>
        <RowPicker<CompanyRow>
          {...w("companies")}
          options={c.companies}
          rows={a.companies}
          empty={(id) => ({ id, name: "", second: "", promise: "" })}
          onChange={(companies) => change((x) => ({ ...x, companies }))}
        >
          {(row, edit, own) => {
            const noLogin = c.companies.find((o) => o.id === row.id)?.noLogin;
            return (
              <div className={`grid items-end gap-3 ${noLogin ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                <TextField small label={own ? "What is it?" : "Name of the program or company"} value={row.name} onChange={(name) => edit({ name })} />
                {!noLogin && <Select label="Second step at login?" options={YES_NO} value={row.second} onChange={(v) => edit({ second: v as CompanyRow["second"] })} />}
                <Select label="Do its terms promise to protect client information?" options={YES_NO} value={row.promise} onChange={(v) => edit({ promise: v as CompanyRow["promise"] })} />
              </div>
            );
          }}
        </RowPicker>
      </div>
    </>
  );
}

function SafeguardCard({ c, a, change, today, tell, g }: StepProps & { g: Safeguard }) {
  const solo = isSolo(a);
  const need = needOf(c, a, g);
  const rec = recordOf(a, g.id);
  const status = standing(c, a, g.id);
  const gaps = gapsIn(c, a, g.id);
  const edit = (patch: Partial<Rec>) => change((x) => ({ ...x, records: { ...x.records, [g.id]: { ...recordOf(x, g.id), ...patch } } }));
  const open = status !== "" && status !== "yes";
  return (
    <div className={BLOCK}>
      <Pick
        label={say(g.ask, solo)}
        why={[g.hint && say(g.hint, solo), say(g.why, solo)].filter(Boolean).join(" ")}
        note={need.kind === "optional" && <p className="mt-2 text-[0.9375rem] font-medium text-copper-bright">{need.reason}</p>}
        options={ANSWERS}
        value={rec.answer}
        onChange={(v) => edit({ answer: v as Rec["answer"] })}
      />
      <div role="status">
        {rec.answer === "yes" && gaps.length > 0 && (
          <p className={NOTE}>In your lists you said “Not yet” or “Don&apos;t know” for: {listed(gaps)}. So your plan will say “Partly in place.”</p>
        )}
      </div>
      {open && <Help item={{ guide: g.guide, hard: g.hard }} />}
      <div className="mt-2 space-y-1">
        {rec.answer && (
          <details className="group">
            <summary className="cursor-pointer py-2.5 text-[0.9375rem] font-semibold text-white hover:text-copper-bright">
              {status === "yes" ? "Add how, a date and where the proof is" : solo ? "Add a note or a date" : "Add a note, a name or a date"}
              <span className="sr-only"> for {g.title}</span>
            </summary>
            <div className="grid gap-x-6 gap-y-4 pb-3 pt-1 sm:grid-cols-2">
              <TextField small label={status === "yes" ? "How do you do it?" : "What is there so far?"} example={g.noteExample} value={rec.note} onChange={(note) => edit({ note })} />
              <TextField small label="Where is the proof kept?" example={g.proof} value={rec.proof} onChange={(proof) => edit({ proof })} />
              {status === "yes"
                ? <TextField small type="date" max={today} label="When was it last checked?" value={rec.checked} onChange={(checked) => edit({ checked })} />
                : <TextField small type="date" label="When will it be done?" value={rec.date} onChange={(date) => edit({ date })} />}
              {!solo && <TextField small label="Who looks after it?" hint={blankMeans(a)} value={rec.who} onChange={(who) => edit({ who })} suggest={NAMES} />}
            </div>
          </details>
        )}
        <details className="group">
          <summary className="cursor-pointer py-2.5 text-[0.9375rem] text-zinc-300 hover:text-copper-bright">
            Read the rule your plan will set<span className="sr-only"> for {g.title}</span>
          </summary>
          <div className="space-y-2 pb-3 text-[0.9375rem] leading-relaxed text-zinc-300">
            {g.rule.map((r, i) => <p key={i}>{plain(tell(say(r, solo)))}</p>)}
            <p>Comes from: <TextLink href={g.source.href}>{g.source.label}</TextLink></p>
          </div>
        </details>
      </div>
    </div>
  );
}

export function SafeguardStep({ group, ...p }: StepProps & { group: string }) {
  const { c, a, change } = p;
  const mine = c.safeguards.filter((g) => g.group === group);
  const skipped = mine.flatMap((g) => { const n = needOf(c, a, g); return n.kind === "skip" ? [{ title: g.title, reason: n.reason }] : []; });
  const w = words(c, a)("cadence");
  return (
    <>
      {mine.filter((g) => needOf(c, a, g).kind !== "skip").map((g) => (
        <div key={g.id}>
          <SafeguardCard {...p} g={g} />
          {g.id === "monitoring" && (
            <div className={`${BLOCK} mt-6`}>
              <Pick {...w} columns={3} options={c.cadences} value={a.cadence} onChange={(cadence) => change((x) => ({ ...x, cadence }))} />
            </div>
          )}
        </div>
      ))}
      {skipped.map((s) => <p key={s.title} className={`${BLOCK} text-[0.9375rem] text-zinc-300`}><span className="font-semibold text-white">Not asked: {s.title}.</span> {s.reason}</p>)}
    </>
  );
}

export function TroubleStep({ c, a, change }: StepProps) {
  const w = words(c, a);
  const solo = isSolo(a);
  const decide = sizeOf(c, a) !== "under";
  const risk = (id: string, patch: Partial<RiskAnswer>) => change((x) => ({ ...x, risks: { ...x.risks, [id]: { ...riskOf(x, id), ...patch } } }));
  const incident = (patch: Partial<Answers["incident"]>) => change((x) => ({ ...x, incident: { ...x.incident, ...patch } }));
  return (
    <>
      <fieldset className="min-w-0">
        <legend className="float-left w-full text-lg font-semibold leading-snug text-white">{w("risks").label}</legend>
        <div className="clear-both">
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">{w("risks").why}</p>
          <dl className="mt-3 space-y-1 text-[0.9375rem] leading-relaxed text-zinc-300">
            {c.ratings.filter((r) => r.means).map((r) => <div key={r.id}><dt className="inline font-semibold text-white">{r.label}: </dt><dd className="inline">{r.means}</dd></div>)}
          </dl>
          <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
            {c.risks.map((r) => {
              const { rating, decision } = riskOf(a, r.id);
              return (
                <li key={r.id} className={`grid items-center gap-x-6 gap-y-2 py-4 ${decide ? "sm:grid-cols-[minmax(0,1fr)_11rem_13rem]" : "sm:grid-cols-[minmax(0,1fr)_13rem]"}`}>
                  <p className="font-medium text-white">{say(r.label, solo)}</p>
                  <Select label="How serious?" options={c.ratings} value={rating} onChange={(v) => risk(r.id, { rating: v as RiskAnswer["rating"] })} />
                  {decide && rating !== "none" && (
                    <Select
                      label="What will you do?"
                      options={[{ id: "reduce", label: "Reduce it" }, { id: "accept", label: "Accept what is left" }, { id: "unsure", label: "Don't know yet" }]}
                      value={decision}
                      onChange={(v) => risk(r.id, { decision: v as RiskAnswer["decision"] })}
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </fieldset>
      <TextField {...w("ownRisk")} value={a.ownRisk} onChange={(ownRisk) => change((x) => ({ ...x, ownRisk }))} />
      <div className={BLOCK}><TextField {...w("decider")} value={a.incident.decider} onChange={(decider) => incident({ decider })} suggest={NAMES} /></div>
      <div className={`${BLOCK} space-y-4`}>
        <Ticks {...w("states")} options={c.states} value={a.incident.states} onChange={(states) => incident({ states })} />
        {a.incident.states.includes("other") && <TextField small label="Which other states?" value={a.incident.otherStates} onChange={(otherStates) => incident({ otherStates })} />}
      </div>
      <fieldset className={`${BLOCK} min-w-0`}>
        <legend className="float-left w-full text-lg font-semibold leading-snug text-white">{w("phones").label}</legend>
        <div className="clear-both">
          <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">{w("phones").why}</p>
          <div className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {phoneContacts(c).map((x) => (
              <TextField key={x.id} small label={say(x.label, solo).replace(" where we file", " where you file").replace(" where I file", " where you file")} value={a.incident.phones[x.id] ?? ""} onChange={(v) => change((y) => ({ ...y, incident: { ...y.incident, phones: { ...y.incident.phones, [x.id]: v } } }))} />
            ))}
          </div>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-zinc-300">Your plan already has how to reach the government agencies, and the deadlines for telling them.</p>
        </div>
      </fieldset>
    </>
  );
}

/** The dates and the "not yet" list. The buttons to take it away are in PlanBuilder. */
export function ReviewStep({ c, a, change, today, tell }: StepProps) {
  const w = words(c, a);
  const solo = isSolo(a);
  const open = openItems(c, a);
  const undated = open.filter((i) => !i.date).length;
  const rec = (id: string, patch: Partial<Rec>) => change((x) => ({ ...x, records: { ...x.records, [id]: { ...recordOf(x, id), ...patch } } }));
  return (
    <>
      <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        <TextField {...w("review")} type="date" value={a.review} onChange={(review) => change((x) => ({ ...x, review }))} />
        <TextField {...w("keptAt")} value={a.keptAt} onChange={(keptAt) => change((x) => ({ ...x, keptAt }))} />
      </div>
      <section className={BLOCK} aria-labelledby="plan-open">
        <h4 id="plan-open" className="text-lg font-semibold leading-snug text-white">
          {open.length === 0 ? "Nothing is on your “not yet” list" : `Your “not yet” list: ${open.length} ${open.length === 1 ? "thing" : "things"}`}
        </h4>
        {open.length === 0 ? (
          <p className="mt-1 text-zinc-300">You answered Yes to everything that applies. Before you sign, look at each one again and make sure it&apos;s true today.</p>
        ) : (
          <>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">
              Give each one a date you can keep. This order is our suggestion. A date doesn&apos;t give you extra time under the rule, so start at the top.
            </p>
            {undated > 0 && (
              <div className="mt-3">
                <button
                  type="button"
                  className={GHOST_BUTTON}
                  onClick={() => change((x) => {
                    const dates = suggestDates(c, x, today);
                    return { ...x, records: { ...x.records, ...Object.fromEntries(Object.entries(dates).map(([id, date]) => [id, { ...recordOf(x, id), date }])) } };
                  })}
                >
                  {undated === open.length ? "Suggest dates for me" : `Suggest dates for the other ${undated}`}
                </button>
                <p className="mt-1.5 text-sm text-zinc-400">A few at a time, over about three months. You can change any of them.</p>
              </div>
            )}
            <ol className="mt-4 divide-y divide-hairline border-t border-hairline">
              {open.map((i, n) => (
                <li key={i.id} className={`grid gap-x-6 gap-y-3 py-4 ${solo ? "sm:grid-cols-[minmax(0,1fr)_11.5rem]" : "sm:grid-cols-[minmax(0,1fr)_11.5rem_11rem]"}`}>
                  <div className="min-w-0">
                    <p className="font-semibold text-white">{n + 1}. {i.title}</p>
                    <p className="text-sm text-copper-bright">{STATUS_WORDS[i.status]}{i.advice ? ". Advice, not in the rule itself" : i.optional ? ". Optional for you" : ""}</p>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-zinc-300">{plain(tell(nextStep(i)))}</p>
                    <Help item={i} />
                  </div>
                  <TextField small type="date" label="Finish by" value={i.date} onChange={(date) => rec(i.id, { date })} />
                  {!solo && <TextField small label="Who" value={recordOf(a, i.id).who} hint={recordOf(a, i.id).who.trim() ? undefined : blankMeans(a)} onChange={(who) => rec(i.id, { who })} suggest={NAMES} />}
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
    </>
  );
}
